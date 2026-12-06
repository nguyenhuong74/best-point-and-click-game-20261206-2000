// The satchel strip: the inventory at the bottom of the screen, with its two
// objects — the brass key and the sardine. Click an object to arm it, then
// click a hotspot to use it there; click again to put it away.
import { PALETTE, STRIP_TOP } from './config.js';

export const SLOT_SIZE = 76;
export const SLOT_GAP = 16;
export const SLOT_Y = STRIP_TOP + 22;

/** The on-screen rectangle of each inventory slot, in stage coordinates. */
export function slotRects(state) {
  const items = state.inventory.filter((item) => item.taken);
  const totalWidth = items.length * SLOT_SIZE + (items.length - 1) * SLOT_GAP;
  const startX = (1280 - totalWidth) / 2;
  return items.map((item, i) => ({
    item,
    x: startX + i * (SLOT_SIZE + SLOT_GAP),
    y: SLOT_Y,
    w: SLOT_SIZE,
    h: SLOT_SIZE,
  }));
}

/** The inventory item whose slot holds (x, y), or null. */
export function itemAt(state, x, y) {
  for (const slot of slotRects(state)) {
    if (x >= slot.x && x <= slot.x + slot.w && y >= slot.y && y <= slot.y + slot.h) return slot.item;
  }
  return null;
}

function drawKey(ctx, x, y, size) {
  const s = size / 56;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = '#e8c97a';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(-8, 0, 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(1, 0);
  ctx.lineTo(24, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(18, 0);
  ctx.lineTo(18, 9);
  ctx.moveTo(24, 0);
  ctx.lineTo(24, 9);
  ctx.stroke();
  ctx.restore();
}

function drawSardine(ctx, x, y, size) {
  const s = size / 56;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#9fb4c8';
  ctx.beginPath();
  ctx.moveTo(-26, 0);
  ctx.quadraticCurveTo(-6, -14, 18, -4);
  ctx.quadraticCurveTo(26, 0, 18, 4);
  ctx.quadraticCurveTo(-6, 14, -26, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7d94a8';
  ctx.beginPath();
  ctx.moveTo(-26, 0);
  ctx.lineTo(-34, -8);
  ctx.lineTo(-34, 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1a1426';
  ctx.beginPath();
  ctx.arc(14, -3, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7d94a8';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-6, -8);
  ctx.lineTo(-2, 8);
  ctx.moveTo(2, -8);
  ctx.lineTo(6, 8);
  ctx.stroke();
  ctx.restore();
}

/** The strip itself: title, slots, item icons, and the armed-item glow. */
export function drawInventory(ctx, state) {
  ctx.fillStyle = PALETTE.stripBg;
  ctx.fillRect(0, STRIP_TOP, 1280, 120);
  ctx.fillStyle = PALETTE.accent;
  ctx.fillRect(0, STRIP_TOP, 1280, 2);
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = '600 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('S A T C H E L', 24, STRIP_TOP + 26);
  ctx.textAlign = 'right';
  ctx.fillText(state.selectedItem ? 'An item is armed — click a hotspot to use it' : 'Click an item, then click where to use it', 1256, STRIP_TOP + 26);
  ctx.textAlign = 'left';
  for (const slot of slotRects(state)) {
    const armed = state.selectedItem === slot.item.id;
    ctx.fillStyle = armed ? '#5a3d1e' : PALETTE.stripSlot;
    ctx.beginPath();
    ctx.roundRect(slot.x, slot.y, slot.w, slot.h, 8);
    ctx.fill();
    ctx.strokeStyle = armed ? PALETTE.accent : '#6b5578';
    ctx.lineWidth = armed ? 3 : 1.5;
    ctx.stroke();
    if (slot.item.id === 'brass-key') drawKey(ctx, slot.x + slot.w / 2, slot.y + slot.h / 2 - 8, 52);
    if (slot.item.id === 'sardine') drawSardine(ctx, slot.x + slot.w / 2, slot.y + slot.h / 2 - 8, 52);
    ctx.fillStyle = armed ? PALETTE.accent : PALETTE.text;
    ctx.font = '600 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(slot.item.name, slot.x + slot.w / 2, slot.y + slot.h - 10);
  }
  ctx.textAlign = 'left';
}
