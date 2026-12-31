import SwiftUI

/// The character's portrait sits beneath a scrim to keep the title legible.
struct CompanionCover: View {
    let character: CharacterPack
    let title: LocalizedStringKey
    let symbol: String
    var titleID: String = ""
    var height: CGFloat = 250

    var body: some View {
        ZStack(alignment: .bottomLeading) {
            CharacterPicture(character: character, kind: .preview)
            LinearGradient(colors: [.clear, .black.opacity(0.14), .black.opacity(0.92)], startPoint: .top, endPoint: .bottom)
            VStack(alignment: .leading, spacing: 9) {
                Image(systemName: symbol).font(.headline).foregroundStyle(Color.scowldBlue)
                Text(title).font(.largeTitle.bold()).accessibilityAddTraits(.isHeader).accessibilityIdentifier(titleID)
            }
            .foregroundStyle(.white).padding(22)
        }
        .frame(minHeight: height)
        .clipShape(.rect(cornerRadius: 28))
        .overlay { RoundedRectangle(cornerRadius: 28).strokeBorder(.white.opacity(0.14)) }
    }
}

/// The translations name the iPhone; on an iPad they name the iPad.
@MainActor func namingThisDevice(_ text: String) -> String {
    UIDevice.current.userInterfaceIdiom == .pad ? text.replacingOccurrences(of: "iPhone", with: "iPad") : text
}

/// Shown where Premium can't run, so nobody wonders where it is.
struct PremiumRequirement: View {
    var body: some View {
        Label("Scowld Premium needs iOS 26 and a device with Apple Intelligence, such as iPhone 15 Pro or newer.", systemImage: "info.circle")
            .font(.footnote)
            .foregroundStyle(.secondary)
            .fixedSize(horizontal: false, vertical: true)
    }
}

struct VoiceConnectionChoice: View {
    let mode: LiveMode
    let selected: Bool
    let action: () -> Void

    private var content: (LocalizedStringKey, String, String) {
        switch mode {
        case .onDevice: ("Scowld Premium", String(localized: "Unlimited talking. No API key needed."), "sparkles")
        case .ownKey: ("Own API Key", String(localized: "Add your API key in Settings."), "key.fill")
        case .premium: ("Online Minutes", String(localized: "Use the minutes you already bought."), "clock")
        }
    }

    var body: some View {
        let (title, detail, symbol) = content
        Button(action: action) {
            HStack(spacing: 12) {
                Image(systemName: symbol).font(.headline).foregroundStyle(selected ? Color.scowldBlue : Color.secondary)
                    .frame(width: 26)
                VStack(alignment: .leading, spacing: 4) {
                    Text(title).font(.headline)
                    Text(detail).font(.subheadline).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                }
                Spacer(minLength: 0)
                Image(systemName: selected ? "checkmark.circle.fill" : "circle").foregroundStyle(selected ? Color.scowldBlue : .secondary)
            }
            .padding(.horizontal, 14).padding(.vertical, 16)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain).accessibilityAddTraits(selected ? .isSelected : [])
    }
}
