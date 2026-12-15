# Twinlight Tales — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/janiyabautista613/spot-difference-dec15/rank.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/janiyabautista613/spot-difference-dec15/reward.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261215-0400)

A storybook spot-the-difference game in six illustrated chapters. Two
near-identical pictures sit side by side — the original and its twin —
and the twin is hiding secrets: a lighthouse that changed its stripes, a
cat who gained a party hat, a moon that changed its phase. Find them all
before the lanterns dim.

![Lantern Harbor at Dusk, mid-hunt](screenshots/1-lantern-harbor.jpg)
![Starlight Night Market, with a hint glowing](screenshots/2-night-market.jpg)
![Aurora Observatory](screenshots/3-aurora-observatory.jpg)
![Chapter map](screenshots/4-chapter-map.jpg)

## How to play

Serve the `game/` folder with any static file server and open it in a
desktop browser — no build step, no network requests, everything is
drawn in code on canvas:

```sh
python3 -m http.server --directory game 8080
# then open http://localhost:8080
```

- **Click either picture** where the twins differ. A gold ring marks the
  find on both panels and the big counter shows how many remain.
- Wrong clicks cost points and seconds and break your streak.
- **Hint** (H) makes a lantern glow around one secret, at a price.
- **Magnifier** (M) zooms either picture under your cursor.
- Keyboard: arrow keys move the reticle, **Enter** marks, **Tab** swaps
  panel, **P** pauses, **R** restarts.

## Chapters

| Chapter | Scene | Differences |
| --- | --- | --- |
| 1 · The Coast | Lantern Harbor at Dusk | 8 |
| 2 · The Village | Mosswood Bakery Lane | 8 |
| 3 · The Glasshouse | The Clockwork Conservatory | 9 |
| 4 · The Fair | Starlight Night Market | 9 |
| 5 · The Fields | Puddleduck Farm Morning | 10 |
| 6 · The Snowline | Aurora Observatory | 10 |

54 differences in all: colour swaps, missing and added objects, moved
details, changed patterns, numbers and letters — each defined as data
with an exact click radius, so every hunt is fair.

## Features

- Three modes: Cozy (6:00, 5 hints), Classic (4:00, 3 hints),
  Blitz (2:15, 2 hints), with escalating mistake penalties
- Streak scoring, hurry bonuses, flawless and no-hint bonuses, 3-star
  chapter ratings, progression unlocks, saved best scores
- Chapter map with live-painted thumbnails, how-to overlay, pause,
  win celebration with a full reveal list, time-up reveal of the misses
- Synthesised WebAudio chimes (no audio files), mute and reduced-motion
  toggles, progress saved in localStorage
- Every scene is procedural canvas art — layered skies, string lights,
  characters, signage and texture speckle, identical between twins
  except for the deliberate differences

## Layout

- `game/index.html`, `game/styles.css` — page and storybook UI
- `game/src/scenes-data.js` — chapter catalogue and difference data
- `game/src/paint-helpers.js` — shared canvas paintbox
- `game/src/paint-*.js` — the six scene painters
- `game/src/scoring-and-progress.js` — pure scoring/star/progress rules
- `game/src/audio-synth.js` — WebAudio sound bank
- `game/src/main-game.js` — controller: input, timer, markers, overlays
- `main.ts` — make.fun hand-in (copies `game/` + `screenshots/`, writes
  the dossier); `MAKEFUN_OUTPUT_DIR` stands in for `/output`
- `tests/` — node tests for data, rules and painters:
  `node --test tests/game-logic.test.mjs`

## License

MIT — see [LICENSE](LICENSE).
