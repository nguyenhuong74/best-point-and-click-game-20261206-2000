// Shared constants for The Lantern Keeper of Gull Rock: the stage size, the
// palette of the painted dusk scene, and the timing of the little animations.
export const STAGE = { width: 1280, height: 720 };
export const SCENE_BOTTOM = 600; // the painted scene ends here; below is the satchel strip
export const STRIP_TOP = 600;

export const PALETTE = {
  skyTop: '#241b3d',
  skyMid: '#5b2f55',
  skyLow: '#c96a3f',
  horizonGlow: '#f2a65e',
  seaDeep: '#1d3a52',
  seaLight: '#3f6d8a',
  cliff: '#4a3550',
  cliffDark: '#33243c',
  lighthouseWall: '#e8dcc8',
  lighthouseBand: '#a03d2e',
  lanternGlass: '#ffd98a',
  quayWood: '#6b4a2f',
  quayWoodDark: '#4e3421',
  sand: '#c9a06b',
  dialogueBg: 'rgba(24, 18, 38, 0.92)',
  dialogueBorder: '#e8c97a',
  stripBg: '#241a30',
  stripSlot: '#3a2b4d',
  text: '#f4ead2',
  textDim: '#cbbd9c',
  accent: '#e8c97a',
};

export const HOTSPOT_PULSE_MS = 900; // glow pulse period for usable hotspots
export const TYPEWRITER_MS_PER_CHAR = 18;
export const WALK_SPEED_PX_PER_S = 170;
export const WIN_BANNER_MS = 4000;
