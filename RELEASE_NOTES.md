# Release notes

The iOS Release workflow publishes the GitHub Release for a `v<version>` tag with
the section below whose heading is exactly that tag (for example `## v2.0.2`).
Without a matching section, GitHub's generated notes are used instead. An empty
matching section, or more than one section with the same heading, fails the
release rather than publishing empty or ambiguous notes.

App Store "What's New" text is separate: it lives in `APPSTORE.md` (see
`store/README.md`).

## v2.2.0

**Bella and Ciel come to life**

- A new animation page of our own replaces Amica. The characters gesture, change expression, look at you, move their lips with their voice and react to what is said in every supported language. Drag, pinch and tap work.
- Each has a home that follows your time of day: Bella's sunny room and Ciel's city rooftop.
- Each has her own personality and voice.
- Bella is the default. The earlier default character is gone; anyone who used her gets Bella, with chats and settings unchanged.

**Voices and models**

- New: Gemini Live 1 and Gemini 4 Live, GPT-Live 1.2, Amazon Nova 2.5 Sonic, and Meta Muse Realtime Voice as a new provider.
- Models their provider still runs stay available, including `gemini-3.8-live`, `gpt-live-1` (until June 1, 2027) and `grok-voice-2.0`.
- ElevenLabs turns off its Default voices, such as Sarah, on December 31, 2026. Scowld now offers Talia, Jade and Maisie, which need a paid ElevenLabs plan.
- Scowld offers female voices from every provider.

**Also**

- New onboarding films and new App Store pictures for iPhone, iPad and iPhone Duo.
- Settings names the iPad correctly when you use one.

## v2.1.5

- Choose a character and a voice connection during onboarding, with new recorded Chat previews.
- Download LFM3 for on-device voice, or connect with Premium or a supported provider key.
- Control whether speaking interrupts a reply, and see when camera input is available.
- Fixed a microphone-related crash when returning to Chat.

## v2.1.4

Updated the developer’s Instagram link to @apoorvxi.

## v2.1.3

- Moved saved selections for retired or deprecated voice models to supported replacements and filtered them out of model discovery.
- Updated OpenAI Realtime transcription for saved conversations.
- Restored the developer's personal Instagram link in About and removed the dedicated Scowld account from the app, website, and App Store description.

## v2.1.2

- Removed the introductory free-trial offer. Weekly and yearly Premium plans start as paid subscriptions.
- Updated the paywall, Settings, website and App Store description to show the paid plans consistently.
- Existing purchases, active trial entitlements and non-expiring minute packs remain available.

## v2.1.1

- Refreshed the App Store screenshots for iPhone and iPad, and added an iPhone Duo outer-display screenshot set.
- Added the approved cartoon product-page header and search-results artwork; these assets use Apple's separate creative-asset review.
- Updated the RevenueCat purchases SDK to 5.98.0.
- Releases are built, signed and uploaded by apoorvdarshan/store-release, which also signs the source archive attached to this release (verification commands in store/README.md).

## v2.1.0

- Live voice conversations with Google Gemini Live, OpenAI Realtime, and xAI Grok Voice. Speak while the companion talks to interrupt a reply.
- Optional Scowld Premium lets you talk without an API key, with weekly or yearly plans and non-expiring minute packs. Bring your own supported provider key with no Scowld subscription; provider fees apply.
- Choose and preview built-in voices, with live lip sync and optional captions.
- Share optional camera context with Premium, Gemini, or OpenAI. Grok Voice does not support camera vision.
- Start a live conversation with the optional on-device wake-name feature. Conversations end after 90 seconds of silence or when you leave the Chat tab or the app.
- Live transcripts are saved on your device, and past chats can be reused as conversation context.
- Optional one-time tips in About support development and unlock no features.
- Updated community links, including Scowld's Product Hunt page.

This update replaces typed chat and separate speech-to-text/text-to-speech settings with live voice. Claude, Ollama, and the other text-only integrations are no longer offered. Existing saved keys for Gemini, OpenAI, and xAI remain available in Own API Key mode.

- Unit and UI tests run on every pull request (GitHub Actions, iOS simulator).
- Releases are built, signed and uploaded by GitHub Actions; every store step has its own switch.

## v2.0.1

- Streamlined onboarding with direct Privacy Policy and Terms links
- Simplified the About screen
- Character settings now show an editable default name and system prompt with a Clear option
- Minor fixes and refinements
