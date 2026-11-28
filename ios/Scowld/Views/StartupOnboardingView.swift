import AVFoundation
import SwiftUI

struct StartupOnboardingView: View {
    @State private var selectedPage = 0
    @State private var hasAcceptedLegal = false

    @State private var selectedClip = CharacterPack.defaultPacks.firstIndex {
        $0.fileName == UserDefaults.standard.string(forKey: "selected_avatar")
    } ?? 0
    @State private var connection: LiveMode?
    @State private var provider = HostedServiceConfig.selectedProvider()
    @AppStorage(LiveConversation.interruptionKey) private var allowsInterruption = true

    let onComplete: (LiveMode) -> Void

    private let pageCount = 4

    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()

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
        OnboardingPageShell {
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
                    .shadow(color: .amicaBlue.opacity(0.38), radius: 26, y: 16)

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
        }
    }

    private var connectionPage: some View {
        OnboardingPageShell(topPadding: 22) {
            VStack(alignment: .leading, spacing: 12) {
                Text("Choose your voice connection")
                    .font(.largeTitle.bold())
                connectionChoice(.premium, title: "Scowld Premium", icon: "sparkles")
                connectionChoice(.ownKey, title: "Own API Key", icon: "key.fill")
                connectionChoice(.onDevice, title: "On Device", icon: "iphone")
                if connection == .premium {
                    Text("Talk without your own API key.").font(.footnote)
                }
                if connection == .ownKey {
                    Picker("Provider", selection: $provider) {
                        ForEach(AIProvider.allCases.filter { $0 != .lfm }, id: \.self) { item in
                            Text(item.displayName).tag(item)
                        }
                    }
                    Text("Add your API key in Settings.").font(.footnote)
                }
                if connection == .onDevice {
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
                            .tint(.amicaBlue)
                        Text("You can download it later in Settings.").font(.footnote)
                    }
                    if let error = download.error { Text(error).font(.caption).foregroundStyle(.red) }
                } else if connection == .premium || (connection == .ownKey && provider.cameraSupport != .unsupported) {
                    Label("Turn on the camera and show her things.", systemImage: "eye").font(.footnote)
                }
                if connection != nil {
                    Toggle("Interrupt replies by speaking", isOn: $allowsInterruption).tint(.amicaBlue)
                }
            }
        }
    }

    private func connectionChoice(_ mode: LiveMode, title: LocalizedStringKey, icon: String) -> some View {
        Button { connection = mode } label: {
            HStack {
                Label(title, systemImage: icon)
                Spacer()
                Image(systemName: connection == mode ? "checkmark.circle.fill" : "circle")
                    .foregroundStyle(connection == mode ? Color.amicaBlue : .secondary)
            }
            .padding(14)
            .background(.white.opacity(0.08), in: RoundedRectangle(cornerRadius: 16))
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(connection == mode ? .isSelected : [])
        .accessibilityIdentifier("onboarding.mode." + mode.rawValue)
    }

    private var videoPage: some View {
        OnboardingPageShell(topPadding: 26) {

            VStack(alignment: .leading, spacing: 18) {
                VStack(alignment: .leading, spacing: 8) {
                    Text("Choose her vibe.")
                        .font(.system(size: 38, weight: .bold, design: .rounded))
                    Text("Swipe to choose the character you’ll see in Chat.")
                        .font(.headline)
                        .foregroundStyle(.secondary)
                }

                OnboardingVideoCarousel(isVisible: selectedPage == 1, selectedClip: $selectedClip)
                    .frame(maxWidth: .infinity)
                    .aspectRatio(0.75, contentMode: .fit)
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
                            .foregroundStyle(hasAcceptedLegal ? Color.amicaBlue : .secondary)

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
                            .strokeBorder(hasAcceptedLegal ? Color.amicaBlue.opacity(0.55) : Color.white.opacity(0.08), lineWidth: 1)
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
                    .foregroundStyle(Color.amicaBlue)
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
            HStack(spacing: 7) {
                ForEach(0..<pageCount, id: \.self) { page in
                    Capsule()
                        .fill(page == selectedPage ? Color.amicaBlue : Color.white.opacity(0.18))
                        .frame(width: page == selectedPage ? 28 : 8, height: 8)
                        .animation(.spring(response: 0.28, dampingFraction: 0.82), value: selectedPage)
                }
            }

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
                        defaults.set(CharacterPack.defaultPacks[selectedClip].fileName, forKey: "selected_avatar")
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
                    .background(Color.amicaBlue, in: RoundedRectangle(cornerRadius: 22, style: .continuous))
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
            VStack {
                Spacer(minLength: topPadding)

                content
                    .padding(22)
                    .frame(maxWidth: UIDevice.current.userInterfaceIdiom == .pad ? 640 : .infinity)

                Spacer(minLength: 18)
            }
            .frame(maxWidth: .infinity)
            .frame(minHeight: UIScreen.main.bounds.height - 124)
        }
        .scrollIndicators(.hidden)
    }
}

private struct OnboardingVideoCarousel: View {
    let isVisible: Bool
    @Binding var selectedClip: Int
    private let videoAspectRatio: CGFloat = 540.0 / 720.0

    private let clips = [
        OnboardingClip(title: "Character 1", resourceName: "aria"),
        OnboardingClip(title: "Character 2", resourceName: "bella"),
        OnboardingClip(title: "Character 3", resourceName: "ciel"),
    ]

    var body: some View {
        GeometryReader { proxy in
            let availableHeight = max(1, proxy.size.height - 90)
            let availableWidth = max(180, proxy.size.width - 36)
            let videoHeight = min(availableHeight, availableWidth / videoAspectRatio)
            let videoWidth = videoHeight * videoAspectRatio

            VStack(spacing: 14) {
                TabView(selection: $selectedClip) {
                    ForEach(Array(clips.enumerated()), id: \.element.resourceName) { index, clip in
                        VStack(spacing: 10) {
                            LoopingOnboardingVideoView(resourceName: clip.resourceName, isActive: isVisible && selectedClip == index)
                                .frame(width: videoWidth, height: videoHeight)
                                .background(.black.opacity(0.28), in: RoundedRectangle(cornerRadius: 30, style: .continuous))
                                .clipShape(RoundedRectangle(cornerRadius: 30, style: .continuous))
                                .overlay {
                                    RoundedRectangle(cornerRadius: 30, style: .continuous)
                                        .strokeBorder(.white.opacity(0.12), lineWidth: 1)
                                }
                                .shadow(color: .black.opacity(0.38), radius: 20, y: 14)

                            Label(LocalizedStringKey(clip.title), systemImage: "checkmark.circle.fill")
                                .font(.headline)
                                .foregroundStyle(.white)
                        }
                        .frame(maxWidth: .infinity, maxHeight: .infinity)
                        .tag(index)
                    }
                }
                .tabViewStyle(.page(indexDisplayMode: .never))

                HStack(spacing: 6) {
                    ForEach(clips.indices, id: \.self) { index in
                        Button { selectedClip = index } label: {
                            Text((index + 1).formatted())
                                .font(.subheadline.weight(.semibold))
                                .foregroundStyle(selectedClip == index ? Color.black : Color.white)
                                .frame(width: 36, height: 30)
                                .background(selectedClip == index ? Color.amicaBlue : Color.white.opacity(0.12), in: Capsule())
                                .padding(.vertical, 7)
                        }
                        .buttonStyle(.plain)
                        .accessibilityLabel(LocalizedStringKey(clips[index].title))
                        .accessibilityAddTraits(selectedClip == index ? .isSelected : [])
                        .accessibilityIdentifier("onboarding.character.\(index + 1)")
                    }
                }
            }
        }
    }
}

private struct OnboardingClip {
    let title: String
    let resourceName: String
}

private struct LoopingOnboardingVideoView: UIViewRepresentable {
    let resourceName: String
    let isActive: Bool

    func makeCoordinator() -> Coordinator {
        Coordinator()
    }

    func makeUIView(context: Context) -> LoopingOnboardingVideoUIView {
        let view = LoopingOnboardingVideoUIView()
        view.playerLayer.videoGravity = .resizeAspect
        context.coordinator.configure(resourceName: resourceName, in: view)
        context.coordinator.setActive(isActive)
        return view
    }

    func updateUIView(_ uiView: LoopingOnboardingVideoUIView, context: Context) {
        context.coordinator.configure(resourceName: resourceName, in: uiView)
        context.coordinator.setActive(isActive)
    }

    final class Coordinator {
        private var playing = false
        private var currentResourceName: String?
        private var player: AVQueuePlayer?
        private var looper: AVPlayerLooper?

        func configure(resourceName: String, in view: LoopingOnboardingVideoUIView) {
            guard currentResourceName != resourceName else { return }
            currentResourceName = resourceName

            guard let url = videoURL(for: resourceName) else {
                view.playerLayer.player = nil
                player = nil
                looper = nil
                return
            }

            let item = AVPlayerItem(url: url)
            let queuePlayer = AVQueuePlayer()
            queuePlayer.isMuted = ScowldTestEnvironment.isRunningTests
            queuePlayer.volume = 1
            queuePlayer.actionAtItemEnd = .none
            looper = AVPlayerLooper(player: queuePlayer, templateItem: item)
            player = queuePlayer
            view.playerLayer.player = queuePlayer
        }

        func setActive(_ isActive: Bool) {
            guard playing != isActive else { return }
            playing = isActive
            if isActive {
                prepareAudioPlayback()
                player?.play()
            } else {
                player?.pause()
            }
        }

        private func prepareAudioPlayback() {
            let session = AVAudioSession.sharedInstance()
            try? session.setCategory(.playback, mode: .moviePlayback)
            try? session.setActive(true)
        }

        private func videoURL(for resourceName: String) -> URL? {
            Bundle.main.url(forResource: resourceName, withExtension: "mp4")
            ?? Bundle.main.url(forResource: resourceName, withExtension: "mp4", subdirectory: "OnboardingVideos")
            ?? Bundle.main.url(forResource: resourceName, withExtension: "mp4", subdirectory: "Resources/OnboardingVideos")
        }
    }
}

private final class LoopingOnboardingVideoUIView: UIView {
    override static var layerClass: AnyClass {
        AVPlayerLayer.self
    }

    var playerLayer: AVPlayerLayer {
        layer as! AVPlayerLayer
    }
}
