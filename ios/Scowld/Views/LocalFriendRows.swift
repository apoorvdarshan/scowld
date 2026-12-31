import SwiftUI

/// What a Premium subscriber can change: her language, her voice and how smart she is.
struct LocalFriendRows: View {
    var openSetup: () -> Void = {}
    @State private var voice = LocalFriendCast.voice(for: CharacterPack.selected.id, in: .chosen)
    @State private var previewer = LocalVoicePreviewer()
    @State private var confirmsRemoval = false
    private var setup: PremiumSetup { .shared }
    private var languages: LocalLanguageSetup { .shared }

    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            if setup.isReady {
                languageRow
                if PremiumSetup.canBeSmarter { smarterRow }
                if setup.isWorking {
                    PremiumProgress()
                } else {
                    downloadRow
                }
                if languages.hasVoice { voices }
                Button("Remove downloads", role: .destructive) { confirmsRemoval = true }
                    .font(.subheadline)
                    .disabled(setup.isWorking)
                    .confirmationDialog("Remove downloads?", isPresented: $confirmsRemoval, titleVisibility: .visible) {
                        Button("Remove downloads", role: .destructive) {
                            previewer.stop()
                            setup.remove()
                        }
                    } message: {
                        Text("This frees up storage. To talk again, you download everything once more.")
                    }
            } else {
                Button(action: openSetup) {
                    Label(
                        setup.isWorking ? "Getting \(CharacterPack.resolveCharacterName()) ready…" : "Set up \(CharacterPack.resolveCharacterName())",
                        systemImage: "arrow.down.circle.fill"
                    )
                    .frame(maxWidth: .infinity)
                }
                .buttonStyle(.borderedProminent)
                .tint(.scowldBlue)
                .accessibilityIdentifier("settings.premium.setup")
            }
            if let error = setup.error {
                Label(LocalizedStringKey(error), systemImage: "exclamationmark.circle")
                    .font(.caption)
                    .foregroundStyle(.red)
            }
        }
        .padding(16)
        .frame(maxWidth: .infinity, alignment: .leading)
        .onDisappear { previewer.stop() }
    }

    private var languageRow: some View {
        HStack {
            Text("Language")
            Spacer()
            LocalLanguagePicker {
                previewer.stop()
                voice = LocalFriendCast.voice(for: CharacterPack.selected.id, in: languages.chosen)
            }
        }
    }

    private var smarterRow: some View {
        let gemma = GemmaSetup.shared
        let isNeeded = languages.chosen.needsGemma
        return Toggle(isOn: Binding(
            get: { gemma.installed ? gemma.selected == .gemma : isNeeded || setup.current == .smarter },
            set: { isOn in
                if isOn, !gemma.installed { setup.start(smarter: true) } else { gemma.select(isOn ? .gemma : .apple) }
            }
        )) {
            VStack(alignment: .leading, spacing: 3) {
                Text("Smarter replies")
                Text(isNeeded
                    ? "Needed for \(String(localized: String.LocalizationValue(languages.chosen.name)))."
                    : gemma.installed ? "Understands more and remembers better. Uses more battery."
                    : "Understands more and remembers better. Downloads \(PremiumSetup.size([.smarter])) and uses more battery.")
                    .font(.caption)
                    .foregroundStyle(.secondary)
            }
        }
        .tint(.scowldBlue)
        .disabled(setup.isWorking || isNeeded)
        .accessibilityIdentifier("settings.premium.smarter")
    }

    /// What the chosen language still needs.
    @ViewBuilder private var downloadRow: some View {
        let missing = setup.missing(smarter: false)
        if !missing.isEmpty {
            Button { setup.start(smarter: false) } label: {
                Label("Download \(String(localized: String.LocalizationValue(languages.chosen.name))) (\(PremiumSetup.size(missing)))", systemImage: "arrow.down.circle.fill")
                    .frame(maxWidth: .infinity)
            }
            .buttonStyle(.borderedProminent)
            .tint(.scowldBlue)
            Text("Until then, \(CharacterPack.resolveCharacterName()) speaks English.")
                .font(.caption)
                .foregroundStyle(.secondary)
        }
    }

    @ViewBuilder private var voices: some View {
        VStack(alignment: .leading, spacing: 4) {
            Text("Voice").font(.headline)
            ForEach(LocalFriendCast.voices(in: languages.chosen), id: \.id) { voiceRow($0.id, name: $0.name) }
            if previewer.failed {
                Text("Couldn't play the voice. Try again.")
                    .font(.caption)
                    .foregroundStyle(.red)
            }
        }
    }

    private func voiceRow(_ id: String, name: String) -> some View {
        let isOn = previewer.voice == id
        return HStack(spacing: 12) {
            Button {
                voice = id
                UserDefaults.standard.set(id, forKey: LocalFriendCast.key(for: CharacterPack.selected.id, in: languages.chosen))
            } label: {
                HStack(spacing: 12) {
                    Image(systemName: voice == id ? "checkmark.circle.fill" : "circle")
                        .foregroundStyle(voice == id ? Color.scowldBlue : .secondary)
                    Text(verbatim: name)
                    Spacer(minLength: 0)
                }
                .contentShape(Rectangle())
            }
            .accessibilityAddTraits(voice == id ? .isSelected : [])
            Button {
                previewer.toggle(id, name: CharacterPack.resolveCharacterName())
            } label: {
                ZStack {
                    if isOn && !previewer.isPlaying {
                        ProgressView()
                    } else {
                        Image(systemName: isOn ? "stop.circle.fill" : "play.circle.fill")
                            .font(.system(size: 26, weight: .semibold))
                            .foregroundStyle(Color.scowldBlue)
                    }
                }
                .frame(width: 44, height: 44)
                .contentShape(Rectangle())
            }
            .accessibilityLabel(Text(verbatim: "\(isOn ? "Stop" : "Play") \(name)"))
        }
        .buttonStyle(.plain)
    }
}
