/**
 * Web Audio Synthesizer for Revlo Wrapped
 * Pure Web Audio API implementation — zero external audio assets.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  constructor() {
    // AudioContext is initialized on the first user interaction
  }

  private initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public setMuted(val: boolean) {
    this.muted = val;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (!this.muted) {
      this.playOdometerTick();
    }
    return this.muted;
  }

  /**
   * Camera Shutter Click — authentic dual-phase mechanical SLR click
   */
  public playShutterClick() {
    if (this.muted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;

    // Phase 1: Mirror flip (transient noise + snap)
    const playBladeSnap = (timeOffset: number, freq: number, decay: number, gainVal: number) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t + timeOffset);
      osc.frequency.exponentialRampToValueAtTime(120, t + timeOffset + decay);

      gain.gain.setValueAtTime(gainVal, t + timeOffset);
      gain.gain.exponentialRampToValueAtTime(0.001, t + timeOffset + decay);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t + timeOffset);
      osc.stop(t + timeOffset + decay);
    };

    // Phase 2: Mechanical curtain noise burst
    const playNoiseBurst = (timeOffset: number, duration: number, gainLevel: number) => {
      if (!this.ctx) return;
      const bufferSize = Math.floor(this.ctx.sampleRate * duration);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(3200, t + timeOffset);
      filter.Q.setValueAtTime(2.5, t + timeOffset);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(gainLevel, t + timeOffset);
      gain.gain.exponentialRampToValueAtTime(0.001, t + timeOffset + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      noise.start(t + timeOffset);
    };

    // Mirror slap
    playNoiseBurst(0, 0.035, 0.25);
    playBladeSnap(0, 1400, 0.04, 0.28);

    // Shutter curtain closure (60ms later)
    playNoiseBurst(0.065, 0.045, 0.35);
    playBladeSnap(0.065, 950, 0.05, 0.32);
  }

  /**
   * Odometer Tick — crisp, mechanical analog gauge tick
   */
  public playOdometerTick() {
    if (this.muted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(2600, t);
    osc.frequency.exponentialRampToValueAtTime(800, t + 0.012);

    gain.gain.setValueAtTime(0.06, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.012);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.012);
  }

  /**
   * Slide Navigation Whoosh / Tactile Click
   */
  public playSlideChange() {
    if (this.muted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(480, t);
    osc.frequency.exponentialRampToValueAtTime(240, t + 0.06);

    gain.gain.setValueAtTime(0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.06);
  }

  /**
   * Mythic 3D Card Reveal: Heavy Sub-Bass Chime + Prismatic Shimmer Harmonic
   */
  public playMythicReveal() {
    if (this.muted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;

    // Sub-bass impact
    const subOsc = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(110, t);
    subOsc.frequency.exponentialRampToValueAtTime(38, t + 0.6);

    subGain.gain.setValueAtTime(0.45, t);
    subGain.gain.exponentialRampToValueAtTime(0.001, t + 1.2);

    subOsc.connect(subGain);
    subGain.connect(this.ctx.destination);
    subOsc.start(t);
    subOsc.stop(t + 1.2);

    // Prismatic shimmer chord arpeggio
    const freqs = [587.33, 739.99, 880.00, 1174.66, 1479.98]; // D maj9
    freqs.forEach((freq, idx) => {
      if (!this.ctx) return;
      const noteOsc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      noteOsc.type = 'sine';
      noteOsc.frequency.setValueAtTime(freq, t + idx * 0.06);

      noteGain.gain.setValueAtTime(0, t + idx * 0.06);
      noteGain.gain.linearRampToValueAtTime(0.14 / (idx + 1), t + idx * 0.06 + 0.05);
      noteGain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.06 + 1.1);

      noteOsc.connect(noteGain);
      noteGain.connect(this.ctx.destination);

      noteOsc.start(t + idx * 0.06);
      noteOsc.stop(t + idx * 0.06 + 1.1);
    });

    // Camera shutter snap in foreground
    this.playShutterClick();
  }

  /**
   * Speedometer Rev Sound
   */
  public playSpeedometerSweep() {
    if (this.muted) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, t);
    osc.frequency.exponentialRampToValueAtTime(320, t + 0.5);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(350, t);
    filter.frequency.exponentialRampToValueAtTime(1400, t + 0.5);

    gain.gain.setValueAtTime(0.08, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.55);
  }
}

export const soundEngine = new SoundEngine();
