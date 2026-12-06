// Dialogue: the lines Milo and Captain Beak trade, and the gull's memory.
// The gull's answer changes with what Milo has already done — feed him once
// and he never forgets it — which is the game's one small puzzle of trust.
import { PALETTE, TYPEWRITER_MS_PER_CHAR } from './config.js';

export function openDialogue(state, speaker, text) {
  state.dialogue = { speaker, text, shown: 0, startedAt: performance.now() };
  state.message = `${speaker}: ${text}`;
}

export function closeDialogue(state) {
  state.dialogue = null;
}

/** Advance the typewriter; returns true while letters are still appearing. */
export function updateDialogue(state, now) {
  const d = state.dialogue;
  if (!d) return false;
  const target = Math.min(d.text.length, Math.floor((now - d.startedAt) / TYPEWRITER_MS_PER_CHAR));
  d.shown = target;
  return d.shown < d.text.length;
}

export function dialogueDone(state) {
  const d = state.dialogue;
  return d !== null && d.shown >= d.text.length;
}

export function skipDialogue(state) {
  if (state.dialogue) state.dialogue.shown = state.dialogue.text.length;
}

/** What the gull says, remembering whether Milo has met him or fed him. */
export function gullLine(state) {
  if (state.flags.fedGull) {
    return '“Squawk! You are alright, keeper. The lamp waits for your key — the dark is coming, and the boats out there are counting on it.”';
  }
  if (state.flags.metGull) {
    return '“Still here, keeper? A sardine would loosen my tongue considerably. Gulls remember kindness. Gulls also remember empty hands.”';
  }
  return '“Squawk! Hold on, hold on. You are the new keeper, are you? Milo, was it? I have watched this rock for eleven winters. Mind the lantern — it goes dark tonight if nobody lights it.”';
}

/** The lantern's answer: locked, unlocked, or already burning. */
export function lanternLine(state) {
  if (state.flags.lanternLit) return '“The beam sweeps the dusk, steady and bright. Gull Rock is safe tonight.”';
  if (state.flags.lanternUnlocked) return '“The lock clicks open. Now turn the lamp — the dark is already gathering.”';
  return '“The lantern room is locked tight, and the keyhole is shaped like a brass key. The sardine in your satchel will not help here.”';
}

/** The rowboat's answer, which changes once Milo has looked at it. */
export function boatLine(state) {
  if (state.flags.boatExamined) {
    return '“The old rowboat again. Your father rowed her out every dawn, rain or shine. She is sound still — but tonight the light matters more than the sea.”';
  }
  return '“The old rowboat, paint peeling, oars shipped. Your father rowed her out every dawn. She could wait — the lantern cannot.”';
}

/** The win banner, drawn over the scene once the lamp is lit. */
export function drawDialogue(ctx, state) {
  const d = state.dialogue;
  if (!d) return;
  const boxX = 140;
  const boxY = 12;
  const boxW = 1000;
  const boxH = 108;
  ctx.fillStyle = PALETTE.dialogueBg;
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.dialogueBorder;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.accent;
  ctx.font = '700 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(d.speaker.toUpperCase(), boxX + 24, boxY + 30);
  ctx.fillStyle = PALETTE.text;
  ctx.font = 'italic 20px Georgia, serif';
  wrapText(ctx, d.text.slice(0, d.shown), boxX + 24, boxY + 62, boxW - 48, 26);
  if (dialogueDone(state)) {
    ctx.fillStyle = PALETTE.textDim;
    ctx.font = '14px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('click to continue ▸', boxX + boxW - 20, boxY + boxH - 12);
  }
}

/** Word-wrap a string into lines inside `maxWidth`. */
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let lineY = y;
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      ctx.fillText(line, x, lineY);
      line = word;
      lineY += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, lineY);
}

/** The golden banner that closes the game once the lamp burns. */
export function drawWinBanner(ctx, state) {
  if (!state.flags.won) return;
  ctx.fillStyle = 'rgba(24, 18, 38, 0.85)';
  ctx.fillRect(0, 250, 1280, 110);
  ctx.strokeStyle = PALETTE.accent;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 250);
  ctx.lineTo(1280, 250);
  ctx.moveTo(0, 360);
  ctx.lineTo(1280, 360);
  ctx.stroke();
  ctx.fillStyle = PALETTE.accent;
  ctx.font = '700 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('✦ THE LIGHT IS LIT ✦', 640, 300);
  ctx.fillStyle = PALETTE.text;
  ctx.font = 'italic 19px Georgia, serif';
  ctx.fillText('Gull Rock is safe tonight — and Captain Beak approves. The end.', 640, 336);
}
