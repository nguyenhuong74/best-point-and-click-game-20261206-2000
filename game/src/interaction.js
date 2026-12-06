// What happens when Milo is used on a hotspot: the story's little puzzle.
// The brass key opens the lantern; the sardine wins the gull's trust; the
// wrong item gets a gentle refusal; and using the key a second time, once
// the lamp is lit, turns the light on for good.
import { boatLine, gullLine, lanternLine, openDialogue } from './dialogue.js';
import { playClick, playLight, playSplash, playSquawk, playUnlock } from './audio.js';

function say(state, speaker, text, sound) {
  openDialogue(state, speaker, text);
  if (!state.muted && sound) sound();
}

/** Milo walks to a hotspot, then its answer plays. */
export function activateHotspot(state, spot) {
  state.miloTargetX = spot.walkToX;
  state.pendingHotspot = spot.id;
}

/** Run once Milo has arrived at the hotspot he was sent to. */
export function arriveAtHotspot(state) {
  const id = state.pendingHotspot;
  if (!id) return;
  state.pendingHotspot = null;
  if (state.selectedItem) {
    useItemOnHotspot(state, state.selectedItem, id);
    return;
  }
  if (id === 'lantern') {
    state.flags.lanternExamined = true;
    say(state, 'Milo', lanternLine(state), playClick);
  } else if (id === 'gull') {
    state.flags.metGull = true;
    say(state, 'Captain Beak', gullLine(state), playSquawk);
  } else if (id === 'boat') {
    state.flags.boatExamined = true;
    say(state, 'Milo', boatLine(state), playSplash);
  }
}

/** An armed satchel item used on a hotspot. */
export function useItemOnHotspot(state, itemId, hotspotId) {
  const used = itemId;
  state.selectedItem = null;
  if (hotspotId === 'lantern' && used === 'brass-key') {
    if (state.flags.lanternLit) {
      say(state, 'Milo', '“The lamp is already burning, bright as a second sun.”', playClick);
      return;
    }
    state.flags.lanternUnlocked = true;
    state.flags.lanternLit = true;
    state.flags.won = true;
    state.winBannerUntil = performance.now() + 4000;
    say(state, 'Milo', '“The key turns — the lamp catches — the beam sweeps out over the dark water. Gull Rock is lit!”', playLight);
    playUnlock();
    return;
  }
  if (hotspotId === 'gull' && used === 'sardine') {
    if (state.flags.fedGull) {
      say(state, 'Captain Beak', '“You already fed me once, keeper. A gull never forgets a sardine — and never asks for two.”', playSquawk);
      return;
    }
    state.flags.fedGull = true;
    state.flags.metGull = true;
    say(state, 'Captain Beak', '“Squawk! A sardine! Oh, you are a proper keeper. Listen: the lantern keyhole takes a brass key — and I have seen yours. Go on, light it.”', playSquawk);
    return;
  }
  if (hotspotId === 'lantern' && used === 'sardine') {
    say(state, 'Milo', '“The gull would love this sardine, but the lantern room wants a key, not lunch.”', playClick);
    return;
  }
  if (hotspotId === 'gull' && used === 'brass-key') {
    say(state, 'Captain Beak', '“Squawk! Put that key away — keys are for locks, not for gulls. A sardine, now, that is a different story.”', playSquawk);
    return;
  }
  if (hotspotId === 'boat' && used === 'brass-key') {
    say(state, 'Milo', '“The rowboat has no lock worth this key. The lantern does.”', playClick);
    return;
  }
  if (hotspotId === 'boat' && used === 'sardine') {
    say(state, 'Milo', '“Tossing a sardine into the rowboat only feeds the crabs. Save it for the gull.”', playClick);
    return;
  }
  say(state, 'Milo', '“That does not work here.”', playClick);
}
