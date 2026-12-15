// Tiny WebAudio synth for Twinlight Tales: no audio files, no network.
// Every sound is a few oscillators with soft envelopes — chimes for a
// find, a low thud for a mistake, harp arpeggios for a chapter win.

export class SoundBank {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensure() {
    if (this.ctx || typeof window === "undefined") return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) this.ctx = new AC();
  }

  setMuted(muted) {
    this.muted = muted;
  }

  tone(freq, start, dur, type = "sine", gain = 0.14, slideTo = null) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + start;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    amp.gain.setValueAtTime(0, t0);
    amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(amp).connect(this.ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  click() { this.ensure(); this.tone(660, 0, 0.09, "triangle", 0.08); }

  found(streak = 0) {
    this.ensure();
    const base = 523.25 * Math.pow(2, Math.min(streak, 8) / 12);
    this.tone(base, 0, 0.34, "sine", 0.16);
    this.tone(base * 1.5, 0.07, 0.4, "sine", 0.14);
    this.tone(base * 2, 0.14, 0.5, "triangle", 0.1);
  }

  mistake() {
    this.ensure();
    this.tone(164, 0, 0.28, "triangle", 0.16, 110);
    this.tone(82, 0.02, 0.3, "sine", 0.12);
  }

  hint() {
    this.ensure();
    this.tone(880, 0, 0.3, "sine", 0.1, 1320);
    this.tone(1320, 0.16, 0.36, "sine", 0.09, 1760);
  }

  tick() { this.tone(1046, 0, 0.07, "square", 0.045); }

  win() {
    this.ensure();
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    notes.forEach((n, i) => this.tone(n, i * 0.11, 0.62, "triangle", 0.13));
    this.tone(261.63, 0, 1.1, "sine", 0.08);
    this.tone(392, 0.22, 0.95, "sine", 0.07);
  }

  lose() {
    this.ensure();
    [392, 329.63, 261.63].forEach((n, i) => this.tone(n, i * 0.2, 0.55, "triangle", 0.12));
  }
}
