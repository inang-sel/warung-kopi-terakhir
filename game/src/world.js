// Warung Kopi Terakhir — the world: story state, puzzles and dialogue.
// No canvas here: this module only decides what happens when the player
// clicks, and how the scene changes over time. The renderer reads state.
import {
  HOTSPOTS,
  INVENTORY_SLOTS,
  LINES,
  SCORE_BOX,
  SCORE_SUGAR,
  SCORE_WATER,
  SCORE_WIN,
  STEP,
} from './config.js';

export const EVENT_NONE = 0;
export const EVENT_CLICK = 1;
export const EVENT_CHIME = 2;
export const EVENT_POUR = 4;
export const EVENT_WHISTLE = 8;
export const EVENT_WIN = 16;
export const EVENT_RADIO = 32;

const RAIN_COUNT = 70;

function makeRain() {
  const drops = [];
  for (let i = 0; i < RAIN_COUNT; i += 1) {
    drops.push({
      x: Math.random() * 1280,
      y: Math.random() * 720,
      speed: 420 + Math.random() * 260,
      length: 10 + Math.random() * 14,
    });
  }
  return drops;
}

function makeSteam() {
  const puffs = [];
  for (let i = 0; i < 14; i += 1) {
    puffs.push({ t: Math.random(), x: 0, size: 5 + Math.random() * 9 });
  }
  return puffs;
}

/** A fresh story: nothing solved, the key and the sugar in the strip. */
export function createWorld() {
  const world = {
    state: null,
    reset() {
      world.state = {
        started: false,
        won: false,
        playTime: 0,
        score: 0,
        boxOpen: false,
        cupOnTable: false,
        waterPoured: false,
        sugarAdded: false,
        coffeeReady: false,
        driverHere: false,
        driverX: 1240,
        served: false,
        selected: null,
        hover: null,
        hoverSlot: -1,
        radioOn: false,
        dialogue: LINES.intro,
        rain: makeRain(),
        steam: makeSteam(),
        titleRibbon: false,
      };
    },
    start() {
      world.state.started = true;
      world.state.dialogue = LINES.intro;
    },
  };
  world.reset();
  return world;
}

/** The hint Pak Darno gives when the player clicks him, by story progress. */
function darnoHint(state) {
  if (state.served) return LINES.afterWin;
  if (state.driverHere) return LINES.hintServe;
  if (state.coffeeReady) return LINES.hintDriver;
  if (state.waterPoured) return LINES.hintSugar;
  if (state.cupOnTable) return LINES.hintCup;
  return LINES.hintBoxLocked;
}

/** Which hotspot, if any, sits under this point in 1280x720 space. */
export function hotspotAt(state, x, y) {
  const order = ['sopir', 'cangkir', 'kotak', 'ketel', 'radio', 'darno'];
  for (const id of order) {
    if (id === 'cangkir' && !state.cupOnTable) continue;
    if (id === 'sopir' && !state.driverHere) continue;
    const r = HOTSPOTS[id];
    if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return id;
  }
  return null;
}

/** Which inventory slot, if any, sits under this point. */
export function slotAt(x, y) {
  for (let i = 0; i < INVENTORY_SLOTS.length; i += 1) {
    const s = INVENTORY_SLOTS[i];
    if (x >= s.x && x < s.x + s.w && y >= s.y && y < s.y + s.h) return i;
  }
  return -1;
}

// ---- story moves: each one changes state, dialogue and score. Shots and
// clicks both call these, so a staged screenshot is a real game state. ----

export function unlockBox(world) {
  const s = world.state;
  if (s.boxOpen) return EVENT_NONE;
  s.boxOpen = true;
  s.cupOnTable = true;
  s.score += SCORE_BOX;
  s.dialogue = LINES.boxOpened;
  return EVENT_CHIME;
}

export function pourWater(world) {
  const s = world.state;
  if (!s.cupOnTable) {
    s.dialogue = LINES.kettleNoCup;
    return EVENT_CLICK;
  }
  if (s.waterPoured) {
    s.dialogue = LINES.kettleDone;
    return EVENT_CLICK;
  }
  s.waterPoured = true;
  s.score += SCORE_WATER;
  s.dialogue = LINES.kettlePoured;
  return EVENT_POUR;
}

export function addSugar(world) {
  const s = world.state;
  if (!s.waterPoured) {
    s.dialogue = LINES.sugarWrong;
    return EVENT_CLICK;
  }
  if (s.sugarAdded) return EVENT_CLICK;
  s.sugarAdded = true;
  s.coffeeReady = true;
  s.score += SCORE_SUGAR;
  s.dialogue = LINES.sugarServed;
  return EVENT_CHIME;
}

export function arriveDriver(world) {
  const s = world.state;
  if (s.driverHere) return EVENT_NONE;
  s.driverHere = true;
  s.dialogue = LINES.driverArrives;
  return EVENT_WHISTLE;
}

export function serveCoffee(world) {
  const s = world.state;
  if (!s.driverHere || !s.coffeeReady || s.served) return EVENT_CLICK;
  s.served = true;
  s.won = true;
  s.score += SCORE_WIN;
  s.dialogue = LINES.serveWin;
  return EVENT_WIN;
}

/**
 * One click in the play scene. Inventory taps select an item; hotspot taps
 * use the selected item when one fits, otherwise they just look and talk.
 * Returns a bitmask of sound events for the audio module.
 */
export function clickAt(world, x, y) {
  const s = world.state;
  if (!s.started || s.won) return EVENT_NONE;
  const slot = slotAt(x, y);
  if (slot >= 0) {
    const id = INVENTORY_SLOTS[slot].id;
    s.selected = s.selected === id ? null : id;
    return EVENT_CLICK;
  }
  const hot = hotspotAt(s, x, y);
  if (hot === null) {
    s.dialogue = LINES.clickNothing;
    s.selected = null;
    return EVENT_CLICK;
  }
  if (hot === 'darno') {
    s.dialogue = darnoHint(s);
    return EVENT_CLICK;
  }
  if (hot === 'radio') {
    s.radioOn = !s.radioOn;
    s.dialogue = s.radioOn ? LINES.radioOn : LINES.radioOff;
    return EVENT_RADIO;
  }
  if (hot === 'kotak') {
    if (s.boxOpen) {
      s.dialogue = LINES.boxOpened;
      return EVENT_CLICK;
    }
    if (s.selected === 'kunci') {
      s.selected = null;
      return unlockBox(world);
    }
    s.dialogue = LINES.boxLocked;
    return EVENT_CLICK;
  }
  if (hot === 'ketel') {
    if (s.selected === 'kunci') {
      s.dialogue = LINES.keyWrong;
      return EVENT_CLICK;
    }
    return pourWater(world);
  }
  if (hot === 'cangkir') {
    if (s.selected === 'gula') {
      s.selected = null;
      return addSugar(world);
    }
    if (s.driverHere && s.coffeeReady) return serveCoffee(world);
    s.dialogue = s.waterPoured ? LINES.hintSugar : LINES.hintCup;
    return EVENT_CLICK;
  }
  if (hot === 'sopir') {
    if (s.coffeeReady) return serveCoffee(world);
    s.dialogue = LINES.driverArrives;
    return EVENT_CLICK;
  }
  return EVENT_CLICK;
}

/** Advance rain, steam, the driver's walk-in and the play clock. */
export function updateWorld(world, dt) {
  const s = world.state;
  for (const drop of s.rain) {
    drop.y += drop.speed * dt;
    drop.x -= drop.speed * 0.22 * dt;
    if (drop.y > 720) {
      drop.y = -20;
      drop.x = Math.random() * 1400;
    }
  }
  for (const puff of s.steam) {
    puff.t += dt * 0.45;
    if (puff.t > 1) puff.t = 0;
  }
  if (s.driverHere && s.driverX > 1120) s.driverX -= 130 * dt;
  if (s.started && !s.won) s.playTime += dt;
  if (s.coffeeReady && !s.driverHere) arriveDriver(world);
}

export { STEP };
