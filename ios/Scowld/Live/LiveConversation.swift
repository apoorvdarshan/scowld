import Foundation
import Observation
import os

private let logger = Logger(subsystem: "com.apoorvdarshan.Scowld", category: "LiveConversation")

/// A live voice conversation with the companion: the microphone streams to the
/// selected provider, the reply plays back with lip sync, and each turn is saved
/// to the active chat. One conversation runs at a time.
@MainActor
@Observable
final class LiveConversation {
    enum Phase: String {
        case idle
        case connecting
        case live
    }

    private(set) var phase: Phase = .idle {
        didSet { if phase != oldValue { tellCompanion?(.phase(phase)) } }
    }
    private(set) var isAssistantSpeaking = false {
        didSet { if isAssistantSpeaking != oldValue { tellCompanion?(.speaking(isAssistantSpeaking)) } }
    }
    /// What the companion is saying in the current turn, for captions.
    private(set) var assistantCaption = ""
    /// The latest problem, shown briefly.
    private(set) var errorMessage: String?
    private(set) var provider: AIProvider = .gemini
    private(set) var mode: LiveMode = .ownKey
    /// Set when a Premium conversation ended because no minutes were left; the
    /// home screen offers more and clears it.
    var ranOutOfMinutes = false

    /// What the status line calls the connection: Scowld Premium or the provider.
    var connectionName: String {
        mode == .premium ? NSLocalizedString("Scowld Premium", comment: "Product name")
            : mode == .onDevice ? LocalEngine.selected.name : provider.shortName
    }

    var isActive: Bool { phase != .idle }

    // Set by the home screen.
    /// Everything the companion on screen reacts to.
    @ObservationIgnored var tellCompanion: ((CompanionEvent) -> Void)?
    @ObservationIgnored var captureCameraFrame: (() async -> Data?)?
    @ObservationIgnored var isCameraOn: () -> Bool = { false }
    @ObservationIgnored var onEnded: (() -> Void)?

    /// A conversation ends after this long with no speech either way.
    static let interruptionKey = "allow_voice_interruption"
    static let idleTimeout: TimeInterval = 90
    static let connectTimeout: TimeInterval = 20
    static let cameraFrameInterval: TimeInterval = 2
    static let errorDisplayDuration: TimeInterval = 8

    @ObservationIgnored private let memoryStore: MemoryStore
    @ObservationIgnored private let makeSocket: LiveSession.SocketFactory
    @ObservationIgnored private let makeAudio: () -> any LiveAudioIO
    @ObservationIgnored private let loadKey: (AIProvider) -> String?
    @ObservationIgnored private let loadMode: () -> LiveMode
    @ObservationIgnored private let premiumUserID: () -> String?
    @ObservationIgnored private let now: () -> Date

    @ObservationIgnored private var session: LiveSession?
    @ObservationIgnored private var audio: (any LiveAudioIO)?
    @ObservationIgnored private var sessionNumber = 0
    /// Who the running conversation is with.
    @ObservationIgnored private var characterID = ""
    @ObservationIgnored private var pendingUserText = ""
    @ObservationIgnored private var replyText = ""
    @ObservationIgnored private var replyItem: (id: String, start: TimeInterval)?
    @ObservationIgnored private var startedAt = Date.distantPast
    @ObservationIgnored private var lastActivity = Date.distantPast
    @ObservationIgnored private var watchdog: Task<Void, Never>?
    @ObservationIgnored private var cameraLoop: Task<Void, Never>?
    @ObservationIgnored private var errorClearTask: Task<Void, Never>?

    init(
        memoryStore: MemoryStore,
        makeSocket: @escaping LiveSession.SocketFactory = { URLSessionLiveSocket(request: $0) },
        makeAudio: @escaping () -> any LiveAudioIO = { LiveAudioEngine() },
        loadKey: @escaping (AIProvider) -> String? = { KeychainManager.load(key: $0.keychainKey) },
        loadMode: @escaping () -> LiveMode = { HostedServiceConfig.liveMode() },
        premiumUserID: @escaping () -> String? = { PremiumIdentity.currentUserID() },
        now: @escaping () -> Date = Date.init
    ) {
        self.memoryStore = memoryStore
        self.makeSocket = makeSocket
        self.makeAudio = makeAudio
        self.loadKey = loadKey
        self.loadMode = loadMode
        self.premiumUserID = premiumUserID
        self.now = now
    }

    // MARK: - Control

    /// Starts a voice conversation through Scowld Premium or with the selected
    /// provider and the user's own key.
    func start() {
        guard !isActive else { return }

        HostedServiceConfig.applyBYOKDefaults()
        let mode = loadMode()
        let provider = mode.provider(ownKey: HostedServiceConfig.selectedProvider())
        self.mode = mode
        self.provider = provider
        ranOutOfMinutes = false

        let wire: any LiveWire
        let credential: String
        switch mode {
        case .premium:
            guard let userID = premiumUserID() else {
                showError(NSLocalizedString("Scowld Premium is unavailable right now. Try again soon.", comment: "Premium unavailable"))
                return
            }
            wire = ScowldPremiumWire()
            credential = userID
        case .onDevice:
            guard LocalEngine.selected.installed else {
                showError(LocalEngine.selected == .friend ? "Set up Scowld Local in Settings"
                    : NSLocalizedString("Download LFM3 in Settings", comment: "Missing local model"))
                return
            }
            wire = LocalEngine.selected == .friend ? LocalFriendWire() : provider.wire
            credential = ""
        case .ownKey:
            guard let key = loadKey(provider)?.trimmingCharacters(in: .whitespacesAndNewlines), !key.isEmpty else {
                showError(String.localizedStringWithFormat(
                    NSLocalizedString("Add your %@ API key in Settings to talk to %@.", comment: "Missing provider key"),
                    provider.shortName,
                    CharacterPack.resolveCharacterName()
                ))
                return
            }
            wire = provider.wire
            credential = key
        }

        let config = LiveSessionConfig(
            provider: provider,
            model: mode == .premium ? provider.defaultModel : HostedServiceConfig.selectedModel(for: provider),
            voice: wire is LocalFriendWire ? LocalFriendCast.voice(for: CharacterPack.selected.id) : HostedServiceConfig.selectedVoice(for: provider),
            apiKey: credential,
            instructions: wire is LocalFriendWire ? LocalFriendPrompt.build(conversationContext: memoryStore.buildContextFromActiveSlot(limit: 8)) : ContextBuilder(memoryStore: memoryStore)
                .buildSystemPrompt(cameraAvailable: provider.cameraSupport != .unsupported),
            language: HostedServiceConfig.selectedServiceLanguageCode(),
            allowsInterruption: UserDefaults.standard.object(forKey: Self.interruptionKey) as? Bool ?? true
        )

        characterID = CharacterPack.selected.id
        sessionNumber += 1
        let number = sessionNumber
        let session = LiveSession(config: config, wire: wire, makeSocket: makeSocket) { [weak self] event in
            // The main queue keeps events in order (reply audio must play in sequence).
            DispatchQueue.main.async {
                MainActor.assumeIsolated {
                    self?.handle(event, session: number)
                }
            }
        }
        let audio = makeAudio()
        audio.onMicrophoneAudio = { @Sendable [weak session] pcm in
            session?.send(audio: pcm)
        }
        audio.onPlaybackFinished = { [weak self] in self?.playbackFinished(session: number) }
        audio.onInterrupted = { [weak self] in
            guard self?.sessionNumber == number else { return }
            self?.end()
        }
        do {
            try audio.start(inputSampleRate: wire.inputSampleRate, outputSampleRate: wire.outputSampleRate, microphone: true)
        } catch {
            logger.error("[Live] Audio failed to start: \(error.localizedDescription, privacy: .public)")
            audio.stop()
            showError(NSLocalizedString("The microphone isn't available. Check microphone access in Settings.", comment: "Microphone unavailable"))
            return
        }

        self.session = session
        self.audio = audio
        phase = .connecting
        isAssistantSpeaking = false
        assistantCaption = ""
        pendingUserText = ""
        replyText = ""
        replyItem = nil
        clearError()
        startedAt = now()
        lastActivity = startedAt
        session.connect()
        startWatchdog(session: number)
    }

    /// Ends the conversation, keeping what was said in the active chat.
    func end(error: String? = nil) {
        guard isActive || session != nil else {
            if let error { showError(error) }
            return
        }
        sessionNumber += 1
        watchdog?.cancel()
        watchdog = nil
        cameraLoop?.cancel()
        cameraLoop = nil
        session?.close()
        session = nil
        audio?.stop()
        audio = nil
        saveTurn()

        phase = .idle
        isAssistantSpeaking = false
        assistantCaption = ""
        if let error {
            showError(error)
        }
        onEnded?()
    }

    /// Ends the conversation when another character was chosen. A session keeps the voice
    /// and the instructions it started with, so the new character starts with the next one.
    func endIfCharacterChanged() {
        if isActive, characterID != CharacterPack.selected.id { end() }
    }

    /// Ends the conversation when nothing has been said either way for a while, or
    /// when connecting takes too long. The watchdog calls this every few seconds.
    func checkTimeouts() {
        guard isActive else { return }
        let current = now()
        if phase == .connecting, current.timeIntervalSince(startedAt) > Self.connectTimeout {
            end(error: String.localizedStringWithFormat(
                NSLocalizedString("Couldn't connect to %@. Check your connection and try again.", comment: "Live connection timeout"),
                connectionName
            ))
            return
        }
        if provider == .nova, phase == .live, !isAssistantSpeaking,
           current.timeIntervalSince(startedAt) >= 450, current.timeIntervalSince(lastActivity) >= 1 {
            // Bedrock limits one stream to eight minutes. Saved chat context seeds its replacement.
            end()
            start()
            return
        }
        if !isAssistantSpeaking, current.timeIntervalSince(lastActivity) > Self.idleTimeout {
            logger.info("[Live] Ending an idle conversation")
            end()
        }
    }

    // MARK: - Provider events

    private func handle(_ event: LiveEvent, session number: Int) {
        guard number == sessionNumber, isActive else { return }
        switch event {
        case .ready:
            phase = .live
            startCameraLoop(session: number)
        case .audio(let pcm, let itemID):
            noteActivity()
            guard let audio else { return }
            if let itemID, replyItem?.id != itemID {
                replyItem = (itemID, audio.scheduledEnd)
            }
            if let chunk = audio.play(pcm) {
                session?.protectReplyPlayback(chunk)
                isAssistantSpeaking = true
                tellCompanion?(.lips(chunk))
            }
        case .assistantText(let text):
            noteActivity()
            replyText += text
            assistantCaption = replyText
            tellCompanion?(.says(text))
        case .userText(let text, let replacing):
            if provider == .openaiLive, !replyText.isEmpty { saveTurn() }
            noteActivity()
            pendingUserText = replacing ? text : pendingUserText + text
            tellCompanion?(.hears(pendingUserText))
        case .userSpeechStarted:
            noteActivity()
            guard session?.config.allowsInterruption != false || !isAssistantSpeaking else { return }
            interruptReply(tellProvider: true)
            sendCameraFrameForTurn()
        case .interrupted:
            session?.finishReplyGeneration()
            if session?.config.allowsInterruption != false { interruptReply(tellProvider: false) }
        case .turnComplete:
            session?.finishReplyGeneration()
            saveTurn()
        case .premiumOutOfMinutes:
            ranOutOfMinutes = true
            end(error: NSLocalizedString("You're out of Premium minutes.", comment: "Premium minutes ran out"))
        case .premiumUnavailable:
            end(error: NSLocalizedString("Scowld Premium is unavailable right now. Try again soon.", comment: "Premium unavailable"))
        case .error(let message):
            session?.finishReplyGeneration()
            logger.error("[Live] Provider error: \(message, privacy: .public)")
            showError(message)
        case .closed(let message):
            end(error: message ?? NSLocalizedString("The live connection ended.", comment: "Live connection closed"))
        case .resumptionHandle, .goAway:
            break
        }
    }

    private func playbackFinished(session number: Int) {
        guard number == sessionNumber else { return }
        session?.finishReplyPlayback()
        isAssistantSpeaking = false
        noteActivity()
        if replyText.isEmpty {
            assistantCaption = ""
        }
    }

    /// Stops the reply because the user spoke over it. OpenAI is told how
    /// much was heard, so the conversation history matches what the user heard.
    private func interruptReply(tellProvider: Bool) {
        guard let audio, audio.isPlaying || isAssistantSpeaking else { return }
        if tellProvider, let replyItem {
            let heardMs = Int(((audio.playbackPosition - replyItem.start) * 1000).rounded())
            session?.truncate(itemID: replyItem.id, audioEndMs: heardMs)
        }
        audio.stopPlayback()
        tellCompanion?(.interrupted)
        isAssistantSpeaking = false
    }

    // MARK: - Saved chat

    /// Saves what the user said, then the reply, to the active chat.
    private func saveTurn() {
        savePendingUserText()
        let reply = replyText.trimmingCharacters(in: .whitespacesAndNewlines)
        if !reply.isEmpty {
            memoryStore.saveMessage(role: .assistant, content: reply)
        }
        replyText = ""
        replyItem = nil
        if !isAssistantSpeaking {
            assistantCaption = ""
        }
    }

    private func savePendingUserText() {
        let text = pendingUserText.trimmingCharacters(in: .whitespacesAndNewlines)
        pendingUserText = ""
        if !text.isEmpty {
            memoryStore.saveMessage(role: .user, content: text)
        }
    }

    // MARK: - Camera

    /// Gemini watches a frame every couple of seconds while the camera is on.
    private func startCameraLoop(session number: Int) {
        guard provider.cameraSupport == .continuous, cameraLoop == nil else { return }
        cameraLoop = Task { [weak self] in
            while !Task.isCancelled {
                guard let self, number == self.sessionNumber, self.isActive else { return }
                if self.isCameraOn(), let frame = await self.captureCameraFrame?() {
                    guard number == self.sessionNumber else { return }
                    self.session?.send(image: frame)
                }
                try? await Task.sleep(for: .seconds(Self.cameraFrameInterval))
            }
        }
    }

    /// OpenAI sees the latest frame with each thing the user says.
    private func sendCameraFrameForTurn() {
        guard provider.cameraSupport == .perTurn, isCameraOn(),
              let session, let captureCameraFrame else { return }
        Task {
            guard let frame = await captureCameraFrame() else { return }
            session.send(image: frame)
        }
    }

    // MARK: - Helpers

    private func noteActivity() {
        lastActivity = now()
    }

    private func startWatchdog(session number: Int) {
        watchdog?.cancel()
        watchdog = Task { [weak self] in
            while !Task.isCancelled {
                try? await Task.sleep(for: .seconds(3))
                guard let self, number == self.sessionNumber else { return }
                self.checkTimeouts()
            }
        }
    }

    private func showError(_ message: String) {
        errorMessage = message
        errorClearTask?.cancel()
        errorClearTask = Task { [weak self] in
            try? await Task.sleep(for: .seconds(Self.errorDisplayDuration))
            guard !Task.isCancelled else { return }
            self?.errorMessage = nil
        }
    }

    private func clearError() {
        errorClearTask?.cancel()
        errorClearTask = nil
        errorMessage = nil
    }
}
