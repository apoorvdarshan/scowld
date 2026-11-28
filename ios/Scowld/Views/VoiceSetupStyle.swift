import SwiftUI

/// A still from the in-app recording sits beneath a scrim to keep the title legible.
struct CompanionCover: View {
    let portrait: String
    let title: LocalizedStringKey
    let symbol: String
    var titleID: String = ""
    var height: CGFloat = 250

    var body: some View {
        ZStack(alignment: .bottomLeading) {
            GeometryReader { geometry in
                Image(portrait)
                    .resizable().scaledToFill()
                    .frame(width: geometry.size.width, height: geometry.size.height, alignment: .center)
                    .clipped()
            }
            LinearGradient(colors: [.clear, .black.opacity(0.14), .black.opacity(0.92)], startPoint: .top, endPoint: .bottom)
            VStack(alignment: .leading, spacing: 9) {
                Image(systemName: symbol).font(.headline).foregroundStyle(Color.amicaBlue)
                Text(title).font(.largeTitle.bold()).accessibilityAddTraits(.isHeader).accessibilityIdentifier(titleID)
            }
            .foregroundStyle(.white).padding(22)
        }
        .frame(minHeight: height)
        .clipShape(.rect(cornerRadius: 28))
        .overlay { RoundedRectangle(cornerRadius: 28).strokeBorder(.white.opacity(0.14)) }
    }
}

struct VoiceConnectionChoice: View {
    let mode: LiveMode
    let selected: Bool
    let action: () -> Void

    private var content: (LocalizedStringKey, LocalizedStringKey, String, Color) {
        switch mode {
        case .premium: ("Scowld Premium", "Talk without your own API key.", "sparkles", .amicaBlue)
        case .ownKey: ("Own API Key", "Add your API key in Settings.", "key.fill", .orange)
        case .onDevice: ("On Device", "Voice runs on this iPhone. No API key is required.", "cpu", .mint)
        }
    }

    var body: some View {
        let (title, detail, symbol, tint) = content
        Button(action: action) {
            HStack(spacing: 12) {
                Image(systemName: symbol).font(.headline).foregroundStyle(tint)
                    .frame(width: 42, height: 46).background(tint.opacity(0.12), in: .rect(cornerRadius: 13))
                VStack(alignment: .leading, spacing: 4) {
                    Text(title).font(.headline)
                    Text(detail).font(.caption).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                }
                Spacer(minLength: 0)
                Image(systemName: selected ? "checkmark.circle.fill" : "circle").foregroundStyle(selected ? tint : .secondary)
            }
            .padding(12).background(selected ? tint.opacity(0.12) : .white.opacity(0.045), in: .rect(cornerRadius: 18))
            .overlay { RoundedRectangle(cornerRadius: 18).strokeBorder(selected ? tint.opacity(0.8) : .white.opacity(0.1)) }
        }
        .buttonStyle(.plain).accessibilityAddTraits(selected ? .isSelected : [])
    }
}
