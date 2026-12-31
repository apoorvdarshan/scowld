import SwiftUI
import UIKit
import AudioToolbox

private enum InteractionFeedback {
    static func tap() {
        AudioServicesPlaySystemSound(SystemSoundID(1104))
        UIImpactFeedbackGenerator(style: .light).impactOccurred(intensity: 0.55)
    }

    static func liveStart() {
        AudioServicesPlaySystemSound(SystemSoundID(1113))
        UIImpactFeedbackGenerator(style: .medium).impactOccurred(intensity: 0.75)
    }

    static func liveEnd() {
        AudioServicesPlaySystemSound(SystemSoundID(1114))
        UIImpactFeedbackGenerator(style: .light).impactOccurred(intensity: 0.6)
    }

    static func camera(isOn: Bool) {
        AudioServicesPlaySystemSound(SystemSoundID(isOn ? 1104 : 1103))
        UIImpactFeedbackGenerator(style: .light).impactOccurred(intensity: isOn ? 0.55 : 0.75)
    }
}

// MARK: - Home View

struct HomeView: View {
    var memoryStore: MemoryStore
    var isActive = true
    /// Shows the Settings tab, where the provider key is added.
    var openSettings: () -> Void = {}
    /// Shows the Premium plans or the minute packs.
    var openPremium: (PremiumSheet) -> Void = { _ in }
    @Environment(PremiumModel.self) private var premium
    @State private var companion = Companion()
    @State private var live: LiveConversation
    @State private var camera = LiveCamera()
    @State private var handsFreeWakeListener = HandsFreeWakeListener()
    @State private var microphoneGranted = false
    @State private var speechRecognitionGranted = false
    @State private var showHomeTips = false
    @State private var hasProviderKey = true
    @State private var selectedProvider = AIProvider.gemini
    @State private var liveMode = LiveMode.premium
    @AppStorage("camera_enabled") private var cameraOn = false
    @AppStorage("show_ai_caption") private var showAICaption = false
    @AppStorage("hands_free_mode_enabled") private var handsFreeModeEnabled = true
    @Environment(\.scenePhase) private var scenePhase
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    init(
        memoryStore: MemoryStore,
        isActive: Bool = true,
        openSettings: @escaping () -> Void = {},
        openPremium: @escaping (PremiumSheet) -> Void = { _ in }
    ) {
        self.memoryStore = memoryStore
        self.isActive = isActive
        self.openSettings = openSettings
        self.openPremium = openPremium
        _live = State(initialValue: LiveConversation(memoryStore: memoryStore))
    }

    var body: some View {
        NavigationStack {
            ZStack(alignment: .bottom) {
                if ScowldTestEnvironment.loadsCompanion {
                    CompanionView(companion: companion)
                        .ignoresSafeArea()
                        .overlay {
                            if !companion.isReady {
                                ProgressView()
                                    .controlSize(.large)
                                    .tint(.white)
                            }
                        }
                } else {
                    // UI tests leave the 3D companion out (see ScowldTestEnvironment).
                    Color.black.ignoresSafeArea()
                }

                // Keeps the title and the status bar readable in front of a bright place.
                LinearGradient(colors: [.black.opacity(0.42), .clear], startPoint: .top, endPoint: .bottom)
                    .frame(height: 150)
                    .frame(maxHeight: .infinity, alignment: .top)
                    .ignoresSafeArea()
                    .allowsHitTesting(false)

                // Captions of the reply being spoken
                VStack(spacing: 6) {
                    if showAICaption && !live.assistantCaption.isEmpty {
                        Text(live.assistantCaption)
                            .font(.subheadline)
                            .foregroundStyle(.white.opacity(0.9))
                            .multilineTextAlignment(.center)
                            .lineLimit(6)
                            .padding(.horizontal, 14)
                            .padding(.vertical, 8)
                            .background(.black.opacity(0.5))
                            .cornerRadius(16)
                    }
                }
                .padding(.horizontal, 20)
                .padding(.bottom, 24)
                .allowsHitTesting(false)
            }
            .navigationTitle("Scowld")
            .navigationBarTitleDisplayMode(.inline)
            .toolbarBackground(.hidden, for: .navigationBar)
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) {
                    Button {
                        showHomeTips = true
                        InteractionFeedback.tap()
                    } label: {
                        Image(systemName: "info.circle")
                            .font(.system(size: 18, weight: .semibold))
                    }
                    .accessibilityLabel("Show home tips")
                    .accessibilityIdentifier("chat.tips")
                }
            }
            .safeAreaInset(edge: .bottom, spacing: 0) {
                VStack(spacing: 8) {
                    statusPill
                    if !supportsCamera {
                        Label(cameraUnavailableMessage, systemImage: "eye.slash")
                            .font(.caption)
                    }
                    composerBar
                }
                .padding(.horizontal, 14)
                .padding(.bottom, 8)
                .animation(.easeInOut(duration: 0.18), value: liveStatus?.text)
            }
        }
        .sheet(isPresented: $showHomeTips) {
            HomeTipsSheet(wakeName: CharacterPack.resolveCharacterName())
                .presentationDetents([.medium, .large])
                .presentationDragIndicator(.visible)
        }
        .onAppear {
            HostedServiceConfig.applyBYOKDefaults()
            refreshProviderKey()
            connectLiveConversation()

            // Tests and screenshot previews never prompt for, or use, the microphone
            // and speech recognition.
            if !ScowldTestEnvironment.isRunningTests, ScowldTestEnvironment.previewTab == nil {
                Task {
                    let granted = await VoicePermissions.request()
                    microphoneGranted = granted.microphone
                    speechRecognitionGranted = granted.speechRecognition
                    updateHandsFreeWakeListener()
                }
            }

            updateHandsFreeWakeListener()
        }
        .onDisappear {
            stopActiveConversation()
        }
        .onChange(of: isActive) {
            if isActive {
                refreshProviderKey()
                updateHandsFreeWakeListener()
            } else {
                stopActiveConversation()
            }
        }
        .onChange(of: live.ranOutOfMinutes) {
            // Out of minutes mid-conversation: offer more right away.
            if live.ranOutOfMinutes {
                live.ranOutOfMinutes = false
                openPremium(premium.isSubscribed ? .minutes : .paywall)
            }
        }
        .onChange(of: supportsCamera) {
            if !supportsCamera { cameraOn = false }
            updateCamera()
        }
        .onChange(of: live.isActive) {
            if !live.isActive, live.mode == .premium {
                Task { await premium.refreshBalance() }
            }
            updateHandsFreeWakeListener()
            updateCamera()
        }
        .onReceive(NotificationCenter.default.publisher(for: .scowldSettingsChanged)) { _ in
            live.endIfCharacterChanged()
            refreshProviderKey()
            updateHandsFreeWakeListener()
        }
        .onChange(of: handsFreeModeEnabled) {
            updateHandsFreeWakeListener()
        }
        .onChange(of: scenePhase) {
            switch scenePhase {
            case .active:
                if isActive {
                    updateHandsFreeWakeListener()
                }
            case .inactive:
                break
            case .background:
                stopActiveConversation()
            @unknown default:
                break
            }
        }
    }

    // MARK: - Composer

    /// Starts and ends a live voice conversation.
    private var liveButton: some View {
        Button {
            toggleLiveConversation()
        } label: {
            ZStack {
                if live.phase == .live && !reduceMotion {
                    // A slow pulse while the conversation is open: red while
                    // listening, blue during a reply.
                    Circle()
                        .fill((live.isAssistantSpeaking ? Color.scowldBlue : Color.red).opacity(0.3))
                        .phaseAnimator([false, true]) { halo, expanded in
                            halo
                                .scaleEffect(expanded ? 1.22 : 0.9)
                                .opacity(expanded ? 0.25 : 0.9)
                        } animation: { _ in
                            .easeInOut(duration: 1.1)
                        }
                        .allowsHitTesting(false)
                }
                if live.phase == .connecting {
                    ProgressView()
                        .tint(.scowldBlue)
                } else {
                    Image(systemName: live.isActive ? "stop.circle.fill" : "mic.circle.fill")
                        .font(.system(size: 50, weight: .semibold))
                        .foregroundStyle(live.isActive ? Color.red.opacity(0.9) : Color.scowldBlue)
                }
            }
            .frame(width: 60, height: 60)
        }
        .buttonStyle(.plain)
        .accessibilityLabel(live.isActive ? "End live conversation" : "Start live conversation")
        .accessibilityIdentifier("chat.live")
        .accessibilityHint("Talk out loud. Speak anytime to interrupt.")
    }

    private var cameraProvider: AIProvider {
        live.isActive ? live.provider : liveMode.provider(ownKey: selectedProvider)
    }

    private var cameraUnavailableMessage: String {
        String.localizedStringWithFormat(NSLocalizedString("%@ can't see the camera.", comment: "Audio-only provider"), cameraProvider.displayName)
    }

    private var supportsCamera: Bool { cameraProvider.cameraSupport != .unsupported }

    private var composerBar: some View {
        HStack(spacing: 7) {
            Button {
                toggleCamera()
            } label: {
                Image(systemName: supportsCamera && cameraOn ? "eye.fill" : "eye.slash")
                    .font(.system(size: 24, weight: .semibold))
                    .frame(width: 44, height: 48)
                    .foregroundStyle(supportsCamera && cameraOn ? .scowldBlue : .secondary)
            }
            .buttonStyle(.plain)
            .disabled(!supportsCamera)
            .accessibilityLabel(!supportsCamera ? cameraUnavailableMessage : cameraOn ? "Turn off camera vision" : "Turn on camera vision")
            .accessibilityIdentifier("chat.camera")

            Spacer(minLength: 12)

            liveButton

            Spacer(minLength: 12)

            handsFreeButton
        }
        .padding(.horizontal, 22)
        .padding(.vertical, 4)
        .frame(maxWidth: .infinity)
        .scowldComposerGlass()
    }

    private var handsFreeButton: some View {
        Button {
            toggleHandsFreeMode()
        } label: {
            Image(systemName: "dot.radiowaves.left.and.right")
                .font(.system(size: 23, weight: .semibold))
                .frame(width: 44, height: 48)
                .foregroundStyle(handsFreeIconColor)
        }
        .buttonStyle(.plain)
        .accessibilityLabel(handsFreeModeEnabled ? "Turn off hands-free mode" : "Turn on hands-free mode")
        .accessibilityIdentifier("chat.handsFree")
        .accessibilityHint("Listens for \"hey \(CharacterPack.resolveCharacterName())\".")
    }

    private var handsFreeIconColor: Color {
        guard handsFreeModeEnabled else { return .secondary }
        return handsFreeWakeListener.isRunning ? .scowldBlue : .white.opacity(0.74)
    }

    // MARK: - Live status

    private enum StatusAction: Equatable {
        case settings
        case premium(PremiumSheet)
    }

    private struct LiveStatus: Equatable {
        let icon: String
        let text: String
        let isError: Bool
        let isBusy: Bool
        var action: StatusAction?
    }

    /// What a Premium user needs before talking: a plan, or more minutes.
    private var premiumNeed: (text: String, sheet: PremiumSheet)? {
        guard liveMode == .premium, !premium.canTalk else { return nil }
        let name = CharacterPack.resolveCharacterName()
        if premium.isSubscribed || premium.balance?.plan != nil {
            return (NSLocalizedString("You're out of minutes. Get more to keep talking.", comment: "Premium minutes ran out"), .minutes)
        }
        return (String.localizedStringWithFormat(NSLocalizedString("Start Scowld Premium to talk to %@.", comment: "Premium needed"), name), .paywall)
    }

    private var liveStatus: LiveStatus? {
        let name = CharacterPack.resolveCharacterName()
        let missingKey = String.localizedStringWithFormat(
            NSLocalizedString("Add your %@ API key in Settings to talk to %@.", comment: "Missing provider key"),
            HostedServiceConfig.selectedProvider().shortName,
            name
        )
        if let error = live.errorMessage {
            return LiveStatus(icon: "exclamationmark.triangle.fill", text: error, isError: true, isBusy: false, action: error == missingKey ? .settings : nil)
        }
        switch live.phase {
        case .idle:
            if liveMode == .premium {
                guard let need = premiumNeed else { return nil }
                return LiveStatus(icon: "sparkles", text: need.text, isError: false, isBusy: false, action: .premium(need.sheet))
            }
            if liveMode == .onDevice {
                if LocalEngine.selected == .friend {
                    return LocalFriendSetup.shared.ready ? nil : LiveStatus(icon: "arrow.down.circle", text: "Set up Scowld Local in Settings", isError: false, isBusy: false, action: .settings)
                }
                return LFMDownload.shared.installed ? nil : LiveStatus(icon: "arrow.down.circle", text: NSLocalizedString("Download LFM3 in Settings", comment: "Missing local model"), isError: false, isBusy: false, action: .settings)
            }
            // Until a key is saved, say so up front and link to Settings.
            guard !hasProviderKey else { return nil }
            return LiveStatus(icon: "key.fill", text: missingKey, isError: false, isBusy: false, action: .settings)
        case .connecting:
            return LiveStatus(
                icon: "antenna.radiowaves.left.and.right",
                text: String.localizedStringWithFormat(NSLocalizedString("Connecting to %@...", comment: "Live status"), live.connectionName),
                isError: false,
                isBusy: true
            )
        case .live where live.isAssistantSpeaking:
            let format = NSLocalizedString("%@ is talking. Speak to interrupt.", comment: "Live status")
            return LiveStatus(icon: "waveform", text: String.localizedStringWithFormat(format, name), isError: false, isBusy: false)
        case .live:
            return LiveStatus(icon: "mic.fill", text: NSLocalizedString("Listening...", comment: "Live status"), isError: false, isBusy: false)
        }
    }

    @ViewBuilder
    private var statusPill: some View {
        if let status = liveStatus {
            if let action = status.action {
                Button {
                    InteractionFeedback.tap()
                    switch action {
                    case .settings: openSettings()
                    case .premium(let sheet): openPremium(sheet)
                    }
                } label: {
                    statusPillContent(status)
                }
                .buttonStyle(.plain)
                .accessibilityHint(action == .settings ? "Opens Settings." : "Shows Scowld Premium.")
                .accessibilityIdentifier("chat.status")
            } else {
                statusPillContent(status)
                    .accessibilityIdentifier("chat.status")
            }
        }
    }

    private func statusPillContent(_ status: LiveStatus) -> some View {
        HStack(spacing: 8) {
            if status.isBusy {
                ProgressView()
                    .controlSize(.small)
                    .tint(.white)
            } else {
                Image(systemName: status.icon)
                    .font(.system(size: 14, weight: .semibold))
                    .symbolEffect(.variableColor.iterative, isActive: status.icon == "waveform" || status.icon == "mic.fill")
                    .accessibilityHidden(true)
            }
            Text(status.text)
                .font(.footnote.weight(.semibold))
                .lineLimit(3)
                .multilineTextAlignment(.leading)
            if status.action != nil {
                Image(systemName: "chevron.right")
                    .font(.caption.weight(.bold))
                    .opacity(0.7)
                    .accessibilityHidden(true)
            }
        }
        .foregroundStyle(status.isError ? Color.red.opacity(0.95) : Color.white.opacity(0.92))
        .padding(.horizontal, 14)
        .padding(.vertical, 8)
        .background(.black.opacity(0.55), in: Capsule())
        .contentShape(Capsule())
        .accessibilityElement(children: .combine)
        .transition(.opacity)
    }

    // MARK: - Actions

    private var canListenForHandsFreeWake: Bool {
        isActive &&
            scenePhase == .active &&
            handsFreeModeEnabled &&
            microphoneGranted &&
            speechRecognitionGranted &&
            !live.isActive
    }

    private func refreshProviderKey() {
        let provider = HostedServiceConfig.selectedProvider()
        selectedProvider = provider
        liveMode = HostedServiceConfig.liveMode()
        hasProviderKey = liveMode != .ownKey || KeychainManager.exists(key: provider.keychainKey)
        if !supportsCamera { cameraOn = false; camera.stop() }
    }

    private func connectLiveConversation() {
        live.tellCompanion = { [companion] event in
            companion.tell(event)
        }
        live.captureCameraFrame = { [camera] in
            camera.latestJPEG()
        }
        live.isCameraOn = {
            UserDefaults.standard.bool(forKey: "camera_enabled")
        }
        live.onEnded = {
            updateHandsFreeWakeListener()
        }
    }

    private func toggleLiveConversation() {
        if live.isActive {
            live.end()
            InteractionFeedback.liveEnd()
            return
        }
        // Premium without a plan or minutes left: offer them instead of connecting.
        if let need = premiumNeed {
            InteractionFeedback.tap()
            openPremium(need.sheet)
            return
        }
        guard !ScowldTestEnvironment.isRunningTests else { return }
        guard !VoicePermissions.microphoneDenied else {
            live.end(error: microphoneDeniedMessage)
            return
        }
        // The live conversation needs the microphone the wake listener holds.
        handsFreeWakeListener.stop(waitUntilStopped: true)
        InteractionFeedback.liveStart()
        if VoicePermissions.microphoneGranted {
            live.start()
        } else {
            Task {
                let granted = await VoicePermissions.request()
                microphoneGranted = granted.microphone
                speechRecognitionGranted = granted.speechRecognition
                if granted.microphone {
                    live.start()
                } else {
                    live.end(error: microphoneDeniedMessage)
                }
            }
        }
    }

    private var microphoneDeniedMessage: String {
        String.localizedStringWithFormat(
            NSLocalizedString("Allow microphone access in iPhone Settings to talk with %@.", comment: "Microphone denied"),
            CharacterPack.resolveCharacterName()
        )
    }

    private func toggleCamera() {
        guard supportsCamera else { return }
        if !cameraOn, LiveCamera.isDenied {
            live.end(error: String.localizedStringWithFormat(
                NSLocalizedString("Allow camera access in iPhone Settings so %@ can see.", comment: "Camera denied"),
                CharacterPack.resolveCharacterName()
            ))
            return
        }
        cameraOn.toggle()
        InteractionFeedback.camera(isOn: cameraOn)
        if cameraOn, !LiveCamera.isAuthorized, !ScowldTestEnvironment.isRunningTests {
            Task {
                if await LiveCamera.requestAccess() {
                    updateCamera()
                } else {
                    cameraOn = false
                }
            }
        }
        updateCamera()
    }

    /// The camera runs only while the eye is on during a conversation.
    private func updateCamera() {
        guard !ScowldTestEnvironment.isRunningTests else { return }
        if supportsCamera && cameraOn && live.isActive && isActive {
            camera.start()
        } else {
            camera.stop()
        }
    }

    private func toggleHandsFreeMode() {
        handsFreeModeEnabled.toggle()
        InteractionFeedback.tap()
        updateHandsFreeWakeListener()
    }

    private func updateHandsFreeWakeListener() {
        guard canListenForHandsFreeWake else {
            handsFreeWakeListener.stop()
            return
        }

        handsFreeWakeListener.start(wakeName: CharacterPack.resolveCharacterName()) {
            handleHandsFreeWake()
        }
    }

    private func handleHandsFreeWake() {
        handsFreeWakeListener.stop()
        guard handsFreeModeEnabled, !live.isActive, microphoneGranted, premiumNeed == nil else {
            updateHandsFreeWakeListener()
            return
        }

        InteractionFeedback.liveStart()
        live.start()
    }

    private func stopActiveConversation() {
        handsFreeWakeListener.stop()
        live.end()
        camera.stop()
    }
}

private struct HomeTipsSheet: View {
    let wakeName: String
    @Environment(\.dismiss) private var dismiss

    private var wakeText: String {
        // "Bella" always wakes the app, whoever is on screen.
        if wakeName.caseInsensitiveCompare("Bella") == .orderedSame {
            return NSLocalizedString("Say \"Bella\" or \"hey Bella\". If you set a custom name, say that name or \"hey\" plus it.", comment: "Hands-free tip")
        }

        return String.localizedStringWithFormat(
            NSLocalizedString("Say \"%1$@\" or \"hey %1$@\" while hands-free is on. \"Bella\" still works too.", comment: "Hands-free tip, character"),
            wakeName
        )
    }

    var body: some View {
        NavigationStack {
            List {
                Section {
                    tipRow(icon: "dot.radiowaves.left.and.right", title: "Hands-free wake", text: wakeText)
                    tipRow(icon: "mic.circle.fill", title: "Live voice", text: NSLocalizedString("Starts a live conversation. Talk naturally and speak anytime to interrupt. Tap stop to end it.", comment: "Live voice tip"))
                    tipRow(icon: "eye.fill", title: "Eye", text: NSLocalizedString("Lets your companion see through the front camera during a conversation. Works with Gemini and OpenAI. It's off until you turn it on.", comment: "Camera tip"))
                }

                Section {
                    Text("Hands-free only listens when the app is open, idle, and the hands-free icon is enabled. A live conversation ends by itself after 90 seconds of silence.")
                        .font(.footnote)
                        .foregroundStyle(.secondary)
                }
            }
            .navigationTitle("Home Tips")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) {
                    Button("Done") {
                        dismiss()
                    }
                }
            }
        }
    }

    private func tipRow(icon: String, title: LocalizedStringKey, text: String) -> some View {
        HStack(alignment: .top, spacing: 12) {
            Image(systemName: icon)
                .font(.system(size: 20, weight: .semibold))
                .foregroundStyle(.scowldBlue)
                .frame(width: 28, height: 28)

            VStack(alignment: .leading, spacing: 3) {
                Text(title)
                    .font(.subheadline.weight(.semibold))
                Text(text)
                    .font(.footnote)
                    .foregroundStyle(.secondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
        .padding(.vertical, 3)
    }
}

private extension View {
    @ViewBuilder
    func scowldComposerGlass() -> some View {
        if #available(iOS 26.0, *) {
            self.glassEffect(.regular.interactive(), in: Capsule())
        } else {
            self
                .background(.ultraThinMaterial, in: Capsule())
                .overlay(
                    Capsule()
                        .strokeBorder(.white.opacity(0.14), lineWidth: 0.5)
                )
        }
    }
}

// MARK: - Notification for Settings Changes

extension Notification.Name {
    static let scowldSettingsChanged = Notification.Name("scowldSettingsChanged")
}
