// The two characters, drawn as readable silhouettes: Milo, the young lantern
// keeper in his yellow oilskin coat, and Captain Beak, the old grey gull who
// keeps a post by the quay and remembers everything Milo does.
import { SCENE_BOTTOM } from './config.js';

const MILO_Y = 560; // feet on the quay
const GULL_X = 700;
const GULL_Y = 512;

/** Milo walks toward his target; returns true while he is still moving. */
export function updateMilo(state, dt) {
  const dx = state.miloTargetX - state.miloX;
  if (Math.abs(dx) < 2) {
    state.miloX = state.miloTargetX;
    state.miloWalking = false;
    return false;
  }
  state.miloFacing = dx > 0 ? 1 : -1;
  state.miloWalking = true;
  state.miloX += Math.sign(dx) * 170 * dt;
  return true;
}

export function drawMilo(ctx, state, time) {
  const x = state.miloX;
  const bob = state.miloWalking ? Math.abs(Math.sin(time * 10)) * 3 : Math.sin(time * 2) * 1.5;
  const y = MILO_Y - bob;
  const f = state.miloFacing;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(f, 1);
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 22, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Yellow oilskin coat, wide at the shoulders, narrow at the boots.
  ctx.fillStyle = '#e8b73c';
  ctx.beginPath();
  ctx.moveTo(-14, -58);
  ctx.quadraticCurveTo(0, -64, 14, -58);
  ctx.lineTo(18, -6);
  ctx.lineTo(-18, -6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c98f1e';
  ctx.fillRect(-18, -34, 36, 4);
  // Head, hair and the keeper's cap.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(2, -70, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5b3a1e';
  ctx.beginPath();
  ctx.arc(2, -73, 11, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e4a6b';
  ctx.fillRect(-9, -82, 24, 6);
  ctx.fillRect(8, -78, 12, 4);
  // One arm swings while he walks; the other holds his satchel strap.
  const swing = state.miloWalking ? Math.sin(time * 10) * 8 : 0;
  ctx.strokeStyle = '#e8b73c';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-12, -52);
  ctx.lineTo(-18, -30 + swing);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(12, -52);
  ctx.lineTo(16, -32);
  ctx.stroke();
  // Boots.
  ctx.fillStyle = '#33243c';
  ctx.fillRect(-14, -8, 11, 8);
  ctx.fillRect(3, -8, 11, 8);
  ctx.restore();
}

export function drawGull(ctx, state, time) {
  const x = GULL_X;
  const y = GULL_Y + Math.sin(time * 1.6) * 1.5;
  ctx.save();
  ctx.translate(x, y);
  // The post he perches on.
  ctx.fillStyle = '#4e3421';
  ctx.fillRect(-5, 8, 10, SCENE_BOTTOM - y - 8);
  // Grey body, white chest, black wingtips.
  ctx.fillStyle = '#8a94a6';
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 15, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f4f1e8';
  ctx.beginPath();
  ctx.ellipse(6, 4, 18, 10, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a3f4d';
  ctx.beginPath();
  ctx.ellipse(-14, -2, 16, 7, 0.5, 0, Math.PI * 2);
  ctx.fill();
  // Head, beak and the one sharp eye that never misses a sardine.
  ctx.fillStyle = '#f4f1e8';
  ctx.beginPath();
  ctx.arc(20, -14, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a13c';
  ctx.beginPath();
  ctx.moveTo(28, -16);
  ctx.lineTo(40, -12);
  ctx.lineTo(28, -10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1a1426';
  ctx.beginPath();
  ctx.arc(23, -16, 2, 0, Math.PI * 2);
  ctx.fill();
  // Thin orange legs gripping the post.
  ctx.strokeStyle = '#e8a13c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-4, 12);
  ctx.lineTo(-4, 20);
  ctx.moveTo(4, 12);
  ctx.lineTo(4, 20);
  ctx.stroke();
  ctx.restore();
}

/** Where the gull stands, for the hotspot table. */
export const GULL_POSITION = { x: GULL_X, y: GULL_Y };
