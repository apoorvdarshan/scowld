# App Store Listing

App Store Connect submission details for Scowld v2.1.1, including live voice and optional Scowld Premium. Each field is in a code block for easy copy-paste.

> Reference copy. The release automation uploads the listing from
> [`store/metadata/ios/`](store/metadata/ios), which is exported from the live
> App Store listing and edited there before a release. See
> [store/README.md](store/README.md).

## App Name (30 chars max)

    Scowld - AI Voice Companion

## Subtitle (30 chars max)

    AI Voice Chat With Memory

## Promotional Text (170 chars max)

    Talk with an animated companion on your device after downloading LFM3, use your own voice provider, or connect with Scowld Premium.

## Category

    Primary Category: Lifestyle
    Secondary Category: Entertainment

## Description

    Scowld is an AI voice companion built for natural, expressive conversations with an animated character. Talk with her live, and she answers out loud in the voice you pick. Choose offline voice on your device, Scowld Premium, or your own provider credentials.

    WHAT YOU GET
    - Animated anime-style AI companion you talk with live, out loud
    - Live speech-to-speech, with no separate speech-to-text or text-to-speech step
    - Interrupt replies by speaking, or turn interruptions off in Settings
    - Optional hands-free wake mode using Bella or your custom companion name
    - Optional Scowld Premium: no API key needed, with Google Gemini Live and 30 female and male voices
    - Or bring your own key with no Scowld subscription (provider fees apply): Google Gemini Live, OpenAI Realtime or GPT-Live, Alibaba Qwen Realtime, Amazon Nova Sonic, Meta Muse Realtime Voice, ElevenLabs Realtime, and xAI Grok Voice
    - Lip sync that follows her voice
    - Saved past chats you can reuse as conversation context
    - Custom character name and system prompt
    - Optional captions of what she says
    - Optional camera vision with Premium, Gemini Live, Qwen Realtime, or OpenAI Realtime, off until you turn it on
    - Reply language that follows your iPhone language, or one you choose

    SCOWLD PREMIUM (OPTIONAL)
    Google Gemini Live with Scowld's own key, so there's nothing to set up.
    - Weekly: $6.99 a week, with 20 minutes a week
    - Yearly: $99.99 a year, with 50 minutes a month
    - Minute packs, no subscription needed: 20 minutes for $6.99, 60 for $16.99, or 150 for $34.99. They never expire and are used after a plan's minutes run out
    - Minutes count the time a Premium conversation is connected. Plan minutes reset each week or each month of the subscription year and don't roll over
    - US prices shown; other countries get local equivalents

    Payment is charged to your Apple ID at confirmation. Subscriptions renew automatically unless canceled at least 24 hours before the end of the current period. Manage or cancel in the iPhone Settings app > [your name] > Subscriptions.

    PRIVACY AND SECURITY
    - No user account is required
    - With your own key, there's no subscription and nothing goes through a Scowld server; keys are stored in iOS Keychain, sent only to their provider, and never bundled in the app
    - With Premium, Scowld's server (hosted on Cloudflare) relays your conversation to Google Gemini Live in real time and doesn't store audio, camera frames, or transcripts
    - Optional one-time tips unlock nothing
    - Hands-free wake mode listens on device only for her name; nothing is sent before a live conversation starts
    - During a live conversation, microphone audio streams continuously to the provider (with Premium, through Scowld's server)
    - Camera frames are sent only while the camera is on, and Scowld doesn't record or store them
    - A live conversation ends after 90 seconds of silence, or when you leave the Chat tab or the app
    - Saved chats stay on your device
    - Scowld does not use Apple's TrueDepth API or ARKit face tracking, and does not collect, use, store, disclose, share, or retain face geometry, depth maps, facial blend shapes, facial expressions, biometric identifiers, or other face data

    HOW IT WORKS
    1. Preview and choose a character, then choose your connection during onboarding
    2. Download LFM3 (1.27 GB) for offline voice, add provider credentials, or choose Premium minutes
    3. Tap the mic, or say her name with hands-free on, and talk naturally
    4. She hears you in the selected mode and answers out loud while the companion lip syncs
    5. Each turn is saved on your device; switch past chats for separate contexts

    Website: https://scowld.xyz
    Blog: https://scowld.xyz/blog
    Instagram: https://www.instagram.com/getscowld/
    Product Hunt: https://www.producthunt.com/products/scowld-2
    Terms of Use: https://scowld.xyz/terms
    Privacy Policy: https://scowld.xyz/privacy
    Contact: ad13dtu@gmail.com

    Not affiliated with the providers named above, Apple, or Cloudflare.

## What's New (v2.1.5)

    Preview your character and choose how to talk during setup. Download LFM3 for on-device voice, use Scowld Premium, or connect with your own provider key. You can now turn spoken interruptions off. This update also fixes a crash when returning to Chat.

## Keywords (100 chars max)

    ai companion,voice chat,avatar,anime,gemini live,openai,grok,realtime,talk,chatbot,assistant

## Privacy URL

    https://scowld.xyz/privacy

## Terms URL

    https://scowld.xyz/terms

## Support URL

    https://scowld.xyz

## Marketing URL

    https://scowld.xyz

## Reviewer Notes

    No Scowld account or login is required. Reviewers can test Premium with sandbox
    purchases without supplying a provider API key.

    Choose a character and connection in onboarding or change them in Settings > Live Voice.
    - On Device: download LFM3 (1.27 GB), then tap the microphone. No provider account,
      subscription, or internet connection is needed after download. Camera is disabled.
    - Own API Key: use credentials for a supported provider. Provider charges apply.
    - Premium: use Gemini Live through Scowld with sandbox subscription or minute packs.

    Expected in-app guidance (not a crash or malfunction):
    - Scowld Premium without a plan or minutes: the Chat tab shows "Start Scowld
      Premium to talk to Bella." and tapping the mic opens the plans.
    - Own API Key without a key: the app shows "Add your Gemini API key in Settings
      to talk to Bella." (with the selected provider's name).

    To test Scowld Premium with a sandbox account:
    1. Choose Premium in onboarding and accept Privacy/Terms. The plans are shown
       after onboarding.
    2. Tap the mic on the Chat tab, or open Settings > Live Voice > Scowld Premium >
       See Premium Plans.
    3. Choose Weekly ($6.99/week, 20 minutes a week) or Yearly ($99.99/year, 50
       minutes a month) and
       confirm with the sandbox account.
    4. On the Chat tab, tap the mic button and speak. The companion answers out loud.
       Speak while she talks to interrupt her, and tap stop to end the conversation.
       Settings > Live Voice shows the minutes left. The eye icon (front camera) and
       the hands-free toggle work with Scowld Premium too.
    5. (Optional) Settings > Live Voice > Buy More Minutes sells minute packs (20, 60
       or 150 minutes; one-time purchases that never expire). Restore Purchases and
       Manage Subscription are in Settings > Live Voice too.

    To test with your own key:
    1. Complete onboarding and accept Privacy/Terms.
    2. Open Settings > Live Voice, choose Own API Key, choose a provider (e.g. Google
       Gemini Live), pick a voice, paste your API key, and tap Save.
    3. On the Chat tab, tap the mic button and speak. The companion answers out loud.
       Speak while she talks to interrupt her, and tap stop to end the conversation.
    4. (Optional) Tap the eye icon to let her see the front camera (Gemini Live, Qwen Realtime or OpenAI Realtime
       only; the camera is off until you turn it on).
    5. (Optional) With the hands-free toggle beside the eye icon turned on, say "Bella"
       or "hey Bella" while the app is idle to start a live conversation.

    Scowld Premium plans are auto-renewing subscriptions and minute packs are
    consumable in-app purchases, managed with RevenueCat. About > Support Scowld
    offers optional one-time tips that unlock nothing. Provider API keys are entered
    by the user and stored in the iOS Keychain; with Own API Key, nothing goes through
    Scowld's server. Network access is required for live conversations. A live
    conversation ends by itself after 90 seconds of silence, and when you leave the
    Chat tab or the app goes to the background. The app is designed for iPhone and
    iPad.
