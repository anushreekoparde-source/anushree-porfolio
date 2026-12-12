/**
 * Procedural Web Audio synthesizer for Ghibli-inspired gentle chimes and breeze sounds.
 * 100% in-browser Web Audio API - zero external file dependencies or 404s.
 */

class SoundAmbianceManager {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = true;

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        this.ctx = new AudioCtxClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleMute(): boolean {
    this.initCtx();
    this.isMuted = !this.isMuted;
    if (!this.isMuted) {
      this.playChime();
    }
    return this.isMuted;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public playChime(freqMultiplier = 1.0) {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      // Dreamy pentatonic notes: C5, D5, E5, G5, A5, C6
      const notes = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
      const note = notes[Math.floor(Math.random() * notes.length)] * freqMultiplier;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note, now);

      // Soft envelope with delicate decay
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 1.8);
    } catch {
      // Audio context might be restricted before gesture
    }
  }

  public playMagicSparkle() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const pitches = [659.25, 783.99, 987.77, 1174.66, 1318.51];
      pitches.forEach((freq, idx) => {
        setTimeout(() => {
          this.playChime(freq / 523.25);
        }, idx * 70);
      });
    } catch {
      // ignore
    }
  }
}

export const soundAmbiance = new SoundAmbianceManager();
