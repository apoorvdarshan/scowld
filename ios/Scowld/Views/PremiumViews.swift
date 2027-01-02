import SwiftUI

/// Which Premium screen to show.
enum PremiumSheet: String, Identifiable {
    case paywall
    case setup

    var id: String { rawValue }
}

// MARK: - Paywall

/// Scowld Premium plans: yearly (chosen by default), monthly and lifetime. A subscriber is
/// only offered lifetime; Apple's own page changes between the other two.
struct PremiumPaywallView: View {
    @Environment(PremiumModel.self) private var premium
    @Environment(\.dismiss) private var dismiss
    @Environment(\.openURL) private var openURL
    @State private var selected: PremiumPlan = .yearly
    /// Switches to the user's own API key and shows Settings.
    var onUseOwnKey: (() -> Void)?
    var onSubscribed: () -> Void = {}

    private let termsURL = URL(string: "https://scowld.xyz/terms")!
    private let privacyURL = URL(string: "https://scowld.xyz/privacy")!

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 22) {
                    header
                    languageInfo
                    plans
                    purchaseButton
                    finePrint
                    links
                    if let onUseOwnKey {
                        Button {
                            dismiss()
                            onUseOwnKey()
                        } label: {
                            Text("Use my own API key instead")
                                .font(.footnote.weight(.medium))
                                .foregroundStyle(.secondary)
                                .underline()
                        }
                        .buttonStyle(.plain)
                        .accessibilityIdentifier("premium.ownKey")
                    }
                }
                .padding(.horizontal, 20)
                .padding(.top, 8)
                .padding(.bottom, 32)
            }
            .background(LinearGradient(colors: [Color(red: 0.08, green: 0.12, blue: 0.2), .black], startPoint: .topLeading, endPoint: .bottomTrailing).ignoresSafeArea())
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) {
                    Button {
                        dismiss()
                    } label: {
                        Image(systemName: "xmark")
                            .font(.system(size: 15, weight: .semibold))
                    }
                    .accessibilityLabel("Close")
                    .accessibilityIdentifier("premium.close")
                }
            }
        }
        .task { await premium.load() }
        .onAppear { if premium.isSubscribed { selected = .lifetime } }
        .onChange(of: premium.activePlan) {
            guard premium.isSubscribed else { return }
            onSubscribed()
            dismiss()
        }
        .onChange(of: premium.isUnlockedForTesting) {
            guard premium.isUnlockedForTesting else { return }
            onSubscribed()
            dismiss()
        }
    }

    private var header: some View {
        VStack(spacing: 10) {
            CompanionCover(character: .selected, title: "Scowld Premium", symbol: "sparkles", titleID: "premium.title")
            Text("Unlimited talking").font(.headline)
            Text("No API key needed").foregroundStyle(.secondary)
        }
    }

    private var languageInfo: some View {
        let offered = LocalLanguage.offered
        let names = offered.map { NSLocalizedString($0.name, comment: "Conversation language") }
        let preferred = HostedServiceConfig.deviceLanguageCode()
        let saved = UserDefaults.standard.string(forKey: HostedServiceConfig.serviceLanguageDefaultsKey)
        let selected = saved.flatMap { ScowldLanguageLibrary.option(for: $0)?.code }
        let code = selected.flatMap { id in offered.contains { $0.code == id } ? nil : id } ?? preferred
        let option = code.flatMap { ScowldLanguageLibrary.option(for: $0) }
        let name = option.map { NSLocalizedString($0.name, comment: "Conversation language") }
            ?? HostedServiceConfig.currentDeviceLanguageName()
        return VStack(alignment: .leading, spacing: 8) {
            Label("Conversation languages", systemImage: "globe").font(.headline)
            Text(names.formatted(.list(type: .and))).accessibilityIdentifier("premium.languages")
            if PremiumSetup.canBeSmarter {
                Text(verbatim: [String(localized: "Smarter replies"), String(localized: "Required for Hindi"), PremiumSetup.size([.smarter])].joined(separator: " · "))
                    .foregroundStyle(.secondary)
            }
            if !offered.contains(where: { $0.code == code }) {
                Label("Premium can't speak \(name) here.", systemImage: "exclamationmark.triangle.fill")
                    .fontWeight(.semibold).foregroundStyle(.orange).accessibilityIdentifier("premium.languageWarning")
                Text("Own key: free in Scowld. Providers may charge. Check language support first.")
                if let code {
                    let providers = AIProvider.allCases.filter {
                        $0 != .local && $0 != .openai && $0 != .openaiLive && ($0.languages?.contains(code) ?? true)
                    }.map { $0 == .gemini ? "Google" : $0 == .qwen ? "Alibaba" : $0.shortName }
                    Text(verbatim: name + ": " + providers.formatted(.list(type: .or)))
                }
            }
            Divider()
            Text("Requires Apple Intelligence")
            Text("Camera only with a compatible provider and your own key.")
            Text("Premium processes speech privately.")
            HStack { Text("Download"); Text(verbatim: "\(PremiumSetup.size([.voice]))+") }
        }
        .font(.footnote)
        .fixedSize(horizontal: false, vertical: true)
        .padding(16)
        .background(.white.opacity(0.05), in: .rect(cornerRadius: 20))
    }

    private var plans: some View {
        VStack(spacing: 10) {
            ForEach(premium.isSubscribed ? [.lifetime] : PremiumPlan.allCases) { plan in
                planCard(plan)
            }
        }
    }

    private func planCard(_ plan: PremiumPlan) -> some View {
        let product = premium.products[plan.productID]
        let isSelected = selected == plan
        return Button {
            selected = plan
        } label: {
            HStack(alignment: .center, spacing: 12) {
                Image(systemName: isSelected ? "checkmark.circle.fill" : "circle")
                    .font(.title3)
                    .foregroundStyle(isSelected ? Color.scowldBlue : .secondary)
                VStack(alignment: .leading, spacing: 3) {
                    HStack(spacing: 6) {
                        Text(planName(plan))
                            .font(.headline)
                        if plan == .yearly {
                            Text("Best value")
                                .font(.caption2.weight(.bold))
                                .padding(.horizontal, 7)
                                .padding(.vertical, 3)
                                .background(Color.scowldBlue.opacity(0.22), in: Capsule())
                                .foregroundStyle(Color.scowldBlue)
                        }
                    }
                    Text(planDetail(plan, product: product))
                        .font(.footnote)
                        .foregroundStyle(.secondary)
                }
                Spacer(minLength: 8)
                Text(product.map { planPrice(plan, price: $0.localizedPrice) } ?? "—")
                    .font(.subheadline.weight(.semibold))
                    .multilineTextAlignment(.trailing)
            }
            .padding(16)
            .background(.white.opacity(isSelected ? 0.1 : 0.05), in: RoundedRectangle(cornerRadius: 18, style: .continuous))
            .overlay {
                RoundedRectangle(cornerRadius: 18, style: .continuous)
                    .strokeBorder(isSelected ? Color.scowldBlue : .white.opacity(0.08), lineWidth: isSelected ? 2 : 1)
            }
            .contentShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(isSelected ? .isSelected : [])
        .accessibilityIdentifier("premium.plan.\(plan.rawValue)")
    }

    private func planName(_ plan: PremiumPlan) -> LocalizedStringKey {
        switch plan {
        case .yearly: "Yearly"
        case .monthly: "Monthly"
        case .lifetime: "Lifetime"
        }
    }

    private func planDetail(_ plan: PremiumPlan, product: PremiumProduct?) -> String {
        let unlimited = NSLocalizedString("Unlimited talking", comment: "Plan detail")
        if plan == .lifetime { return NSLocalizedString("Pay once, no subscription", comment: "Lifetime detail") }
        guard plan == .yearly, let monthly = product?.localizedMonthlyPrice else { return unlimited }
        return String.localizedStringWithFormat(NSLocalizedString("%@/month · %@", comment: "Yearly plan detail: monthly price, what's included"), monthly, unlimited)
    }

    private func planPrice(_ plan: PremiumPlan, price: String) -> String {
        switch plan {
        case .yearly: String.localizedStringWithFormat(NSLocalizedString("%@/year", comment: "Price per year"), price)
        case .monthly: String.localizedStringWithFormat(NSLocalizedString("%@/month", comment: "Price per month"), price)
        case .lifetime: price
        }
    }

    /// Before the plans are in the App Store, a test install can still try what follows.
    private var skipsStore: Bool { PremiumModel.isTestInstall && premium.products.isEmpty }

    private var purchaseButton: some View {
        let product = premium.products[selected.productID]
        let isPurchasing = premium.status == .purchasing(selected.productID)
        return Button {
            guard ScowldTestEnvironment.previewTab != "paywall" else { return }
            if skipsStore { premium.unlockForTesting(true) } else {
                Task { await premium.purchase(selected.productID) }
            }
        } label: {
            ZStack {
                if isPurchasing {
                    ProgressView().tint(.black)
                } else {
                    Text(selected == .lifetime ? LocalizedStringKey("Buy Lifetime") : LocalizedStringKey("Subscribe")).font(.headline)
                }
            }
            .frame(maxWidth: .infinity)
            .frame(height: 54)
            .foregroundStyle(.black)
            .background(Color.scowldBlue, in: RoundedRectangle(cornerRadius: 16, style: .continuous))
        }
        .buttonStyle(.plain)
        .disabled((product == nil && !skipsStore) || premium.isBusy)
        .opacity(product == nil && !skipsStore ? 0.5 : 1)
        .accessibilityIdentifier("premium.subscribe")
    }

    @ViewBuilder
    private var finePrint: some View {
        let product = premium.products[selected.productID]
        VStack(spacing: 6) {
            if selected == .lifetime {
                Text("Lifetime doesn't cancel a subscription. Cancel it separately to avoid paying twice.")
            }
            if skipsStore {
                Text("Test purchase. No charge.")
            } else if let product {
                Text(renewalTerms(product))
            } else {
                Text("Prices aren't available right now. Check your connection and try again.")
            }
            if case .failed(let message) = premium.status {
                Text(message).foregroundStyle(.red)
            } else if premium.status == .pending {
                Text("Your purchase is waiting for approval.")
            }
        }
        .font(.caption)
        .foregroundStyle(.secondary)
        .multilineTextAlignment(.center)
    }

    private func renewalTerms(_ product: PremiumProduct) -> String {
        switch selected {
        case .yearly:
            return String.localizedStringWithFormat(
                NSLocalizedString("%@ a year. Renews automatically until canceled. Cancel anytime in Settings at least 24 hours before it renews.", comment: "Yearly terms"),
                product.localizedPrice
            )
        case .lifetime:
            return product.localizedPrice + " · " + String(localized: "Pay once, no subscription")
        case .monthly:
            return String.localizedStringWithFormat(
                NSLocalizedString("%@ a month. Renews automatically until canceled. Cancel anytime in Settings at least 24 hours before it renews.", comment: "Monthly terms"),
                product.localizedPrice
            )
        }
    }

    private var links: some View {
        HStack(spacing: 18) {
            Button("Restore Purchases") {
                Task { await premium.restore() }
            }
            .accessibilityIdentifier("premium.restore")
            Button("Terms") { openURL(termsURL) }
            Button("Privacy") { openURL(privacyURL) }
        }
        .font(.caption.weight(.medium))
        .foregroundStyle(.secondary)
        .disabled(premium.isBusy)
    }
}

// MARK: - Setup

/// Downloads her after subscribing: one button, one progress bar, no technical names.
struct PremiumSetupView: View {
    @Environment(\.dismiss) private var dismiss
    @AppStorage("premium_setup_smarter") private var smarter = false
    /// Someone with an earlier plan, who sees unlimited talking for the first time.
    var isNewForOldPlan = false
    var onTalk: () -> Void = {}

    private var setup: PremiumSetup { .shared }
    private var languages: LocalLanguageSetup { .shared }
    private var name: String { CharacterPack.resolveCharacterName() }
    private var missing: [PremiumSetup.Part] { setup.missing(smarter: smarter) }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 22) {
                    CompanionCover(character: .selected, title: title, symbol: missing.isEmpty ? "checkmark.circle.fill" : "sparkles", titleID: "setup.title")
                    Text(subtitle)
                        .font(.headline)
                        .foregroundStyle(.secondary)
                        .multilineTextAlignment(.center)
                    if setup.isWorking {
                        progress
                    } else if missing.isEmpty {
                        action("Start Talking", id: "setup.talk") {
                            onTalk()
                            dismiss()
                        }
                    } else {
                        choices
                        if let error = setup.error {
                            Label(LocalizedStringKey(error), systemImage: "exclamationmark.circle")
                                .font(.subheadline)
                                .foregroundStyle(.red)
                        }
                        action(setup.error == nil ? "\(String(localized: "Download")) · \(PremiumSetup.size(missing))" : "Try Again", id: "setup.download") {
                            setup.start(smarter: smarter)
                        }
                        Text("Requires Apple Intelligence")
                            .font(.caption)
                            .foregroundStyle(.secondary)
                    }
                }
                .padding(.horizontal, 20)
                .padding(.top, 8)
                .padding(.bottom, 32)
                .animation(.smooth, value: setup.isWorking)
            }
            .background(LinearGradient(colors: [Color(red: 0.08, green: 0.12, blue: 0.2), .black], startPoint: .topLeading, endPoint: .bottomTrailing).ignoresSafeArea())
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) {
                    Button { dismiss() } label: {
                        Image(systemName: "xmark").font(.system(size: 15, weight: .semibold))
                    }
                    .accessibilityLabel("Close")
                    .accessibilityIdentifier("setup.close")
                }
            }
        }
        .onAppear { setup.suggestLanguage() }
    }

    private var title: LocalizedStringKey {
        missing.isEmpty ? "Ready" : "Finish setting up \(name)"
    }

    private var subtitle: LocalizedStringKey {
        if setup.isWorking { return "Keep Scowld open." }
        return isNewForOldPlan ? "Unused minutes still work through Google via Scowld." : "Unlimited talking"
    }

    private var choices: some View {
        VStack(spacing: 0) {
            HStack {
                Label("Language", systemImage: "globe")
                Spacer()
                LocalLanguagePicker()
            }
            .padding(16)
            if PremiumSetup.canBeSmarter {
                Divider().padding(.leading, 16)
                Toggle(isOn: languages.chosen.needsGemma ? .constant(true) : $smarter) {
                    VStack(alignment: .leading, spacing: 3) {
                        Text("Smarter replies")
                        Text(languages.chosen.needsGemma ? LocalizedStringKey("Required for Hindi") : LocalizedStringKey("More context, higher battery use."))
                            .font(.caption)
                            .foregroundStyle(.secondary)
                    }
                }
                .tint(.scowldBlue)
                .disabled(languages.chosen.needsGemma || GemmaSetup.shared.installed)
                .accessibilityIdentifier("setup.smarter")
                .padding(16)
            }
        }
        .background(.white.opacity(0.05), in: .rect(cornerRadius: 22))
    }

    private var progress: some View {
        VStack(alignment: .leading, spacing: 18) {
            PremiumProgress()
            ForEach(setup.parts, id: \.self) { part in
                HStack(spacing: 12) {
                    Group {
                        if setup.current == part {
                            ProgressView()
                        } else {
                            Image(systemName: missing.contains(part) ? "circle" : "checkmark.circle.fill")
                                .foregroundStyle(missing.contains(part) ? .secondary : Color.scowldBlue)
                        }
                    }
                    .frame(width: 24)
                    Text(label(part))
                        .foregroundStyle(setup.current == part ? .primary : .secondary)
                    Spacer(minLength: 0)
                }
                .font(.subheadline)
                .accessibilityElement(children: .combine)
            }
        }
        .padding(18)
        .background(.white.opacity(0.05), in: .rect(cornerRadius: 22))
    }

    private func label(_ part: PremiumSetup.Part) -> LocalizedStringKey {
        switch part {
        case .voice: "Voice"
        case .language: LocalizedStringKey(languages.chosen.name)
        case .smarter: "Smarter replies"
        case .hearing: "Better hearing"
        case .hindiHearing: "\(Text("Better hearing")) · \(Text("Hindi"))"
        }
    }

    private func action(_ title: LocalizedStringKey, id: String, _ run: @escaping () -> Void) -> some View {
        Button(action: run) {
            Text(title)
                .font(.headline)
                .frame(maxWidth: .infinity)
                .frame(height: 54)
                .foregroundStyle(.black)
                .background(Color.scowldBlue, in: RoundedRectangle(cornerRadius: 16, style: .continuous))
        }
        .buttonStyle(.plain)
        .accessibilityIdentifier(id)
    }
}

/// The one progress bar for everything Premium downloads.
struct PremiumProgress: View {
    var body: some View {
        let setup = PremiumSetup.shared
        VStack(alignment: .leading, spacing: 8) {
            ProgressView(value: setup.fraction).tint(.scowldBlue)
            HStack {
                Text(verbatim: setup.isFinishing ? "…" : setup.fraction.formatted(.percent.precision(.fractionLength(0))))
                    .monospacedDigit()
                Spacer()
                if setup.canCancel {
                    Button("Cancel") { setup.cancel() }
                }
            }
            .font(.caption)
            .foregroundStyle(.secondary)
        }
    }
}

/// The languages she can speak on this device.
struct LocalLanguagePicker: View {
    var onChoose: () -> Void = {}

    var body: some View {
        let languages = LocalLanguageSetup.shared
        Picker("Language", selection: Binding(get: { languages.chosen.code }, set: { code in
            guard let language = LocalLanguage.offered.first(where: { $0.code == code }) else { return }
            languages.choose(language)
            onChoose()
        })) {
            ForEach(LocalLanguage.offered) { Text(LocalizedStringKey($0.name)).tag($0.code) }
        }
        .labelsHidden()
        .tint(.scowldBlue)
        .disabled(PremiumSetup.shared.isWorking)
        .accessibilityIdentifier("settings.local.language")
    }
}
