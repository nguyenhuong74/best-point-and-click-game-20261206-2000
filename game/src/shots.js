// The screenshot scenes behind ?shot=cover|lantern|lit. Each one sets the
// game to a real state the rules can reach — the cover opens the gull's
// dialogue, lantern shows the key turning, lit shows the beam burning — so
// every screenshot is a frame of the game itself, played by its own code.
import { openDialogue } from './dialogue.js';
import { playLight } from './audio.js';

/**
 * Stage the named scene on a fresh state and return the screen to draw.
 * Any other name stages the opening scene.
 */
export function stageShot(name, state) {
  if (name === 'lantern') {
    state.miloX = 300;
    state.miloTargetX = 300;
    state.selectedItem = null;
    state.flags.metGull = true;
    state.flags.fedGull = true;
    state.flags.lanternUnlocked = true;
    state.flags.lanternLit = true;
    state.flags.won = true;
    state.winBannerUntil = Number.POSITIVE_INFINITY;
    openDialogue(state, 'Milo', '“The key turns — the lamp catches — the beam sweeps out over the dark water. Gull Rock is lit!”');
    state.dialogue.shown = state.dialogue.text.length;
    state.dialogue.startedAt = -100000;
    return 'play';
  }
  if (name === 'lit') {
    state.miloX = 420;
    state.miloTargetX = 420;
    state.flags.metGull = true;
    state.flags.fedGull = true;
    state.flags.lanternUnlocked = true;
    state.flags.lanternLit = true;
    state.flags.won = true;
    state.winBannerUntil = Number.POSITIVE_INFINITY;
    openDialogue(state, 'Captain Beak', '“Squawk! You are alright, keeper. The lamp waits for your key — the dark is coming, and the boats out there are counting on it.”');
    state.dialogue.shown = state.dialogue.text.length;
    state.dialogue.startedAt = -100000;
    return 'play';
  }
  // cover: Milo by the quay, the gull mid-sentence, both satchel items visible.
  state.miloX = 560;
  state.miloTargetX = 560;
  state.flags.metGull = true;
  openDialogue(state, 'Captain Beak', '“Squawk! Hold on, hold on. You are the new keeper, are you? Milo, was it? I have watched this rock for eleven winters. Mind the lantern — it goes dark tonight if nobody lights it.”');
  state.dialogue.shown = state.dialogue.text.length;
    state.dialogue.startedAt = -100000;
  return 'play';
}

export { playLight };
