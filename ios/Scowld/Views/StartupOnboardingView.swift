import AVFoundation
import SwiftUI

struct StartupOnboardingView: View {
    @State private var selectedPage = 0
    @State private var hasAcceptedLegal = false

    @State private var selectedClip = CharacterPack.defaultPacks.firstIndex { $0.id == CharacterPack.selected.id } ?? 0
    @State private var connection: LiveMode?
    @State private var provider = HostedServiceConfig.selectedProvider()
    @AppStorage(LiveConversation.interruptionKey) private var allowsInterruption = true

    let onComplete: (LiveMode) -> Void

    private let pageCount = 4

    private var character: CharacterPack { CharacterPack.defaultPacks[selectedClip] }

    var body: some View {
        ZStack {
            LinearGradient(colors: [Color(red: 0.09, green: 0.13, blue: 0.21), .black], startPoint: .topLeading, endPoint: .bottomTrailing).ignoresSafeArea()

            VStack(spacing: 0) {
                TabView(selection: $selectedPage) {
                    welcomePage
                        .tag(0)

                    videoPage
                        .tag(1)

                    connectionPage
                        .tag(2)

                    legalPage
                        .tag(3)
                }
                .tabViewStyle(.page(indexDisplayMode: .never))

                footer
                    .padding(.horizontal, 22)
                    .padding(.bottom, 20)
            }
        }
    }

    private var welcomePage: some View {
        GeometryReader { geometry in
            ScrollView {
                VStack(spacing: 24) {
                    Image("ScowldLogo")
                        .resizable()
                        .scaledToFit()
                        .frame(width: 106, height: 106)
                        .clipShape(RoundedRectangle(cornerRadius: 30, style: .continuous))
                        .overlay {
                            RoundedRectangle(cornerRadius: 30, style: .continuous)
                                .strokeBorder(.white.opacity(0.18), lineWidth: 1)
                        }
                        .shadow(color: .scowldBlue.opacity(0.38), radius: 26, y: 16)

                    VStack(spacing: 10) {
                        Text("Welcome to Scowld")
                            .font(.system(size: 42, weight: .bold, design: .rounded))
                            .multilineTextAlignment(.center)
                            .minimumScaleFactor(0.72)

                        Text("A voice companion with an animated character, memory, and expressive replies.")
                            .font(.headline)
                            .foregroundStyle(.secondary)
                            .multilineTextAlignment(.center)
                            .lineSpacing(3)
                    }
                }
                .padding(.horizontal, 22)
                .frame(maxWidth: 620)
                .frame(maxWidth: .infinity, minHeight: geometry.size.height)
            }
        }
    }

    private var connectionPage: some View {
        OnboardingPageShell(topPadding: 24) {
            VStack(alignment: .leading, spacing: 24) {
                VStack(alignment: .leading, spacing: 14) {
                    HStack(spacing: 8) {
                        Image(systemName: "waveform")
                        Text("Voice").textCase(.uppercase).tracking(1.8)
                        Spacer()
                        Text(verbatim: "03 / 04").monospacedDigit()
                    }
                    .font(.caption.weight(.semibold)).foregroundStyle(Color.scowldBlue)
                    Text("Choose your voice connection")
                        .font(.largeTitle.weight(.semibold)).tracking(-0.8)
                        .accessibilityAddTraits(.isHeader)
                }

                VStack(spacing: 0) {
                    ForEach(LiveMode.allCases, id: \.self) { mode in
                        if mode != .premium { Divider().padding(.leading, 52) }
                        VoiceConnectionChoice(mode: mode, selected: connection == mode) { connection = mode }
                            .accessibilityIdentifier("onboarding.mode." + mode.rawValue)
                        if connection == mode && mode == .ownKey {
                            providerMenu.padding([.horizontal, .bottom], 14)
                        }
                        if connection == mode && mode == .onDevice {
                            VStack(alignment: .leading, spacing: 10) { offlineSetup }
                                .frame(maxWidth: .infinity, alignment: .leading)
                                .padding([.horizontal, .bottom], 16)
                        }
                        if connection == mode, let note = character.voiceNote(for: mode.provider(ownKey: provider)) {
                            Label(note, systemImage: "speaker.wave.2")
                                .font(.footnote).foregroundStyle(.secondary)
                                .frame(maxWidth: .infinity, alignment: .leading)
                                .padding([.horizontal, .bottom], 16)
                        }
                    }
                }
                .background(.white.opacity(0.055), in: .rect(cornerRadius: 20))
                .overlay { RoundedRectangle(cornerRadius: 20).strokeBorder(.white.opacity(0.1)) }

                if connection != nil {
                    DisclosureGroup {
                        VStack(alignment: .leading, spacing: 14) {
                            Toggle("Interrupt replies by speaking", isOn: $allowsInterruption)
                            if connection == .premium || (connection == .ownKey && provider.cameraSupport != .unsupported) {
                                Label("Turn on the camera and talk about what it sees.", systemImage: "video")
                                    .font(.footnote).foregroundStyle(.secondary)
                            }
                        }.padding(.top, 12)
                    } label: {
                        Label("Conversation", systemImage: "slider.horizontal.3").font(.subheadline.weight(.medium))
                    }
                    .tint(.scowldBlue)
                }
            }
        }
    }

    private var providerMenu: some View {
        Menu {
            Picker("Provider", selection: $provider) {
                ForEach(AIProvider.allCases.filter { $0 != .lfm }, id: \.self) { item in
                    Text(item.displayName).tag(item)
                }
            }
        } label: {
            VStack(alignment: .leading, spacing: 3) {
                Text("Provider").font(.caption).foregroundStyle(.secondary)
                HStack {
                    Text(provider.displayName).font(.subheadline.weight(.medium))
                    Spacer()
                    Image(systemName: "chevron.up.chevron.down").font(.caption)
                }
            }
            .padding(12).background(.black.opacity(0.22), in: .rect(cornerRadius: 10))
        }
        .buttonStyle(.plain)
    }

    @ViewBuilder private var offlineSetup: some View {
        let download = LFMDownload.shared
        Text("Pause briefly after speaking so LFM3 knows you’ve finished.").font(.footnote)
        if download.installed {
            Label("Available offline · Audio only", systemImage: "checkmark.circle")
        } else if let task = download.task {
            TimelineView(.periodic(from: .now, by: 0.25)) { _ in
                ProgressView(value: download.progress.fractionCompleted) {
                    Text(download.progress.fractionCompleted, format: .percent)
                }
            }
            Button("Cancel download") { task.cancel() }
        } else {
            Button("Download LFM3 (1.27 GB)") { download.start() }
                .buttonStyle(.borderedProminent)
                .tint(.scowldBlue)
            Text("You can download it later in Settings.").font(.footnote)
        }
        if let error = download.error { Text(error).font(.caption).foregroundStyle(.red) }
    }

    private var videoPage: some View {
        OnboardingPageShell(topPadding: 26) {

            VStack(alignment: .leading, spacing: 18) {
                VStack(alignment: .leading, spacing: 8) {
                    Text("Choose your companion.")
                        .font(.system(size: 38, weight: .bold, design: .rounded))
                    Text("Swipe to choose the character you’ll see in Chat.")
                        .font(.headline)
                        .foregroundStyle(.secondary)
                }

                OnboardingVideoCarousel(isVisible: selectedPage == 1, selectedClip: $selectedClip)
                    .frame(maxWidth: .infinity)
                    .frame(height: UIDevice.current.userInterfaceIdiom == .pad ? 640 : 520)
            }
        }
    }

    private var legalPage: some View {
        OnboardingPageShell(topPadding: 22) {
            VStack(alignment: .leading, spacing: 16) {
                VStack(alignment: .leading, spacing: 8) {
                    Text("Before you continue")
                        .font(.system(size: 36, weight: .bold, design: .rounded))
                    Text("Review Scowld's Privacy Policy and Terms of Service, then accept them to continue.")
                        .font(.headline)
                        .foregroundStyle(.secondary)
                        .lineSpacing(3)
                }

                VStack(spacing: 12) {
                    legalLinkRow(
                        title: "Privacy Policy",
                        subtitle: "scowld.xyz/privacy",
                        systemImage: "hand.raised.fill",
                        url: URL(string: "https://scowld.xyz/privacy")!
                    )
                    legalLinkRow(
                        title: "Terms of Service",
                        subtitle: "scowld.xyz/terms",
                        systemImage: "doc.text.fill",
                        url: URL(string: "https://scowld.xyz/terms")!
                    )
                }

                Button {
                    hasAcceptedLegal.toggle()
                } label: {
                    HStack(alignment: .top, spacing: 12) {
                        Image(systemName: hasAcceptedLegal ? "checkmark.circle.fill" : "circle")
                            .font(.title3.weight(.semibold))
                            .foregroundStyle(hasAcceptedLegal ? Color.scowldBlue : .secondary)

                        Text("I have read and agree to the Privacy Policy and Terms of Service.")
                            .font(.subheadline.weight(.semibold))
                            .foregroundStyle(.primary)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                    .padding(16)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(.white.opacity(0.07), in: RoundedRectangle(cornerRadius: 18, style: .continuous))
                    .overlay {
                        RoundedRectangle(cornerRadius: 18, style: .continuous)
                            .strokeBorder(hasAcceptedLegal ? Color.scowldBlue.opacity(0.55) : Color.white.opacity(0.08), lineWidth: 1)
                    }
                }
                .buttonStyle(.plain)
                .accessibilityIdentifier("onboarding.acceptLegal")
            }
        }
    }

    private func legalLinkRow(
        title: String,
        subtitle: String,
        systemImage: String,
        url: URL
    ) -> some View {
        Link(destination: url) {
            HStack(spacing: 14) {
                Image(systemName: systemImage)
                    .font(.title3.weight(.bold))
                    .foregroundStyle(Color.scowldBlue)
                    .frame(width: 46, height: 46)
                    .background(.white.opacity(0.08), in: Circle())

                VStack(alignment: .leading, spacing: 3) {
                    Text(title)
                        .font(.headline)
                        .foregroundStyle(.primary)
                    Text(subtitle)
                        .font(.subheadline)
                        .foregroundStyle(.secondary)
                }

                Spacer()

                Image(systemName: "arrow.up.right")
                    .font(.subheadline.weight(.bold))
                    .foregroundStyle(.tertiary)
            }
            .padding(15)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(.white.opacity(0.06), in: RoundedRectangle(cornerRadius: 22, style: .continuous))
            .overlay {
                RoundedRectangle(cornerRadius: 22, style: .continuous)
                    .strokeBorder(.white.opacity(0.08), lineWidth: 1)
            }
        }
        .buttonStyle(.plain)
    }

    private var footer: some View {
        VStack(spacing: 16) {
            HStack(spacing: 5) {
                ForEach(0..<pageCount, id: \.self) { page in
                    Capsule().fill(page <= selectedPage ? Color.scowldBlue : Color.white.opacity(0.16))
                        .frame(height: 3)
                }
            }
            .accessibilityHidden(true)

            HStack(spacing: 12) {
                if selectedPage > 0 {
                    Button {
                        withAnimation(.smooth(duration: 0.26)) {
                            selectedPage -= 1
                        }
                    } label: {
                        Image(systemName: "chevron.left")
                            .font(.headline)
                            .frame(width: 54, height: 54)
                            .background(.white.opacity(0.08), in: Circle())
                    }
                    .buttonStyle(.plain)
                    .foregroundStyle(.white)
                    .accessibilityIdentifier("onboarding.back")
                }

                Button {
                    if selectedPage == pageCount - 1 {
                        guard let connection else { selectedPage = 2; return }
                        let defaults = UserDefaults.standard
                        character.select()
                        defaults.set(connection.rawValue, forKey: HostedServiceConfig.liveModeDefaultsKey)
                        if connection == .ownKey { defaults.set(provider.rawValue, forKey: HostedServiceConfig.providerDefaultsKey) }
                        onComplete(connection)
                    } else {
                        withAnimation(.smooth(duration: 0.26)) {
                            selectedPage += 1
                        }
                    }
                } label: {
                    HStack {
                        Text(LocalizedStringKey(footerButtonTitle))
                            .font(.headline)
                        Spacer()
                        Image(systemName: "arrow.right.circle.fill")
                            .font(.title3)
                    }
                    .padding(.horizontal, 18)
                    .frame(height: 54)
                    .foregroundStyle(.black)
                    .background(Color.scowldBlue, in: RoundedRectangle(cornerRadius: 22, style: .continuous))
                }
                .buttonStyle(.plain)
                .disabled(!canContinue)
                .opacity(canContinue ? 1 : 0.42)
                .accessibilityIdentifier("onboarding.continue")
            }
        }
    }

    private var canContinue: Bool {
        if selectedPage == 2 { return connection != nil }
        return selectedPage != pageCount - 1 || hasAcceptedLegal
    }

    private var footerButtonTitle: String {
        if selectedPage == pageCount - 1 {
            if connection == nil && hasAcceptedLegal { return "Choose your voice connection" }
            return hasAcceptedLegal ? "Start Scowld" : "Accept to Continue"
        }

        return "Continue"
    }
}

private struct OnboardingPageShell<Content: View>: View {
    var topPadding: CGFloat = 48
    @ViewBuilder var content: Content

    var body: some View {
        ScrollView {
            content
                .padding(.horizontal, 22)
                .padding(.top, topPadding)
                .padding(.bottom, 20)
                .frame(maxWidth: 620)
                .frame(maxWidth: .infinity)
        }
        .scrollIndicators(.hidden)
    }
}

private struct OnboardingVideoCarousel: View {
    let isVisible: Bool
    @Binding var selectedClip: Int
    @State private var playingClip: Int?

    private let clips = CharacterPack.defaultPacks

    var body: some View {
        VStack(spacing: 12) {
                TabView(selection: $selectedClip) {
                    ForEach(Array(clips.enumerated()), id: \.element.id) { index, clip in
                        VStack(spacing: 8) {
                            ZStack {
                                CharacterPicture(character: clip, kind: .screen)
                                if isVisible, playingClip == index, selectedClip == index, let recording = clip.recording {
                                    RecordingPlayer(recording: recording) { playingClip = nil }
                                }
                            }
                            .aspectRatio(0.46, contentMode: .fit)
                            .clipShape(.rect(cornerRadius: 18))
                            HStack(spacing: 10) {
                                VStack(alignment: .leading, spacing: 2) {
                                    Text(verbatim: clip.name).font(.headline)
                                    Text(verbatim: clip.localizedTagline).font(.subheadline).foregroundStyle(.secondary)
                                }
                                .fixedSize(horizontal: false, vertical: true)
                                if clip.recording != nil {
                                    Button {
                                        playingClip = playingClip == index ? nil : index
                                    } label: {
                                        Image(systemName: playingClip == index ? "stop.fill" : "play.fill")
                                            .frame(width: 44, height: 44).foregroundStyle(Color.scowldBlue)
                                    }
                                    .accessibilityLabel(playingClip == index ? Text("Stop voice preview") : Text("Play voice preview"))
                                }
                            }
                            .frame(minHeight: 44)
                        }
                        .frame(maxWidth: .infinity, maxHeight: .infinity)
                        .tag(index)
                    }
                }
                .tabViewStyle(.page(indexDisplayMode: .never))
                .onChange(of: selectedClip) { playingClip = nil }
                .onChange(of: isVisible) { if !isVisible { playingClip = nil } }

                // Everyone in one row, which scrolls once the row is wider than the screen.
                ViewThatFits(in: .horizontal) {
                    thumbnails
                    ScrollViewReader { scroll in
                        ScrollView(.horizontal) { thumbnails }
                            .scrollIndicators(.hidden)
                            .scrollClipDisabled()
                            .onAppear { scroll.scrollTo(selectedClip, anchor: .center) }
                            .onChange(of: selectedClip) {
                                withAnimation(.smooth(duration: 0.26)) { scroll.scrollTo(selectedClip, anchor: .center) }
                            }
                    }
                }
            }
    }

    private var thumbnails: some View {
        HStack(spacing: 6) {
            ForEach(clips.indices, id: \.self) { index in
                Button { selectedClip = index } label: {
                    CharacterPicture(character: clips[index], kind: .preview)
                        .frame(width: 52, height: 44)
                        .clipShape(.rect(cornerRadius: 12))
                        .overlay { RoundedRectangle(cornerRadius: 12).strokeBorder(selectedClip == index ? Color.scowldBlue : .clear, lineWidth: 3) }
                        .padding(.vertical, 7)
                }
                .buttonStyle(.plain)
                .accessibilityLabel(Text(verbatim: clips[index].name))
                .accessibilityAddTraits(selectedClip == index ? .isSelected : [])
                .accessibilityIdentifier("onboarding.character.\(index + 1)")
            }
        }
    }
}

private struct RecordingPlayer: UIViewRepresentable {
    let recording: URL
    let onEnd: () -> Void

    func makeCoordinator() -> Coordinator { Coordinator() }

    func makeUIView(context: Context) -> RecordingSurface {
        let surface = RecordingSurface()
        let player = AVPlayer(url: recording)
        player.isMuted = ScowldTestEnvironment.isRunningTests
        surface.playerLayer.player = player
        surface.playerLayer.videoGravity = .resizeAspect
        context.coordinator.observer = NotificationCenter.default.addObserver(forName: .AVPlayerItemDidPlayToEndTime, object: player.currentItem, queue: .main) { _ in
            MainActor.assumeIsolated { onEnd() }
        }
        if !player.isMuted {
            try? ScowldAudioSession.activatePlayback()
        }
        player.play()
        return surface
    }

    func updateUIView(_ view: RecordingSurface, context: Context) {}

    static func dismantleUIView(_ view: RecordingSurface, coordinator: Coordinator) {
        if let observer = coordinator.observer { NotificationCenter.default.removeObserver(observer) }
        view.playerLayer.player?.pause()
        view.playerLayer.player = nil
    }

    final class Coordinator { var observer: NSObjectProtocol? }
}

private final class RecordingSurface: UIView {
    override static var layerClass: AnyClass {
        AVPlayerLayer.self
    }

    var playerLayer: AVPlayerLayer {
        layer as! AVPlayerLayer
    }
}
