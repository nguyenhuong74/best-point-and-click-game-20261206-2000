// The painted scene: dusk over Gull Rock harbour, drawn fresh every frame on
// the canvas with gradients and shapes only — no image files, no network.
// The lighthouse stands on the cliff at the left, the quay runs along the
// bottom, the rowboat bobs at the right, and the gull keeps his post.
import { PALETTE, SCENE_BOTTOM, STAGE } from './config.js';

const SEA_TOP = 380;
const QUAY_TOP = 520;

/** A soft radial glow, used for the sun, the lit lantern and the beam. */
function glow(ctx, x, y, radius, colour) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, colour);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function drawSky(ctx, time) {
  const g = ctx.createLinearGradient(0, 0, 0, SEA_TOP);
  g.addColorStop(0, PALETTE.skyTop);
  g.addColorStop(0.55, PALETTE.skyMid);
  g.addColorStop(0.9, PALETTE.skyLow);
  g.addColorStop(1, PALETTE.horizonGlow);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, STAGE.width, SEA_TOP);
  // Low sun, half sunk behind the sea.
  glow(ctx, 980, 372, 150, 'rgba(242, 166, 94, 0.85)');
  ctx.fillStyle = '#f7c873';
  ctx.beginPath();
  ctx.arc(980, 372, 46, 0, Math.PI * 2);
  ctx.fill();
  // Slow clouds, drifting with the clock.
  ctx.fillStyle = 'rgba(232, 201, 122, 0.16)';
  for (let i = 0; i < 4; i += 1) {
    const cx = ((i * 340 + time * 6) % (STAGE.width + 240)) - 120;
    const cy = 70 + i * 42;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 110, 16, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 60, cy + 8, 80, 13, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Early stars, high up where the dusk is deepest.
  ctx.fillStyle = 'rgba(244, 234, 210, 0.8)';
  const stars = [[80, 40], [210, 90], [360, 34], [520, 70], [700, 30], [1180, 60], [1080, 120], [40, 140]];
  for (const [sx, sy] of stars) {
    ctx.fillRect(sx, sy, 2, 2);
  }
}

function drawSea(ctx, time) {
  const g = ctx.createLinearGradient(0, SEA_TOP, 0, QUAY_TOP);
  g.addColorStop(0, PALETTE.seaLight);
  g.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = g;
  ctx.fillRect(0, SEA_TOP, STAGE.width, QUAY_TOP - SEA_TOP);
  // Sun road: a shimmering path of light on the water.
  ctx.fillStyle = 'rgba(247, 200, 115, 0.35)';
  for (let i = 0; i < 7; i += 1) {
    const y = SEA_TOP + 12 + i * 18;
    const w = 90 + i * 26 + Math.sin(time * 1.4 + i) * 8;
    ctx.fillRect(980 - w / 2, y, w, 5);
  }
  // Wave strokes.
  ctx.strokeStyle = 'rgba(244, 234, 210, 0.18)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i += 1) {
    const y = SEA_TOP + 24 + i * 14;
    ctx.beginPath();
    for (let x = 0; x <= STAGE.width; x += 32) {
      const yy = y + Math.sin(x * 0.02 + time * 1.1 + i * 2) * 3;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
}

function drawCliffAndLighthouse(ctx, state, time) {
  // Rocky cliff the lighthouse stands on.
  ctx.fillStyle = PALETTE.cliff;
  ctx.beginPath();
  ctx.moveTo(0, SEA_TOP + 30);
  ctx.lineTo(0, QUAY_TOP);
  ctx.lineTo(300, QUAY_TOP);
  ctx.lineTo(250, 300);
  ctx.lineTo(190, 250);
  ctx.lineTo(120, 260);
  ctx.lineTo(60, 330);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.cliffDark;
  ctx.beginPath();
  ctx.moveTo(60, 330);
  ctx.lineTo(190, 250);
  ctx.lineTo(250, 300);
  ctx.lineTo(300, QUAY_TOP);
  ctx.lineTo(180, QUAY_TOP);
  ctx.closePath();
  ctx.fill();
  // Lighthouse tower: cream wall, red band, gallery and lantern room.
  const lx = 118;
  ctx.fillStyle = PALETTE.lighthouseWall;
  ctx.beginPath();
  ctx.moveTo(lx - 34, 300);
  ctx.lineTo(lx - 24, 118);
  ctx.lineTo(lx + 24, 118);
  ctx.lineTo(lx + 34, 300);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.lighthouseBand;
  ctx.fillRect(lx - 30, 190, 60, 26);
  ctx.fillRect(lx - 27, 148, 54, 10);
  // Little window, warm from the keeper's lamp inside.
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(lx - 6, 240, 12, 18);
  ctx.strokeStyle = '#3a2b4d';
  ctx.lineWidth = 2;
  ctx.strokeRect(lx - 6, 240, 12, 18);
  // Gallery rail and lantern room.
  ctx.fillStyle = '#33243c';
  ctx.fillRect(lx - 32, 104, 64, 14);
  ctx.fillStyle = state.flags.lanternLit ? '#ffe9a8' : '#5c4a33';
  ctx.fillRect(lx - 22, 72, 44, 32);
  ctx.strokeStyle = '#241a30';
  ctx.lineWidth = 3;
  ctx.strokeRect(lx - 22, 72, 44, 32);
  ctx.beginPath();
  ctx.moveTo(lx - 26, 72);
  ctx.lineTo(lx, 52);
  ctx.lineTo(lx + 26, 72);
  ctx.closePath();
  ctx.fillStyle = '#a03d2e';
  ctx.fill();
  if (state.flags.lanternLit) {
    // The beam sweeps the sky once the lamp is lit.
    const sweep = Math.sin(time * 0.7) * 0.5;
    glow(ctx, lx, 88, 120, 'rgba(255, 217, 138, 0.55)');
    ctx.save();
    ctx.translate(lx, 88);
    ctx.rotate(sweep);
    const beam = ctx.createLinearGradient(0, 0, 560, 0);
    beam.addColorStop(0, 'rgba(255, 233, 168, 0.5)');
    beam.addColorStop(1, 'rgba(255, 233, 168, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.lineTo(560, -46);
    ctx.lineTo(560, 46);
    ctx.lineTo(0, 8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function drawQuay(ctx) {
  ctx.fillStyle = PALETTE.quayWood;
  ctx.fillRect(0, QUAY_TOP, STAGE.width, SCENE_BOTTOM - QUAY_TOP);
  ctx.fillStyle = PALETTE.quayWoodDark;
  for (let x = 0; x < STAGE.width; x += 96) {
    ctx.fillRect(x, QUAY_TOP, 3, SCENE_BOTTOM - QUAY_TOP);
  }
  ctx.fillRect(0, QUAY_TOP + 34, STAGE.width, 3);
  // Rope coils and a crate the keeper left behind.
  ctx.strokeStyle = '#c9a06b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(430, 566, 16, 0, Math.PI * 2);
  ctx.arc(430, 566, 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#7a5a35';
  ctx.fillRect(880, 540, 52, 44);
  ctx.strokeStyle = '#4e3421';
  ctx.lineWidth = 2;
  ctx.strokeRect(880, 540, 52, 44);
  ctx.beginPath();
  ctx.moveTo(880, 540);
  ctx.lineTo(932, 584);
  ctx.moveTo(932, 540);
  ctx.lineTo(880, 584);
  ctx.stroke();
}

function drawRowboat(ctx, time) {
  const bob = Math.sin(time * 1.3) * 4;
  const bx = 1000;
  const by = 452 + bob;
  ctx.fillStyle = '#5d3a22';
  ctx.beginPath();
  ctx.moveTo(bx - 90, by);
  ctx.quadraticCurveTo(bx - 60, by + 34, bx, by + 34);
  ctx.quadraticCurveTo(bx + 60, by + 34, bx + 90, by);
  ctx.lineTo(bx + 70, by + 6);
  ctx.lineTo(bx - 70, by + 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7a4e2c';
  ctx.fillRect(bx - 70, by + 2, 140, 8);
  // Oars shipped inside, and a lantern hanging from the stern.
  ctx.strokeStyle = '#c9a06b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(bx - 40, by - 4);
  ctx.lineTo(bx + 30, by - 26);
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(bx + 82, by - 8, 6, 0, Math.PI * 2);
  ctx.fill();
}

/** The whole painted scene, in draw order: sky, sea, cliff, boat, quay. */
export function drawScene(ctx, state, time) {
  drawSky(ctx, time);
  drawSea(ctx, time);
  drawCliffAndLighthouse(ctx, state, time);
  drawRowboat(ctx, time);
  drawQuay(ctx);
}
