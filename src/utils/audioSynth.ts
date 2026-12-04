// Lightweight audio controller supporting real compressed audio tracks (HTML5 Audio)
// with Web Audio API synthesizer fallback, ensuring only 1 active audio source at a time.

class EnredoAudioController {
  private ctx: AudioContext | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private isPlaying = false;
  private intervalId: number | null = null;
  private progressTimerId: number | null = null;
  private activeTrackId: string | null = null;
  private currentSeconds = 0;
  private durationSeconds = 180;
  private onUpdateCallback: ((state: {
    trackId: string | null;
    isPlaying: boolean;
    currentSeconds: number;
    durationSeconds: number;
  }) => void) | null = null;

  public subscribe(
    cb: (state: {
      trackId: string | null;
      isPlaying: boolean;
      currentSeconds: number;
      durationSeconds: number;
    }) => void
  ) {
    this.onUpdateCallback = cb;
  }

  private emit() {
    if (this.onUpdateCallback) {
      this.onUpdateCallback({
        trackId: this.activeTrackId,
        isPlaying: this.isPlaying,
        currentSeconds: this.currentSeconds,
        durationSeconds: this.durationSeconds,
      });
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playWarmChord(baseFreq: number, stepIndex: number) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const chordMultipliers = [
      [1, 1.25, 1.5],
      [0.75, 0.9375, 1.125],
      [0.833, 1.0, 1.25],
      [0.667, 0.833, 1.0],
    ];
    const chord = chordMultipliers[stepIndex % chordMultipliers.length];
    const now = ctx.currentTime;

    chord.forEach((mult, idx) => {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(baseFreq * mult, now + idx * 0.08);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.035, now + idx * 0.08 + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 1.45);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 1.5);
      } catch {
        // Ignore audio context scheduling errors in headless environments
      }
    });
  }

  public startTrack(
    trackId: string,
    baseFreq: number,
    durationSeconds: number,
    initialSeconds?: number,
    audioSrc?: string
  ) {
    this.stop();
    this.activeTrackId = trackId;
    this.durationSeconds = durationSeconds;
    this.currentSeconds = typeof initialSeconds === 'number' ? initialSeconds : 0;

    if (audioSrc && typeof Audio !== 'undefined') {
      const audio = new Audio(audioSrc);
      audio.preload = 'metadata';
      this.audioEl = audio;

      audio.addEventListener('loadedmetadata', () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          this.durationSeconds = Math.round(audio.duration);
          if (this.currentSeconds > 0 && this.currentSeconds < this.durationSeconds) {
            audio.currentTime = this.currentSeconds;
          }
          this.emit();
        }
      });

      audio.addEventListener('timeupdate', () => {
        this.currentSeconds = Math.floor(audio.currentTime);
        this.emit();
      });

      audio.addEventListener('ended', () => {
        this.currentSeconds = 0;
        this.stop();
      });

      this.isPlaying = true;
      audio.play().catch(() => {
        this.isPlaying = false;
        this.emit();
      });
      this.emit();
      return;
    }

    // Fallback Web Audio synthesizer
    this.isPlaying = true;
    let chordStep = 0;
    this.playWarmChord(baseFreq, chordStep++);

    this.intervalId = window.setInterval(() => {
      if (!this.isPlaying) return;
      this.playWarmChord(baseFreq, chordStep++);
    }, 1600);

    this.progressTimerId = window.setInterval(() => {
      if (!this.isPlaying) return;
      this.currentSeconds += 1;
      if (this.currentSeconds >= this.durationSeconds) {
        this.currentSeconds = 0;
        this.stop();
        return;
      }
      this.emit();
    }, 1000);

    this.emit();
  }

  public seek(seconds: number) {
    const clamped = Math.max(0, Math.min(this.durationSeconds, Math.floor(seconds)));
    this.currentSeconds = clamped;
    if (this.audioEl) {
      try {
        this.audioEl.currentTime = clamped;
      } catch {
        // Ignore seek before metadata loaded
      }
    }
    this.emit();
  }

  public stop() {
    this.isPlaying = false;
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.src = '';
      this.audioEl = null;
    }
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.progressTimerId !== null) {
      clearInterval(this.progressTimerId);
      this.progressTimerId = null;
    }
    this.emit();
  }
}

export const enredoAudio = new EnredoAudioController();
