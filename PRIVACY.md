# Privacy Policy

Last updated: December 26, 2026 · [Published policy](https://www.scowld.xyz/privacy)

## 1. Overview

Scowld is a free, open-source iOS AI companion app. Conversations run live, speech to speech, with the provider you choose (Google Gemini Live, OpenAI Realtime or GPT-Live, Alibaba Qwen Realtime, Amazon Bedrock, Meta Muse Realtime Voice, ElevenLabs Realtime, or xAI Grok Voice), using your own API key. The provider hears your voice directly and answers in its own voice. Alternatively, the optional paid Scowld Premium lets you talk without an API key: it relays your conversation through Scowld's server to Google Gemini Live (see Scowld Premium). Scowld 2.0.1 and earlier instead use separate AI chat, speech-to-text, and text-to-speech providers that you choose (see AI and Voice Processing). API keys you enter are stored in the iOS Keychain on your device and are sent only to that provider; with your own key, nothing goes through a Scowld server. Scowld also includes an optional hands-free wake mode for starting a live conversation by saying the selected companion name.

This policy explains what information is processed when you use the app and website.

## 2. Account and App Analytics

The iOS app does not require a Scowld account. The app does not include advertising SDKs or third-party app analytics SDKs. It includes the RevenueCat SDK only to process Scowld Premium purchases and optional tips (see Purchases and Optional Tips below).

Scowld 2.0.1 and earlier also include a third-party avatar component, the bundled Amica page, that was built with Sentry error reporting set up by its upstream project. In those versions it can send error reports, performance data, and session replays of the avatar view to Sentry. Scowld does not receive or use this data, and later versions remove this reporting.

- We do not ask for your name, email, location, or account password in the iOS app.
- We do not sell personal data.
- We do not use advertising frameworks in the iOS app.
- The marketing website and Scowld's server for Scowld Premium are hosted on Cloudflare Workers. Scowld's server does not include a third-party analytics component.
- The website uses [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/) to see how many people visit and which pages they view. Cloudflare Web Analytics sets no cookies, stores nothing on your device and doesn't follow you to other sites. We only see totals, such as page views, referring sites, countries, browser and device types, and page load times.
- The visitor count on the website sets no cookies: your browser keeps only the date of its last counted visit in local storage, and the counter at visits.apoorvdarshan.com keeps a running total for the site plus a salted hash of your IP address and browser, used only to avoid counting the same visitor twice within six hours.

## 3. AI and Voice Processing

In version 2.1.5, choosing On Device keeps conversation audio and inference on your device. For initial setup, Scowld downloads LFM3 weights from Hugging Face only when you request them. Hugging Face receives the download request, not conversation audio. The weights are excluded from device backups and can be removed in Settings without deleting your chats. In this mode speech processing stays on the iPhone; the microphone streaming descriptions below apply to cloud conversations only.

Character previews in 2.1.5 are recordings bundled with the app. Playing one does not open the microphone or contact ElevenLabs. In a live GPT-Live session, enabling optional Responses delegation lets OpenAI process delegated requests with another model; it is off by default. ElevenLabs Max can reason within its own session, and so can Gemini if you turn on longer thinking.

When you start a live conversation with your own API key, Scowld opens one live connection from your device to the provider you selected. While the conversation is active, Scowld sends the following directly to that provider:

- Microphone audio during the active session, including between utterances. In 2.1.5, turning off spoken interruptions makes the app send silence during protected reply playback.
- The companion's instructions (her name, the system prompt, and the reply language) and recent messages from the active chat as context.
- Camera frames while the camera is on, with Google Gemini Live, Alibaba Qwen Realtime or OpenAI Realtime (see Camera Access).

With Scowld Premium, the same information goes to Google Gemini Live through Scowld's server instead, as described in Scowld Premium.

The provider answers with speech in the voice you picked and with transcripts of what you said and what it said. Scowld plays her voice, shows captions if you turn them on, and saves each turn's transcript in the active chat on your device. With OpenAI Realtime, what you say is transcribed by OpenAI inside the same session so it can be saved to the chat. Providers process this data under their own terms and privacy policies.

A live conversation ends by itself after 90 seconds of silence, and when you leave the Chat tab or the app goes to the background. Ending a conversation closes the connection and stops sending microphone audio to the provider (or, with Scowld Premium, to Scowld's server).

For conversations that use your own API key, Scowld does not operate a hosted AI or speech proxy: nothing goes through a Scowld server. Only Scowld Premium conversations go through Scowld's server. Hands-free wake detection runs on device, and nothing is sent to a provider or to Scowld's server before a live conversation starts.

Scowld 2.0.1 and earlier work differently: voice input is transcribed by native iOS speech recognition or the cloud speech-to-text provider you choose, the text and selected conversation context are sent to the AI chat provider you choose, and replies are spoken by ElevenLabs or OpenAI text-to-speech. In those versions, a camera frame is sent only with a message you send while the camera is on, and voice samples in Settings play from files bundled with the app without calling ElevenLabs. Later versions use the live conversations described above.

## 4. Scowld Premium

Scowld Premium is an optional, paid way to talk without your own API key. Premium conversations use Google Gemini Live with Scowld's own key. Instead of connecting to a provider directly, the app connects to Scowld's server at scowld.xyz, hosted on Cloudflare Workers, which relays the live conversation to Google Gemini Live in real time. Scowld 2.0.1 and earlier do not include Scowld Premium.

While a Premium conversation is active, the following goes through Scowld's server to Google:

- Microphone input during the session, subject to the interruption setting described above.
- Camera frames while the camera is on, at most one every 2 seconds.
- The companion's instructions (her name, the system prompt, and the reply language) and recent messages from the active saved chat.

What Scowld's server keeps, and what it does not:

- Scowld's server does not store your audio, camera frames, transcripts, or conversation content. Transcripts are saved only on your device, in your past chats, as with your own key.
- The app identifies itself to Scowld's server with its anonymous RevenueCat app user ID (the anonymous identifier described in Purchases and Optional Tips). To check your purchases, Scowld's server sends that ID to RevenueCat.
- Scowld's server records the minutes used for each App Store purchase, keyed by App Store transaction identifiers rather than by your name, email, or device, so plan and minute pack limits still apply after you reinstall the app.
- Cloudflare processes connection data, such as your IP address, as the host of Scowld's server.
- Google processes what it receives under Google's terms for the Gemini API.

When you use your own API key instead, nothing goes through Scowld's server. You can switch between Scowld Premium and your own key in Settings > Live Voice.

## 5. Camera Access

Scowld requests camera access for the optional vision feature. The camera is off until you turn it on. While it is on during a live conversation:

- With Google Gemini Live or Alibaba Qwen Realtime, Scowld sends a camera frame about every 2 seconds.
- With OpenAI Realtime, Scowld sends the latest frame with each thing you say.
- With Scowld Premium, Scowld sends at most one camera frame every 2 seconds, through Scowld's server to Google Gemini Live.
- GPT-Live, Qwen Audio Live, Nova Sonic, LFM3 Audio, Meta Muse Realtime Voice, ElevenLabs Realtime and xAI Grok Voice do not support the camera, so no frames are sent.
- Frames are captured on device and sent only to the selected provider (with Scowld Premium, through Scowld's server, which does not store them). Scowld does not record or store camera data, and does not save images to your photo library.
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

- During a cloud conversation, microphone input is streamed to the selected provider, which hears it directly and produces the transcripts. With Scowld Premium, it is streamed through Scowld's server to Google Gemini Live, and Scowld's server does not store it.
- When hands-free mode is enabled, Scowld may keep the microphone active while the app is open and idle to listen on device, with Apple's on-device speech recognition, only for Bella or your saved custom companion name. This audio is not sent to any provider or to Scowld's server.
- After the wake name is detected, Scowld starts a live conversation, using the selected connection. On Device processes speech locally; cloud modes stream microphone input to the selected provider (with Scowld Premium, through Scowld's server).
- A live conversation can be ended with the stop button, hands-free mode can be turned off in the composer, and microphone permission can be revoked from iOS settings.
- In Scowld 2.0.1 and earlier, recorded voice input is transcribed with native iOS speech recognition or the cloud speech-to-text provider you configure, and the recognized text is sent to the selected AI provider.

## 8. Third-Party Providers

Scowld can integrate with third-party providers you configure, and relies on a few third-party services itself. These providers may process data needed to provide app features:

- **Live voice providers**: Google (Gemini Live), OpenAI (Realtime and GPT-Live, including its reasoning backend), Alibaba (Qwen), Amazon (Bedrock), Meta (Muse Realtime Voice), ElevenLabs (Realtime), and xAI (Grok Voice). The provider you select receives your microphone audio, conversation context, and camera frames as described above. With Scowld Premium, Google receives your Premium conversations through Scowld's server, under Scowld's API key, and processes them under Google's terms for the Gemini API.
- **Earlier versions**: Scowld 2.0.1 and earlier send data to the separate AI chat, speech-to-text, and text-to-speech providers you configure in those versions.
- **Apple** for iOS platform services such as Keychain, on-device speech recognition, camera, microphone, and app distribution.
- **RevenueCat** to validate and record Scowld Premium subscriptions, minute packs, and optional tips (in-app purchases), and to let Scowld's server check your Premium purchases.
- **Cloudflare** for website deployment, delivery and Web Analytics, and as the host of Scowld's server for Scowld Premium, where it processes connection data such as your IP address.

These third-party services have their own privacy policies and terms. You are responsible for the provider accounts and API keys you configure.

## 9. Purchases and Optional Tips

Scowld sells optional Scowld Premium subscriptions and minute packs (see Scowld Premium), and offers optional one-time tips in About > Support Scowld. Tips do not unlock any features, and Scowld works the same without them. Using your own API key needs no purchase.

- Payments are processed by Apple through the App Store. Scowld never receives your payment card details, name, or Apple Account email.
- The app uses RevenueCat, a purchase management service, to validate and record purchases. RevenueCat receives an anonymous identifier generated on your device, purchase details (the product, such as a plan, minute pack, or tip, and its price, currency, storefront, and date), basic device and app information (such as iOS version, app version, device model, and locale), and the IP address of its network requests.
- This information is used to complete and verify purchases, to give you the Premium minutes you paid for, and to report revenue. Scowld does not link it to your identity or use it for advertising.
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
- Your Live Voice connection (Scowld Premium, Own API Key, or On Device), provider choices, model choices, and local Keychain references.

Deleting the app removes local app data from the device, subject to normal iOS behavior and backups.

## 12. Children's Privacy

Scowld is not directed at children under 13. We do not knowingly collect personal information from children under 13.

## 13. Changes to This Policy

We may update this privacy policy from time to time. Changes will be reflected on this page with an updated date.

## 14. Contact

For privacy questions, contact:
**Apoorv Darshan** - [ad13dtu@gmail.com](mailto:ad13dtu@gmail.com)
