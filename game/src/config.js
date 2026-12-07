// Warung Kopi Terakhir — shared constants: canvas size, palette, hotspot
// rectangles, dialogue lines and scoring. Every other module reads from here
// so the scene layout lives in one place.
export const VIEW_WIDTH = 1280;
export const VIEW_HEIGHT = 720;
export const STEP = 1 / 60;

export const SCORE_BOX = 100;
export const SCORE_WATER = 100;
export const SCORE_SUGAR = 100;
export const SCORE_WIN = 200;

export const PALETTE = {
  skyTop: '#0b1224',
  skyBottom: '#1c2c50',
  road: '#14161d',
  roadWet: '#1e2433',
  awningRed: '#a83232',
  awningCream: '#f2e3c6',
  woodDark: '#5a3a22',
  woodLight: '#7d5233',
  lampGlow: '#ffca6a',
  stallShadow: '#241a12',
};

// Hotspot rectangles in 1280x720 space. The cup and the driver only answer
// clicks once the story has put them in the scene.
export const HOTSPOTS = {
  ketel: { x: 368, y: 378, w: 102, h: 82, label: 'Ketel' },
  radio: { x: 888, y: 332, w: 102, h: 66, label: 'Radio' },
  kotak: { x: 972, y: 432, w: 112, h: 62, label: 'Kotak Uang' },
  cangkir: { x: 688, y: 432, w: 74, h: 58, label: 'Cangkir Biru' },
  darno: { x: 578, y: 296, w: 134, h: 264, label: 'Pak Darno' },
  sopir: { x: 1096, y: 376, w: 116, h: 184, label: 'Sopir Bus' },
};

export const INVENTORY_SLOTS = [
  { id: 'kunci', x: 40, y: 648, w: 92, h: 62, label: 'Kunci Berkarat' },
  { id: 'gula', x: 142, y: 648, w: 92, h: 62, label: 'Bungkus Gula' },
];

// Short Indonesian lines. Pak Darno remembers the story: his hint changes
// with every puzzle the player has already solved.
export const LINES = {
  intro: { name: 'Pak Darno', text: 'Malam terakhir warung ini buka. Kopi terakhir buat sopir bus malam.' },
  hintBoxLocked: { name: 'Pak Darno', text: 'Kotak uangku terkunci. Kunci berkaratnya ada di inventaris.' },
  hintCup: { name: 'Pak Darno', text: 'Cangkir biru sudah di meja. Tuang air panas dari ketel.' },
  hintSugar: { name: 'Pak Darno', text: 'Tinggal gula. Pilih gula di bawah, lalu klik cangkirnya.' },
  hintDriver: { name: 'Pak Darno', text: 'Kopinya manis. Sopir bus pasti datang sebentar lagi...' },
  hintServe: { name: 'Pak Darno', text: 'Itu dia! Sajikan kopinya ke sopir.' },
  afterWin: { name: 'Pak Darno', text: 'Terima kasih sudah mampir. Warung ini tutup dengan manis.' },
  boxLocked: { name: 'Pak Darno', text: 'Terkunci rapat. Butuh kunci berkarat itu.' },
  boxOpened: { name: 'Pak Darno', text: 'Kebuka! Cangkir biru kesayangan sopir ada di dalam.' },
  kettleNoCup: { name: 'Pak Darno', text: 'Ketel mendidih. Tapi belum ada cangkir di meja.' },
  kettlePoured: { name: 'Pak Darno', text: 'Air panas dituang ke cangkir biru. Uapnya naik...' },
  kettleDone: { name: 'Pak Darno', text: 'Airnya sudah dituang.' },
  sugarServed: { name: 'Pak Darno', text: 'Gula masuk. Kopi manis siap disajikan!' },
  sugarWrong: { name: 'Pak Darno', text: 'Gula cuma cocok buat kopi.' },
  keyWrong: { name: 'Pak Darno', text: 'Kunci ini cuma buat kotak uang.' },
  radioOn: { name: 'Radio', text: 'Radio tua menyala. Lagu keroncong mengalun pelan.' },
  radioOff: { name: 'Radio', text: 'Radio dimatikan. Hening... cuma suara hujan.' },
  driverArrives: { name: 'Sopir Bus', text: 'Bus malam berhenti! Wah, masih buka, Pak?' },
  serveWin: { name: 'Sopir Bus', text: 'Bus terakhir jam 03.00. Makasih, Pak Darno. Kopinya juara!' },
  clickNothing: { name: 'Pak Darno', text: 'Hujan deras malam ini. Warung tetap buka.' },
};

export const WIN_TITLE = 'WARUNG KOPI TERAKHIR — TAMAT';
export const WIN_CLUE = 'Jadwal bus terakhir: 03.00';
export const GAME_TITLE = 'WARUNG KOPI TERAKHIR';
export const GAME_SUBTITLE = 'Kopi terakhir untuk sopir bus malam';
