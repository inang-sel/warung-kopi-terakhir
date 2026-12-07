// Warung Kopi Terakhir — mouse and keyboard input. Mouse positions are
// mapped from the page into 1280x720 game space; clicks and keys are queued
// and taken once a frame by the main loop.
import { VIEW_HEIGHT, VIEW_WIDTH } from './config.js';

export function createInput(canvas) {
  const input = {
    mouse: { x: 0, y: 0 },
    clicks: [],
    keys: [],

    takeClicks() {
      const taken = input.clicks;
      input.clicks = [];
      return taken;
    },

    takeKeys() {
      const taken = input.keys;
      input.keys = [];
      return taken;
    },
  };

  function toGame(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * VIEW_WIDTH,
      y: ((clientY - rect.top) / rect.height) * VIEW_HEIGHT,
    };
  }

  canvas.addEventListener('mousemove', (event) => {
    input.mouse = toGame(event.clientX, event.clientY);
  });

  canvas.addEventListener('click', (event) => {
    input.clicks.push(toGame(event.clientX, event.clientY));
  });

  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    input.keys.push(event.code);
  });

  return input;
}
