// Warung Kopi Terakhir — screenshot staging behind ?shot=cover|dialog|
// puzzle|win. Each scene is built by playing the real story moves forward
// from a fresh world, so a screenshot shows a genuine game state and the
// same shot always paints the same frame.
import { LINES } from './config.js';
import { SCREEN_PLAY, SCREEN_WIN } from './render.js';
import {
  addSugar,
  arriveDriver,
  pourWater,
  serveCoffee,
  unlockBox,
} from './world.js';

/** Stage `name` on `world`; returns the screen to draw over it. */
export function stageShot(name, world) {
  world.reset();
  world.start();
  if (name === 'dialog') {
    world.state.dialogue = LINES.hintBoxLocked;
    world.state.hover = 'darno';
    return { screen: SCREEN_PLAY };
  }
  if (name === 'puzzle') {
    unlockBox(world);
    world.state.hover = 'kotak';
    return { screen: SCREEN_PLAY };
  }
  if (name === 'win') {
    unlockBox(world);
    pourWater(world);
    addSugar(world);
    arriveDriver(world);
    world.state.driverX = 1120;
    world.state.playTime = 187;
    serveCoffee(world);
    return { screen: SCREEN_WIN };
  }
  // Cover: the opening scene, title ribbon on, Pak Darno's first line.
  world.state.titleRibbon = true;
  return { screen: SCREEN_PLAY };
}
