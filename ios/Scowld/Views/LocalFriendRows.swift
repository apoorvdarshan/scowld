import SwiftUI

/// The test card for Scowld Local in the On Device settings. Not translated: it's only in
/// the test version.
struct LocalFriendRows: View {
    @Binding var engine: LocalEngine
    @State private var voice = LocalFriendCast.voice(for: CharacterPack.selected.id)
    private var setup: LocalFriendSetup { .shared }

    var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            Picker("Voice engine", selection: $engine) {
                ForEach(LocalEngine.allCases, id: \.self) { Text(verbatim: $0.name).tag($0) }
            }
            .pickerStyle(.segmented)
            .onChange(of: engine) {
                UserDefaults.standard.set(engine.rawValue, forKey: LocalEngine.defaultsKey)
                NotificationCenter.default.post(name: .scowldSettingsChanged, object: nil)
            }

            if engine == .friend {
                Text(verbatim: "Test version, English only. She hears, thinks and speaks on this iPhone; nothing is sent anywhere.")
                    .font(.subheadline)
                    .foregroundStyle(.secondary)
                if setup.ready {
                    HStack {
                        Text(verbatim: "\(CharacterPack.selected.name)'s voice")
                        Spacer()
                        Picker("Voice", selection: $voice) {
                            ForEach(LocalFriendCast.voices, id: \.id) { Text(verbatim: $0.name).tag($0.id) }
                        }
                        .labelsHidden()
                    }
                    .onChange(of: voice) {
                        UserDefaults.standard.set(voice, forKey: "\(LocalFriendCast.voiceKey)_\(CharacterPack.selected.id)")
                    }
                    Button(role: .destructive) { setup.remove() } label: { Text(verbatim: "Delete the voice files") }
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
        }
        .padding(16)
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}
