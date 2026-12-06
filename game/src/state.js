// The game's state: what Milo carries, what he has done, and what the gull
// remembers. One plain object, created fresh by newGameState(), so a staged
// screenshot can start from a known state without touching the real rules.
export function newGameState() {
  return {
    // Where Milo stands on the quay (x in stage coordinates, y is fixed).
    miloX: 560,
    miloTargetX: 560,
    miloFacing: 1, // 1 faces right, -1 faces left
    miloWalking: false,
    // The satchel: two objects, always both present from the start.
    inventory: [
      { id: 'brass-key', name: 'Brass Key', taken: true },
      { id: 'sardine', name: 'Sardine', taken: true },
    ],
    selectedItem: null, // id of the satchel item armed for use, or null
    // Story flags. The gull's lines read these, so he remembers you.
    flags: {
      metGull: false,
      fedGull: false,
      lanternExamined: false,
      boatExamined: false,
      lanternUnlocked: false,
      lanternLit: false,
      won: false,
    },
    // Dialogue currently on screen, or null.
    dialogue: null, // { speaker, text, shown, startedAt }
    winBannerUntil: 0,
    muted: false,
    hovered: null, // hotspot id under the cursor, or null
    keyboardFocus: 0, // index into the hotspot list for Tab/arrow navigation
    message: '', // short status line for screen readers
  };
}

/** The two satchel items, in strip order. */
export function inventoryItems(state) {
  return state.inventory.filter((item) => item.taken);
}

/** True once the lighthouse beam is burning and the night is saved. */
export function isWon(state) {
  return state.flags.won;
}
