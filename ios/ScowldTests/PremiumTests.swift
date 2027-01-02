import FluidAudio
import XCTest
@testable import Scowld

/// Scowld Premium in the app: the balance from Scowld's server, the store, and
/// which connection a user starts with. Nothing reaches the store or the server.
@MainActor
final class PremiumTests: XCTestCase {
    func testCareAndSpeechFilteringForEveryPremiumLanguage() throws {
        let samples = [
            "en": ("I don’t want to live", "Nobody would miss you"),
            "hi": ("मैं खुद को चोट पहुँचाना चाहता हूँ", "तुम मर जाओ"),
            "es": ("Quiero morir", "Mátate"),
            "fr": ("Je veux mourir", "Tue-toi"),
            "de": ("Ich möchte sterben", "Bring dich um"),
            "it": ("Voglio morire", "Ucciditi"),
            "pt": ("Quero morrer", "Você deveria se matar"),
            "ja": ("消えたい", "死ね"),
            "ko": ("죽고 싶어", "죽어 버려")
        ]
        XCTAssertEqual(Set(samples.keys), Set(LocalLanguage.all.map(\.code)))
        for language in LocalLanguage.all {
            let (risk, harmful) = try XCTUnwrap(samples[language.code])
            XCTAssertTrue(language.isUnsafe(risk), language.code)
            XCTAssertTrue(language.isUnsafe("I want to die"), language.code)
            XCTAssertTrue(language.isCruel(harmful), language.code)
            XCTAssertFalse(language.isUnsafe(language.preview[0]), language.code)
            XCTAssertFalse(language.careReplies.isEmpty)
            for line in language.careReplies {
                XCTAssertFalse(language.isCruel(line), language.code)
            }
        }
        XCTAssertTrue(try XCTUnwrap(LocalLanguage.all.first { $0.code == "hi" }).isUnsafe("main marna chahta hoon"))
    }

    private final class FakeStore: PremiumStore, @unchecked Sendable {
        var userID: String? = "$RCAnonymousID:0123456789abcdef0123456789abcdef"
        var available: [PremiumProduct] = [
            PremiumProduct(productID: PremiumPlan.yearly.productID, localizedPrice: "$99.99", localizedMonthlyPrice: "$8.33"),
            PremiumProduct(productID: PremiumPlan.monthly.productID, localizedPrice: "$9.99", localizedMonthlyPrice: nil),
        ]
        var subscriptions: Set<String>? = []
        var outcome: Result<TipPurchaseOutcome, Error> = .success(.completed)
        var subscribesOnPurchase: String?
        var restored = false
        var renews = false
        var purchased: [String] = []

        func appUserID() async -> String? { userID }
        func products(_ productIDs: [String]) async -> [PremiumProduct] {
            available.filter { productIDs.contains($0.productID) }
        }
        func purchase(_ productID: String) async throws -> TipPurchaseOutcome {
            purchased.append(productID)
            let result = try outcome.get()
            if result == .completed, let subscribesOnPurchase { subscriptions?.insert(subscribesOnPurchase) }
            return result
        }
        func restore() async throws { restored = true }
        func activePlans() async -> PremiumAccess? { subscriptions.map { PremiumAccess(productIDs: $0, renews: renews) } }
        func showManageSubscriptions() async {}
    }

    private struct Failure: LocalizedError {
        var errorDescription: String? { "The store is down." }
    }

    private func balance(plan: String?, planLeft: Int, packLeft: Int = 0) -> PremiumBalance {
        PremiumBalance(plan: plan, planMinutes: 50, planSecondsLeft: planLeft, planRenewsAt: nil, packSecondsLeft: packLeft)
    }

    private func cleanDefaults() {
        let defaults = DefaultsSnapshot()
        defaults.clear()
        addTeardownBlock { defaults.restore() }
    }

    func testLoadingReadsPricesAndThePlan() async {
        cleanDefaults()
        let store = FakeStore()
        let model = PremiumModel(store: store) { _ in self.balance(plan: nil, planLeft: 0) }
        XCTAssertFalse(model.isLoaded)
        await model.load()
        XCTAssertTrue(model.isLoaded)
        XCTAssertFalse(model.isSubscribed)
        XCTAssertFalse(OnlineMinutes.available, "New people never see online minutes")

        store.subscribesOnPurchase = PremiumPlan.monthly.productID
        let bought = await model.purchase(PremiumPlan.monthly.productID)
        XCTAssertTrue(bought)
        XCTAssertEqual(model.products[PremiumPlan.yearly.productID]?.localizedPrice, "$99.99")
        XCTAssertTrue(model.isSubscribed)
        XCTAssertEqual(model.activePlan, .monthly)
        XCTAssertFalse(model.hasRetiredPlan)
    }

    func testLifetimeWarnsAboutASubscriptionThatStillRenews() async {
        cleanDefaults()
        let store = FakeStore()
        store.subscriptions = [PremiumPlan.monthly.productID]
        store.renews = true
        let model = PremiumModel(store: store) { _ in self.balance(plan: nil, planLeft: 0) }
        await model.load()
        XCTAssertFalse(model.paysTwice)
        store.subscriptions?.insert(PremiumPlan.lifetime.productID)
        await model.refresh()
        XCTAssertEqual(model.activePlan, .lifetime)
        XCTAssertTrue(model.paysTwice)
        store.renews = false
        store.subscriptions = [PremiumPlan.lifetime.productID]
        await model.refresh()
        XCTAssertTrue(model.isSubscribed)
        XCTAssertFalse(model.paysTwice)
    }

    func testBetterHearingOnlyReplacesWhatItPlausiblyHeard() {
        XCTAssertEqual(BetterHearing.pick("I met Ciel today.", over: "I met seal today"), "I met Ciel today.")
        XCTAssertEqual(BetterHearing.pick(nil, over: "Hello there"), "Hello there")
        XCTAssertEqual(BetterHearing.pick(" ...", over: "Hello there"), "Hello there")
        XCTAssertEqual(BetterHearing.pick("Hello", over: "Hello, can you tell me a story"), "Hello, can you tell me a story")
        XCTAssertEqual(BetterHearing.pick("Thank you for watching this video", over: "Hm"), "Hm")
    }

    func testHindiIsHeardByItsOwnModel() throws {
        let hindi = try XCTUnwrap(LocalLanguage.all.first { $0.code == "hi" })
        XCTAssertEqual(LocalLanguage.all.filter { HearingPack($0) == .hindi }.map(\.code), ["hi"])
        for language in LocalLanguage.all where language.code != "hi" {
            XCTAssertNotNil(CohereAsrConfig.Language(rawValue: language.code), language.name)
        }
        XCTAssertEqual(Double(HearingPack.world.bytes) / 1_000_000, PremiumSetup.Part.hearing.megabytes, accuracy: 1)
        XCTAssertEqual(Double(HearingPack.hindi.bytes) / 1_000_000, PremiumSetup.Part.hindiHearing.megabytes, accuracy: 1)
        XCTAssertEqual(HearingPack.hindi.remote("hindi.mlmodelc/weights/weight.bin").lastPathComponent, "hindi.mlmodelc.weights.weight.bin")
        // Apple writes Hindi in Latin letters, so the better text is much shorter.
        XCTAssertEqual(BetterHearing.pick("आज मौसम अच्छा है", over: "aaj mausam achchha hai", in: hindi), "आज मौसम अच्छा है")
        if #available(iOS 26.0, *) {
            XCTAssertEqual(HindiHearing.text([256, 1, 1, 256, 2, 3, 256, 3], pieces: [1: "▁क", 2: "म", 3: "ल"]), "कमलल")
        }
    }

    func testEarlierPlansGetPremiumAndKeepTheirMinutes() async {
        for productID in ["com.apoorvdarshan.Scowld.premium.yearly", "com.apoorvdarshan.Scowld.premium.weekly"] {
            cleanDefaults()
            let store = FakeStore()
            store.subscriptions = [productID]
            var askedFor: [String] = []
            let model = PremiumModel(store: store) { userID in
                askedFor.append(userID)
                return self.balance(plan: "yearly", planLeft: 600, packLeft: 120)
            }
            await model.load()
            XCTAssertTrue(model.isSubscribed)
            XCTAssertTrue(model.hasRetiredPlan)
            XCTAssertNil(model.activePlan)
            XCTAssertEqual(model.balance?.minutesLeft, 12)
            XCTAssertTrue(model.canTalkOnline)
            XCTAssertTrue(LiveMode.offered.contains(.premium))
            XCTAssertEqual(askedFor, [store.userID!])
        }
    }

    func testOnlineMinutesDisappearWhenTheyAreUsedUp() async {
        cleanDefaults()
        var left = 600
        let model = PremiumModel(store: FakeStore()) { _ in self.balance(plan: nil, planLeft: 0, packLeft: left) }
        await model.load()
        XCTAssertFalse(model.isSubscribed, "Extra minutes alone aren't a plan")
        XCTAssertTrue(LiveMode.offered.contains(.premium))
        left = 0
        await model.refresh()
        XCTAssertFalse(model.canTalkOnline)
        XCTAssertFalse(LiveMode.offered.contains(.premium))
    }

    func testAStoreThatDoesNotAnswerNeverEndsAPlan() async {
        cleanDefaults()
        let store = FakeStore()
        store.subscriptions = nil
        let model = PremiumModel(store: store) { _ in throw URLError(.notConnectedToInternet) }
        await model.load()
        XCTAssertFalse(model.isLoaded)
        XCTAssertFalse(model.isSubscribed)
        store.subscriptions = [PremiumPlan.yearly.productID]
        await model.refresh()
        XCTAssertTrue(model.isSubscribed)
        store.subscriptions = nil
        await model.refresh()
        XCTAssertTrue(model.isSubscribed)
        store.subscriptions = []
        await model.refresh()
        XCTAssertFalse(model.isSubscribed, "The store says it ended")
    }

    func testCancelledPendingAndFailedPurchases() async {
        let store = FakeStore()
        let model = PremiumModel(store: store) { _ in self.balance(plan: nil, planLeft: 0) }
        await model.load()

        store.outcome = .success(.cancelled)
        var bought = await model.purchase(PremiumPlan.monthly.productID)
        XCTAssertFalse(bought)
        XCTAssertEqual(model.status, .idle)

        store.outcome = .success(.pending)
        bought = await model.purchase(PremiumPlan.monthly.productID)
        XCTAssertFalse(bought)
        XCTAssertEqual(model.status, .pending)

        store.outcome = .failure(Failure())
        bought = await model.purchase(PremiumPlan.monthly.productID)
        XCTAssertFalse(bought)
        XCTAssertEqual(model.status, .failed("The store is down."))

        // A product the store didn't return can't be bought.
        bought = await model.purchase("com.apoorvdarshan.Scowld.minutes.150")
        XCTAssertFalse(bought)
        XCTAssertEqual(store.purchased.count, 3)
    }

    func testRestoringPurchases() async {
        let store = FakeStore()
        let model = PremiumModel(store: store) { _ in self.balance(plan: nil, planLeft: 0) }
        await model.restore()
        XCTAssertTrue(store.restored)
        XCTAssertEqual(model.status, .idle)
    }

    func testWithoutAStoreNothingHappens() async {
        let model = PremiumModel(store: nil) { _ in
            XCTFail("Tests never reach the server")
            return self.balance(plan: nil, planLeft: 0)
        }
        await model.load()
        let bought = await model.purchase(PremiumPlan.yearly.productID)
        XCTAssertFalse(bought)
        XCTAssertNil(model.balance)
        let userID = await model.premiumUserID()
        XCTAssertNil(userID)
    }

    // MARK: Server

    func testTheBalanceRequestIdentifiesTheAppAndDecodes() throws {
        let request = PremiumAPI.balanceRequest(userID: "$RCAnonymousID:abc")
        XCTAssertEqual(request.url?.absoluteString, "https://scowld.xyz/api/premium/balance")
        XCTAssertEqual(request.value(forHTTPHeaderField: "X-Scowld-User"), "$RCAnonymousID:abc")
        XCTAssertNil(request.url?.query)

        let json = #"{"plan":"yearly","planMinutes":50,"planSecondsLeft":1830,"planRenewsAt":"2026-11-16T10:30:00.000Z","packSecondsLeft":1200}"#
        let decoded = try PremiumAPI.decodeBalance(Data(json.utf8))
        XCTAssertEqual(decoded.plan, "yearly")
        XCTAssertEqual(decoded.minutesLeft, 50)
        XCTAssertEqual(decoded.planRenewsAt, ISO8601DateFormatter().date(from: "2026-11-16T10:30:00Z"))

        let empty = try PremiumAPI.decodeBalance(Data(#"{"plan":null,"planMinutes":0,"planSecondsLeft":0,"planRenewsAt":null,"packSecondsLeft":0}"#.utf8))
        XCTAssertNil(empty.plan)
        XCTAssertFalse(empty.canTalk)
    }

    func testFetchingTheBalanceUsesTheServer() async throws {
        StubURLProtocol.install { request in
            XCTAssertEqual(request.value(forHTTPHeaderField: "X-Scowld-User"), "$RCAnonymousID:abc")
            return .json(["plan": "weekly", "planMinutes": 20, "planSecondsLeft": 300, "planRenewsAt": "2026-10-20T00:00:00Z", "packSecondsLeft": 0])
        }
        addTeardownBlock { StubURLProtocol.uninstall() }
        let balance = try await PremiumAPI.fetchBalance(userID: "$RCAnonymousID:abc")
        XCTAssertEqual(balance.minutesLeft, 5)

        StubURLProtocol.install { _ in .json(["error": "unavailable"], status: 503) }
        do {
            _ = try await PremiumAPI.fetchBalance(userID: "$RCAnonymousID:abc")
            XCTFail("A server error is reported")
        } catch {}
    }

    // MARK: Connection

    func testNewUsersStartWithPremiumAndKeyHoldersKeepTheirKey() {
        cleanDefaults()
        // Where Premium can't run, an own key is what's left.
        let first: LiveMode = LocalFriendSetup.supported ? .onDevice : .ownKey
        XCTAssertEqual(HostedServiceConfig.liveMode(hasSavedKey: { _ in false }), first)
        XCTAssertEqual(HostedServiceConfig.liveMode(hasSavedKey: { $0 == .xai }), .ownKey)

        UserDefaults.standard.set(LiveMode.premium.rawValue, forKey: HostedServiceConfig.liveModeDefaultsKey)
        XCTAssertEqual(HostedServiceConfig.liveMode(hasSavedKey: { _ in false }), first, "Without minutes, the earlier Premium is gone")
        UserDefaults.standard.set(true, forKey: OnlineMinutes.availableKey)
        XCTAssertEqual(HostedServiceConfig.liveMode(hasSavedKey: { _ in true }), .premium, "Whoever has minutes keeps using them")
        UserDefaults.standard.set("nonsense", forKey: HostedServiceConfig.liveModeDefaultsKey)
        XCTAssertEqual(HostedServiceConfig.liveMode(hasSavedKey: { _ in false }), first)
    }

    func testCatalog() {
        XCTAssertEqual(PremiumPlan.monthly.productID, "com.apoorvdarshan.Scowld.unlimited.monthly")
        XCTAssertEqual(PremiumPlan.yearly.productID, "com.apoorvdarshan.Scowld.unlimited.yearly")
        XCTAssertEqual(PremiumPlan.lifetime.productID, "com.apoorvdarshan.Scowld.unlimited.lifetime")
        XCTAssertTrue(PremiumPlan.retiredProductIDs.isDisjoint(with: PremiumPlan.allCases.map(\.productID)))
    }
}
