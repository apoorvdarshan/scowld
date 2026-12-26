import SwiftUI

extension CharacterPack {
    enum Picture: String {
        /// A square portrait.
        case preview
        /// The whole chat screen.
        case screen
    }

    /// The picture, or the other one while this one is missing.
    func image(_ kind: Picture) -> UIImage? {
        let other: Picture = kind == .preview ? .screen : .preview
        return UIImage(named: "\(kind.rawValue)-\(id)") ?? UIImage(named: "\(other.rawValue)-\(id)")
    }

    /// The recording shown when the character is chosen for the first time.
    var recording: URL? {
        Bundle.main.url(forResource: id, withExtension: "mp4")
            ?? Bundle.main.url(forResource: id, withExtension: "mp4", subdirectory: "OnboardingVideos")
    }
}

/// Fills its frame with a character's picture, or with their initial while the app
/// has no picture of them.
struct CharacterPicture: View {
    let character: CharacterPack
    let kind: CharacterPack.Picture

    var body: some View {
        Color.white.opacity(0.08)
            .overlay {
                if let image = character.image(kind) {
                    Image(uiImage: image).resizable().scaledToFill()
                } else {
                    Text(verbatim: String(character.name.prefix(1)))
                        .font(.system(size: 200, weight: .bold, design: .rounded))
                        .minimumScaleFactor(0.05)
                        .foregroundStyle(Color.scowldBlue)
                        .padding(8)
                }
            }
            .clipped()
            .accessibilityHidden(true)
    }
}
