// Warung Kopi Terakhir — the overlays: HUD, dialogue bar, inventory strip,
// title screen and win screen. The painted scene lives in render.js; this
// module draws everything the player reads.
import {
  GAME_SUBTITLE,
  GAME_TITLE,
  INVENTORY_SLOTS,
  VIEW_HEIGHT,
  VIEW_WIDTH,
  WIN_CLUE,
  WIN_TITLE,
} from './config.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** "MM:SS" for the play clock. */
export function formatTime(seconds) {
  const total = Math.floor(seconds);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/** Wrap text to a pixel width; returns at most two lines. */
function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [''];
  for (const word of words) {
    const test = lines[lines.length - 1] === '' ? word : `${lines[lines.length - 1]} ${word}`;
    if (ctx.measureText(test).width > maxWidth && lines[lines.length - 1] !== '') lines.push(word);
    else lines[lines.length - 1] = test;
  }
  return lines.slice(0, 2);
}

function drawKeyIcon(ctx, x, y) {
  ctx.strokeStyle = '#d8b25a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x + 14, y + 16, 10, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 24, y + 16);
  ctx.lineTo(x + 62, y + 16);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 52, y + 16);
  ctx.lineTo(x + 52, y + 28);
  ctx.moveTo(x + 62, y + 16);
  ctx.lineTo(x + 62, y + 28);
  ctx.stroke();
}

function drawSugarIcon(ctx, x, y) {
  ctx.fillStyle = '#f2ede2';
  roundRect(ctx, x + 8, y + 6, 56, 40, 4);
  ctx.fill();
  ctx.fillStyle = '#a83232';
  ctx.fillRect(x + 8, y + 20, 56, 10);
  ctx.fillStyle = '#a83232';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GULA', x + 36, y + 42);
  ctx.textAlign = 'left';
}

export function drawHUD(ctx, state, muted) {
  ctx.fillStyle = 'rgba(10, 12, 20, 0.55)';
  roundRect(ctx, 16, 14, 330, 44, 10);
  ctx.fill();
  ctx.fillStyle = '#ffd27a';
  ctx.font = 'bold 19px sans-serif';
  ctx.fillText('WARUNG KOPI TERAKHIR', 30, 42);
  ctx.fillStyle = 'rgba(10, 12, 20, 0.55)';
  const right = `Skor ${state.score}   •   ${formatTime(state.playTime)}   •   M: ${muted ? 'bisu' : 'suara'}`;
  ctx.font = 'bold 17px sans-serif';
  const w = ctx.measureText(right).width + 28;
  roundRect(ctx, VIEW_WIDTH - w - 16, 14, w, 44, 10);
  ctx.fill();
  ctx.fillStyle = '#f2e3c6';
  ctx.fillText(right, VIEW_WIDTH - w - 2, 42);
  // The cover shot carries the big title ribbon in the open sky.
  if (state.titleRibbon) {
    ctx.fillStyle = '#ffd27a';
    ctx.font = 'bold 46px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(GAME_TITLE, VIEW_WIDTH / 2, 128);
    ctx.fillStyle = '#f2e3c6';
    ctx.font = '22px sans-serif';
    ctx.fillText(GAME_SUBTITLE, VIEW_WIDTH / 2, 160);
    ctx.textAlign = 'left';
  }
}

export function drawDialogueBar(ctx, state) {
  ctx.fillStyle = 'rgba(12, 10, 8, 0.88)';
  roundRect(ctx, 24, 556, VIEW_WIDTH - 48, 80, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 210, 122, 0.5)';
  ctx.lineWidth = 2;
  roundRect(ctx, 24, 556, VIEW_WIDTH - 48, 80, 12);
  ctx.stroke();
  ctx.fillStyle = '#ffd27a';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText(state.dialogue.name, 44, 582);
  ctx.fillStyle = '#f5efe0';
  ctx.font = '21px sans-serif';
  const lines = wrapText(ctx, state.dialogue.text, VIEW_WIDTH - 120);
  lines.forEach((line, i) => ctx.fillText(line, 44, 610 + i * 24));
}

export function drawInventory(ctx, state) {
  ctx.fillStyle = 'rgba(16, 12, 8, 0.92)';
  ctx.fillRect(0, 644, VIEW_WIDTH, 76);
  ctx.fillStyle = 'rgba(255, 210, 122, 0.35)';
  ctx.fillRect(0, 644, VIEW_WIDTH, 2);
  ctx.fillStyle = '#c9b896';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('TAS', 262, 686);
  for (let i = 0; i < INVENTORY_SLOTS.length; i += 1) {
    const slot = INVENTORY_SLOTS[i];
    const selected = state.selected === slot.id;
    ctx.fillStyle = selected ? 'rgba(255, 210, 122, 0.28)' : 'rgba(255, 255, 255, 0.07)';
    roundRect(ctx, slot.x, slot.y, slot.w, slot.h, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffd27a' : 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = selected ? 3 : 1.5;
    roundRect(ctx, slot.x, slot.y, slot.w, slot.h, 8);
    ctx.stroke();
    if (slot.id === 'kunci') drawKeyIcon(ctx, slot.x + 10, slot.y + 8);
    else drawSugarIcon(ctx, slot.x + 10, slot.y + 6);
  }
  ctx.fillStyle = '#c9b896';
  ctx.font = '15px sans-serif';
  ctx.fillText('Klik barang untuk memilih, lalu klik tempat di warung.', 380, 686);
}

export function drawTitle(ctx, state) {
  ctx.fillStyle = 'rgba(8, 10, 18, 0.62)';
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  ctx.fillStyle = '#ffd27a';
  ctx.font = 'bold 64px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(GAME_TITLE, VIEW_WIDTH / 2, 300);
  ctx.fillStyle = '#f2e3c6';
  ctx.font = '26px sans-serif';
  ctx.fillText(GAME_SUBTITLE, VIEW_WIDTH / 2, 344);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('Klik untuk mulai', VIEW_WIDTH / 2, 430);
  ctx.fillStyle = '#c9b896';
  ctx.font = '18px sans-serif';
  ctx.fillText('Klik barang dan tempat di warung untuk memecahkan teka-teki. M: bisu.', VIEW_WIDTH / 2, 470);
  ctx.textAlign = 'left';
}

export function drawWin(ctx, state) {
  ctx.fillStyle = 'rgba(8, 10, 18, 0.6)';
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  ctx.fillStyle = 'rgba(20, 16, 10, 0.95)';
  roundRect(ctx, 290, 180, 700, 330, 16);
  ctx.fill();
  ctx.strokeStyle = '#ffd27a';
  ctx.lineWidth = 3;
  roundRect(ctx, 290, 180, 700, 330, 16);
  ctx.stroke();
  ctx.fillStyle = '#ffd27a';
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(WIN_TITLE, VIEW_WIDTH / 2, 250);
  ctx.fillStyle = '#f5efe0';
  ctx.font = '24px sans-serif';
  ctx.fillText(WIN_CLUE, VIEW_WIDTH / 2, 300);
  ctx.font = '22px sans-serif';
  ctx.fillText(`Skor akhir: ${state.score}`, VIEW_WIDTH / 2, 350);
  ctx.fillText(`Waktu: ${formatTime(state.playTime)}`, VIEW_WIDTH / 2, 384);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText('Klik untuk main lagi', VIEW_WIDTH / 2, 452);
  ctx.textAlign = 'left';
}
