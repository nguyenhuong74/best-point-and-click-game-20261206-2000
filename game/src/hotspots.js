// The three hotspots: the lighthouse lantern, the rowboat, and Captain Beak
// the gull. Each one looks usable — a soft pulsing ring and a label on hover —
// and each answers in its own way, walking Milo over first.
import { PALETTE } from './config.js';
import { GULL_POSITION } from './characters.js';

export const HOTSPOTS = [
  {
    id: 'lantern',
    label: 'Lighthouse lantern',
    x: 118, y: 88, radius: 46,
    walkToX: 300,
    hint: 'The lantern room, high on the tower.',
  },
  {
    id: 'gull',
    label: 'Captain Beak, the gull',
    x: GULL_POSITION.x, y: GULL_POSITION.y - 6, radius: 44,
    walkToX: 620,
    hint: 'An old grey gull, keeping his post.',
  },
  {
    id: 'boat',
    label: 'The old rowboat',
    x: 1000, y: 470, radius: 78,
    walkToX: 880,
    hint: 'A rowboat, paint peeling, oars shipped.',
  },
];

/** The hotspot whose circle holds (x, y), or null. */
export function hotspotAt(x, y) {
  for (const spot of HOTSPOTS) {
    const dx = x - spot.x;
    const dy = y - spot.y;
    if (dx * dx + dy * dy <= spot.radius * spot.radius) return spot;
  }
  return null;
}

/** The hotspot the keyboard is focused on (Tab / arrows cycle through them). */
export function focusedHotspot(state) {
  return HOTSPOTS[state.keyboardFocus % HOTSPOTS.length];
}

/** Pulsing rings and hover labels over the three hotspots. */
export function drawHotspots(ctx, state, time) {
  for (const spot of HOTSPOTS) {
    const pulse = 0.55 + 0.35 * Math.sin((time * Math.PI * 2 * 1000) / 900);
    const active = state.hovered === spot.id || focusedHotspot(state).id === spot.id;
    ctx.strokeStyle = active ? PALETTE.accent : `rgba(232, 201, 122, ${0.35 + pulse * 0.3})`;
    ctx.lineWidth = active ? 3 : 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, spot.radius + (active ? 4 : 0), 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // A small dot at the centre so the ring reads as a target, not decoration.
    ctx.fillStyle = active ? PALETTE.accent : 'rgba(232, 201, 122, 0.7)';
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, 3, 0, Math.PI * 2);
    ctx.fill();
    if (state.hovered === spot.id) {
      ctx.font = '600 15px Georgia, serif';
      const w = ctx.measureText(spot.label).width + 20;
      const lx = Math.min(Math.max(spot.x - w / 2, 8), 1280 - w - 8);
      const ly = spot.y - spot.radius - 34;
      ctx.fillStyle = 'rgba(24, 18, 38, 0.9)';
      ctx.beginPath();
      ctx.roundRect(lx, ly, w, 26, 6);
      ctx.fill();
      ctx.fillStyle = PALETTE.text;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(spot.label, lx + w / 2, ly + 14);
    }
  }
}
