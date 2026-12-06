// The Lantern Keeper of Gull Rock — a point and click game in plain canvas.
// Milo, the new keeper, must light the lighthouse before dark: the gull
// knows the way, the sardine buys his trust, and the brass key opens the
// lantern room. Mouse and keyboard both play: click a hotspot (or Tab to it
// and press Enter), click a satchel item to arm it, then click a hotspot to
// use it there. No network, no assets beyond this folder.
import { STAGE, SCENE_BOTTOM, PALETTE } from './config.js';
import { newGameState } from './state.js';
import { drawScene } from './scene.js';
import { drawMilo, drawGull, updateMilo } from './characters.js';
import { HOTSPOTS, drawHotspots, focusedHotspot, hotspotAt } from './hotspots.js';
import { closeDialogue, dialogueDone, drawDialogue, drawWinBanner, openDialogue, skipDialogue, updateDialogue } from './dialogue.js';
import { drawInventory, itemAt } from './inventory.js';
import { activateHotspot, arriveAtHotspot } from './interaction.js';
import { stageShot } from './shots.js';
import { playClick } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const state = newGameState();
let screen = 'title'; // 'title' | 'play'
let lastTime = performance.now();
let startTime = performance.now();

// A staged screenshot (?shot=cover|lantern|lit) skips the title screen.
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) {
  screen = stageShot(shot, state);
  startTime = performance.now();
}

/** Fit the 1280x720 stage into the window, keeping its shape. */
function resize() {
  const scale = Math.min(window.innerWidth / STAGE.width, window.innerHeight / STAGE.height);
  canvas.width = Math.round(STAGE.width * scale);
  canvas.height = Math.round(STAGE.height * scale);
  canvas.style.width = `${canvas.width}px`;
  canvas.style.height = `${canvas.height}px`;
}
window.addEventListener('resize', resize);
resize();

/** Window pixels back into stage coordinates. */
function toStage(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * STAGE.width,
    y: ((event.clientY - rect.top) / rect.height) * STAGE.height,
  };
}

function setStatus(text) {
  state.message = text;
  statusEl.textContent = text;
}

function startGame() {
  screen = 'play';
  openDialogue(state, 'Milo', '“First night as keeper of Gull Rock. The lantern is dark, the gull is watching, and somewhere in my satchel there is a brass key. Time to get to work.”');
  setStatus('The game has begun. Click the lighthouse, the gull or the rowboat.');
}

canvas.addEventListener('mousemove', (event) => {
  if (screen !== 'play') return;
  const p = toStage(event);
  const spot = hotspotAt(p.x, p.y);
  state.hovered = spot ? spot.id : null;
  const item = p.y >= SCENE_BOTTOM ? itemAt(state, p.x, p.y) : null;
  canvas.style.cursor = spot || item ? 'pointer' : 'default';
});

canvas.addEventListener('click', (event) => {
  if (screen === 'title') {
    startGame();
    playClick();
    return;
  }
  const p = toStage(event);
  if (state.dialogue) {
    if (!dialogueDone(state)) {
      skipDialogue(state);
      return;
    }
    closeDialogue(state);
    return;
  }
  if (p.y >= SCENE_BOTTOM) {
    const item = itemAt(state, p.x, p.y);
    if (item) {
      state.selectedItem = state.selectedItem === item.id ? null : item.id;
      setStatus(state.selectedItem ? `${item.name} armed. Click a hotspot to use it.` : `${item.name} put away.`);
      playClick();
    }
    return;
  }
  const spot = hotspotAt(p.x, p.y);
  if (spot) {
    activateHotspot(state, spot);
    setStatus(`Milo walks to the ${spot.label}.`);
  }
});

window.addEventListener('keydown', (event) => {
  if (screen === 'title' && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    startGame();
    return;
  }
  if (screen !== 'play') return;
  if (event.key === 'Escape') {
    if (state.dialogue) closeDialogue(state);
    state.selectedItem = null;
    return;
  }
  if (state.dialogue) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!dialogueDone(state)) skipDialogue(state);
      else closeDialogue(state);
    }
    return;
  }
  if (event.key === 'Tab' || event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    const step = event.key === 'ArrowLeft' ? HOTSPOTS.length - 1 : 1;
    state.keyboardFocus = (state.keyboardFocus + step) % HOTSPOTS.length;
    const spot = focusedHotspot(state);
    state.hovered = spot.id;
    setStatus(`${spot.label}. ${spot.hint} Press Enter to use it.`);
    return;
  }
  if (event.key === 'Enter') {
    event.preventDefault();
    activateHotspot(state, focusedHotspot(state));
    return;
  }
  if (event.key === '1' || event.key === '2') {
    const items = state.inventory.filter((item) => item.taken);
    const item = items[Number(event.key) - 1];
    if (item) {
      state.selectedItem = state.selectedItem === item.id ? null : item.id;
      setStatus(state.selectedItem ? `${item.name} armed.` : `${item.name} put away.`);
    }
    return;
  }
  if (event.key.toLowerCase() === 'm') {
    state.muted = !state.muted;
    setStatus(state.muted ? 'Sound off.' : 'Sound on.');
  }
});

function drawTitle(time) {
  drawScene(ctx, state, time);
  drawMilo(ctx, state, time);
  drawGull(ctx, state, time);
  ctx.fillStyle = 'rgba(24, 18, 38, 0.72)';
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  ctx.fillStyle = PALETTE.accent;
  ctx.font = '700 52px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE LANTERN KEEPER', 640, 250);
  ctx.fillText('OF GULL ROCK', 640, 312);
  ctx.fillStyle = PALETTE.text;
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('A point and click tale of one keeper, one gull, and a lamp that must be lit.', 640, 360);
  ctx.font = '18px Georgia, serif';
  ctx.fillStyle = PALETTE.textDim;
  ctx.fillText('Click the lighthouse, the gull or the rowboat — and mind what the gull remembers.', 640, 400);
  const pulse = 0.6 + 0.4 * Math.sin(time * 3);
  ctx.fillStyle = `rgba(232, 201, 122, ${pulse})`;
  ctx.font = '700 24px Georgia, serif';
  ctx.fillText('— CLICK TO BEGIN —', 640, 470);
  ctx.textAlign = 'left';
}

function draw(now) {
  const time = (now - startTime) / 1000;
  ctx.setTransform(canvas.width / STAGE.width, 0, 0, canvas.height / STAGE.height, 0, 0);
  if (screen === 'title') {
    drawTitle(time);
    return;
  }
  drawScene(ctx, state, time);
  drawHotspots(ctx, state, time);
  drawGull(ctx, state, time);
  drawMilo(ctx, state, time);
  drawInventory(ctx, state);
  drawDialogue(ctx, state);
  drawWinBanner(ctx, state);
}

function frame(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;
  if (screen === 'play') {
    updateDialogue(state, now);
    updateMilo(state, dt);
    if (!state.miloWalking && state.pendingHotspot) arriveAtHotspot(state);
    if (state.flags.won && state.winBannerUntil !== Number.POSITIVE_INFINITY && now > state.winBannerUntil) {
      state.winBannerUntil = 0;
    }
  }
  draw(now);
  requestAnimationFrame(frame);
}

setStatus('The Lantern Keeper of Gull Rock. Click to begin.');
requestAnimationFrame(frame);
