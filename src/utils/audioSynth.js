// Audio manager supporting both external MP3 in /audio/ and fallback Web Audio ambient chords

class BackgroundAudioManager {
  constructor() {
    this.audioCtx = null;
    this.audioElement = null;
    this.isSyntheticPlaying = false;
    this.timerId = null;
    this.isExternalAudio = false;

    this.listeners = new Set();

    if (typeof window !== 'undefined') {
      this.initAudioElement();
      this.setupAutoPlayOnInteraction();
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    const state = this.isPlaying();
    this.listeners.forEach((fn) => fn(state));
  }

  setupAutoPlayOnInteraction() {
    // Attempt immediate playback
    this.play().catch(() => {});

    // Browser autoplay policy requires user interaction; listen to first click/touch
    const startAudioOnce = async () => {
      if (!this.isPlaying()) {
        await this.play();
      }
      window.removeEventListener('click', startAudioOnce);
      window.removeEventListener('touchstart', startAudioOnce);
      window.removeEventListener('keydown', startAudioOnce);
    };

    window.addEventListener('click', startAudioOnce, { once: true });
    window.addEventListener('touchstart', startAudioOnce, { once: true });
    window.addEventListener('keydown', startAudioOnce, { once: true });
  }

  initAudioElement() {
    this.audioElement = new Audio();
    this.audioElement.src = '/audio/bgm.mp3';
    this.audioElement.loop = true;
    this.audioElement.preload = 'auto';

    this.audioElement.addEventListener('error', () => {
      this.isExternalAudio = false;
      this.notify();
    });

    this.audioElement.addEventListener('canplaythrough', () => {
      this.isExternalAudio = true;
    });

    this.audioElement.addEventListener('play', () => this.notify());
    this.audioElement.addEventListener('pause', () => this.notify());
  }

  async play() {
    try {
      // 1. Try playing custom audio file if available
      if (this.audioElement && this.audioElement.src) {
        try {
          await this.audioElement.play();
          this.isExternalAudio = true;
          this.notify();
          return true;
        } catch {
          // Autoplay blocked or file 404, fallback to Web Audio Synth
        }
      }

      // 2. Fallback to gentle Web Audio ambient music
      this.startSyntheticMelody();
      this.notify();
      return true;
    } catch (e) {
      console.warn('Audio play error:', e);
      this.notify();
      return false;
    }
  }

  pause() {
    if (this.audioElement) {
      this.audioElement.pause();
    }
    this.stopSyntheticMelody();
    this.notify();
  }

  isPlaying() {
    if (this.audioElement && !this.audioElement.paused && this.isExternalAudio) {
      return true;
    }
    return this.isSyntheticPlaying;
  }

  startSyntheticMelody() {
    if (this.isSyntheticPlaying) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!this.audioCtx) {
      this.audioCtx = new AudioContextClass();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    this.isSyntheticPlaying = true;

    // Gentle chord notes (frequencies in Hz): F4, G4, A4, C5, D5, E5, G5
    const notes = [
      [261.63, 329.63, 392.0], // C major
      [220.0, 261.63, 329.63], // A minor
      [174.61, 220.0, 261.63], // F major
      [196.0, 246.94, 293.66], // G major
    ];

    let chordIndex = 0;

    const playChordStep = () => {
      if (!this.isSyntheticPlaying || !this.audioCtx) return;

      const chord = notes[chordIndex % notes.length];
      chordIndex++;

      const now = this.audioCtx.currentTime;

      chord.forEach((freq, idx) => {
        if (!this.audioCtx) return;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        // Warm sine wave with subtle overtone
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.18);

        // Soft envelope: attack 0.8s, decay 3.5s
        gain.gain.setValueAtTime(0, now + idx * 0.18);
        gain.gain.linearRampToValueAtTime(0.045, now + idx * 0.18 + 0.6);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.18 + 3.8);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc.start(now + idx * 0.18);
        osc.stop(now + idx * 0.18 + 4.0);
      });

      this.timerId = window.setTimeout(playChordStep, 3600);
    };

    playChordStep();
  }

  stopSyntheticMelody() {
    this.isSyntheticPlaying = false;
    if (this.timerId) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.audioCtx && this.audioCtx.state === 'running') {
      this.audioCtx.suspend();
    }
  }
}

export const backgroundAudio = new BackgroundAudioManager();
