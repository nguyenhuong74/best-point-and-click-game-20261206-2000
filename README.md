[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/nguyenhuong74/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/nguyenhuong74/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# The Lantern Keeper of Gull Rock

A complete point-and-click adventure in plain canvas, painted in code: dusk
over a harbour cove, a lighthouse gone dark, and Milo, the new keeper, on
his first night. Three hotspots answer back — the lantern room, the old
rowboat, and Captain Beak, a grey gull who keeps a post by the quay and
remembers everything Milo does. Feed the gull a sardine and he tells you
what the lantern needs; turn the brass key in the lock and the beam sweeps
out over the dark water.

## Play

Serve the `game/` folder with any static HTTP server and open it in desktop
Chrome, for example:

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080
```

No build step, no network requests, no external assets — every script, style
and sound (synthesised with WebAudio) ships inside `game/`.

## Controls

- **Mouse** — click a hotspot to walk over and use it; click a satchel item
  to arm it, then click a hotspot to use it there
- **Tab / arrow keys** — move between hotspots, **Enter** to use one
- **1 / 2** — arm the brass key / the sardine
- **Esc** — close a dialogue, put an item away · **M** — mute

## The puzzle

The lantern room is locked. The gull knows the keyhole takes a brass key —
and he will only say so after a sardine. Wrong items get a gentle refusal,
and the right ones change what the gull says next, because he remembers.

## Source layout

- `game/src/config.js` — stage size, palette, timings
- `game/src/state.js` — game state, inventory, story flags
- `game/src/scene.js` — the painted harbour: sky, sea, cliff, lighthouse, quay
- `game/src/characters.js` — Milo and Captain Beak, drawn as silhouettes
- `game/src/hotspots.js` — the three hotspots, hover labels, pulsing rings
- `game/src/dialogue.js` — dialogue lines, typewriter, the gull's memory
- `game/src/inventory.js` — the satchel strip and its two objects
- `game/src/interaction.js` — what each hotspot and item combination does
- `game/src/audio.js` — WebAudio synth: clicks, squawks, the lamp catching
- `game/src/shots.js` — the staged screenshot scenes (`?shot=cover|lantern|lit`)
- `game/src/main.js` — input, loop, title screen, rendering

MIT licensed; see `LICENSE`.
