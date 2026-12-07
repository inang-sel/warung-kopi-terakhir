// Warung Kopi Terakhir — the painted scene. Everything is drawn with canvas
// shapes and gradients: a Jakarta night street, the warm-lit coffee stall,
// Pak Darno behind the counter, the three hotspots, the cup, the driver and
// the rain. No images, no files: the picture is code.
import { HOTSPOTS, PALETTE, VIEW_HEIGHT, VIEW_WIDTH } from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_WIN = 'win';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawSky(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 380);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(1, PALETTE.skyBottom);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW_WIDTH, 380);
  // Moon with a soft halo.
  const halo = ctx.createRadialGradient(1080, 92, 8, 1080, 92, 90);
  halo.addColorStop(0, 'rgba(240, 230, 190, 0.55)');
  halo.addColorStop(1, 'rgba(240, 230, 190, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(980, 0, 200, 190);
  ctx.fillStyle = '#efe3b0';
  ctx.beginPath();
  ctx.arc(1080, 92, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(190, 175, 130, 0.6)';
  ctx.beginPath();
  ctx.arc(1068, 84, 7, 0, Math.PI * 2);
  ctx.arc(1092, 100, 5, 0, Math.PI * 2);
  ctx.fill();
  // Stars.
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  const stars = [[80, 60], [210, 120], [340, 50], [470, 100], [620, 60], [760, 130], [940, 50], [1180, 170], [150, 200], [560, 160]];
  for (const [x, y] of stars) ctx.fillRect(x, y, 2, 2);
}

function drawBuildings(ctx) {
  const blocks = [
    { x: 0, w: 150, h: 210, c: '#0e1626' },
    { x: 150, w: 110, h: 160, c: '#101a2e' },
    { x: 260, w: 90, h: 240, c: '#0d1524' },
    { x: 1020, w: 130, h: 200, c: '#0e1728' },
    { x: 1150, w: 130, h: 150, c: '#101a2e' },
  ];
  for (const b of blocks) {
    ctx.fillStyle = b.c;
    ctx.fillRect(b.x, 360 - b.h, b.w, b.h);
  }
  // A few lit windows.
  ctx.fillStyle = 'rgba(255, 205, 110, 0.85)';
  const windows = [[40, 190, 18, 22], [90, 230, 18, 22], [180, 230, 16, 20], [1060, 200, 18, 22], [1190, 240, 16, 20], [300, 150, 14, 18]];
  for (const [x, y, w, h] of windows) ctx.fillRect(x, y, w, h);
}

function drawRoad(ctx) {
  ctx.fillStyle = PALETTE.road;
  ctx.fillRect(0, 560, VIEW_WIDTH, 160);
  // Wet reflections: soft vertical streaks under the stall lamp.
  const streak = ctx.createLinearGradient(0, 560, 0, 720);
  streak.addColorStop(0, 'rgba(255, 202, 106, 0.28)');
  streak.addColorStop(1, 'rgba(255, 202, 106, 0)');
  ctx.fillStyle = streak;
  ctx.fillRect(520, 560, 260, 160);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.fillRect(120, 620, 300, 4);
  ctx.fillRect(900, 660, 260, 4);
  ctx.fillStyle = 'rgba(255, 202, 106, 0.10)';
  ctx.beginPath();
  ctx.ellipse(650, 640, 130, 12, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawStringLights(ctx) {
  ctx.strokeStyle = 'rgba(40, 30, 20, 0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(280, 296);
  ctx.quadraticCurveTo(650, 330, 1020, 296);
  ctx.stroke();
  const colors = ['#ffd27a', '#ff9d6b', '#9fd8ff', '#ffd27a', '#ffb3c2'];
  for (let i = 0; i < 11; i += 1) {
    const t = i / 10;
    const x = 280 + t * 740;
    const y = 296 + Math.sin(t * Math.PI) * 26;
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.arc(x, y + 8, 7, 0, Math.PI * 2);
    ctx.fill();
    const glow = ctx.createRadialGradient(x, y + 8, 2, x, y + 8, 18);
    glow.addColorStop(0, 'rgba(255, 210, 122, 0.6)');
    glow.addColorStop(1, 'rgba(255, 210, 122, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y + 8, 18, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawStallFrame(ctx) {
  // Posts and striped awning.
  ctx.fillStyle = '#3a2417';
  ctx.fillRect(296, 330, 16, 230);
  ctx.fillRect(996, 330, 16, 230);
  for (let i = 0; i < 8; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? PALETTE.awningRed : PALETTE.awningCream;
    const x = 280 + i * 92;
    ctx.beginPath();
    ctx.moveTo(x, 292);
    ctx.lineTo(x + 92, 292);
    ctx.lineTo(x + 84, 336);
    ctx.lineTo(x + 8, 336);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
  ctx.fillRect(280, 330, 740, 8);
  // Back wall and shelf with jars.
  ctx.fillStyle = '#2c1e14';
  ctx.fillRect(320, 340, 680, 92);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(820, 384, 180, 10);
  const jarColors = ['#b5762e', '#7a9b4a', '#8a4a3a'];
  jarColors.forEach((c, i) => {
    ctx.fillStyle = c;
    roundRect(ctx, 836 + i * 52, 348, 36, 36, 6);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.fillRect(842 + i * 52, 354, 6, 22);
  });
  // Hanging lamp and its warm pool of light.
  ctx.strokeStyle = '#241a12';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(640, 336);
  ctx.lineTo(640, 356);
  ctx.stroke();
  const glow = ctx.createRadialGradient(640, 372, 6, 640, 372, 260);
  glow.addColorStop(0, 'rgba(255, 202, 106, 0.5)');
  glow.addColorStop(1, 'rgba(255, 202, 106, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(380, 120, 520, 520);
  ctx.fillStyle = '#3a2a18';
  ctx.beginPath();
  ctx.moveTo(622, 356);
  ctx.lineTo(658, 356);
  ctx.lineTo(648, 380);
  ctx.lineTo(632, 380);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.beginPath();
  ctx.arc(640, 382, 10, 0, Math.PI * 2);
  ctx.fill();
}

function drawCounter(ctx) {
  ctx.fillStyle = PALETTE.woodLight;
  ctx.fillRect(320, 432, 680, 128);
  ctx.fillStyle = PALETTE.woodDark;
  for (let x = 340; x < 1000; x += 56) ctx.fillRect(x, 440, 4, 112);
  ctx.fillStyle = '#a8764a';
  ctx.fillRect(320, 432, 680, 12);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.fillRect(320, 548, 680, 12);
}

function drawKettle(ctx, state) {
  // Small stove, then the kettle with a spout and handle.
  ctx.fillStyle = '#1c1c22';
  roundRect(ctx, 372, 440, 96, 22, 4);
  ctx.fill();
  ctx.fillStyle = '#2a2a32';
  ctx.fillRect(384, 432, 72, 10);
  ctx.fillStyle = '#c8ccd4';
  ctx.beginPath();
  ctx.ellipse(420, 408, 34, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#9aa0ab';
  ctx.beginPath();
  ctx.moveTo(388, 400);
  ctx.lineTo(362, 384);
  ctx.lineTo(368, 374);
  ctx.lineTo(392, 388);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#7d838e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(448, 398, 16, -1.2, 1.2);
  ctx.stroke();
  ctx.fillStyle = '#6d727c';
  ctx.beginPath();
  ctx.arc(420, 384, 6, 0, Math.PI * 2);
  ctx.fill();
  // Steam curls.
  for (const puff of state.steam) {
    const px = 420 + Math.sin(puff.t * 9) * 7;
    const py = 376 - puff.t * 46;
    ctx.fillStyle = `rgba(230, 235, 245, ${0.55 * (1 - puff.t)})`;
    ctx.beginPath();
    ctx.arc(px, py, puff.size * (0.6 + puff.t * 0.8), 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawRadio(ctx, state) {
  ctx.fillStyle = '#4a2f1d';
  roundRect(ctx, 892, 338, 94, 52, 6);
  ctx.fill();
  ctx.fillStyle = '#2c1c10';
  ctx.beginPath();
  ctx.arc(914, 364, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a6a45';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(914, 364, 13, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#e8d9a0';
  ctx.fillRect(936, 350, 38, 12);
  ctx.fillStyle = '#a83232';
  ctx.fillRect(936 + (state.radioOn ? 22 : 6), 353, 4, 6);
  ctx.strokeStyle = '#c8ccd4';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(972, 340);
  ctx.lineTo(988, 306);
  ctx.stroke();
  if (state.radioOn) {
    ctx.fillStyle = 'rgba(255, 210, 122, 0.9)';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('♪', 960, 330);
    ctx.fillText('♫', 976, 318);
  }
}

function drawCashBox(ctx, state) {
  const x = 976;
  const y = 440;
  ctx.fillStyle = '#3d2c1a';
  roundRect(ctx, x, y, 104, 50, 6);
  ctx.fill();
  ctx.fillStyle = '#54391f';
  ctx.fillRect(x, y, 104, 20);
  if (state.boxOpen) {
    // Lid swung open, gold glinting inside.
    ctx.fillStyle = '#6b4a26';
    ctx.beginPath();
    ctx.moveTo(x + 4, y + 4);
    ctx.lineTo(x + 40, y - 34);
    ctx.lineTo(x + 100, y - 34);
    ctx.lineTo(x + 100, y + 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffd27a';
    ctx.beginPath();
    ctx.arc(x + 52, y + 34, 9, 0, Math.PI * 2);
    ctx.arc(x + 76, y + 38, 7, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#d8b25a';
    ctx.beginPath();
    ctx.arc(x + 52, y + 26, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3d2c1a';
    ctx.fillRect(x + 49, y + 24, 6, 12);
  }
}

function drawCup(ctx, state) {
  if (!state.cupOnTable) return;
  const x = 692;
  const y = 448;
  ctx.fillStyle = '#2f6fb2';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + 62, y);
  ctx.lineTo(x + 56, y + 34);
  ctx.lineTo(x + 6, y + 34);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2f6fb2';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x + 66, y + 16, 11, -1.4, 1.4);
  ctx.stroke();
  ctx.fillStyle = '#3a2a18';
  ctx.beginPath();
  ctx.ellipse(x + 31, y + 2, 26, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  if (state.waterPoured) {
    for (const puff of state.steam) {
      const px = x + 31 + Math.sin(puff.t * 8 + 2) * 5;
      const py = y - 6 - puff.t * 34;
      ctx.fillStyle = `rgba(230, 235, 245, ${0.5 * (1 - puff.t)})`;
      ctx.beginPath();
      ctx.arc(px, py, puff.size * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  if (state.sugarAdded) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText('✦', x + 24, y - 8);
  }
}

function drawDarno(ctx, state) {
  const cx = 645;
  // Body and apron, behind the counter.
  ctx.fillStyle = '#4a3b2c';
  ctx.beginPath();
  ctx.moveTo(cx - 62, 560);
  ctx.quadraticCurveTo(cx - 66, 420, cx - 40, 398);
  ctx.lineTo(cx + 40, 398);
  ctx.quadraticCurveTo(cx + 66, 420, cx + 62, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8ddc4';
  ctx.beginPath();
  ctx.moveTo(cx - 34, 400);
  ctx.lineTo(cx + 34, 400);
  ctx.lineTo(cx + 44, 560);
  ctx.lineTo(cx - 44, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a83232';
  ctx.fillRect(cx - 44, 470, 88, 8);
  // Head, cap, moustache.
  ctx.fillStyle = '#d9a67c';
  ctx.beginPath();
  ctx.arc(cx, 362, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a18';
  ctx.beginPath();
  ctx.arc(cx, 352, 33, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(cx - 33, 348, 66, 8);
  ctx.fillStyle = '#2c1c10';
  ctx.beginPath();
  ctx.ellipse(cx, 378, 14, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c1210';
  ctx.beginPath();
  ctx.arc(cx - 12, 358, 3, 0, Math.PI * 2);
  ctx.arc(cx + 12, 358, 3, 0, Math.PI * 2);
  ctx.fill();
  // Smile when the coffee is served.
  ctx.strokeStyle = '#7a4a30';
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (state.served) ctx.arc(cx, 372, 10, 0.15 * Math.PI, 0.85 * Math.PI);
  else ctx.arc(cx, 374, 8, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();
}

function drawDriver(ctx, state) {
  if (!state.driverHere) return;
  const x = state.driverX;
  // Bus headlights glowing in from the right edge.
  const glow = ctx.createRadialGradient(1260, 480, 4, 1260, 480, 180);
  glow.addColorStop(0, 'rgba(255, 240, 180, 0.75)');
  glow.addColorStop(1, 'rgba(255, 240, 180, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(1080, 300, 200, 360);
  ctx.fillStyle = '#fff3c0';
  ctx.beginPath();
  ctx.arc(1252, 470, 14, 0, Math.PI * 2);
  ctx.arc(1252, 520, 14, 0, Math.PI * 2);
  ctx.fill();
  // The driver: navy uniform, cap, walking in from the right.
  ctx.fillStyle = '#1f2c4a';
  ctx.beginPath();
  ctx.moveTo(x - 34, 560);
  ctx.quadraticCurveTo(x - 38, 440, x - 22, 420);
  ctx.lineTo(x + 22, 420);
  ctx.quadraticCurveTo(x + 38, 440, x + 34, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d9a67c';
  ctx.beginPath();
  ctx.arc(x, 392, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#16223a';
  ctx.beginPath();
  ctx.arc(x, 384, 25, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x - 25, 380, 50, 6);
  ctx.fillStyle = '#1c1210';
  ctx.beginPath();
  ctx.arc(x - 9, 390, 2.5, 0, Math.PI * 2);
  ctx.arc(x + 9, 390, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a4a30';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, 400, 7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
}

function drawRain(ctx, state) {
  ctx.strokeStyle = 'rgba(180, 200, 235, 0.28)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (const drop of state.rain) {
    ctx.moveTo(drop.x, drop.y);
    ctx.lineTo(drop.x - 3, drop.y + drop.length);
  }
  ctx.stroke();
}

function drawHover(ctx, state) {
  if (!state.hover) return;
  const r = HOTSPOTS[state.hover];
  if (!r) return;
  ctx.strokeStyle = 'rgba(255, 210, 122, 0.95)';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  roundRect(ctx, r.x - 6, r.y - 6, r.w + 12, r.h + 12, 10);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(20, 16, 10, 0.9)';
  const label = r.label;
  ctx.font = 'bold 17px sans-serif';
  const w = ctx.measureText(label).width + 20;
  roundRect(ctx, r.x + r.w / 2 - w / 2, r.y - 34, w, 26, 8);
  ctx.fill();
  ctx.fillStyle = '#ffd27a';
  ctx.textAlign = 'center';
  ctx.fillText(label, r.x + r.w / 2, r.y - 15);
  ctx.textAlign = 'left';
}

/** Paint the whole painted scene for the current state. */
export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  return {
    drawScene(state) {
      drawSky(ctx);
      drawBuildings(ctx);
      drawStringLights(ctx);
      drawStallFrame(ctx);
      drawDarno(ctx, state);
      drawCounter(ctx);
      drawKettle(ctx, state);
      drawRadio(ctx, state);
      drawCashBox(ctx, state);
      drawCup(ctx, state);
      drawDriver(ctx, state);
      drawRoad(ctx);
      drawRain(ctx, state);
      drawHover(ctx, state);
    },
  };
}
