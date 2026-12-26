# Companion

The animated characters in Scowld: a small [Three.js](https://threejs.org) page that ships inside the iOS app and runs in a web view. It never talks to a network. The app tells it what happens in a conversation, and the page decides how the character moves, looks and reacts.

```bash
npm ci
npm test        # feelings, lips, gestures, licences, and whether the app has the latest page
npm run build   # writes ios/Scowld/Resources/companion.bundle
```

Run `npm run build` after every change here and commit the bundle with it. The app has no build step for this page.

## How it fits together

| File | What it does |
|------|--------------|
| `src/page.js` | What the app loads. Reads `window.scowldConfig` and offers `window.scowld.tell(event)` |
| `src/companion.js` | One character in one place, and the list of events it can be told |
| `src/director.js` | Decides what happens: stances, gestures, moods, camera moves, reactions to touch |
| `src/words.js` | Finds feelings in replies and in what the user says, in every language the app supports |
| `src/characters.js` | Who they are: how each one stands, moves, reacts and where they live |
| `src/gestures.js` | Every stance, gesture and hand shape, written for Bella's body in metres |
| `src/rig.js`, `src/body.js` | The skeleton: fits gestures to other bodies, bends joints only as far as people can, and glides from one pose to the next |
| `src/shell.js` | Measures the outside of the body and clothes, so arms go around them and hands can rest on them |
| `src/twist.js` | Spreads the turn of a hand along the sleeve, so cuffs don't wring |
| `src/face.js` | Moods, blinking, where the eyes go, and lips that follow the voice |
| `src/actor.js` | Loads a VRM model and puts skeleton, face, light and wind on it |
| `src/places/`, `src/scenery.js` | Where they live, drawn by code for every time of day |
| `src/stage.js`, `src/backdrop.js` | Camera, touch, resolution, and the soft background |

The Swift side is one file: `ios/Scowld/Character/Companion.swift`.

## Seeing it

`npm run film` photographs or films a character exactly as the app shows them, frame by frame. It needs Google Chrome, and ffmpeg for films.

```bash
npm run film -- bella picture.jpg --at 3 --hour 18
npm run film -- ciel film.mp4 --lasts 12 --scene talk.json
```

A scene is a list of what happens when. `tools/film.mjs` explains the format.

## Adding a character

1. Export a VRM from VRoid Studio with commercial use, changes and redistribution allowed. `npm test` refuses models whose own licence doesn't allow shipping them.
2. Shrink it: `node tools/pack-vrm.js in.vrm ../ios/Scowld/Resources/companion.bundle/vrm/<id>.vrm`
3. Describe them in `src/characters.js`, give them a place in `src/places/`, then run `npm run build` and `npm test`.
4. Add them to `CharacterPack.defaultPacks` in `ios/Scowld/Models/Personality.swift`, with a `preview-<id>` and a `screen-<id>` picture and an onboarding video.

## Licences

The page's own code is MIT, like the rest of Scowld. The libraries and the idle motion are listed in the bundle's `licenses.txt`, which `npm run build` writes. The models are not MIT: see the main [README](../README.md#license).
