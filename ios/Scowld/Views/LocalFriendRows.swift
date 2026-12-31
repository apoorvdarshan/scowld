import SwiftUI

/// The test card for Scowld Local in the On Device settings. Not translated: it's only in
/// the test version.
struct LocalFriendRows: View {
    @State private var voice = LocalFriendCast.voice(for: CharacterPack.selected.id)
    @State private var previewer = LocalVoicePreviewer()
    private var setup: LocalFriendSetup { .shared }

    var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            Text(verbatim: "Test version, English only. She hears, thinks and speaks on this iPhone; nothing is sent anywhere.")
                .font(.subheadline)
                .foregroundStyle(.secondary)
            if setup.ready {
                Text(verbatim: "\(CharacterPack.resolveCharacterName())'s voice")
                    .font(.headline)
                VStack(spacing: 0) {
                    ForEach(LocalFriendCast.voices, id: \.id) { voiceRow($0.id, name: $0.name) }
                }
                if previewer.failed {
                    Text(verbatim: "Couldn't play the voice. Try again.")
                        .font(.caption)
                        .foregroundStyle(.red)
                }
                Button(role: .destructive) { previewer.stop(); setup.remove() } label: { Text(verbatim: "Delete the voice files") }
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

    private func voiceRow(_ id: String, name: String) -> some View {
        let isOn = previewer.voice == id
        return HStack(spacing: 12) {
            Button {
                voice = id
                UserDefaults.standard.set(id, forKey: "\(LocalFriendCast.voiceKey)_\(CharacterPack.selected.id)")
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
