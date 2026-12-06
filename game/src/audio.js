// Sound, synthesised live with WebAudio — no audio files, no network.
// A soft click for every answer, a gull's cry, and a little arpeggio when
// the lamp is lit. Everything is quiet until the player first interacts,
// because browsers only let sound start after a gesture.
let audioCtx = null;

function ctx() {
  if (audioCtx === null) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') void audioCtx.resume();
  return audioCtx;
}

function tone(freq, startIn, duration, type, volume) {
  const ac = ctx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t = ac.currentTime + startIn;
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(t);
  osc.stop(t + duration + 0.05);
}

/** A short wooden click when Milo answers a hotspot. */
export function playClick() {
  tone(620, 0, 0.09, 'triangle', 0.12);
  tone(930, 0.02, 0.07, 'sine', 0.08);
}

/** The gull's cry: two descending squawks. */
export function playSquawk() {
  const ac = ctx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = 'square';
  const t = ac.currentTime;
  osc.frequency.setValueAtTime(1400, t);
  osc.frequency.linearRampToValueAtTime(900, t + 0.16);
  osc.frequency.setValueAtTime(1500, t + 0.2);
  osc.frequency.linearRampToValueAtTime(950, t + 0.36);
  gain.gain.setValueAtTime(0.05, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(t);
  osc.stop(t + 0.42);
}

/** The brass key turning in the lock. */
export function playUnlock() {
  tone(340, 0, 0.08, 'square', 0.08);
  tone(510, 0.09, 0.08, 'square', 0.08);
  tone(680, 0.18, 0.14, 'square', 0.08);
}

/** The lamp catching: a rising arpeggio, then a warm held chord. */
export function playLight() {
  const notes = [523, 659, 784, 1047];
  notes.forEach((n, i) => tone(n, i * 0.09, 0.35, 'sine', 0.12));
  tone(1319, 0.4, 0.8, 'sine', 0.08);
}

/** A soft splash for the rowboat. */
export function playSplash() {
  const ac = ctx();
  if (!ac) return;
  const buffer = ac.createBuffer(1, ac.sampleRate * 0.25, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) * 0.25;
  }
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 900;
  src.connect(filter);
  filter.connect(ac.destination);
  src.start();
}
