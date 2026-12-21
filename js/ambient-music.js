/**
 * Moteur d'Ambiances Musicales de Fond Subtiles — « Coach Sportif IA »
 * Synthèse Web Audio API 100 % hors ligne, zéro fichier lourd, zéro boucle entêtante :
 * - 'calm'    (Préparation mentale & Étirements doux) : nappes harmoniques chaudes évolutives filtrées
 * - 'pilates' (Pilates) : pulsation douce feutrée et harmonies apaisantes fluides (~76 BPM)
 * - 'strength'(Musculation & Callisthénie) : rythme sobre et entraînant pour caler le tempo des répétitions (~104 BPM)
 *
 * Auto-ducking vocal intégré : la musique se baisse en fondu doux dès que le coach parle
 * et remonte délicatement ensuite.
 */

class AmbientMusicEngine {
  constructor() {
    this.enabled = true;
    this.userVolume = 0.22; // Discret par défaut (0.0 à 0.6)
    this.currentMode = null; // 'calm' | 'pilates' | 'strength'
    this.isPlaying = false;
    this.isDucked = false;

    this.ctx = null;
    this.masterGain = null;
    this.duckGain = null;
    this.lowpass = null;
    this._schedulerId = null;
    this._stepCount = 0;
  }

  configure({ musicEnabled, musicVolume } = {}) {
    if (typeof musicEnabled === 'boolean') {
      this.enabled = musicEnabled;
      if (!this.enabled && this.isPlaying) {
        this.stop();
      }
    }
    if (typeof musicVolume === 'number') {
      this.userVolume = Math.max(0.05, Math.min(0.55, musicVolume));
      this._applyGainRamp();
    }
  }

  _ensureContext() {
    if (typeof window === 'undefined') return false;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.lowpass = this.ctx.createBiquadFilter();
      this.lowpass.type = 'lowpass';
      this.lowpass.frequency.value = 820;

      this.duckGain = this.ctx.createGain();
      this.duckGain.gain.value = 1.0;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      this.lowpass.connect(this.duckGain);
      this.duckGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  _applyGainRamp(fadeSec = 0.5) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const target = (this.isPlaying && this.enabled) ? Math.max(0.001, this.userVolume * 0.42) : 0.0001;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(target, now + fadeSec);
  }

  setDucked(ducked) {
    if (this.isDucked === ducked) return;
    this.isDucked = ducked;
    if (!this.ctx || !this.duckGain) return;
    const now = this.ctx.currentTime;
    // Baisse franche et douce quand le coach parle pour une intelligibilité vocale à 100%
    const target = ducked ? 0.28 : 1.0;
    const ramp = ducked ? 0.22 : 0.85;
    this.duckGain.gain.cancelScheduledValues(now);
    this.duckGain.gain.setValueAtTime(this.duckGain.gain.value, now);
    this.duckGain.gain.linearRampToValueAtTime(target, now + ramp);
  }

  startForModule(moduleId) {
    if (!this.enabled) return;
    const mode = moduleId === 'strength'
      ? 'strength'
      : moduleId === 'pilates'
        ? 'pilates'
        : 'calm';

    if (this.isPlaying && this.currentMode === mode) {
      this._applyGainRamp(0.4);
      return;
    }

    this.stop(true);
    if (!this._ensureContext()) return;

    this.currentMode = mode;
    this.isPlaying = true;
    this._stepCount = 0;

    // Filtre passe-bas calibré par discipline (aucune brillance agressive)
    const cutoff = mode === 'calm' ? 520 : mode === 'pilates' ? 760 : 1050;
    this.lowpass.frequency.setValueAtTime(cutoff, this.ctx.currentTime);
    this._applyGainRamp(1.1);

    if (mode === 'calm') {
      this._playCalmPad();
      this._schedulerId = setInterval(() => this._playCalmPad(), 6200);
    } else if (mode === 'pilates') {
      this._playPilatesStep();
      this._schedulerId = setInterval(() => this._playPilatesStep(), 790); // ~76 BPM doux
    } else {
      this._playStrengthStep();
      this._schedulerId = setInterval(() => this._playStrengthStep(), 577); // ~104 BPM sobre pour le tempo
    }
  }

  pause() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this._schedulerId) {
      clearInterval(this._schedulerId);
      this._schedulerId = null;
    }
    this._applyGainRamp(0.35);
  }

  resume(moduleId) {
    if (!this.enabled) return;
    this.startForModule(moduleId || (this.currentMode === 'strength' ? 'strength' : this.currentMode === 'pilates' ? 'pilates' : 'mental'));
  }

  stop(immediate = false) {
    this.isPlaying = false;
    if (this._schedulerId) {
      clearInterval(this._schedulerId);
      this._schedulerId = null;
    }
    this._applyGainRamp(immediate ? 0.12 : 0.6);
  }

  _playSoftOsc(freq, duration, { type = 'sine', gain = 0.18, attack = 0.4, detune = 0 } = {}) {
    if (!this.ctx || !this.lowpass) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (detune) osc.detune.setValueAtTime(detune, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gain, now + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    env.connect(this.lowpass);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  /**
   * 1. Ambiance Relaxante (Préparation mentale & Étirements doux)
   * Accords amples, chauds et organiques qui évoluent lentement sans mélodie entêtante.
   */
  _playCalmPad() {
    if (!this.isPlaying) return;
    const chords = [
      [130.81, 196.00, 246.94, 293.66], // Cmaj9
      [110.00, 164.81, 196.00, 246.94], // Am9
      [87.31,  130.81, 164.81, 196.00], // Fmaj9
      [98.00,  146.83, 196.00, 246.94]  // G6
    ];
    const chord = chords[this._stepCount % chords.length];
    this._stepCount += 1;

    chord.forEach((f, idx) => {
      this._playSoftOsc(f, 7.4, {
        type: 'sine',
        gain: idx === 0 ? 0.17 : 0.11,
        attack: 2.1,
        detune: (idx % 2 === 0 ? 3 : -3)
      });
    });
  }

  /**
   * 2. Ambiance Pilates (Douce, fluide, régulière — sans percussion agressive)
   */
  _playPilatesStep() {
    if (!this.isPlaying) return;
    const s = this._stepCount;
    this._stepCount += 1;

    const bar = Math.floor(s / 8) % 4;
    const beat = s % 8;
    const progressions = [
      [146.83, 220.00, 261.63, 329.63], // Dm9
      [130.81, 196.00, 246.94, 293.66], // Cmaj9
      [116.54, 174.61, 220.00, 261.63], // Bbmaj9
      [110.00, 164.81, 196.00, 261.63]  // Am7
    ];
    const chord = progressions[bar];

    // Nappe douce au début de chaque mesure
    if (beat === 0) {
      this._playSoftOsc(chord[0], 6.4, { type: 'sine', gain: 0.16, attack: 0.7 });
      this._playSoftOsc(chord[1], 6.0, { type: 'sine', gain: 0.10, attack: 0.9 });
    }
    // Touches feutrées fluides façon Rhodes doux (1 temps sur 2)
    if (beat % 2 === 0) {
      const note = chord[(beat / 2) % chord.length];
      this._playSoftOsc(note * 2, 1.35, { type: 'triangle', gain: 0.055, attack: 0.05 });
    }
  }

  /**
   * 3. Ambiance Musculation & Callisthénie (Rythmée, sobre et entraînante pour caler les répétitions)
   */
  _playStrengthStep() {
    if (!this.isPlaying) return;
    const s = this._stepCount;
    this._stepCount += 1;

    const bar = Math.floor(s / 8) % 4;
    const beat = s % 8;
    const bassRoots = [82.41, 82.41, 98.00, 73.42]; // E2, E2, G2, D2
    const root = bassRoots[bar];

    // Kick sourd et propre sur les temps pairs (cale le tempo des répétitions)
    if (beat % 2 === 0 && this.ctx && this.lowpass) {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(118, now);
      osc.frequency.exponentialRampToValueAtTime(44, now + 0.13);

      env.gain.setValueAtTime(0.28, now);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);

      osc.connect(env);
      env.connect(this.lowpass);
      osc.start(now);
      osc.stop(now + 0.21);
    }

    // Basse chaude et rythmée sur temps 0, 3, 4, 6
    if (beat === 0 || beat === 3 || beat === 4 || beat === 6) {
      this._playSoftOsc(root, 0.42, { type: 'triangle', gain: 0.15, attack: 0.02 });
    }

    // Accord discret d'énergie sur temps 0 et 4
    if (beat === 0 || beat === 4) {
      this._playSoftOsc(root * 3, 0.65, { type: 'sine', gain: 0.06, attack: 0.04 });
      this._playSoftOsc(root * 4, 0.65, { type: 'sine', gain: 0.045, attack: 0.04 });
    }
  }
}

export const ambientMusic = new AmbientMusicEngine();
