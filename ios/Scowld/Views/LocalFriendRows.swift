import SwiftUI

/// What a Premium subscriber can change: her language, her voice and how smart she is.
struct LocalFriendRows: View {
    var openSetup: () -> Void = {}
    @State private var voice = LocalFriendCast.voice(for: CharacterPack.selected.id, in: .chosen)
    @State private var previewer = LocalVoicePreviewer()
    @State private var removing: PremiumSetup.Part?
    @State private var removesAll = false
    private var setup: PremiumSetup { .shared }
    private var languages: LocalLanguageSetup { .shared }

    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            if setup.isReady {
                languageRow
                if PremiumSetup.canBeSmarter { smarterRow }
                hearingRow
                if setup.isWorking {
                    PremiumProgress()
                } else {
                    downloadRow
                }
                if languages.hasVoice { voices }
                storage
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

    private var hearingRow: some View {
        let hearing = BetterHearingSetup.of(HearingPack(languages.chosen))
        let part = PremiumSetup.Part.hearing(in: languages.chosen)
        return Toggle(isOn: Binding(
            get: { hearing.installed ? hearing.isOn : setup.current == part },
            set: { isOn in
                if isOn, !hearing.installed { setup.start(hearing: true) } else { hearing.turn(on: isOn) }
            }
        )) {
            VStack(alignment: .leading, spacing: 3) {
                Text("Better hearing")
                Text(hearing.installed
                    ? "Understands your words more accurately."
                    : "Understands your words more accurately. Downloads \(PremiumSetup.size([part])).")
                    .font(.caption)
                    .foregroundStyle(.secondary)
            }
        }
        .tint(.scowldBlue)
        .disabled(setup.isWorking)
        .accessibilityIdentifier("settings.premium.hearing")
    }

    // MARK: Storage

    private var storage: some View {
        VStack(alignment: .leading, spacing: 4) {
            HStack {
                Text("Storage").font(.headline)
                Spacer()
                Text(verbatim: PremiumSetup.size(setup.installed)).foregroundStyle(.secondary)
            }
            ForEach(setup.installed.filter { $0 != .voice }, id: \.self) { part in
                HStack {
                    Text(label(part))
                    Spacer(minLength: 8)
                    Text(verbatim: PremiumSetup.size([part])).font(.subheadline).foregroundStyle(.secondary)
                    Button {
                        removing = part
                        removesAll = false
                    } label: {
                        Image(systemName: "trash").foregroundStyle(.red).frame(width: 44, height: 44).contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("Delete \(Text(label(part)))")
                    .accessibilityIdentifier("settings.premium.delete.\(part)")
                }
            }
            Button("Delete all downloads", role: .destructive) {
                removing = .voice
                removesAll = true
            }
            .font(.subheadline)
            .frame(minHeight: 44)
            .accessibilityIdentifier("settings.premium.delete.all")
        }
        .disabled(setup.isWorking)
        .confirmationDialog(
            removesAll ? "Delete all downloads?" : "Delete this download?",
            isPresented: Binding(get: { removing != nil }, set: { if !$0 { removing = nil } }),
            titleVisibility: .visible, presenting: removing
        ) { part in
            Button("Delete (\(PremiumSetup.size(removesAll ? setup.installed : [part])))", role: .destructive) {
                previewer.stop()
                if removesAll { setup.remove() } else { setup.remove(part) }
                voice = LocalFriendCast.voice(for: CharacterPack.selected.id, in: languages.chosen)
            }
        } message: { part in
            Text(warning(part))
        }
    }

    private func label(_ part: PremiumSetup.Part) -> LocalizedStringKey {
        switch part {
        case .voice: "Voice"
        case .language: "Other languages"
        case .smarter: "Smarter replies"
        case .hearing: "Better hearing"
        case .hindiHearing: "Better hearing in Hindi"
        }
    }

    private func warning(_ part: PremiumSetup.Part) -> LocalizedStringKey {
        switch part {
        case .voice: "This frees up storage. To talk again, you download everything once more."
        case .language: "\(CharacterPack.resolveCharacterName()) goes back to English. You can download it again at any time."
        case .smarter where languages.chosen.needsGemma: "\(CharacterPack.resolveCharacterName()) needs this to speak \(String(localized: String.LocalizationValue(languages.chosen.name))) and speaks English until you download it again."
        case .smarter, .hearing, .hindiHearing: "You can download it again at any time."
        }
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
