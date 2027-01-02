# Privacy Policy

Last updated: January 2, 2027 · [Published policy](https://www.scowld.xyz/privacy)

## 1. Overview

Scowld is free with your own provider credentials. Your provider may charge for usage. Conversations go directly to that provider. Scowld Premium gives you unlimited voice conversations after setup, without a key or a minute counter. Speech and replies run on your iPhone or iPad. You need iOS or iPadOS 26 or later, Apple Intelligence enabled and ready, and room for downloads. Own keys stay in iOS Keychain and are sent only to their provider.

This policy explains what information is processed when you use the app and website.

## 2. Account and App Analytics

The iOS app does not require a Scowld account. The app does not include advertising SDKs or third-party app analytics SDKs. It uses RevenueCat to process purchases, check access and restore subscriptions and Lifetime (see Purchases and Optional Tips below).

Scowld 2.0.1 and earlier also include a third-party avatar component, the bundled Amica page, that was built with Sentry error reporting set up by its upstream project. In those versions it can send error reports, performance data, and session replays of the avatar view to Sentry. Scowld does not receive or use this data, and later versions remove this reporting.

- We do not ask for your name, email, location, or account password in the iOS app.
- We do not sell personal data.
- We do not use advertising frameworks in the iOS app.
- The marketing website and Scowld's server for Online Minutes are hosted on Cloudflare Workers. Scowld's server does not include a third-party analytics component.
- The website uses [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/) to see how many people visit and which pages they view. Cloudflare Web Analytics sets no cookies, stores nothing on your device and doesn't follow you to other sites. We only see totals, such as page views, referring sites, countries, browser and device types, and page load times.
- The visitor count on the website sets no cookies: your browser keeps only the date of its last counted visit in local storage, and the counter at visits.apoorvdarshan.com keeps a running total for the site plus a salted hash of your IP address and browser, used only to avoid counting the same visitor twice within six hours.

## 3. AI and Voice Processing

Premium processes your speech, chat context and replies on your device. Setup and optional downloads contact Apple, Hugging Face or GitHub and their file hosts, which receive ordinary network information such as your IP address and requested file. Scowld also checks its provider list at scowld.xyz. These requests do not include your conversation. The app keeps performance timings and diagnostic information on your device. Deleting downloads in Settings keeps your chats. Switching to a cloud connection can send recent messages from the active chat, including earlier Premium exchanges. Start a new chat first to keep those separate.

Character previews are recordings bundled with the app. Playing one does not open the microphone or contact ElevenLabs. In a live GPT-Live session, enabling optional Responses delegation lets OpenAI process delegated requests with another model; it is off by default. ElevenLabs Max can reason within its own session, and so can Gemini if you turn on longer thinking.

When you start a live conversation with your own API key, Scowld opens one live connection from your device to the provider you selected. While the conversation is active, Scowld sends the following directly to that provider:

- Microphone audio during the active session, including between utterances. Turning off spoken interruptions makes the app send silence during protected reply playback.
- The companion's instructions (her name, the system prompt, and the reply language) and recent messages from the active chat as context.
- Camera frames while the camera is on, with Google Gemini Live, Alibaba Qwen Realtime or OpenAI Realtime (see Camera Access).

Online Minutes sends audio and context to Google through Scowld as described below.

The provider answers with speech in the voice you picked and with transcripts of what you said and what it said. Scowld plays her voice, shows captions if you turn them on, and saves each turn's transcript in the active chat on your device. With OpenAI Realtime, what you say is transcribed by OpenAI inside the same session so it can be saved to the chat. Providers process this data under their own terms and privacy policies.

A live conversation ends by itself after 90 seconds of silence, and when you leave the Chat tab or the app goes to the background. Ending a conversation closes the connection and stops sending microphone audio to the provider (or, with Online Minutes, to Scowld's server).

Only Online Minutes and earlier metered versions relay conversations through Scowld. Wake detection runs on your device.

Scowld 2.0.1 and earlier work differently: voice input is transcribed by native iOS speech recognition or the cloud speech-to-text provider you choose, the text and selected conversation context are sent to the AI chat provider you choose, and replies are spoken by ElevenLabs or OpenAI text-to-speech. In those versions, a camera frame is sent only with a message you send while the camera is on, and voice samples in Settings play from files bundled with the app without calling ElevenLabs. Later versions use the live conversations described above.

## 4. Premium and Online Minutes

Earlier weekly and yearly subscribers keep their plan minutes and get unlimited Premium on compatible devices while subscribed. Online Minutes uses the existing Google relay. Pack minutes never expire and are used after plan minutes. This version offers no new packs. The relay at scowld.xyz runs on Cloudflare Workers.

Online Minutes sends the following through Scowld to Google:

- Microphone input during the session, subject to the interruption setting described above.
- Only in earlier metered versions: camera frames when enabled, up to one every two seconds.
- The companion's instructions (her name, the system prompt, and the reply language) and recent messages from the active saved chat.

What Scowld's server keeps, and what it does not:

- Scowld's server does not store your audio, camera frames, transcripts, or conversation content. Transcripts are saved only on your device, in your past chats, as with your own key.
- The app identifies itself to Scowld's server with its anonymous RevenueCat app user ID (the anonymous identifier described in Purchases and Optional Tips). To check your purchases, Scowld's server sends that ID to RevenueCat.
- Scowld's server records the minutes used for each App Store purchase, keyed by App Store transaction identifiers rather than by your name, email, or device, so plan and minute pack limits still apply after you reinstall the app.
- Cloudflare processes connection data, such as your IP address, as the host of Scowld's server.
- Google processes what it receives under Google's terms for the Gemini API.

Change your connection in Settings > Live Voice.

## 5. Camera Access

Camera is off by default. In Settings → Live Voice, choose Own API Key and a compatible Gemini Live, Qwen Realtime or OpenAI Realtime model, then enable Show things on camera. Premium and Online Minutes are audio only.

- With Google Gemini Live or Alibaba Qwen Realtime, Scowld sends a camera frame about every 2 seconds.
- With OpenAI Realtime, Scowld sends the latest frame with each thing you say.
- Frames go directly to the selected provider while camera sharing is on.
- Camera access can be disabled from the app or iOS settings.
- When the camera is off, Scowld does not capture camera frames.

Scowld does not use Apple's TrueDepth API or ARKit face tracking. Scowld does not collect, use, store, disclose, share, or retain face geometry, depth maps, facial blend shapes, facial expressions, biometric identifiers, or any other face data.

## 6. Face Data and TrueDepth API

Scowld does not use Apple's TrueDepth API. The app does not collect, use, store, disclose, share, or retain face geometry, depth maps, facial blend shapes, facial expressions, biometric identifiers, or any other face data.

- No TrueDepth information is collected by Scowld.
- No TrueDepth or face data is used by Scowld for any purpose.
- No TrueDepth or face data is stored locally by Scowld or on Scowld servers.
- No TrueDepth or face data is disclosed or shared with AI, speech, hosting, Apple, or any other third party by Scowld.
- No TrueDepth or face data is retained because Scowld does not collect it.

## 7. Microphone Access

Scowld requests microphone access for live conversations and optional hands-free wake mode, and speech recognition permission only for hands-free wake mode.

- During a cloud conversation, microphone input is streamed to the selected provider, which hears it directly and produces the transcripts. With Online Minutes, it is streamed through Scowld's server to Google Gemini Live, and Scowld's server does not store it.
- When hands-free mode is enabled, Scowld may keep the microphone active while the app is open and idle to listen on device, with Apple's on-device speech recognition, only for Bella or your saved custom companion name. This audio is not sent to any provider or to Scowld's server.
- After the wake name is detected, Scowld starts a live conversation, using the selected connection. Premium processes speech locally; cloud modes stream microphone input to the selected provider (with Online Minutes, through Scowld's server).
- A live conversation can be ended with the stop button, hands-free mode can be turned off in Chat, and microphone permission can be revoked from iOS settings.
- In Scowld 2.0.1 and earlier, recorded voice input is transcribed with native iOS speech recognition or the cloud speech-to-text provider you configure, and the recognized text is sent to the selected AI provider.

## 8. Third-Party Providers

Scowld can integrate with third-party providers you configure, and relies on a few third-party services itself. These providers may process data needed to provide app features:

- **Live voice providers**: Google (Gemini Live), OpenAI (Realtime and GPT-Live, including its reasoning backend), Alibaba (Qwen), Amazon (Bedrock), Meta (Muse Realtime Voice), ElevenLabs (Realtime), and xAI (Grok Voice). The provider you select receives your microphone audio, conversation context, and camera frames as described above. With Online Minutes, Google receives your Online Minutes conversations through Scowld's server, under Scowld's API key, and processes them under Google's terms for the Gemini API.
- **Earlier versions**: Scowld 2.0.1 and earlier send data to the separate AI chat, speech-to-text, and text-to-speech providers you configure in those versions.
- **Apple** for iOS platform services such as Keychain, on-device speech recognition, camera, microphone, and app distribution.
- **RevenueCat** to validate and record Scowld Premium subscriptions, Lifetime, earlier minute packs, and optional tips (in-app purchases), and to let Scowld's server check your Premium purchases.
- **Cloudflare** for website deployment, delivery and Web Analytics, and as the host of Scowld's server for Online Minutes, where it processes connection data such as your IP address.

These third-party services have their own privacy policies and terms. You are responsible for the provider accounts and API keys you configure.

## 9. Purchases and Optional Tips

Scowld offers subscriptions, Lifetime access and optional one-time tips. Earlier versions also sold minute packs.

- Payments are processed by Apple through the App Store. Scowld never receives your payment card details, name, or Apple Account email.
- The app uses RevenueCat, a purchase management service, to validate and record purchases. RevenueCat receives an anonymous identifier generated on your device, purchase details (the product, such as a plan, minute pack, or tip, and its price, currency, storefront, and date), basic device and app information (such as iOS version, app version, device model, and locale), and the IP address of its network requests.
- This information is used to complete and verify purchases, to give you access to your purchases, and to report revenue. Scowld does not link it to your identity or use it for advertising.
- RevenueCat processes this data under its own [privacy policy](https://www.revenuecat.com/privacy).

## 10. Provider API Keys

Scowld lets you enter your own provider API keys. Provider keys are stored in the iOS Keychain on your device, are sent only to the provider they belong to, and are not included in the App Store binary.

- Provider keys are not stored in UserDefaults or bundled files.
- When you update from Scowld 2.0.1 or earlier, keys saved for providers the app no longer uses are deleted from the Keychain. Saved Gemini, OpenAI, and xAI keys keep working.
- Provider keys are not committed to the source repository.
- Remove a key in Settings to stop using that saved credential.

## 11. Local Device Storage

Scowld stores app data locally on your device using Apple's local storage frameworks. This may include:

- Past chats: the text transcript of each turn, what you said (or typed, in Scowld 2.0.1 and earlier) and what she said.
- The selected active chat.
- Character settings such as avatar, custom name, and system prompt.
- Voice, language, caption, and hands-free wake preferences.
- Your Live Voice connection (Scowld Premium, Own API Key, or Online Minutes), provider choices, model choices, and local Keychain references.

Deleting the app removes local app data from the device, subject to normal iOS behavior and backups.

## 12. Children's Privacy

Scowld is not directed at children under 13. We do not knowingly collect personal information from children under 13.

## 13. Changes to This Policy

We may update this privacy policy from time to time. Changes will be reflected on this page with an updated date.

## 14. Contact

For privacy questions, contact:
**Apoorv Darshan** - [ad13dtu@gmail.com](mailto:ad13dtu@gmail.com)
