import Foundation
import Observation
import RevenueCat
import os

private let logger = Logger(subsystem: "com.apoorvdarshan.Scowld", category: "Premium")

// MARK: - Catalog

/// Scowld Premium plans: unlimited talking, with everything running on the device.
nonisolated enum PremiumPlan: String, CaseIterable, Identifiable, Sendable {
    case yearly
    case monthly
    /// Bought once.
    case lifetime

    var id: String { rawValue }

    var productID: String {
        switch self {
        case .yearly: "com.apoorvdarshan.Scowld.unlimited.yearly"
        case .monthly: "com.apoorvdarshan.Scowld.unlimited.monthly"
        case .lifetime: "com.apoorvdarshan.Scowld.unlimited.lifetime"
        }
    }

    /// The plans sold up to 2.2.0, which came with online minutes. No longer offered; whoever
    /// has one gets everything Premium has now, and keeps the minutes until the plan ends.
    static let retiredProductIDs: Set = [
        "com.apoorvdarshan.Scowld.premium.yearly",
        "com.apoorvdarshan.Scowld.premium.weekly",
    ]
}

/// Conversations through Scowld's server (web/src/premium.js), paid for in minutes up to
/// 2.2.0. Only people who still have minutes, or a plan that brings more, see them.
nonisolated enum OnlineMinutes {
    static let availableKey = "online_minutes_available"
    static let movedKey = "online_minutes_moved_to_unlimited"

    static var available: Bool { UserDefaults.standard.bool(forKey: availableKey) }
}

/// The RevenueCat app user ID that identifies the app to Scowld's server, or nil
/// before RevenueCat is configured (and in tests).
nonisolated enum PremiumIdentity {
    static func currentUserID() -> String? {
        guard !ScowldTestEnvironment.isRunningTests, Purchases.isConfigured else { return nil }
        return Purchases.shared.appUserID
    }
}

/// How live conversations run: on the device with Scowld Premium, straight to a provider
/// with the user's own API key, or on the online minutes sold before.
nonisolated enum LiveMode: String, CaseIterable, Sendable {
    /// Scowld Premium.
    case onDevice
    case ownKey
    /// The earlier Premium's minutes. The name stays because it's saved on people's phones.
    case premium

    /// What can be chosen here. Premium needs a device that can run it.
    static var offered: [LiveMode] {
        (LocalFriendSetup.supported ? [.onDevice, .ownKey] : [.ownKey]) + (OnlineMinutes.available ? [.premium] : [])
    }

    /// Who speaks in this mode. Online minutes are Gemini Live through Scowld's relay.
    func provider(ownKey: AIProvider) -> AIProvider {
        switch self {
        case .premium: .gemini
        case .ownKey: ownKey
        case .onDevice: .local
        }
    }

    /// The camera is only for people using their own key with a provider that can see.
    func seesCamera(with provider: AIProvider) -> Bool {
        self == .ownKey && provider.cameraSupport != .unsupported
    }
}

// MARK: - Balance

/// The minutes left, as Scowld's server counts them.
nonisolated struct PremiumBalance: Decodable, Equatable, Sendable {
    /// "weekly", "yearly", "trial", or nil without an active plan.
    let plan: String?
    let planMinutes: Int
    let planSecondsLeft: Int
    let planRenewsAt: Date?
    let packSecondsLeft: Int

    var secondsLeft: Int { planSecondsLeft + packSecondsLeft }
    var minutesLeft: Int { secondsLeft / 60 }
    var canTalk: Bool { secondsLeft > 0 }
}

nonisolated enum PremiumAPI {
    static let balanceURL = URL(string: "https://scowld.xyz/api/premium/balance")!

    /// The app identifies itself with its RevenueCat app user ID. No key is involved.
    static func balanceRequest(userID: String) -> URLRequest {
        var request = URLRequest(url: balanceURL, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 15)
        request.setValue(userID, forHTTPHeaderField: "X-Scowld-User")
        return request
    }

    static func decodeBalance(_ data: Data) throws -> PremiumBalance {
        let decoder = JSONDecoder()
        decoder.dateDecodingStrategy = .custom { decoder in
            let text = try decoder.singleValueContainer().decode(String.self)
            let formatter = ISO8601DateFormatter()
            formatter.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
            if let date = formatter.date(from: text) ?? ISO8601DateFormatter().date(from: text) {
                return date
            }
            throw DecodingError.dataCorrupted(.init(codingPath: decoder.codingPath, debugDescription: "Bad date"))
        }
        return try decoder.decode(PremiumBalance.self, from: data)
    }

    static func fetchBalance(userID: String, session: URLSession = .shared) async throws -> PremiumBalance {
        let (data, response) = try await session.data(for: balanceRequest(userID: userID))
        guard (response as? HTTPURLResponse)?.statusCode == 200 else {
            throw URLError(.badServerResponse)
        }
        return try decodeBalance(data)
    }
}

// MARK: - Store

/// A Premium product as the store sells it, priced for the user's storefront.
nonisolated struct PremiumProduct: Equatable, Sendable {
    let productID: String
    let localizedPrice: String
    /// The yearly price spread over 12 months, for comparison.
    let localizedMonthlyPrice: String?
}

/// What someone has bought that still counts.
nonisolated struct PremiumAccess: Equatable, Sendable {
    var productIDs: Set<String> = []
    /// Whether a subscription will charge again.
    var renews = false
}

/// The store Premium talks to: RevenueCat in the app, a fake in tests.
nonisolated protocol PremiumStore: Sendable {
    func appUserID() async -> String?
    func products(_ productIDs: [String]) async -> [PremiumProduct]
    func purchase(_ productID: String) async throws -> TipPurchaseOutcome
    func restore() async throws
    /// The products that give Premium now. `nil` when it couldn't be found out, which doesn't
    /// mean a plan has ended.
    func activePlans() async -> PremiumAccess?
    func showManageSubscriptions() async
}

actor RevenueCatPremiumStore: PremiumStore {
    private var storeProducts: [String: StoreProduct] = [:]

    func appUserID() async -> String? {
        guard Purchases.isConfigured else { return nil }
        return Purchases.shared.appUserID
    }

    func products(_ productIDs: [String]) async -> [PremiumProduct] {
        guard Purchases.isConfigured else { return [] }
        let fetched = await Purchases.shared.products(productIDs)
        for product in fetched {
            storeProducts[product.productIdentifier] = product
        }
        return fetched.map { product in
            var monthly: String?
            if product.subscriptionPeriod?.unit == .year, let formatter = product.priceFormatter {
                monthly = formatter.string(from: (product.price / 12) as NSDecimalNumber)
            }
            return PremiumProduct(
                productID: product.productIdentifier,
                localizedPrice: product.localizedPriceString,
                localizedMonthlyPrice: monthly
            )
        }
    }

    func purchase(_ productID: String) async throws -> TipPurchaseOutcome {
        guard let product = storeProducts[productID] else { throw PremiumError.unavailable }
        do {
            let result = try await Purchases.shared.purchase(product: product)
            return result.userCancelled ? .cancelled : .completed
        } catch let error as RevenueCat.ErrorCode where error == .paymentPendingError {
            return .pending
        } catch let error as RevenueCat.ErrorCode where error == .purchaseCancelledError {
            return .cancelled
        }
    }

    func restore() async throws {
        _ = try await Purchases.shared.restorePurchases()
    }

    func activePlans() async -> PremiumAccess? {
        guard Purchases.isConfigured, let info = try? await Purchases.shared.customerInfo() else { return nil }
        var productIDs = info.activeSubscriptions
        // RevenueCat takes the entitlement away after a refund, the purchase itself stays listed.
        let lifetime = PremiumPlan.lifetime.productID
        if info.entitlements["premium"]?.isActive == true, info.nonSubscriptions.contains(where: { $0.productIdentifier == lifetime }) {
            productIDs.insert(lifetime)
        }
        return PremiumAccess(
            productIDs: productIDs,
            renews: info.subscriptionsByProductIdentifier.values.contains { $0.isActive && $0.willRenew }
        )
    }

    func showManageSubscriptions() async {
        try? await Purchases.shared.showManageSubscriptions()
    }
}

nonisolated enum PremiumError: LocalizedError {
    case unavailable

    var errorDescription: String? {
        NSLocalizedString("This purchase isn't available right now. Check your connection and try again.", comment: "Premium product unavailable")
    }
}

// MARK: - Model

/// Plans, prices and earlier minutes for the paywall, Settings and the Chat screen.
@MainActor
@Observable
final class PremiumModel {
    enum Status: Equatable {
        case idle
        case purchasing(String)
        case restoring
        case pending
        case failed(String)
    }

    private(set) var products: [String: PremiumProduct] = [:]
    private(set) var access = PremiumAccess()
    private(set) var balance: PremiumBalance?
    private(set) var userID: String?
    /// Whether the store has said which plans are active, so nobody is asked to buy before that.
    private(set) var isLoaded = false
    private(set) var isUnlockedForTesting = PremiumModel.isTestInstall && UserDefaults.standard.bool(forKey: PremiumModel.testUnlockKey)
    var status: Status = .idle

    /// `nil` while tests run, so nothing reaches the store or the server.
    @ObservationIgnored private let store: PremiumStore?
    @ObservationIgnored private let fetchBalance: (String) async throws -> PremiumBalance

    convenience init() {
        self.init(
            store: ScowldTestEnvironment.isRunningTests ? nil : RevenueCatPremiumStore(),
            fetchBalance: { try await PremiumAPI.fetchBalance(userID: $0) }
        )
    }

    init(store: PremiumStore?, fetchBalance: @escaping (String) async throws -> PremiumBalance) {
        self.store = store
        self.fetchBalance = fetchBalance
    }

    /// Installed straight from Xcode, before the plans exist in the App Store. Apps from the
    /// App Store and TestFlight never carry this file.
    static let isTestInstall = Bundle.main.url(forResource: "embedded", withExtension: "mobileprovision") != nil
    static let testUnlockKey = "premium_unlocked_for_testing"

    /// Lets a test install go through the purchase without a store.
    func unlockForTesting(_ unlocked: Bool) {
        guard Self.isTestInstall else { return }
        UserDefaults.standard.set(unlocked, forKey: Self.testUnlockKey)
        isUnlockedForTesting = unlocked
    }

    var isSubscribed: Bool { isUnlockedForTesting || ScowldTestEnvironment.actsAsSubscribed || activePlan != nil || hasRetiredPlan }

    var hasRetiredPlan: Bool { !access.productIDs.isDisjoint(with: PremiumPlan.retiredProductIDs) }

    var activePlan: PremiumPlan? {
        hasLifetime ? .lifetime : PremiumPlan.allCases.first { access.productIDs.contains($0.productID) }
    }

    var hasLifetime: Bool { access.productIDs.contains(PremiumPlan.lifetime.productID) }

    /// Apple doesn't end a subscription when someone buys Lifetime, so they have to.
    var paysTwice: Bool { hasLifetime && access.renews }

    var isBusy: Bool {
        switch status {
        case .purchasing, .restoring: true
        default: false
        }
    }

    /// Whether a conversation on online minutes can start: unknown counts as yes, so the
    /// server (which knows best) answers when the balance couldn't be loaded.
    var canTalkOnline: Bool {
        balance?.canTalk ?? OnlineMinutes.available
    }

    func load() async {
        #if DEBUG && targetEnvironment(simulator)
        if ScowldTestEnvironment.previewTab == "paywall" {
            for (plan, price) in [(PremiumPlan.yearly, "$39.99"), (.monthly, "$6.99"), (.lifetime, "$79.99")] {
                products[plan.productID] = PremiumProduct(productID: plan.productID, localizedPrice: price,
                                                          localizedMonthlyPrice: plan == .yearly ? "$3.33" : nil)
            }
            return
        }
        #endif
        guard let store else { return }
        // Plans first: they're known without a connection, the prices aren't.
        await refreshSubscriptions()
        if products.isEmpty {
            let fetched = await store.products(PremiumPlan.allCases.map(\.productID))
            products = Dictionary(fetched.map { ($0.productID, $0) }, uniquingKeysWith: { first, _ in first })
        }
        await refreshBalance()
    }

    /// Reloads the active subscriptions and the minutes left.
    func refresh() async {
        await refreshSubscriptions()
        await refreshBalance()
    }

    private func refreshSubscriptions() async {
        guard let store, let active = await store.activePlans() else { return }
        access = active
        isLoaded = true
    }

    func refreshBalance() async {
        guard let store else { return }
        if userID == nil {
            userID = await store.appUserID()
        }
        guard let userID else { return }
        do {
            let balance = try await fetchBalance(userID)
            self.balance = balance
            let available = balance.canTalk || balance.plan != nil
            if available != OnlineMinutes.available {
                UserDefaults.standard.set(available, forKey: OnlineMinutes.availableKey)
                NotificationCenter.default.post(name: .scowldSettingsChanged, object: nil)
            }
        } catch {
            logger.error("[Premium] Couldn't load the balance: \(error.localizedDescription, privacy: .public)")
        }
    }

    /// Buys a plan. Returns true once the purchase went through.
    @discardableResult
    func purchase(_ productID: String) async -> Bool {
        guard let store, products[productID] != nil, !isBusy else { return false }
        status = .purchasing(productID)
        do {
            switch try await store.purchase(productID) {
            case .completed:
                status = .idle
                await refresh()
                return true
            case .cancelled:
                status = .idle
            case .pending:
                status = .pending
            }
        } catch {
            status = .failed(error.localizedDescription)
        }
        return false
    }

    func restore() async {
        guard let store, !isBusy else { return }
        status = .restoring
        do {
            try await store.restore()
            status = .idle
            await refresh()
        } catch {
            status = .failed(error.localizedDescription)
        }
    }

    func manageSubscription() async {
        await store?.showManageSubscriptions()
    }

    /// The RevenueCat app user ID that identifies this app to Scowld's server.
    func premiumUserID() async -> String? {
        if userID == nil {
            userID = await store?.appUserID()
        }
        return userID
    }
}
