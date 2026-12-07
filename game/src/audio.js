// Warung Kopi Terakhir — all sound is procedural WebAudio: no audio files.
// A kettle whistle, radio crackle with a soft keroncong-ish pluck melody, a
// click, a chime and a win fanfare. Mute with M; nothing plays before the
// first user gesture, so the audio context is created lazily.
export function createAudio() {
  const audio = {
    ctx: null,
    muted: false,
    radioNodes: null,
    radioTimer: null,

    ensure() {
      if (audio.ctx) {
        if (audio.ctx.state === 'suspended') audio.ctx.resume();
        return true;
      }
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return false;
        audio.ctx = new Ctx();
        return true;
      } catch {
        return false;
      }
    },

    toggleMute() {
      audio.muted = !audio.muted;
      if (audio.ctx) audio.ctx.suspend();
      if (!audio.muted && audio.ctx) audio.ctx.resume();
      if (audio.muted) audio.stopRadio();
      return audio.muted;
    },

    tone(freq, dur, type, gain, when = 0, slideTo = 0) {
      if (!audio.ctx || audio.muted) return;
      const t0 = audio.ctx.currentTime + when;
      const osc = audio.ctx.createOscillator();
      const g = audio.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo > 0) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(audio.ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.05);
    },

    click() {
      audio.tone(660, 0.07, 'triangle', 0.12);
    },

    chime() {
      audio.tone(523, 0.18, 'sine', 0.14);
      audio.tone(659, 0.18, 'sine', 0.14, 0.09);
      audio.tone(784, 0.3, 'sine', 0.16, 0.18);
    },

    whistle() {
      // Kettle whistle: a high sine that climbs, then settles.
      audio.tone(1180, 0.5, 'sine', 0.09, 0, 1760);
      audio.tone(1760, 0.4, 'sine', 0.06, 0.35);
    },

    pour() {
      // Pouring water: filtered noise falling in pitch.
      if (!audio.ctx || audio.muted) return;
      const dur = 0.7;
      const t0 = audio.ctx.currentTime;
      const len = Math.floor(audio.ctx.sampleRate * dur);
      const buf = audio.ctx.createBuffer(1, len, audio.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = audio.ctx.createBufferSource();
      src.buffer = buf;
      const filter = audio.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2400, t0);
      filter.frequency.exponentialRampToValueAtTime(500, t0 + dur);
      const g = audio.ctx.createGain();
      g.gain.setValueAtTime(0.16, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(filter);
      filter.connect(g);
      g.connect(audio.ctx.destination);
      src.start(t0);
    },

    win() {
      const notes = [523, 659, 784, 1047, 784, 1047];
      notes.forEach((n, i) => audio.tone(n, 0.32, 'triangle', 0.15, i * 0.13));
    },

    startRadio() {
      if (!audio.ensure() || audio.radioNodes) return;
      const ctx = audio.ctx;
      // Crackle: a looping noise buffer, very quiet, through a bandpass.
      const len = Math.floor(ctx.sampleRate * 1.5);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i += 1) data[i] = (Math.random() * 2 - 1) * 0.35;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 900;
      filter.Q.value = 0.6;
      const g = ctx.createGain();
      g.gain.value = 0.05;
      src.connect(filter);
      filter.connect(g);
      g.connect(ctx.destination);
      src.start();
      audio.radioNodes = { src, g };
      // A slow plucked melody, pentatonic, one note every half second.
      const melody = [392, 440, 523, 587, 523, 440, 392, 330];
      let step = 0;
      audio.radioTimer = window.setInterval(() => {
        if (audio.muted) return;
        audio.tone(melody[step % melody.length], 0.42, 'triangle', 0.045);
        step += 1;
      }, 500);
    },

    stopRadio() {
      if (audio.radioTimer !== null) {
        window.clearInterval(audio.radioTimer);
        audio.radioTimer = null;
      }
      if (audio.radioNodes) {
        try {
          audio.radioNodes.src.stop();
        } catch {
          // Already stopped.
        }
        audio.radioNodes = null;
      }
    },

    setRadio(on) {
      if (on) audio.startRadio();
      else audio.stopRadio();
    },
  };
  return audio;
}
