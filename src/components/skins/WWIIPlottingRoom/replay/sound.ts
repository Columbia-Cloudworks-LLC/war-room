/**
 * The replay's sound, made in the browser from noise and a few oscillators: no audio files, so
 * nothing to license, fetch or keep in step with the data. Shots are rate-limited per kind, so a
 * brigade's worth of muskets is a crackle and not a wall. Fact-free: the field decides what sounds.
 */

export type Shot = 'musket' | 'cannon' | 'naval' | 'mg' | 'burst' | 'splash' | 'whoosh' | 'steel' | 'bell' | 'torpedo' | 'thud' | 'crackle' | 'heavy' | 'mortar' | 'hiss' | 'whistle' | 'gaspop' | 'spade' | 'crunch' | 'bark' | 'whinny' | 'cough';
export type Bed = 'march' | 'charge' | 'hooves' | 'fire' | 'sea' | 'engines' | 'melee' | 'drumfire' | 'rain' | 'wind' | 'howl' | 'drift' | 'runners' | 'flap';

/** The least time between two of the same shot, in seconds. */
const GAP: Record<Shot, number> = { musket: 0.045, cannon: 0.22, naval: 0.3, mg: 0.05, burst: 0.16, splash: 0.2, whoosh: 0.25, steel: 0.07, bell: 1.5, torpedo: 0.8, thud: 0.12, crackle: 0.03, heavy: 0.3, mortar: 0.25, hiss: 0.5, whistle: 2.5, gaspop: 0.2, spade: 0.12, crunch: 0.22, bark: 0.35, whinny: 4, cough: 0.18 };

export class ReplaySound {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private last = new Map<Shot, number>();
  private beds = new Map<Bed, { gain: GainNode; stop: () => void; level: number }>();
  private muted = false;

  /** Call from a click: browsers start audio only after one. Safe to call again. */
  wake(): void {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      try {
        this.ctx = new Ctx();
      } catch {
        return;
      }
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.ratio.value = 6;
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.5;
      this.master.connect(comp).connect(this.ctx.destination);
      const len = this.ctx.sampleRate * 2;
      this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noise.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume().catch(() => undefined);
  }

  // fallow-ignore-next-line unused-class-member
  setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.ctx && this.master) this.master.gain.setTargetAtTime(muted ? 0 : 0.5, this.ctx.currentTime, 0.05);
  }

  /** Everything stops: the replay is paused or over. */
  // fallow-ignore-next-line unused-class-member
  hush(): void {
    for (const bed of this.beds.keys()) this.bed(bed, 0);
  }

  // fallow-ignore-next-line unused-class-member
  dispose(): void {
    for (const b of this.beds.values()) b.stop();
    this.beds.clear();
    void this.ctx?.close().catch(() => undefined);
    this.ctx = null;
  }

  private burstOf(seconds: number, filter: BiquadFilterType, freq: number, q: number, peak: number, attack = 0.004, at = 0): void {
    const { ctx, master, noise } = this;
    if (!ctx || !master || !noise) return;
    const t = ctx.currentTime + at;
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.playbackRate.value = 0.7 + Math.random() * 0.6;
    const f = ctx.createBiquadFilter();
    f.type = filter;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
    src.connect(f).connect(g).connect(master);
    src.start(t, Math.random() * 1.2);
    src.stop(t + seconds + 0.05);
  }

  private tone(type: OscillatorType, from: number, to: number, seconds: number, peak: number, at = 0): void {
    const { ctx, master } = this;
    if (!ctx || !master) return;
    const t = ctx.currentTime + at;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + seconds);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + seconds + 0.05);
  }

  /** A voice that slides from one pitch to another, shaking as it goes. */
  private vibrato(from: number, to: number, seconds: number, peak: number): void {
    const { ctx, master } = this;
    if (!ctx || !master) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(to, t + seconds);
    const shake = ctx.createOscillator();
    shake.frequency.value = 11;
    const depth = ctx.createGain();
    depth.gain.value = 40;
    shake.connect(depth).connect(o.frequency);
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1300;
    f.Q.value = 1.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
    o.connect(f).connect(g).connect(master);
    o.start(t);
    shake.start(t);
    o.stop(t + seconds + 0.05);
    shake.stop(t + seconds + 0.05);
  }

  /**
   * A long, low rumble, as of a great burst heard from far off: it swells over a few seconds and dies
   * away slowly. Nothing sharp: the flash it follows makes no sound at all.
   */
  // fallow-ignore-next-line unused-class-member
  rumble(): void {
    const { ctx, master, noise } = this;
    if (!ctx || !master || !noise || this.muted || ctx.state !== 'running') return;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    src.playbackRate.value = 0.5;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(220, t);
    f.frequency.exponentialRampToValueAtTime(70, t + 10);
    f.Q.value = 0.5;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.55, t + 2.2);
    g.gain.exponentialRampToValueAtTime(0.25, t + 5);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 11);
    src.connect(f).connect(g).connect(master);
    src.start(t);
    src.stop(t + 11.2);
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(46, t);
    o.frequency.exponentialRampToValueAtTime(28, t + 9);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.0001, t);
    og.gain.exponentialRampToValueAtTime(0.22, t + 2.6);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 9.5);
    o.connect(og).connect(master);
    o.start(t);
    o.stop(t + 9.6);
  }

  /** One report. `loud` 0 to 1 scales it (a distant battery, a near one). */
  shot(kind: Shot, loud = 1): void {
    const { ctx } = this;
    if (!ctx || this.muted || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if (now - (this.last.get(kind) ?? -9) < GAP[kind]) return;
    this.last.set(kind, now);
    const v = Math.max(0.05, Math.min(1, loud));
    switch (kind) {
      case 'musket':
        this.burstOf(0.09 + Math.random() * 0.06, 'bandpass', 1400 + Math.random() * 1600, 0.9, 0.2 * v, 0.002);
        break;
      case 'mg':
        this.burstOf(0.05, 'bandpass', 2200 + Math.random() * 600, 1.4, 0.16 * v, 0.001);
        break;
      case 'cannon':
        this.tone('sine', 120, 38, 0.7, 0.75 * v);
        this.burstOf(0.55, 'lowpass', 520, 0.4, 0.55 * v, 0.004);
        break;
      case 'naval':
        this.tone('sine', 90, 28, 1.1, 0.9 * v);
        this.burstOf(1.0, 'lowpass', 340, 0.3, 0.7 * v, 0.006);
        this.burstOf(0.25, 'highpass', 2500, 0.5, 0.12 * v, 0.002);
        break;
      case 'burst':
        this.tone('triangle', 150, 40, 0.5, 0.5 * v);
        this.burstOf(0.7, 'lowpass', 900, 0.5, 0.5 * v, 0.003);
        break;
      case 'splash':
        this.burstOf(0.9, 'bandpass', 2600, 0.5, 0.2 * v, 0.06);
        break;
      case 'whoosh':
        this.burstOf(0.5, 'bandpass', 3200, 2.5, 0.12 * v, 0.2);
        break;
      case 'steel':
        this.tone('square', 1800 + Math.random() * 1700, 900, 0.07, 0.035 * v);
        this.burstOf(0.06, 'highpass', 4200, 1, 0.07 * v, 0.001);
        break;
      case 'thud':
        this.tone('sine', 95, 45, 0.16, 0.3 * v);
        break;
      case 'torpedo':
        this.burstOf(0.8, 'bandpass', 700, 3, 0.22 * v, 0.25);
        break;
      case 'crackle':
        // A knot of wood or thatch going: a dry tick, now and then a heavier pop.
        if (Math.random() < 0.15) this.burstOf(0.07, 'bandpass', 700 + Math.random() * 500, 1.2, 0.06 * v, 0.001);
        else this.burstOf(0.012 + Math.random() * 0.02, 'bandpass', 1800 + Math.random() * 2600, 2.5, 0.035 * v, 0.001);
        break;
      case 'heavy':
        // A heavy shell: felt more than heard, and a long time dying away.
        this.tone('sine', 70, 24, 1.5, 0.9 * v);
        this.burstOf(1.3, 'lowpass', 260, 0.3, 0.75 * v, 0.008);
        this.burstOf(0.3, 'bandpass', 1200, 0.6, 0.12 * v, 0.003);
        break;
      case 'mortar':
        // The cough of the tube; the burst comes later, by itself.
        this.tone('sine', 210, 70, 0.22, 0.4 * v);
        this.burstOf(0.18, 'lowpass', 700, 0.7, 0.3 * v, 0.002);
        break;
      case 'hiss':
        this.burstOf(0.75, 'bandpass', 1500 + Math.random() * 500, 0.5, 0.2 * v, 0.12);
        this.burstOf(0.75, 'lowpass', 240, 0.4, 0.2 * v, 0.15);
        break;
      case 'whistle':
        // An officer's whistle: two near notes beating against each other, with a pea in it.
        this.tone('sine', 2950, 2900, 0.85, 0.07 * v);
        this.tone('sine', 3120, 3050, 0.85, 0.05 * v);
        this.tone('square', 36, 30, 0.85, 0.012 * v);
        break;
      case 'gaspop':
        this.tone('sine', 180, 90, 0.12, 0.16 * v);
        this.burstOf(0.5, 'bandpass', 3800, 1.5, 0.045 * v, 0.05);
        break;
      case 'spade':
        this.burstOf(0.07, 'bandpass', 900 + Math.random() * 700, 1.6, 0.05 * v, 0.004);
        break;
      case 'crunch':
        // A foot breaking the crust, or a ski pole going in.
        this.burstOf(0.09 + Math.random() * 0.05, 'bandpass', 2400 + Math.random() * 1400, 1.1, 0.06 * v, 0.006);
        this.burstOf(0.06, 'lowpass', 420, 0.6, 0.05 * v, 0.004);
        break;
      case 'bark': {
        // A husky: a short rough yelp, sometimes two.
        const twice = Math.random() < 0.4;
        for (const at of twice ? [0, 0.17] : [0]) {
          const hz = 480 + Math.random() * 260;
          this.tone('sawtooth', hz, hz * 0.62, 0.13, 0.05 * v, at);
          this.burstOf(0.1, 'bandpass', hz * 2.2, 2, 0.05 * v, 0.005, at);
        }
        break;
      }
      case 'whinny':
        // A pony: a falling whinny that shakes as it goes.
        this.vibrato(880, 520, 0.9, 0.035 * v);
        break;
      case 'cough':
        // A motor missing: a dull pop, and a rattle.
        this.tone('square', 70 + Math.random() * 30, 40, 0.12, 0.08 * v);
        this.burstOf(0.14, 'lowpass', 500, 0.8, 0.14 * v, 0.003);
        break;
      case 'bell':
        this.tone('sine', 196, 194, 2.6, 0.22 * v);
        this.tone('sine', 392.4, 390, 1.9, 0.07 * v);
        this.tone('sine', 587, 585, 1.2, 0.035 * v);
        break;
    }
  }

  /** A sound that goes on: `level` 0 stops it, anything above sets how loud. Fades between. */
  bed(kind: Bed, level: number): void {
    const { ctx, master, noise } = this;
    if (!ctx || !master || !noise) return;
    let b = this.beds.get(kind);
    if (!b) {
      if (level <= 0) return;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      gain.connect(master);
      const src = ctx.createBufferSource();
      src.buffer = noise;
      src.loop = true;
      const f = ctx.createBiquadFilter();
      const stops: (() => void)[] = [() => src.stop()];
      // A slow or quick swell under the noise gives each bed its character: tramp, gallop, crackle, surf.
      const swell = (hz: number, depth: number, shape: OscillatorType = 'sine') => {
        const lfo = ctx.createOscillator();
        lfo.type = shape;
        lfo.frequency.value = hz;
        const amount = ctx.createGain();
        amount.gain.value = depth;
        const body = ctx.createGain();
        body.gain.value = 1 - depth;
        lfo.connect(amount).connect(body.gain);
        lfo.start();
        stops.push(() => lfo.stop());
        return body;
      };
      let chain: AudioNode = f;
      if (kind === 'march') {
        f.type = 'lowpass';
        f.frequency.value = 260;
        chain = f.connect(swell(1.9, 0.8, 'square'));
      } else if (kind === 'hooves') {
        f.type = 'bandpass';
        f.frequency.value = 420;
        f.Q.value = 1.2;
        chain = f.connect(swell(7.5, 0.85, 'square'));
      } else if (kind === 'charge' || kind === 'melee') {
        // Many voices at once: noise through a vowel-ish band, swelling unevenly.
        f.type = 'bandpass';
        f.frequency.value = kind === 'charge' ? 760 : 620;
        f.Q.value = 1.1;
        chain = f.connect(swell(0.7, 0.35));
      } else if (kind === 'fire') {
        // The body of a fire is a low, soft roar that breathes; its crackle is separate (`shot('crackle')`).
        f.type = 'lowpass';
        f.frequency.value = 300;
        f.Q.value = 0.3;
        chain = f.connect(swell(0.23, 0.3)).connect(swell(0.71, 0.2));
      } else if (kind === 'drumfire') {
        // The guns as one sound: a roll with no gaps in it, heaving a little.
        f.type = 'lowpass';
        f.frequency.value = 110;
        f.Q.value = 0.6;
        chain = f.connect(swell(5.3, 0.4, 'sawtooth')).connect(swell(0.37, 0.3)).connect(swell(11.7, 0.25, 'square'));
      } else if (kind === 'rain') {
        f.type = 'highpass';
        f.frequency.value = 2600;
        chain = f.connect(swell(0.21, 0.2));
      } else if (kind === 'wind') {
        f.type = 'bandpass';
        f.frequency.value = 380;
        f.Q.value = 1.4;
        chain = f.connect(swell(0.13, 0.55)).connect(swell(0.31, 0.3));
      } else if (kind === 'howl') {
        // A gale in the guys and over the snow: a moaning tone that slides up and down.
        f.type = 'bandpass';
        f.frequency.value = 520;
        f.Q.value = 9;
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 0.17;
        const sweep = ctx.createGain();
        sweep.gain.value = 190;
        lfo.connect(sweep).connect(f.frequency);
        lfo.start();
        stops.push(() => lfo.stop());
        chain = f.connect(swell(0.43, 0.45));
      } else if (kind === 'drift') {
        // Snow grains hissing along the surface.
        f.type = 'highpass';
        f.frequency.value = 3600;
        chain = f.connect(swell(0.29, 0.5)).connect(swell(1.3, 0.2));
      } else if (kind === 'runners') {
        // Runners hissing over the snow, surging with each heave on the traces.
        f.type = 'bandpass';
        f.frequency.value = 1900;
        f.Q.value = 0.8;
        chain = f.connect(swell(0.95, 0.6));
      } else if (kind === 'flap') {
        // Canvas cracking in the wind.
        f.type = 'bandpass';
        f.frequency.value = 260;
        f.Q.value = 1.6;
        chain = f.connect(swell(7.3, 0.8, 'square')).connect(swell(0.37, 0.5));
      } else if (kind === 'sea') {
        f.type = 'lowpass';
        f.frequency.value = 520;
        chain = f.connect(swell(0.16, 0.5));
      } else {
        f.type = 'lowpass';
        f.frequency.value = 150;
        chain = f.connect(swell(23, 0.3, 'sawtooth'));
      }
      src.connect(f);
      chain.connect(gain);
      src.start(0, Math.random());
      b = { gain, stop: () => stops.forEach((s) => s()), level: 0 };
      this.beds.set(kind, b);
    }
    if (Math.abs(b.level - level) < 0.01) return;
    b.level = level;
    b.gain.gain.setTargetAtTime(level, ctx.currentTime, level > 0 ? 0.35 : 0.5);
  }

  /** The close: a low chord that resolves upward for the side the user played, or falls. */
  // fallow-ignore-next-line unused-class-member
  sting(won: boolean | null): void {
    const { ctx } = this;
    if (!ctx || this.muted) return;
    const notes = won === null ? [110, 164.8, 220] : won ? [130.8, 196, 261.6, 329.6] : [110, 130.8, 164.8, 207.6];
    notes.forEach((hz, i) => this.tone('triangle', hz, hz * (won === false ? 0.985 : 1), 3.2, 0.12, i * 0.09));
  }
}
