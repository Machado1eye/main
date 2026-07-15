/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Synthesized Occult Soundscape utilizing Web Audio API for 100% stability
class OccultSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying: boolean = false;
  private volume: number = 0.2; // default 20%
  private activeNodes: any[] = [];
  private chimeTimer: any = null;

  private initContext() {
    if (this.ctx) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    } catch (e) {
      console.error("Failed to initialize AudioContext:", e);
    }
  }

  public start() {
    this.stop();
    this.isPlaying = true;
    
    this.initContext();
    if (!this.ctx) return;

    // Resume if suspended (browser security restriction fallback)
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(err => {
        console.warn("AudioContext resume failed, waiting for user gesture:", err);
      });
    }

    try {
      const now = this.ctx.currentTime;
      if (this.masterGain) {
        this.masterGain.gain.setValueAtTime(this.volume, now);
      }

      // 1. Synthesize Low Frequency Occult Drone
      const osc1 = this.ctx.createOscillator();
      osc1.type = "sawtooth";
      osc1.frequency.setValueAtTime(54.0, now); // A1 detuned down

      const osc2 = this.ctx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(55.2, now); // slightly offset for binaural beat texture

      const droneFilter = this.ctx.createBiquadFilter();
      droneFilter.type = "lowpass";
      droneFilter.frequency.setValueAtTime(110.0, now);
      droneFilter.Q.setValueAtTime(1.2, now);

      const droneGain = this.ctx.createGain();
      droneGain.gain.setValueAtTime(0.12, now);

      osc1.connect(droneFilter);
      osc2.connect(droneFilter);
      droneFilter.connect(droneGain);
      
      if (this.masterGain) {
        droneGain.connect(this.masterGain);
      }

      osc1.start(now);
      osc2.start(now);

      this.activeNodes.push(osc1, osc2);

      // Slow Gain Modulator LFO for the drone to make it feel "alive"
      const droneLfo = this.ctx.createOscillator();
      droneLfo.type = "sine";
      droneLfo.frequency.setValueAtTime(0.05, now); // 20-second cycle

      const droneLfoGain = this.ctx.createGain();
      droneLfoGain.gain.setValueAtTime(0.04, now);

      droneLfo.connect(droneLfoGain);
      droneLfoGain.connect(droneGain.gain);
      droneLfo.start(now);

      this.activeNodes.push(droneLfo, droneLfoGain);

      // 2. Synthesize Cavern Wind Noise using AudioBuffer
      const bufferSize = this.ctx.sampleRate * 4; // 4 seconds of unique noise
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noiseSource = this.ctx.createBufferSource();
      noiseSource.buffer = buffer;
      noiseSource.loop = true;

      const windFilter = this.ctx.createBiquadFilter();
      windFilter.type = "bandpass";
      windFilter.frequency.setValueAtTime(320.0, now);
      windFilter.Q.setValueAtTime(2.0, now);

      const windGain = this.ctx.createGain();
      windGain.gain.setValueAtTime(0.07, now);

      noiseSource.connect(windFilter);
      windFilter.connect(windGain);
      
      if (this.masterGain) {
        windGain.connect(this.masterGain);
      }

      noiseSource.start(now);
      this.activeNodes.push(noiseSource, windFilter, windGain);

      // Wind Gust LFO sweeps filter frequency and gain for wind swelling effect
      const windLfo = this.ctx.createOscillator();
      windLfo.type = "sine";
      windLfo.frequency.setValueAtTime(0.04, now); // 25-second cycle

      const windFilterGainMod = this.ctx.createGain();
      windFilterGainMod.gain.setValueAtTime(120.0, now); // sweeps between ~200Hz and ~440Hz

      const windVolumeGainMod = this.ctx.createGain();
      windVolumeGainMod.gain.setValueAtTime(0.03, now); // swells volume

      windLfo.connect(windFilterGainMod);
      windFilterGainMod.connect(windFilter.frequency);

      windLfo.connect(windVolumeGainMod);
      windVolumeGainMod.connect(windGain.gain);

      windLfo.start(now);
      this.activeNodes.push(windLfo, windFilterGainMod, windVolumeGainMod);

      // Start periodic eerie bell chimes
      this.triggerChime();

    } catch (err) {
      console.error("Error generating soundscape synthesis:", err);
    }
  }

  private triggerChime() {
    if (!this.ctx || !this.isPlaying || !this.masterGain || this.ctx.state === "suspended") return;

    try {
      const now = this.ctx.currentTime;
      
      // Eerie dark minor scale notes (frequencies in Hz): A3, C4, E4, F4, G#4
      const freqs = [220.0, 261.63, 329.63, 349.23, 415.30, 440.0];
      const freq = freqs[Math.floor(Math.random() * freqs.length)];

      const osc = this.ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      const overtone = this.ctx.createOscillator();
      overtone.type = "sine";
      overtone.frequency.setValueAtTime(freq * 2.02, now); // detuned metal harmonic

      const chimeGain = this.ctx.createGain();
      chimeGain.gain.setValueAtTime(0.0, now);
      chimeGain.gain.linearRampToValueAtTime(0.05, now + 0.05);
      chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 5.5);

      osc.connect(chimeGain);
      overtone.connect(chimeGain);

      // Create beautiful echoing space delay
      const delay = this.ctx.createDelay(1.0);
      delay.delayTime.setValueAtTime(0.4, now);

      const delayFeedback = this.ctx.createGain();
      delayFeedback.gain.setValueAtTime(0.4, now);

      chimeGain.connect(delay);
      delay.connect(delayFeedback);
      delayFeedback.connect(delay); // feedback loop

      chimeGain.connect(this.masterGain);
      delay.connect(this.masterGain);

      osc.start(now);
      overtone.start(now);

      osc.stop(now + 6.0);
      overtone.stop(now + 6.0);
    } catch (e) {
      console.warn("Chime generation failed:", e);
    }

    // Schedule next chime in 8 to 16 seconds
    const nextInterval = 8000 + Math.random() * 8000;
    this.chimeTimer = setTimeout(() => this.triggerChime(), nextInterval);
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(this.volume, now, 0.15); // smooth volume ramp
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public getActive(): boolean {
    return this.isPlaying;
  }

  public stop() {
    this.isPlaying = false;
    
    if (this.chimeTimer) {
      clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }

    // Stop and disconnect all nodes
    this.activeNodes.forEach(node => {
      try {
        node.stop();
      } catch (e) {}
      try {
        node.disconnect();
      } catch (e) {}
    });
    this.activeNodes = [];

    if (this.ctx && this.masterGain) {
      try {
        const now = this.ctx.currentTime;
        this.masterGain.gain.setValueAtTime(0, now);
      } catch (e) {}
    }
  }
}

export const soundscape = new OccultSoundscape();
