import SwiftUI
import UIKit

// MARK: - Settings View

struct SettingsView: View {
    @Environment(\.dismiss) private var dismiss
    @Environment(\.openURL) private var openURL
    @State private var selectedLanguageID = HostedServiceConfig.deviceLanguageID
    @AppStorage(LiveConversation.interruptionKey) private var allowsInterruption = true
    @State private var showAICaption = false
    @State private var isLoadingSettings = false
    @State private var selectedAIProviderID = AIProvider.gemini.rawValue
    @State private var selectedAIModel = AIProvider.gemini.defaultModel
    @State private var aiModelIsCustom = false
    @State private var selectedVoice = AIProvider.gemini.defaultVoice
    @State private var aiAPIKey = ""
    @State private var hasSavedAIAPIKey = false
    @State private var aiSettingsMessage: String?
    @AppStorage(GPTLiveWire.delegationKey) private var delegatesReasoning = false
    @AppStorage(GeminiLiveWire.thinkingKey) private var geminiThinks = false
    @AppStorage(QwenWire.workspaceKey) private var qwenWorkspace = ""
    @State private var fetchedModels: [String] = []
    @State private var voicePreviewer = VoicePreviewer()
    @AppStorage(LiveCamera.enabledKey) private var cameraOn = false
    @State private var cameraDenied = false
    @State private var liveMode: LiveMode = .onDevice
    @State private var premiumVoice = AIProvider.gemini.defaultVoice
    @Environment(PremiumModel.self) private var premium
    // MARK: - Secret visibility
    @State private var revealAIKey = false

    // MARK: - Character Settings
    @State private var hasCharacterChanges = false
    @State private var characterName: String = ""
    @State private var selectedAvatar = CharacterPack.selected.id
    @State private var systemPrompt: String = ""
    @State private var savedCharacterName: String = ""
    @State private var savedSystemPrompt: String = ""

    var showsDismissControls = true
    var openPremium: (PremiumSheet) -> Void = { _ in }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 18) {
                    settingsSection(
                        "Conversation",
                        icon: "bubble.left.and.bubble.right",
                        footer: liveMode == .onDevice ? nil : "Choose the language of the replies. Captions show each reply as it's spoken."
                    ) {
                        // Premium has its own list, with what each language still needs.
                        if liveMode != .onDevice {
                            menuRow("Language", value: selectedLanguageName, identifier: "settings.language") {
                                Picker("Language", selection: shownLanguageID) {
                                    Text(namingThisDevice(String(localized: "iPhone Language")))
                                        .tag(HostedServiceConfig.deviceLanguageID)
                                    ForEach(ScowldLanguageLibrary.options(for: speakingProvider)) { language in
                                        Text(LocalizedStringKey(language.name)).tag(language.code)
                                    }
                                }
                            }
                            .onChange(of: selectedLanguageID) {
                                guard !isLoadingSettings else { return }
                                saveLanguageSettings()
                            }

                            if let selectedLanguageDescription {
                                settingsInfoRow(
                                    title: selectedLanguageDescription,
                                    systemImage: "globe"
                                )
                            }
                        }

                        settingRow {
                            Toggle("Show AI captions", isOn: $showAICaption)
                                .tint(.scowldBlue)
                                .accessibilityIdentifier("settings.captions")
                                .onChange(of: showAICaption) {
                                    guard !isLoadingSettings else { return }
                                    saveDisplaySettings()
                                }
                        }
                        settingRow {
                            Toggle("Interrupt replies by speaking", isOn: $allowsInterruption)
                                .tint(.scowldBlue)
                                .accessibilityIdentifier("settings.voiceInterruption")
                        }
                    }

                    aiProviderSection

                    settingsSection(
                        "Character",
                        icon: "person.fill",
                        footer: "Avatar saves immediately. Use Save Character after changing the custom name or system prompt."
                    ) {
                        menuRow("Avatar", value: character.name, identifier: "settings.avatar") {
                            // A picker's choices have one line; a toggle's second text goes below the first.
                            ForEach(CharacterPack.defaultPacks) { pack in
                                Toggle(isOn: Binding { selectedAvatar == pack.id } set: { _ in selectedAvatar = pack.id }) {
                                    Text(verbatim: pack.name)
                                    Text(verbatim: pack.localizedTagline)
                                }
                            }
                        }
                        .onChange(of: selectedAvatar) {
                            guard !isLoadingSettings else { return }
                            saveAvatarSettings()
                        }

                        settingRow {
                            Text("Name")
                                .layoutPriority(1)
                            HStack(spacing: 8) {
                                TextField("Name", text: $characterName, prompt: Text(verbatim: character.name))
                                    .multilineTextAlignment(.trailing)
                                    .autocorrectionDisabled()
                                    .accessibilityIdentifier("settings.character.name")
                                    .onChange(of: characterName) { markCharacterChanged() }

                                if !characterName.isEmpty {
                                    Button {
                                        characterName = ""
                                    } label: {
                                        Image(systemName: "xmark.circle.fill")
                                            .foregroundStyle(.secondary)
                                    }
                                    .buttonStyle(.plain)
                                    .accessibilityLabel("Clear custom name")
                                }
                            }
                        }

                        settingRow {
                            VStack(alignment: .leading, spacing: 8) {
                                Text("System Prompt")
                                    .font(.caption)
                                    .foregroundStyle(.secondary)
                                ZStack(alignment: .topLeading) {
                                    if systemPrompt.isEmpty {
                                        Text(verbatim: character.personality)
                                            .font(.body)
                                            .foregroundStyle(.secondary)
                                            .padding(.horizontal, 5)
                                            .padding(.vertical, 8)
                                            .allowsHitTesting(false)
                                    }
                                    TextEditor(text: $systemPrompt)
                                        .frame(minHeight: 112)
                                        .font(.body)
                                        .scrollContentBackground(.hidden)
                                        .onChange(of: systemPrompt) { markCharacterChanged() }
                                }
                                .background(.black.opacity(0.2), in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                            }
                        }

                        HStack(spacing: 12) {
                            Button {
                                clearCharacterDefaults()
                            } label: {
                                Label("Clear", systemImage: "arrow.counterclockwise")
                                    .font(.body.weight(.medium))
                                    .foregroundStyle(canClearCharacter ? Color.red : Color.secondary)
                            }
                            .buttonStyle(.plain)
                            .disabled(!canClearCharacter)
                            .accessibilityLabel("Clear custom name and system prompt")

                            Spacer()

                            Button {
                                saveCharacterSettings()
                            } label: {
                                Label("Save Character", systemImage: "checkmark.circle.fill")
                                    .font(.body.weight(.medium))
                                    .foregroundStyle(hasCharacterChanges ? Color.scowldBlue : Color.secondary)
                            }
                            .buttonStyle(.plain)
                            .disabled(!hasCharacterChanges)
                        }
                        .padding(.horizontal, 14)
                        .padding(.vertical, 12)
                    }

                }
                .padding(20)
                .padding(.bottom, 96)
            }
            .background(Color.black.ignoresSafeArea())
            .navigationTitle("Settings")
            .navigationBarTitleDisplayMode(.inline)
            .background(KeyboardDismissInstaller())
            .toolbar {
                if showsDismissControls {
                    ToolbarItem(placement: .topBarLeading) {
                        Button("Cancel") {
                            dismiss()
                        }
                    }
                }
            }
        }
        .onAppear { loadSettings() }
        .onDisappear { voicePreviewer.stop() }
        .onReceive(NotificationCenter.default.publisher(for: .scowldSettingsChanged)) { _ in
            // The paywall can switch to the user's own key.
            liveMode = HostedServiceConfig.liveMode()
        }
    }

    private var connectionFooter: LocalizedStringKey {
        switch liveMode {
        case .onDevice: "\(namingThisDevice(String(localized: "What you say stays on this iPhone.")))"
        case .ownKey: "Scowld streams your voice to the provider you choose and plays the reply back. Your API key stays in the iOS Keychain and is sent only to that provider."
        case .premium: "Online minutes relay your conversation to Google Gemini Live with Scowld's own key. Nothing is stored on the way. They're no longer sold, but yours still work."
        }
    }

    private var aiProviderSection: some View {
        settingsSection(
            "Live Voice",
            icon: "waveform.and.mic",
            footer: connectionFooter
        ) {
            settingRow {
                VStack(spacing: 8) {
                    ForEach(LiveMode.offered, id: \.self) { mode in
                        VoiceConnectionChoice(mode: mode, selected: mode == liveMode) { liveMode = mode }
                            .accessibilityIdentifier("settings.ai.mode." + mode.rawValue)
                    }
                    if !LocalFriendSetup.supported { PremiumRequirement() }
                }
            }
            .onChange(of: liveMode) {
                guard !isLoadingSettings else { return }
                voicePreviewer.stop()
                UserDefaults.standard.set(liveMode.rawValue, forKey: HostedServiceConfig.liveModeDefaultsKey)
                NotificationCenter.default.post(name: .scowldSettingsChanged, object: nil)
            }

            if liveMode == .premium {
                onlineRows
            } else if liveMode == .onDevice {
                premiumRows
            } else {
                ownKeyRows
            }
        }
    }

    // MARK: Camera

    /// Off until it's turned on here. The camera itself runs only during a conversation.
    private var cameraRow: some View {
        Group {
            settingRow {
                Toggle(isOn: $cameraOn) {
                    VStack(alignment: .leading, spacing: 3) {
                        Text("Show things on camera")
                        Text("Turn on the camera and talk about what it sees.")
                            .font(.caption)
                            .foregroundStyle(.secondary)
                    }
                }
                .tint(.scowldBlue)
                .accessibilityIdentifier("settings.camera")
            }
            .onChange(of: cameraOn) {
                guard cameraOn else { return }
                cameraDenied = LiveCamera.isDenied
                if cameraDenied {
                    cameraOn = false
                } else if !LiveCamera.isAuthorized, !ScowldTestEnvironment.isRunningTests {
                    Task {
                        cameraDenied = await !LiveCamera.requestAccess()
                        if cameraDenied { cameraOn = false }
                    }
                }
            }
            if cameraDenied {
                settingsInfoRow(
                    title: String.localizedStringWithFormat(
                        NSLocalizedString("Allow camera access in iPhone Settings so %@ can see.", comment: "Camera denied"),
                        CharacterPack.resolveCharacterName()
                    ),
                    systemImage: "eye.slash", color: .red
                )
            }
        }
    }

    // MARK: Premium

    @ViewBuilder
    private var premiumRows: some View {
        if premium.isSubscribed {
            settingRow {
                Image(systemName: "infinity")
                    .font(.headline)
                    .foregroundStyle(Color.scowldBlue)
                    .frame(width: 34, height: 34)
                    .background(.white.opacity(0.08), in: Circle())
                VStack(alignment: .leading, spacing: 3) {
                    Text(premiumPlanTitle).font(.body.weight(.medium))
                    Text(premium.hasLifetime ? LocalizedStringKey("Unlimited talking, yours to keep") : LocalizedStringKey("Unlimited talking"))
                        .font(.caption).foregroundStyle(.secondary)
                }
                .accessibilityElement(children: .combine)
                .accessibilityIdentifier("settings.premium.status")
            }
            LocalFriendRows { openPremium(.setup) }
            if premium.isUnlockedForTesting {
                settingsActionRow(title: "Test version: lock Premium again", systemImage: "lock.fill") {
                    premium.unlockForTesting(false)
                }
            }
            if premium.paysTwice {
                settingsInfoRow(
                    title: NSLocalizedString("You have Lifetime. Cancel your subscription below so you don't pay for both.", comment: "Lifetime with a running subscription"),
                    systemImage: "exclamationmark.triangle.fill", color: .orange
                )
            }
            if !premium.hasLifetime {
                settingsActionRow(
                    title: NSLocalizedString("Get Lifetime", comment: "Settings row"),
                    subtitle: NSLocalizedString("Pay once, no subscription", comment: "Lifetime detail"),
                    systemImage: "sparkles",
                    tint: .scowldBlue
                ) {
                    openPremium(.paywall)
                }
                .accessibilityIdentifier("settings.premium.lifetime")
            }
            if !premium.isUnlockedForTesting, !premium.hasLifetime || premium.access.renews {
                settingsActionRow(
                    title: NSLocalizedString("Manage Subscription", comment: "Settings row"),
                    subtitle: NSLocalizedString("Change or cancel your plan", comment: "Settings row subtitle"),
                    systemImage: "creditcard.fill"
                ) {
                    Task { await premium.manageSubscription() }
                }
            }
        } else {
            settingsActionRow(
                title: NSLocalizedString("See Premium Plans", comment: "Settings row"),
                subtitle: NSLocalizedString("Talk as long as you like", comment: "Settings row subtitle"),
                systemImage: "sparkles",
                tint: .scowldBlue
            ) {
                openPremium(.paywall)
            }
            .accessibilityIdentifier("settings.premium.plans")
        }

        settingsActionRow(
            title: NSLocalizedString("Restore Purchases", comment: "Settings row"),
            systemImage: "arrow.clockwise",
            isDisabled: premium.isBusy
        ) {
            Task { await premium.restore() }
        }
        .accessibilityIdentifier("settings.premium.restore")
    }

    private var premiumPlanTitle: String {
        switch premium.activePlan {
        case .yearly: NSLocalizedString("Yearly plan", comment: "Premium plan name")
        case .monthly: NSLocalizedString("Monthly plan", comment: "Premium plan name")
        case .lifetime: NSLocalizedString("Lifetime", comment: "Premium plan name")
        case nil: NSLocalizedString("Scowld Premium", comment: "Product name")
        }
    }

    // MARK: Online minutes

    /// Minutes sold up to 2.2.0. There's nothing left to buy here.
    @ViewBuilder
    private var onlineRows: some View {
        settingRow {
            VStack(alignment: .leading, spacing: 3) {
                Text(onlineMinutesText)
                    .font(.body.weight(.medium))
                if let renews = premium.balance?.planRenewsAt, premium.balance?.plan != nil {
                    Text(String.localizedStringWithFormat(
                        NSLocalizedString("more on %@", comment: "When plan minutes renew"),
                        renews.formatted(date: .abbreviated, time: .omitted)
                    ))
                    .font(.caption)
                    .foregroundStyle(.secondary)
                }
            }
            .accessibilityElement(children: .combine)
            .accessibilityIdentifier("settings.online.status")
            Spacer(minLength: 0)
        }

        settingRow {
            Text("Voice")
                .layoutPriority(1)
            Spacer(minLength: 8)
            choiceMenu("Voice", value: premiumVoiceTitle, identifier: "settings.premium.voice") {
                Picker("Voice", selection: $premiumVoice) {
                    ForEach(AIProvider.gemini.voices) { voice in
                        Text(Self.voiceTitle(voice)).tag(voice.id)
                    }
                }
            }
            premiumPreviewButton
        }
        .onChange(of: premiumVoice) {
            voicePreviewer.stop()
            guard !isLoadingSettings else { return }
            UserDefaults.standard.set(premiumVoice, forKey: AIProvider.gemini.voiceDefaultsKey)
            NotificationCenter.default.post(name: .scowldSettingsChanged, object: nil)
        }

        if case .failed(let message) = voicePreviewer.state {
            settingsInfoRow(title: message, systemImage: "exclamationmark.triangle.fill", color: .red)
        }
    }

    private var onlineMinutesText: String {
        guard let balance = premium.balance else { return NSLocalizedString("Online Minutes", comment: "Minutes bought earlier") }
        return String.localizedStringWithFormat(NSLocalizedString("Minutes left: %d", comment: "Premium minutes left"), balance.minutesLeft)
    }

    private var premiumVoiceTitle: String {
        AIProvider.gemini.voices.first { $0.id == premiumVoice }.map(Self.voiceTitle) ?? premiumVoice
    }

    /// Plays the voice through Premium, which uses a few seconds of the user's minutes.
    private var premiumPreviewButton: some View {
        let isBusy = voicePreviewer.voice == premiumVoice &&
            (voicePreviewer.state == .loading || voicePreviewer.state == .playing)
        let canPlay = premium.canTalkOnline
        return Button {
            if isBusy {
                voicePreviewer.stop()
            } else {
                Task { await previewPremiumVoice() }
            }
        } label: {
            ZStack {
                if voicePreviewer.state == .loading && voicePreviewer.voice == premiumVoice {
                    ProgressView()
                } else {
                    Image(systemName: isBusy ? "stop.circle.fill" : "play.circle.fill")
                        .font(.system(size: 26, weight: .semibold))
                        .foregroundStyle(canPlay ? Color.scowldBlue : Color.secondary)
                }
            }
            .frame(width: 34, height: 34)
        }
        .buttonStyle(.plain)
        .disabled(!canPlay)
        .accessibilityLabel(isBusy ? "Stop voice preview" : "Play voice preview")
        .accessibilityHint("Plays a short line in this voice using a few seconds of your Premium minutes.")
        .accessibilityIdentifier("settings.premium.voicePreview")
    }

    private func previewPremiumVoice() async {
        guard !ScowldTestEnvironment.isRunningTests, let userID = await premium.premiumUserID() else { return }
        voicePreviewer.play(
            provider: .gemini,
            model: AIProvider.gemini.defaultModel,
            voice: premiumVoice,
            apiKey: userID,
            name: CharacterPack.resolveCharacterName(),
            wire: ScowldPremiumWire()
        )
    }

    // MARK: Own key

    @ViewBuilder
    private var ownKeyRows: some View {
        menuRow("Provider", value: selectedAIProvider.displayName, identifier: "settings.ai.provider") {
            Picker("Provider", selection: $selectedAIProviderID) {
                ForEach(AIProvider.allCases.filter { $0 != .local }, id: \.rawValue) { provider in
                    Text(provider.displayName).tag(provider.rawValue)
                }
            }
        }
        .onChange(of: selectedAIProviderID) {
            guard !isLoadingSettings else { return }
            loadAIProviderSettings()
        }

        modelSelectionRows(
            models: LiveModelCatalog.merged(builtIn: selectedAIProvider.availableModels, fetched: fetchedModels),
            selection: $selectedAIModel,
            isCustom: $aiModelIsCustom,
            identifier: "settings.ai"
        )

        settingRow {
            Text("Voice")
                .layoutPriority(1)
            Spacer(minLength: 8)
            choiceMenu("Voice", value: selectedVoiceTitle, identifier: "settings.ai.voice") {
                Picker("Voice", selection: $selectedVoice) {
                    ForEach(selectedAIProvider.voices) { voice in
                        Text(Self.voiceTitle(voice)).tag(voice.id)
                    }
                }
            }
            voicePreviewButton
        }
        .onChange(of: selectedVoice) {
            voicePreviewer.stop()
        }

        if case .failed(let message) = voicePreviewer.state {
            settingsInfoRow(title: message, systemImage: "exclamationmark.triangle.fill", color: .red)
        }

        if selectedAIProvider == .gemini, GeminiLiveWire.canThink(model: selectedAIModel) {
            settingRow {
                Toggle(isOn: $geminiThinks) {
                    VStack(alignment: .leading, spacing: 3) {
                        Text("Think longer about harder questions")
                        Text("Those answers take longer, and Google may charge for the extra thinking.")
                            .font(.caption)
                            .foregroundStyle(.secondary)
                    }
                }
                .tint(.scowldBlue)
                .accessibilityIdentifier("settings.ai.geminiThinking")
            }
        }
        if selectedAIProvider == .elevenlabs {
            settingsInfoRow(title: ElevenRealtimeWire.paidPlanNote, systemImage: "creditcard")
        }
        if selectedAIProvider == .qwen {
            TextField("Model Studio Workspace ID (Singapore)", text: $qwenWorkspace)
                .textInputAutocapitalization(.never)
                .autocorrectionDisabled()
        }
        if selectedAIProvider == .nova {
            Text("Use temporary AWS credentials JSON for Bedrock in us-east-1 (AccessKeyId, SecretAccessKey, SessionToken).")
                .font(.footnote)
        }
        if selectedAIProvider == .openaiLive {
            Toggle("Use a separately billed reasoning model", isOn: $delegatesReasoning)
            Text("GPT-Live can delegate harder questions to an OpenAI reasoning model. Your provider bills that usage separately.")
                .font(.footnote)
        }
        settingRow {
            apiKeyField(placeholder: aiAPIKeyPlaceholder, text: $aiAPIKey, isRevealed: $revealAIKey, identifier: "settings.ai.apiKey")
        }

        settingsActionRow(
            title: String.localizedStringWithFormat(
                NSLocalizedString("Get your %@ API key", comment: "Link to the provider's API key page"),
                selectedAIProvider.shortName
            ),
            subtitle: selectedAIProvider.keyHost,
            systemImage: "key.fill"
        ) {
            openURL(selectedAIProvider.keyURL)
        }

        if LiveMode.ownKey.seesCamera(with: selectedAIProvider) { cameraRow }

        glassSaveRow(status: aiSettingsMessage ?? aiSaveSubtitle, identifier: "settings.ai") {
            saveAISettings()
        }
    }

    /// Plays the selected voice with the key in the field, so it can be heard before saving.
    private var voicePreviewButton: some View {
        let isBusy = voicePreviewer.voice == selectedVoice &&
            (voicePreviewer.state == .loading || voicePreviewer.state == .playing)
        let hasKey = hasSavedAIAPIKey || !aiAPIKey.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
        return Button {
            if isBusy {
                voicePreviewer.stop()
            } else {
                previewSelectedVoice()
            }
        } label: {
            ZStack {
                if voicePreviewer.state == .loading && voicePreviewer.voice == selectedVoice {
                    ProgressView()
                } else {
                    Image(systemName: isBusy ? "stop.circle.fill" : "play.circle.fill")
                        .font(.system(size: 26, weight: .semibold))
                        .foregroundStyle(hasKey ? Color.scowldBlue : Color.secondary)
                }
            }
            .frame(width: 34, height: 34)
        }
        .buttonStyle(.plain)
        .disabled(!hasKey)
        .accessibilityLabel(isBusy ? "Stop voice preview" : "Play voice preview")
        .accessibilityHint("Uses your API key to play a short line in this voice.")
        .accessibilityIdentifier("settings.ai.voicePreview")
    }

    private func previewSelectedVoice() {
        // Tests never reach a provider.
        guard !ScowldTestEnvironment.isRunningTests else { return }
        let model = selectedAIModel.trimmingCharacters(in: .whitespacesAndNewlines)
        voicePreviewer.play(
            provider: selectedAIProvider,
            model: model.isEmpty ? selectedAIProvider.defaultModel : model,
            voice: selectedVoice,
            apiKey: aiAPIKeyInUse,
            name: CharacterPack.resolveCharacterName()
        )
    }

    /// Adds the live models this key can use to the model list. Failures keep the
    /// built-in list.
    private func refreshModels() {
        let provider = selectedAIProvider
        let key = aiAPIKeyInUse
        fetchedModels = []
        guard !key.isEmpty, !ScowldTestEnvironment.isRunningTests else { return }
        Task {
            let models = (try? await LiveModelCatalog.fetch(for: provider, apiKey: key)) ?? []
            guard provider == selectedAIProvider else { return }
            fetchedModels = models
        }
    }

    /// API-key entry with an eye toggle to reveal/hide the secret.
    @ViewBuilder
    private func apiKeyField(
        placeholder: String,
        text: Binding<String>,
        isRevealed: Binding<Bool>,
        identifier: String
    ) -> some View {
        Group {
            if isRevealed.wrappedValue {
                TextField(placeholder, text: text)
            } else {
                SecureField(placeholder, text: text)
            }
        }
        .textInputAutocapitalization(.never)
        .autocorrectionDisabled()
        .frame(maxWidth: .infinity, alignment: .leading)
        .accessibilityIdentifier(identifier)

        Button {
            isRevealed.wrappedValue.toggle()
        } label: {
            Image(systemName: isRevealed.wrappedValue ? "eye.slash.fill" : "eye.fill")
                .font(.system(size: 15, weight: .medium))
                .foregroundStyle(isRevealed.wrappedValue ? .scowldBlue : .secondary)
                .frame(width: 30, height: 30)
                .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel(isRevealed.wrappedValue ? "Hide key" : "Show key")
    }

    /// Footer row: optional status text on the left, Liquid Glass Save button on the right.
    private func glassSaveRow(
        status: String?,
        identifier: String,
        isDisabled: Bool = false,
        action: @escaping () -> Void
    ) -> some View {
        HStack(spacing: 12) {
            if let status {
                Text(status)
                    .font(.caption)
                    .foregroundStyle(.secondary)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .accessibilityIdentifier("\(identifier).status")
            } else {
                Spacer(minLength: 0)
            }
            glassActionButton("Save", systemImage: "checkmark", isDisabled: isDisabled, action: action)
                .accessibilityIdentifier("\(identifier).save")
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 13)
    }

    @ViewBuilder
    private func glassActionButton(
        _ title: LocalizedStringKey,
        systemImage: String,
        isDisabled: Bool = false,
        action: @escaping () -> Void
    ) -> some View {
        if #available(iOS 26.0, *) {
            Button(action: action) {
                Label(title, systemImage: systemImage)
                    .font(.subheadline.weight(.semibold))
            }
            .buttonStyle(.glassProminent)
            .tint(.scowldBlue)
            .disabled(isDisabled)
        } else {
            Button(action: action) {
                Label(title, systemImage: systemImage)
                    .font(.subheadline.weight(.semibold))
                    .foregroundStyle(.white)
                    .padding(.horizontal, 20)
                    .padding(.vertical, 10)
                    .background(
                        Capsule().fill(
                            LinearGradient(
                                colors: [.scowldBlue, .scowldBlue.opacity(0.7)],
                                startPoint: .top,
                                endPoint: .bottom
                            )
                        )
                    )
                    .overlay(
                        Capsule().strokeBorder(.white.opacity(0.35), lineWidth: 0.8)
                    )
                    .shadow(color: .scowldBlue.opacity(0.4), radius: 8, y: 3)
            }
            .buttonStyle(.plain)
            .disabled(isDisabled)
            .opacity(isDisabled ? 0.5 : 1)
        }
    }

    private static let customModelTag = "__scowld_custom_model__"

    /// Single model row: a menu picker of preset models plus a "Custom model" option.
    /// The editable text field only appears when "Custom model" is selected, so the
    /// model name is never shown twice.
    @ViewBuilder
    private func modelSelectionRows(
        models: [String],
        selection: Binding<String>,
        isCustom: Binding<Bool>,
        identifier: String
    ) -> some View {
        menuRow(
            "Model",
            value: isCustom.wrappedValue ? NSLocalizedString("Custom model", comment: "Model picker option") : selection.wrappedValue,
            identifier: "\(identifier).model"
        ) {
            Picker("Model", selection: Binding(
                get: { isCustom.wrappedValue ? Self.customModelTag : selection.wrappedValue },
                set: { newValue in
                    if newValue == Self.customModelTag {
                        isCustom.wrappedValue = true
                    } else {
                        isCustom.wrappedValue = false
                        selection.wrappedValue = newValue
                    }
                }
            )) {
                ForEach(models, id: \.self) { model in
                    Text(model).tag(model)
                }
                Text("Custom model").tag(Self.customModelTag)
            }
        }

        if isCustom.wrappedValue {
            settingRow {
                TextField("Custom model name", text: selection)
                    .textInputAutocapitalization(.never)
                    .autocorrectionDisabled()
            }
        }
    }

    private func labeledValue(_ label: String, value: String) -> some View {
        settingRow {
            Text(label)
            Spacer()
            Text(value)
                .foregroundStyle(.secondary)
        }
    }

    private func settingsSection<Content: View>(
        _ title: LocalizedStringKey,
        icon: String,
        footer: LocalizedStringKey? = nil,
        @ViewBuilder content: () -> Content
    ) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            Label(title, systemImage: icon)
                .font(.headline)
                .foregroundStyle(.primary)

            VStack(spacing: 0) {
                content()
            }
            .background(.black.opacity(0.22), in: RoundedRectangle(cornerRadius: 18, style: .continuous))
            .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))

            if let footer {
                Text(footer)
                    .font(.caption)
                    .foregroundStyle(.secondary)
            }
        }
        .padding(16)
        .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 22, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: 22, style: .continuous)
                .strokeBorder(.white.opacity(0.08), lineWidth: 0.5)
        )
    }

    /// A titled row whose value opens a menu of choices.
    private func menuRow<Choices: View>(
        _ title: LocalizedStringKey,
        value: String,
        identifier: String,
        @ViewBuilder choices: () -> Choices
    ) -> some View {
        settingRow {
            Text(title)
                .layoutPriority(1)
            Spacer(minLength: 8)
            choiceMenu(title, value: value, identifier: identifier, choices: choices)
        }
    }

    /// The current value with a menu of choices. Unlike a menu-style picker, the
    /// value stays on one line: a long model name truncates in the middle instead
    /// of wrapping. VoiceOver reads the title and the value.
    private func choiceMenu<Choices: View>(
        _ title: LocalizedStringKey,
        value: String,
        identifier: String,
        @ViewBuilder choices: () -> Choices
    ) -> some View {
        Menu {
            choices()
        } label: {
            HStack(spacing: 5) {
                Text(value)
                    .lineLimit(1)
                    .truncationMode(.middle)
                Image(systemName: "chevron.up.chevron.down")
                    .font(.footnote.weight(.semibold))
            }
            .foregroundStyle(Color.scowldBlue)
            .contentShape(Rectangle())
        }
        .accessibilityLabel(Text(title))
        .accessibilityValue(Text(value))
        .accessibilityIdentifier(identifier)
    }

    /// Who will speak with what's chosen on this screen.
    private var speakingProvider: AIProvider { liveMode.provider(ownKey: selectedAIProvider) }

    /// The chosen language, or the phone's while this provider doesn't speak it. The choice
    /// stays saved, so it's back with a provider that does.
    private var shownLanguageID: Binding<String> {
        Binding {
            ScowldLanguageLibrary.options(for: speakingProvider).contains { $0.code == selectedLanguageID }
                ? selectedLanguageID : HostedServiceConfig.deviceLanguageID
        } set: { selectedLanguageID = $0 }
    }

    private var selectedLanguageName: String {
        guard let language = ScowldLanguageLibrary.option(for: shownLanguageID.wrappedValue) else {
            return namingThisDevice(NSLocalizedString("iPhone Language", comment: "Device language picker option"))
        }
        return NSLocalizedString(language.name, comment: "Language name")
    }

    private var character: CharacterPack {
        CharacterPack.defaultPacks.first { $0.id == selectedAvatar } ?? .selected
    }

    private static func voiceTitle(_ voice: LiveVoice) -> String {
        "\(voice.name) - \(voice.style)"
    }

    private var selectedVoiceTitle: String {
        selectedAIProvider.voices.first { $0.id == selectedVoice }.map(Self.voiceTitle) ?? selectedVoice
    }

    private func settingRow<Content: View>(@ViewBuilder content: () -> Content) -> some View {
        HStack(spacing: 12) {
            content()
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 12)
        .frame(maxWidth: .infinity, alignment: .leading)
        .overlay(alignment: .bottom) {
            settingsRowDivider
        }
    }

    private func settingsActionRow(
        title: String,
        subtitle: String? = nil,
        systemImage: String,
        tint: Color = .primary,
        isDisabled: Bool = false,
        action: @escaping () -> Void
    ) -> some View {
        Button(action: action) {
            HStack(spacing: 12) {
                Image(systemName: systemImage)
                    .font(.system(size: 16, weight: .semibold))
                    .foregroundStyle(tint)
                    .frame(width: 34, height: 34)
                    .background(.white.opacity(0.08), in: Circle())

                VStack(alignment: .leading, spacing: 3) {
                    Text(title)
                        .font(.body.weight(.medium))
                        .foregroundStyle(tint)
                    if let subtitle {
                        Text(subtitle)
                            .font(.caption)
                            .foregroundStyle(.secondary)
                    }
                }

                Spacer()

                Image(systemName: "chevron.right")
                    .font(.caption.weight(.bold))
                    .foregroundStyle(.tertiary)
            }
            .padding(.horizontal, 14)
            .padding(.vertical, 12)
            .frame(maxWidth: .infinity, alignment: .leading)
            .overlay(alignment: .bottom) {
                settingsRowDivider
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .disabled(isDisabled)
        .opacity(isDisabled ? 0.72 : 1)
    }

    private func settingsInfoRow(
        title: String,
        systemImage: String,
        color: Color = .secondary
    ) -> some View {
        HStack(spacing: 12) {
            Image(systemName: systemImage)
                .font(.system(size: 16, weight: .semibold))
                .foregroundStyle(color)
                .frame(width: 34, height: 34)
                .background(.white.opacity(0.08), in: Circle())

            Text(title)
                .font(.caption)
                .foregroundStyle(color)
                .frame(maxWidth: .infinity, alignment: .leading)
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 12)
        .overlay(alignment: .bottom) {
            settingsRowDivider
        }
    }

    private var settingsRowDivider: some View {
        Rectangle()
            .fill(.white.opacity(0.08))
            .frame(height: 0.5)
            .padding(.leading, 62)
    }

    private var selectedLanguageDescription: String? {
        switch shownLanguageID.wrappedValue {
        case HostedServiceConfig.deviceLanguageID:
            if let code = HostedServiceConfig.currentDeviceLanguageCode(for: speakingProvider),
               let language = ScowldLanguageLibrary.option(for: code) {
                return String.localizedStringWithFormat(
                    namingThisDevice(NSLocalizedString("Uses this iPhone's current language when supported: %@.", comment: "Device language mode description")),
                    NSLocalizedString(language.name, comment: "Language name")
                )
            }
            return namingThisDevice(NSLocalizedString(
                "This iPhone language isn't in the list, so replies are in the language you speak.",
                comment: "Unsupported device language description"
            ))
        default:
            return ScowldLanguageLibrary.option(for: shownLanguageID.wrappedValue).map {
                String.localizedStringWithFormat(
                    NSLocalizedString("Replies are in %@.", comment: "Selected service language description"),
                    NSLocalizedString($0.name, comment: "Language name")
                )
            }
        }
    }

    private var selectedAIProvider: AIProvider {
        AIProvider(rawValue: selectedAIProviderID) ?? .gemini
    }

    /// The key typed in the field, or else the saved one. A saved key is never
    /// shown in the field; typing replaces it on Save.
    private var aiAPIKeyInUse: String {
        let typed = aiAPIKey.trimmingCharacters(in: .whitespacesAndNewlines)
        guard typed.isEmpty else { return typed }
        return KeychainManager.load(key: selectedAIProvider.keychainKey) ?? ""
    }

    private var aiAPIKeyPlaceholder: String {
        hasSavedAIAPIKey ? "Saved API key - type to replace" : "\(selectedAIProvider.shortName) API key"
    }

    private var aiSaveSubtitle: String {
        hasSavedAIAPIKey ? "Key saved in Keychain" : "Add a key before chatting"
    }

    // MARK: - Settings Persistence

    private func loadSettings() {
        isLoadingSettings = true
        HostedServiceConfig.applyBYOKDefaults()

        let defaults = UserDefaults.standard
        selectedAIProviderID = HostedServiceConfig.selectedProvider().rawValue
        loadAIProviderSettings(resetMessage: false)
        liveMode = HostedServiceConfig.liveMode()
        selectedLanguageID = HostedServiceConfig.selectedServiceLanguageID(for: .gemini)
        let storedCharacterName = defaults.string(forKey: "character_name")?
            .trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
        characterName = storedCharacterName
        selectedAvatar = CharacterPack.selected.id
        systemPrompt = SystemPromptTemplate.customPrompt
        savedCharacterName = characterName
        savedSystemPrompt = systemPrompt
        showAICaption = defaults.bool(forKey: "show_ai_caption")

        DispatchQueue.main.asyncAfter(deadline: .now() + 0.1) {
            isLoadingSettings = false
            hasCharacterChanges = false
        }
    }

    private func loadAIProviderSettings(resetMessage: Bool = true) {
        let provider = selectedAIProvider
        selectedAIModel = HostedServiceConfig.selectedModel(for: provider)
        aiModelIsCustom = !provider.availableModels.contains(selectedAIModel)
        showVoices()
        aiAPIKey = ""
        hasSavedAIAPIKey = KeychainManager.exists(key: provider.keychainKey)
        voicePreviewer.stop()
        refreshModels()
        if resetMessage {
            aiSettingsMessage = nil
        }
    }

    /// Shows the saved voices.
    private func showVoices() {
        selectedVoice = HostedServiceConfig.selectedVoice(for: selectedAIProvider)
        premiumVoice = HostedServiceConfig.selectedVoice(for: .gemini)
    }

    private func saveAISettings() {
        dismissKeyboard()
        let defaults = UserDefaults.standard
        let provider = selectedAIProvider
        let model = selectedAIModel.trimmingCharacters(in: .whitespacesAndNewlines)
        defaults.set(provider.rawValue, forKey: HostedServiceConfig.providerDefaultsKey)
        defaults.set(model.isEmpty ? provider.defaultModel : model, forKey: provider.modelDefaultsKey)
        defaults.set(selectedVoice, forKey: provider.voiceDefaultsKey)
        saveKeyIfNeeded(aiAPIKey, key: provider.keychainKey)

        hasSavedAIAPIKey = KeychainManager.exists(key: provider.keychainKey)
        if hasSavedAIAPIKey {
            aiAPIKey = ""
        }
        aiSettingsMessage = "Saved"
        refreshModels()
        NotificationCenter.default.post(name: .scowldSettingsChanged, object: nil)
    }

    private func dismissKeyboard() {
        UIApplication.shared.sendAction(
            #selector(UIResponder.resignFirstResponder),
            to: nil,
            from: nil,
            for: nil
        )
    }

    private func saveKeyIfNeeded(_ value: String, key: String) {
        let trimmed = value.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }
        _ = KeychainManager.save(key: key, value: trimmed)
    }

    private func saveLanguageSettings() {
        UserDefaults.standard.set(selectedLanguageID, forKey: HostedServiceConfig.serviceLanguageDefaultsKey)
        NotificationCenter.default.post(name: .scowldSettingsChanged, object: nil)
    }

    private func saveDisplaySettings() {
        UserDefaults.standard.set(showAICaption, forKey: "show_ai_caption")
        NotificationCenter.default.post(name: .scowldSettingsChanged, object: nil)
    }

    private func markCharacterChanged() {
        guard !isLoadingSettings else { return }
        hasCharacterChanges =
            characterName != savedCharacterName ||
            systemPrompt != savedSystemPrompt
    }

    private var canClearCharacter: Bool {
        !characterName.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty ||
        !systemPrompt.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
    }

    /// Reset the custom name and system prompt back to their placeholder defaults.
    /// Persisted on the next Save (empty ones mean the character's own name and personality).
    private func clearCharacterDefaults() {
        dismissKeyboard()
        characterName = ""
        systemPrompt = ""
        markCharacterChanged()
    }

    private func saveAvatarSettings() {
        character.select()
        NotificationCenter.default.post(name: .scowldSettingsChanged, object: nil)
    }

    private func saveCharacterSettings() {
        dismissKeyboard()
        let defaults = UserDefaults.standard
        HostedServiceConfig.applyBYOKDefaults()

        let trimmedCharacterName = characterName.trimmingCharacters(in: .whitespacesAndNewlines)
        characterName = trimmedCharacterName
        defaults.set(trimmedCharacterName, forKey: "character_name")

        // Empty means the character's own personality, which the field shows as a placeholder.
        defaults.set(systemPrompt, forKey: SystemPromptTemplate.customPromptKey)

        savedCharacterName = trimmedCharacterName
        savedSystemPrompt = systemPrompt
        hasCharacterChanges = false
        NotificationCenter.default.post(name: .scowldSettingsChanged, object: nil)
    }

}

private struct KeyboardDismissInstaller: UIViewRepresentable {
    func makeCoordinator() -> Coordinator {
        Coordinator()
    }

    func makeUIView(context: Context) -> InstallerView {
        InstallerView { window in
            context.coordinator.install(on: window)
        }
    }

    func updateUIView(_ view: InstallerView, context: Context) {
        view.onWindowChange = { window in
            context.coordinator.install(on: window)
        }
        context.coordinator.install(on: view.window)
    }

    static func dismantleUIView(_ view: InstallerView, coordinator: Coordinator) {
        coordinator.uninstall()
    }

    final class InstallerView: UIView {
        var onWindowChange: (UIWindow?) -> Void

        init(onWindowChange: @escaping (UIWindow?) -> Void) {
            self.onWindowChange = onWindowChange
            super.init(frame: .zero)
            isUserInteractionEnabled = false
            backgroundColor = .clear
        }

        required init?(coder: NSCoder) {
            fatalError("init(coder:) has not been implemented")
        }

        override func didMoveToWindow() {
            super.didMoveToWindow()
            onWindowChange(window)
        }
    }

    final class Coordinator: NSObject, UIGestureRecognizerDelegate {
        private weak var window: UIWindow?
        private var recognizer: UITapGestureRecognizer?

        func install(on window: UIWindow?) {
            guard self.window !== window else { return }
            uninstall()
            guard let window else { return }

            let recognizer = UITapGestureRecognizer(target: self, action: #selector(dismissKeyboard))
            recognizer.cancelsTouchesInView = false
            recognizer.delegate = self
            window.addGestureRecognizer(recognizer)

            self.window = window
            self.recognizer = recognizer
        }

        func uninstall() {
            if let recognizer, let window {
                window.removeGestureRecognizer(recognizer)
            }
            recognizer = nil
            window = nil
        }

        @objc private func dismissKeyboard() {
            UIApplication.shared.sendAction(
                #selector(UIResponder.resignFirstResponder),
                to: nil,
                from: nil,
                for: nil
            )
        }

        func gestureRecognizer(_ gestureRecognizer: UIGestureRecognizer, shouldReceive touch: UITouch) -> Bool {
            !isTextInput(touch.view)
        }

        private func isTextInput(_ view: UIView?) -> Bool {
            guard let view else { return false }
            if view is UITextField || view is UITextView {
                return true
            }
            return isTextInput(view.superview)
        }
    }
}
