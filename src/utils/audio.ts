class CyberSoundSynthesizer {
  private ctx: AudioContext | null = null;
  private isEnabled = false;
  private sirenInterval: number | null = null;
  private sirenOsc: OscillatorNode | null = null;
  private sirenGain: GainNode | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public getSoundEnabled(): boolean {
    return this.isEnabled;
  }

  public toggleMute(): boolean {
    this.isEnabled = !this.isEnabled;
    if (this.isEnabled) {
      this.ensureContext();
      this.playChime(740, 0.14);
    } else {
      this.stopDefconSiren();
    }
    return this.isEnabled;
  }

  public playTick(freq = 1000, duration = 0.02): void {
    if (!this.isEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.6, ctx.currentTime + duration);

      gain.gain.setValueAtTime(0.035, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore audio errors on locked contexts
    }
  }

  public playChime(freq = 660, duration = 0.18): void {
    if (!this.isEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 1.5, now);

      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration);
      osc2.stop(now + duration);
    } catch {
      // Ignore audio errors
    }
  }

  public playCubeTransform(stateIndex: number): void {
    const freqs = [520, 660, 780, 920];
    this.playChime(freqs[stateIndex % freqs.length], 0.2);
  }

  public playUnlockSuccess(): void {
    if (!this.isEnabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      window.setTimeout(() => this.playChime(n, 0.22), idx * 80);
    });
  }

  public startDefconSiren(): void {
    if (!this.isEnabled) return;
    this.stopDefconSiren();
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      let high = true;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(640, ctx.currentTime);
      gain.gain.setValueAtTime(0.025, ctx.currentTime);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();

      this.sirenOsc = osc;
      this.sirenGain = gain;

      this.sirenInterval = window.setInterval(() => {
        if (!this.ctx || !this.sirenOsc) return;
        high = !high;
        this.sirenOsc.frequency.exponentialRampToValueAtTime(
          high ? 720 : 420,
          this.ctx.currentTime + 0.35,
        );
      }, 450);
    } catch {
      // Ignore audio errors
    }
  }

  public stopDefconSiren(): void {
    if (this.sirenInterval !== null) {
      clearInterval(this.sirenInterval);
      this.sirenInterval = null;
    }
    if (this.sirenOsc) {
      try {
        this.sirenOsc.stop();
        this.sirenOsc.disconnect();
      } catch {
        // Already stopped
      }
      this.sirenOsc = null;
    }
    if (this.sirenGain) {
      try {
        this.sirenGain.disconnect();
      } catch {
        // Ignore
      }
      this.sirenGain = null;
    }
  }
}

export const soundFx = new CyberSoundSynthesizer();
