class SoundManager {
  private context: AudioContext | null = null;
  private masterGain: GainNode | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        this.context = new AudioContextClass();
        this.masterGain = this.context.createGain();
        this.masterGain.gain.value = 0.3; // Default volume
        this.masterGain.connect(this.context.destination);
      } catch (e) {
        console.warn('Web Audio API not supported');
      }
    }
  }

  // Synthesize a typewriter click
  playTypewriterKey() {
    if (!this.context || !this.masterGain) return;
    this.ensureContext();

    const t = this.context.currentTime;
    const osc = this.context.createOscillator();
    const gain = this.context.createGain();
    
    // Filtered noise-ish click simulation
    osc.frequency.setValueAtTime(800 + Math.random() * 200, t);
    osc.type = 'triangle';
    
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.8, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.1);

    osc.connect(gain);
    gain.connect(this.masterGain);
    
    osc.start(t);
    osc.stop(t + 0.1);
  }

  playReturn() {
    if (!this.context || !this.masterGain) return;
    this.ensureContext();
    // Ding!
    const t = this.context.currentTime;
    const osc = this.context.createOscillator();
    const gain = this.context.createGain();

    osc.frequency.value = 1200;
    osc.type = 'sine';

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.5, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 1.5); // Long ring

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 2);
  }

  playStamp() {
    if (!this.context || !this.masterGain) return;
    this.ensureContext();
    // Low thud
    const t = this.context.currentTime;
    const osc = this.context.createOscillator();
    const gain = this.context.createGain();

    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(40, t + 0.1);
    osc.type = 'square'; // Rougher sound

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(1.0, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.2);

    // Lowpass filter for "muffle"
    const filter = this.context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 200;

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.2);
  }

  private ensureContext() {
    if (this.context?.state === 'suspended') {
      this.context.resume();
    }
  }
}

export const audio = new SoundManager();
