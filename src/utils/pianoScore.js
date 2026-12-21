// Real recorded Acoustic Grand Piano engine ("A Thousand Years" 6/8 score)
// Preloads MusyngKite Acoustic Grand Piano MP3 samples into Web Audio buffers
// with stereo hall convolution reverb + instant multi-harmonic felt fallback.

const PIANO_SOUNDFONT_BASE =
  'https://gleitz.github.io/midi-js-soundfonts/MusyngKite/acoustic_grand_piano-mp3';

const NOTE_FREQUENCIES = {
  D2: 73.42,
  E2: 82.41,
  Gb2: 92.5,
  A2: 110.0,
  B2: 123.47,
  Db3: 138.59,
  D3: 146.83,
  E3: 164.81,
  Gb3: 185.0,
  Ab3: 207.65,
  A3: 220.0,
  B3: 246.94,
  Db4: 277.18,
  D4: 293.66,
  E4: 329.63,
  Gb4: 369.99,
  Ab4: 415.3,
  A4: 440.0,
  B4: 493.88,
  Db5: 554.37,
  D5: 587.33,
  E5: 659.25,
};

const REQUIRED_NOTES = Object.keys(NOTE_FREQUENCIES);

export class AcousticGrandPianoScore {
  constructor() {
    this.ctx = null;
    this.buffers = new Map();
    this.isPlaying = false;
    this.timerId = null;
    this.step = 0;
    this.masterGain = null;
    this.dryGain = null;
    this.wetGain = null;
    this.convolver = null;
    this.warmFilter = null;
    this.preloadingStarted = false;

    this.steps = this.buildScoreSteps();
  }

  buildScoreSteps() {
    const steps = [];
    // Bars 1-2: Dadd9 (12 eighth beats, 0..11)
    for (let i = 0; i < 12; i++) {
      const events = [];
      if (i === 0 || i === 6) {
        events.push({ note: 'D2', vel: i === 0 ? 0.58 : 0.46, dur: 2.2 });
      }
      events.push({ note: 'D3', vel: i % 3 === 0 ? 0.36 : 0.25, dur: 0.72 });
      events.push({ note: 'A3', vel: i % 3 === 0 ? 0.38 : 0.27, dur: 0.72 });

      if (i === 0) events.push({ note: 'Db5', vel: 0.78, dur: 3.1 });
      if (i === 6) events.push({ note: 'Db5', vel: 0.64, dur: 1.7 });
      if (i === 10) events.push({ note: 'B4', vel: 0.68, dur: 0.65 });
      if (i === 11) events.push({ note: 'A4', vel: 0.66, dur: 0.85 });

      steps.push(events);
    }

    // Bars 3-4: F#m7 (12 eighth beats, 12..23)
    for (let i = 0; i < 12; i++) {
      const events = [];
      if (i === 0 || i === 6) {
        events.push({ note: 'Gb2', vel: i === 0 ? 0.58 : 0.46, dur: 2.2 });
      }
      events.push({ note: 'Db3', vel: i % 3 === 0 ? 0.35 : 0.24, dur: 0.72 });
      events.push({ note: 'A3', vel: i % 3 === 0 ? 0.37 : 0.26, dur: 0.72 });

      if (i === 0) {
        events.push({ note: 'Gb4', vel: 0.76, dur: 3.0 });
        events.push({ note: 'A4', vel: 0.38, dur: 2.4 });
      }
      if (i === 6) events.push({ note: 'Gb4', vel: 0.62, dur: 1.6 });
      if (i === 10) events.push({ note: 'Ab4', vel: 0.68, dur: 0.62 });
      if (i === 11) events.push({ note: 'A4', vel: 0.7, dur: 0.85 });

      steps.push(events);
    }

    // Bars 5-6: E Major (12 eighth beats, 24..35)
    for (let i = 0; i < 12; i++) {
      const events = [];
      if (i === 0 || i === 6) {
        events.push({ note: 'E2', vel: i === 0 ? 0.6 : 0.46, dur: 2.2 });
      }
      events.push({ note: 'B2', vel: i % 3 === 0 ? 0.35 : 0.24, dur: 0.72 });
      events.push({ note: 'Ab3', vel: i % 3 === 0 ? 0.36 : 0.25, dur: 0.72 });

      if (i === 0) events.push({ note: 'B4', vel: 0.78, dur: 1.25 });
      if (i === 3) events.push({ note: 'E4', vel: 0.74, dur: 3.0 });

      steps.push(events);
    }

    // Bars 7-8: E Major turnaround with ascending pickup E4 -> A4 -> B4 (beats 9,10,11)
    for (let i = 0; i < 12; i++) {
      const events = [];
      if (i === 0 || i === 6) {
        events.push({ note: 'E2', vel: i === 0 ? 0.54 : 0.48, dur: 2.1 });
      }
      events.push({ note: 'B2', vel: i % 3 === 0 ? 0.34 : 0.23, dur: 0.72 });
      events.push({ note: 'Ab3', vel: i % 3 === 0 ? 0.35 : 0.24, dur: 0.72 });

      if (i === 0) events.push({ note: 'Ab4', vel: 0.56, dur: 1.9 });
      if (i === 9) events.push({ note: 'E4', vel: 0.66, dur: 0.65 });
      if (i === 10) events.push({ note: 'A4', vel: 0.72, dur: 0.65 });
      if (i === 11) events.push({ note: 'B4', vel: 0.76, dur: 0.75 });

      steps.push(events);
    }

    return steps;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.68, this.ctx.currentTime);

      this.warmFilter = this.ctx.createBiquadFilter();
      this.warmFilter.type = 'lowpass';
      this.warmFilter.frequency.setValueAtTime(3400, this.ctx.currentTime);
      this.warmFilter.Q.setValueAtTime(0.55, this.ctx.currentTime);

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.setValueAtTime(0.76, this.ctx.currentTime);

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.setValueAtTime(0.36, this.ctx.currentTime);

      this.convolver = this.ctx.createConvolver();
      this.convolver.buffer = this.createHallReverbBuffer(2.4, 2.3);

      this.warmFilter.connect(this.dryGain);
      this.warmFilter.connect(this.convolver);
      this.convolver.connect(this.wetGain);

      this.dryGain.connect(this.masterGain);
      this.wetGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
  }

  createHallReverbBuffer(durationSec, decay) {
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * durationSec);
    const impulse = this.ctx.createBuffer(2, length, sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = Math.pow(1 - t, decay) * (i < 350 ? i / 350 : 1);
        data[i] = (Math.random() * 2 - 1) * env * 0.55;
      }
    }
    return impulse;
  }

  async preloadSamples() {
    if (this.preloadingStarted) return;
    this.preloadingStarted = true;

    const rawMap = new Map();
    await Promise.allSettled(
      REQUIRED_NOTES.map(async (note) => {
        try {
          const resp = await fetch(`${PIANO_SOUNDFONT_BASE}/${note}.mp3`);
          if (!resp.ok) return;
          const arr = await resp.arrayBuffer();
          rawMap.set(note, arr);
        } catch (err) {
          // Fallback voice handles offline gracefully
        }
      })
    );

    this.rawArrayBuffers = rawMap;
    if (this.ctx) {
      await this.decodeAvailableBuffers();
    }
  }

  async decodeAvailableBuffers() {
    if (!this.ctx || !this.rawArrayBuffers) return;
    const entries = Array.from(this.rawArrayBuffers.entries());
    await Promise.allSettled(
      entries.map(async ([note, raw]) => {
        if (this.buffers.has(note)) return;
        try {
          const copy = raw.slice(0);
          const decoded = await this.ctx.decodeAudioData(copy);
          this.buffers.set(note, decoded);
        } catch (e) {
          // Ignore decode error, fallback synth covers seamlessly
        }
      })
    );
  }

  playNote(note, velocity = 0.6, duration = 1.8, humanOffsetSec = 0) {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime + humanOffsetSec;
    const buf = this.buffers.get(note);

    if (buf) {
      const src = this.ctx.createBufferSource();
      src.buffer = buf;

      const env = this.ctx.createGain();
      const peak = Math.min(1.0, velocity * 0.85);
      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(peak, now + 0.012);
      env.gain.setValueAtTime(peak, now + duration * 0.65);
      env.gain.exponentialRampToValueAtTime(0.0008, now + duration + 0.45);

      src.connect(env);
      env.connect(this.warmFilter);
      src.start(now);
      src.stop(now + duration + 0.5);
    } else {
      const freq = NOTE_FREQUENCIES[note] || 440;
      const noteGain = this.ctx.createGain();
      const noteFilter = this.ctx.createBiquadFilter();

      noteFilter.type = 'lowpass';
      noteFilter.frequency.setValueAtTime(Math.min(4200, freq * 6.5), now);
      noteFilter.frequency.exponentialRampToValueAtTime(Math.max(260, freq * 1.6), now + duration);

      const partials = [
        { mult: 1, amp: 0.62, type: 'triangle' },
        { mult: 2, amp: 0.24, type: 'sine' },
        { mult: 3, amp: 0.09, type: 'sine' },
        { mult: 4, amp: 0.04, type: 'sine' },
      ];

      partials.forEach((p) => {
        const osc = this.ctx.createOscillator();
        const pGain = this.ctx.createGain();
        osc.type = p.type;
        osc.frequency.setValueAtTime(freq * p.mult * (1 + p.mult * 0.00035), now);
        pGain.gain.setValueAtTime(p.amp, now);
        pGain.gain.exponentialRampToValueAtTime(0.001, now + duration / Math.sqrt(p.mult));
        osc.connect(pGain);
        pGain.connect(noteFilter);
        osc.start(now);
        osc.stop(now + duration + 0.25);
      });

      const peak = velocity * 0.34;
      noteGain.gain.setValueAtTime(0.0008, now);
      noteGain.gain.linearRampToValueAtTime(peak, now + 0.016);
      noteGain.gain.exponentialRampToValueAtTime(peak * 0.45, now + 0.42);
      noteGain.gain.exponentialRampToValueAtTime(0.0006, now + duration + 0.2);

      noteFilter.connect(noteGain);
      noteGain.connect(this.warmFilter);
    }
  }

  tick() {
    if (!this.isPlaying) return;
    const events = this.steps[this.step % this.steps.length];
    events.forEach((ev, idx) => {
      this.playNote(ev.note, ev.vel, ev.dur, idx * 0.009);
    });

    this.step = (this.step + 1) % this.steps.length;
    this.timerId = setTimeout(() => this.tick(), 310);
  }

  async start() {
    this.ensureContext();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    this.decodeAvailableBuffers();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.tick();
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }
}
