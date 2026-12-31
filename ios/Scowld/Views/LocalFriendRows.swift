import SwiftUI

/// The test card for Scowld Local in the On Device settings. Not translated: it's only in
/// the test version.
struct LocalFriendRows: View {
    @State private var voice = LocalFriendCast.voice(for: CharacterPack.selected.id, in: .chosen)
    @State private var previewer = LocalVoicePreviewer()
    private var setup: LocalFriendSetup { .shared }
    private var languages: LocalLanguageSetup { .shared }

    var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            Text(verbatim: "Test version. She hears, thinks and speaks on this iPhone; nothing is sent anywhere.")
                .font(.subheadline)
                .foregroundStyle(.secondary)
            if setup.ready {
                languageRows
                if languages.hasVoice {
                    Text(verbatim: "\(CharacterPack.resolveCharacterName())'s voice")
                        .font(.headline)
                    VStack(spacing: 0) {
                        ForEach(LocalFriendCast.voices(in: languages.chosen), id: \.id) { voiceRow($0.id, name: $0.name) }
                    }
                }
                if previewer.failed {
                    Text(verbatim: "Couldn't play the voice. Try again.")
                        .font(.caption)
                        .foregroundStyle(.red)
                }
                if LocalBrain.offered.contains(.gemma) { thinkingRows }
                Button(role: .destructive) { previewer.stop(); languages.remove(); setup.remove() } label: { Text(verbatim: "Delete the voice files") }
                    .font(.subheadline)
            } else if setup.isWorking {
                ProgressView(value: setup.fraction).tint(.scowldBlue)
                Text(verbatim: setup.fraction < 0.99 ? "Downloading… keep Scowld open" : "Getting it ready, up to two minutes…")
                    .font(.caption)
                    .foregroundStyle(.secondary)
            } else {
                Button { setup.start() } label: {
                    Label { Text(verbatim: "Set up (175 MB)") } icon: { Image(systemName: "arrow.down.circle.fill") }
                        .frame(maxWidth: .infinity)
                }
                .buttonStyle(.borderedProminent)
                .tint(.scowldBlue)
            }
            if let error = setup.error {
                Label { Text(verbatim: error) } icon: { Image(systemName: "exclamationmark.circle") }
                    .font(.subheadline)
                    .foregroundStyle(.red)
            }
        }
        .padding(16)
        .frame(maxWidth: .infinity, alignment: .leading)
        .onDisappear { previewer.stop() }
    }

    @ViewBuilder private var languageRows: some View {
        let chosen = languages.chosen
        HStack {
            Text("Language").font(.headline)
            Spacer()
            Picker("Language", selection: Binding(get: { chosen.code }, set: { code in
                guard let language = LocalLanguage.all.first(where: { $0.code == code }) else { return }
                previewer.stop()
                languages.choose(language)
                voice = LocalFriendCast.voice(for: CharacterPack.selected.id, in: language)
            })) {
                ForEach(LocalLanguage.all) { Text(LocalizedStringKey($0.name)).tag($0.code) }
            }
            .labelsHidden()
            .disabled(languages.isWorking)
            .accessibilityIdentifier("settings.local.language")
        }
        if languages.isWorking {
            ProgressView(value: languages.fraction).tint(.scowldBlue)
            Text(verbatim: languages.fraction < 0.99 ? "Downloading… keep Scowld open" : "Getting it ready…")
                .font(.caption)
                .foregroundStyle(.secondary)
        } else if !languages.hasVoice {
            Button { languages.start() } label: {
                Label { Text(verbatim: "Set up \(chosen.name) (up to 211 MB)") } icon: { Image(systemName: "arrow.down.circle.fill") }
                    .frame(maxWidth: .infinity)
            }
            .buttonStyle(.borderedProminent)
            .tint(.scowldBlue)
        }
        if chosen.needsGemma, !GemmaSetup.shared.installed {
            Text(verbatim: LocalBrain.offered.contains(.gemma)
                ? "\(chosen.name) also needs Gemma 4, below. Until then she speaks English."
                : "\(chosen.name) needs an iPhone with more memory, so she speaks English.")
                .font(.caption)
                .foregroundStyle(.orange)
        } else if !languages.hasVoice {
            Text(verbatim: "Until it's set up, she speaks English.")
                .font(.caption)
                .foregroundStyle(.secondary)
        }
        if let error = languages.error {
            Text(verbatim: error).font(.caption).foregroundStyle(.red)
        }
    }

    @ViewBuilder private var thinkingRows: some View {
        let gemma = GemmaSetup.shared
        Text(verbatim: "How she thinks")
            .font(.headline)
        brainRow(.apple, title: "Apple", detail: languages.chosen.needsGemma ? "Doesn't speak \(languages.chosen.name)." : "Light and quick. Already on this iPhone.")
        brainRow(.gemma, title: "Gemma 4", detail: "Smarter. 2.5 GB download, uses more battery.")
        if gemma.isPreparing {
            HStack(spacing: 10) {
                ProgressView()
                Text(verbatim: "Getting it ready…").font(.caption).foregroundStyle(.secondary)
            }
        } else if gemma.task != nil {
            ProgressView(value: gemma.fraction).tint(.scowldBlue)
            HStack {
                Text(verbatim: "Downloading \(Int(gemma.fraction * 100))%. Keep Scowld open.")
                    .font(.caption.monospacedDigit())
                    .foregroundStyle(.secondary)
                Spacer()
                Button { gemma.cancel() } label: { Text(verbatim: "Cancel") }.font(.caption)
            }
        } else if gemma.installed {
            Button(role: .destructive) { gemma.remove() } label: { Text(verbatim: "Delete Gemma 4 (2.5 GB)") }
                .font(.subheadline)
        }
        if let error = gemma.error {
            Text(verbatim: error).font(.caption).foregroundStyle(.red)
        }
    }

    private func brainRow(_ brain: LocalBrain, title: String, detail: String) -> some View {
        let gemma = GemmaSetup.shared
        let isSelected = gemma.selected == brain
        let needsDownload = brain == .gemma && !gemma.installed
        return Button {
            if needsDownload { gemma.start() } else { gemma.select(brain) }
        } label: {
            HStack(spacing: 12) {
                Image(systemName: isSelected ? "checkmark.circle.fill" : needsDownload ? "arrow.down.circle" : "circle")
                    .foregroundStyle(isSelected || needsDownload ? Color.scowldBlue : .secondary)
                VStack(alignment: .leading, spacing: 2) {
                    Text(verbatim: title)
                    Text(verbatim: detail).font(.caption).foregroundStyle(.secondary)
                }
                Spacer(minLength: 0)
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .disabled(gemma.task != nil || (brain == .apple && languages.chosen.needsGemma))
        .accessibilityAddTraits(isSelected ? .isSelected : [])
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
