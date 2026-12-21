/**
 * Moteur d'Ambiances Musicales Libres de Droits & Playlist Audio — « Coach Sportif IA » (v2)
 * Conçu pour être parfaitement audible sur haut-parleur de smartphone (médiums chauds 260–1400 Hz)
 * tout en restant doux, non entêtant et automatiquement baissé dès que le coach parle (auto-ducking) :
 *
 * 1. Ambiances libres de droits intégrées (100 % hors ligne, synthèse Web Audio API) :
 *    - 'calm'     (Préparation mentale & Étirements doux) : accords chauds évolutifs façon piano doux & nappes zen
 *    - 'pilates'  (Pilates) : arpèges feutrés fluides façon Rhodes (~76 BPM)
 *    - 'strength' (Musculation & Callisthénie) : pulsation rythmée entraînante calibrée pour les répétitions (~104 BPM)
 * 2. Playlist personnelle locale (fichiers MP3 / M4A / WAV / OGG choisis sur l'appareil) :
 *    - Lecture séquentielle en boucle avec baisse automatique du volume quand le coach parle.
 */

class AmbientMusicEngine {
  constructor() {
    this.enabled = true;
    this.userVolume = 0.50; // Clairement audible sur haut-parleur smartphone (0.15 à 0.90)
    this.currentMode = 'calm'; // 'calm' | 'pilates' | 'strength'
    this.isPlaying = false;
    this.isDucked = false;

    this.ctx = null;
    this.masterGain = null;
    this.duckGain = null;
    this.lowpass = null;
    this._schedulerId = null;
    this._previewTimer = null;
    this._stepCount = 0;

    // Playlist audio locale (fichiers MP3/M4A/WAV importés par l'utilisateur)
    this.customTracks = []; // [{ name, url }]
    this.customTrackIndex = 0;
    this._customAudioEl = null;
  }

  configure({ musicEnabled, musicVolume } = {}) {
    if (typeof musicEnabled === 'boolean') {
      this.enabled = musicEnabled;
      if (!this.enabled && this.isPlaying) {
        this.stop();
      }
    }
    if (typeof musicVolume === 'number' && !Number.isNaN(musicVolume)) {
      this.userVolume = Math.max(0.10, Math.min(0.90, musicVolume));
      this._applyGainRamp(0.2);
      this._syncCustomAudioVolume();
    }
  }

  /**
   * Doit être appelé dans un gestionnaire de clic utilisateur (obligatoire sur Chrome Android / Safari iOS).
   */
  unlock() {
    this._ensureContext();
  }

  setCustomFiles(fileList) {
    this.clearCustomFiles();
    const files = Array.from(fileList || []).filter((f) => f && (f.type.startsWith('audio/') || /\.(mp3|m4a|wav|ogg|aac|flac)$/i.test(f.name)));
    if (files.length === 0) return 0;

    this.customTracks = files.map((f) => ({
      name: f.name.replace(/\.[^.]+$/, ''),
      url: URL.createObjectURL(f)
    }));
    this.customTrackIndex = 0;
    return this.customTracks.length;
  }

  clearCustomFiles() {
    this._stopCustomAudio();
    this.customTracks.forEach((t) => {
      try { URL.revokeObjectURL(t.url); } catch { /* ignore */ }
    });
    this.customTracks = [];
    this.customTrackIndex = 0;
  }

  hasCustomTracks() {
    return this.customTracks.length > 0;
  }

  getSourceSummary() {
    if (this.customTracks.length > 0) {
      const current = this.customTracks[this.customTrackIndex]?.name || this.customTracks[0].name;
      return `Playlist locale active (${this.customTracks.length} piste${this.customTracks.length > 1 ? 's' : ''} — ${current})`;
    }
    return 'Musique libre de droits intégrée active (100 % hors ligne, audible sur smartphone)';
  }

  _ensureContext() {
    if (typeof window === 'undefined') return false;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.lowpass = this.ctx.createBiquadFilter();
      this.lowpass.type = 'lowpass';
      this.lowpass.frequency.value = 2200;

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

  _applyGainRamp(fadeSec = 0.4) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const target = (this.isPlaying && this.enabled && !this.hasCustomTracks())
      ? Math.max(0.02, this.userVolume)
      : 0.0001;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(target, now + fadeSec);
  }

  _syncCustomAudioVolume() {
    if (!this._customAudioEl) return;
    const factor = this.isDucked ? 0.25 : 1.0;
    this._customAudioEl.volume = Math.max(0.02, Math.min(0.85, this.userVolume * factor));
  }

  setDucked(ducked) {
    const next = Boolean(ducked);
    if (this.isDucked === next) return;
    this.isDucked = next;
    this._syncCustomAudioVolume();
    if (!this.ctx || !this.duckGain) return;
    const now = this.ctx.currentTime;
    const target = next ? 0.30 : 1.0;
    const ramp = next ? 0.18 : 0.75;
    this.duckGain.gain.cancelScheduledValues(now);
    this.duckGain.gain.setValueAtTime(this.duckGain.gain.value, now);
    this.duckGain.gain.linearRampToValueAtTime(target, now + ramp);
  }

  _startCustomAudio() {
    if (!this.hasCustomTracks() || typeof Audio === 'undefined') return false;
    if (!this._customAudioEl) {
      const audio = new Audio();
      audio.preload = 'auto';
      audio.addEventListener('ended', () => {
        if (!this.isPlaying || !this.hasCustomTracks()) return;
        this.customTrackIndex = (this.customTrackIndex + 1) % this.customTracks.length;
        audio.src = this.customTracks[this.customTrackIndex].url;
        this._syncCustomAudioVolume();
        audio.play().catch(() => {});
      });
      this._customAudioEl = audio;
    }

    const track = this.customTracks[this.customTrackIndex % this.customTracks.length];
    if (this._customAudioEl.src !== track.url) {
      this._customAudioEl.src = track.url;
    }
    this._syncCustomAudioVolume();
    this._customAudioEl.play().catch(() => {});
    return true;
  }

  _stopCustomAudio(pauseOnly = false) {
    if (!this._customAudioEl) return;
    try {
      this._customAudioEl.pause();
      if (!pauseOnly) this._customAudioEl.currentTime = 0;
    } catch { /* ignore */ }
  }

  startForModule(moduleId) {
    if (!this.enabled) return;
    if (this._previewTimer) {
      clearTimeout(this._previewTimer);
      this._previewTimer = null;
    }

    const mode = moduleId === 'strength'
      ? 'strength'
      : moduleId === 'pilates'
        ? 'pilates'
        : 'calm';

    this.currentMode = mode;

    // Si l'utilisateur a importé sa propre playlist audio locale, on la joue en priorité
    if (this.hasCustomTracks()) {
      this._clearSynthScheduler();
      this.isPlaying = true;
      this._applyGainRamp(0.15);
      this._startCustomAudio();
      return;
    }

    if (this.isPlaying && this._schedulerId && this.currentMode === mode) {
      this._ensureContext();
      this._applyGainRamp(0.35);
      return;
    }

    this._clearSynthScheduler();
    if (!this._ensureContext()) return;

    this.isPlaying = true;
    this._stepCount = 0;

    // Filtre passe-bas chaud laissant pleinement passer les médiums audibles sur téléphone
    const cutoff = mode === 'calm' ? 1450 : mode === 'pilates' ? 1850 : 2400;
    this.lowpass.frequency.setValueAtTime(cutoff, this.ctx.currentTime);
    this._applyGainRamp(0.65);

    if (mode === 'calm') {
      this._playCalmStep();
      this._schedulerId = setInterval(() => this._playCalmStep(), 2400);
    } else if (mode === 'pilates') {
      this._playPilatesStep();
      this._schedulerId = setInterval(() => this._playPilatesStep(), 780); // ~77 BPM fluide
    } else {
      this._playStrengthStep();
      this._schedulerId = setInterval(() => this._playStrengthStep(), 577); // ~104 BPM entraînant
    }
  }

  /**
   * Pré-écoute de 6 secondes dans les Réglages pour vérifier immédiatement le volume sur téléphone.
   */
  preview(moduleId = 'strength', durationMs = 6000) {
    const prevEnabled = this.enabled;
    this.enabled = true;
    this.unlock();
    this.startForModule(moduleId);
    if (this._previewTimer) clearTimeout(this._previewTimer);
    this._previewTimer = setTimeout(() => {
      this._previewTimer = null;
      this.stop();
      this.enabled = prevEnabled;
    }, durationMs);
  }

  _clearSynthScheduler() {
    if (this._schedulerId) {
      clearInterval(this._schedulerId);
      this._schedulerId = null;
    }
  }

  pause() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    this._clearSynthScheduler();
    this._stopCustomAudio(true);
    this._applyGainRamp(0.3);
  }

  resume(moduleId) {
    if (!this.enabled) return;
    const mod = moduleId || (this.currentMode === 'strength' ? 'strength' : this.currentMode === 'pilates' ? 'pilates' : 'mental');
    this.startForModule(mod);
  }

  stop(immediate = false) {
    this.isPlaying = false;
    if (this._previewTimer) {
      clearTimeout(this._previewTimer);
      this._previewTimer = null;
    }
    this._clearSynthScheduler();
    this._stopCustomAudio(false);
    this._applyGainRamp(immediate ? 0.1 : 0.45);
  }

  _playWarmNote(freq, duration, { type = 'triangle', gain = 0.24, attack = 0.08, detune = 0 } = {}) {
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
   * 1. Ambiance Relaxante Zen (Préparation mentale & Étirements doux)
   * Nappes chaleureuses + touches douces audibles dans les médiums (261–659 Hz).
   */
  _playCalmStep() {
    if (!this.isPlaying) return;
    const s = this._stepCount;
    this._stepCount += 1;

    const bar = Math.floor(s / 2) % 4;
    const sub = s % 2;
    const chords = [
      [261.63, 329.63, 392.00, 493.88], // Cmaj7
      [220.00, 261.63, 329.63, 392.00], // Am7
      [174.61, 261.63, 329.63, 440.00], // Fmaj7
      [196.00, 293.66, 392.00, 493.88]  // G6
    ];
    const chord = chords[bar];

    if (sub === 0) {
      this._playWarmNote(chord[0], 5.0, { type: 'sine', gain: 0.28, attack: 0.6 });
      this._playWarmNote(chord[1], 4.8, { type: 'triangle', gain: 0.16, attack: 0.8, detune: 3 });
      this._playWarmNote(chord[2], 4.6, { type: 'sine', gain: 0.18, attack: 0.9, detune: -3 });
    } else {
      // Petite note cristalline douce façon piano feutré
      this._playWarmNote(chord[3], 2.6, { type: 'triangle', gain: 0.13, attack: 0.06 });
      this._playWarmNote(chord[2], 2.8, { type: 'sine', gain: 0.11, attack: 0.1 });
    }
  }

  /**
   * 2. Ambiance Pilates (Fluide, douce et régulière — style piano électrique feutré)
   */
  _playPilatesStep() {
    if (!this.isPlaying) return;
    const s = this._stepCount;
    this._stepCount += 1;

    const bar = Math.floor(s / 8) % 4;
    const beat = s % 8;
    const progressions = [
      [293.66, 349.23, 440.00, 523.25], // Dm7
      [261.63, 329.63, 392.00, 493.88], // Cmaj7
      [233.08, 293.66, 349.23, 440.00], // Bbmaj7
      [220.00, 261.63, 329.63, 392.00]  // Am7
    ];
    const chord = progressions[bar];

    if (beat === 0) {
      this._playWarmNote(chord[0], 5.6, { type: 'sine', gain: 0.26, attack: 0.35 });
      this._playWarmNote(chord[1], 5.2, { type: 'triangle', gain: 0.14, attack: 0.45 });
    }
    if (beat % 2 === 0) {
      const note = chord[(beat / 2) % chord.length];
      this._playWarmNote(note, 1.45, { type: 'triangle', gain: 0.16, attack: 0.03 });
    }
  }

  /**
   * 3. Ambiance Musculation & Callisthénie (Tempo 104 BPM sobre, énergique et audible sur téléphone)
   */
  _playStrengthStep() {
    if (!this.isPlaying) return;
    const s = this._stepCount;
    this._stepCount += 1;

    const bar = Math.floor(s / 8) % 4;
    const beat = s % 8;
    const roots = [164.81, 164.81, 196.00, 146.83]; // E3, E3, G3, D3 (audibles sur mobile!)
    const root = roots[bar];

    // Pulsation rythmique chaude sur les temps pairs (cale naturellement les répétitions)
    if (beat % 2 === 0 && this.ctx && this.lowpass) {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(62, now + 0.11);

      env.gain.setValueAtTime(0.36, now);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);

      osc.connect(env);
      env.connect(this.lowpass);
      osc.start(now);
      osc.stop(now + 0.19);
    }

    // Ligne de basse mélodique médium-grave sur temps 0, 3, 4, 6
    if (beat === 0 || beat === 3 || beat === 4 || beat === 6) {
      this._playWarmNote(root, 0.42, { type: 'triangle', gain: 0.22, attack: 0.015 });
    }

    // Accord rythmique discret sur 0 et 4 + contretemps léger sur 2 et 6
    if (beat === 0 || beat === 4) {
      this._playWarmNote(root * 1.5, 0.55, { type: 'triangle', gain: 0.14, attack: 0.02 });
      this._playWarmNote(root * 2, 0.55, { type: 'sine', gain: 0.13, attack: 0.02 });
    } else if (beat === 2 || beat === 6) {
      this._playWarmNote(root * 3, 0.22, { type: 'triangle', gain: 0.08, attack: 0.01 });
    }
  }
}

export const ambientMusic = new AmbientMusicEngine();
