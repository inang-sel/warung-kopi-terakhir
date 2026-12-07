// Warung Kopi Terakhir — boot and the one loop. Input is read every frame,
// the world advances in fixed 1/60 s steps, and the renderer paints what is
// there. The game moves between three screens: title, play and win.
//
// ?shot=cover|dialog|puzzle|win stages that scene instead of running the
// loop, paints it twice and sets window.__shotReady for a screenshot.
import { STEP } from './config.js';
import {
  EVENT_CHIME,
  EVENT_CLICK,
  EVENT_POUR,
  EVENT_RADIO,
  EVENT_WHISTLE,
  EVENT_WIN,
  clickAt,
  createWorld,
  hotspotAt,
  slotAt,
  updateWorld,
} from './world.js';
import { createAudio } from './audio.js';
import { createInput } from './input.js';
import { createRenderer, SCREEN_PLAY, SCREEN_TITLE, SCREEN_WIN } from './render.js';
import {
  drawDialogueBar,
  drawHUD,
  drawInventory,
  drawTitle,
  drawWin,
} from './ui.js';
import { stageShot } from './shots.js';

const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const world = createWorld();
const renderer = createRenderer(canvas);
const audio = createAudio();
// Exposed for play-testing: a test driver can read world.state directly.
window.__world = world;

function playSound(events) {
  if (events & EVENT_WIN) audio.win();
  else if (events & EVENT_CHIME) audio.chime();
  else if (events & EVENT_POUR) audio.pour();
  else if (events & EVENT_WHISTLE) audio.whistle();
  else if (events & EVENT_CLICK) audio.click();
}

/** Paint the scene plus the overlays for one screen. */
function drawFrame(screen) {
  const state = world.state;
  renderer.drawScene(state);
  if (screen === SCREEN_TITLE) {
    drawTitle(ctx, state);
    return;
  }
  drawHUD(ctx, state, audio.muted);
  drawDialogueBar(ctx, state);
  drawInventory(ctx, state);
  if (screen === SCREEN_WIN) drawWin(ctx, state);
}

function runShot(name) {
  const scene = stageShot(name, world);
  let painted = 0;
  function paint() {
    drawFrame(scene.screen);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas);
  let screen = SCREEN_TITLE;
  let accumulator = 0;
  let last = performance.now();

  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    world.reset();
    world.start();
    accumulator = 0;
    screen = SCREEN_PLAY;
    announce('Bermain. Klik barang dan tempat di warung.');
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;

    for (const code of input.takeKeys()) {
      if (code === 'KeyM') {
        audio.ensure();
        const muted = audio.toggleMute();
        announce(muted ? 'Suara dimatikan.' : 'Suara dinyalakan.');
      }
      if ((code === 'Enter' || code === 'Space') && screen !== SCREEN_PLAY) startGame();
    }

    for (const click of input.takeClicks()) {
      audio.ensure();
      if (screen === SCREEN_TITLE || screen === SCREEN_WIN) {
        startGame();
        continue;
      }
      const events = clickAt(world, click.x, click.y);
      audio.setRadio(world.state.radioOn);
      playSound(events);
      if (world.state.won) {
        screen = SCREEN_WIN;
        announce('Tamat. Sopir bus mendapat kopinya.');
      }
    }

    // Hover: a pointer cursor and a gold outline over what answers back.
    const mouse = input.mouse;
    if (screen === SCREEN_PLAY) {
      const slot = slotAt(mouse.x, mouse.y);
      world.state.hoverSlot = slot;
      world.state.hover = slot >= 0 ? null : hotspotAt(world.state, mouse.x, mouse.y);
      canvas.style.cursor = world.state.hover || slot >= 0 ? 'pointer' : 'default';
    } else {
      world.state.hover = null;
      canvas.style.cursor = 'pointer';
    }

    while (accumulator >= STEP) {
      if (screen === SCREEN_PLAY) updateWorld(world, STEP);
      accumulator -= STEP;
    }

    drawFrame(screen);
  }

  announce('Warung Kopi Terakhir. Klik atau tekan Enter untuk mulai.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
