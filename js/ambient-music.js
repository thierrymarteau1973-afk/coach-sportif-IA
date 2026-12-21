/**
 * Moteur Musical Studio Libre de Droits & Playlists — « Coach Sportif IA » (v3)
 * Zéro bip électronique : lit de VRAIES pistes MP3 enregistrées (libres de droits / open source) :
 * - 'calm'     (Préparation mentale & Étirements doux) : vrais paysages sonores zen (Moodist MIT) & instrumental doux
 * - 'pilates'  (Pilates) : vraie playlist instrumentale Chillhop douce et fluide
 * - 'strength' (Musculation & Callisthénie) : vraie playlist instrumentale rythmée et entraînante (sans paroles)
 * - Playlist locale (fichiers MP3 / M4A / WAV choisis par l'utilisateur sur son appareil)
 *
 * Auto-ducking vocal fluide : baisse doucement le volume quand le coach parle, remonte ensuite.
 */

export const CURATED_TRACKS = {
  calm: [
    { title: 'Vagues océaniques apaisantes', url: 'https://cdn.jsdelivr.net/gh/remvze/moodist@main/public/sounds/nature/waves.mp3', loop: true },
    { title: 'Thoughts — Instrumental Zen', url: 'https://stream.chillhop.com/mp3/8935', loop: false },
    { title: 'Rivière calme en forêt', url: 'https://cdn.jsdelivr.net/gh/remvze/moodist@main/public/sounds/nature/river.mp3', loop: true },
    { title: 'Pluie fine relaxante', url: 'https://cdn.jsdelivr.net/gh/remvze/moodist@main/public/sounds/rain/light-rain.mp3', loop: true },
    { title: 'Bol tibétain méditatif', url: 'https://cdn.jsdelivr.net/gh/remvze/moodist@main/public/sounds/things/singing-bowl.mp3', loop: true }
  ],
  pilates: [
    { title: 'Tôzen — Instrumental Fluide', url: 'https://stream.chillhop.com/mp3/8448', loop: false },
    { title: 'Fluid Dynamics — Doux & Posé', url: 'https://stream.chillhop.com/mp3/8596', loop: false },
    { title: 'Endless Sunset — Piano & Groove Doux', url: 'https://stream.chillhop.com/mp3/8562', loop: false },
    { title: 'Ode To You — Harmonie Douce', url: 'https://stream.chillhop.com/mp3/8769', loop: false },
    { title: 'Fade — Ambiance Pilates', url: 'https://stream.chillhop.com/mp3/8905', loop: false }
  ],
  strength: [
    { title: 'Apple Juice — Rythme Entraînant', url: 'https://stream.chillhop.com/mp3/9476', loop: false },
    { title: 'Swiss — Tempo Sportif', url: 'https://stream.chillhop.com/mp3/8878', loop: false },
    { title: 'Like This One — Énergie Maîtrisée', url: 'https://stream.chillhop.com/mp3/8603', loop: false },
    { title: 'Doin It — Groove Musculation', url: 'https://stream.chillhop.com/mp3/8927', loop: false },
    { title: 'Snapback — Cadence Tonique', url: 'https://stream.chillhop.com/mp3/8925', loop: false }
  ]
};

class AmbientMusicEngine {
  constructor() {
    this.enabled = true;
    this.userVolume = 0.50; // Clairement audible sur téléphone (0.15 à 0.90)
    this.currentMode = 'calm'; // 'calm' | 'pilates' | 'strength'
    this.isPlaying = false;
    this.isDucked = false;

    this.trackCursor = { calm: 0, pilates: 0, strength: 0 };
    this.customTracks = []; // [{ title, url }]
    this.customTrackIndex = 0;

    this._audioEl = null;
    this._fadeTimer = null;
    this._previewTimer = null;
    this._statusListeners = new Set();
  }

  onTrackChange(listener) {
    this._statusListeners.add(listener);
  }

  _notifyTrackChange() {
    const info = this.getSourceSummary();
    this._statusListeners.forEach((fn) => {
      try { fn(info); } catch { /* ignore */ }
    });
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
      this._rampVolume(this._targetVolume(), 150);
    }
  }

  _ensureAudioEl() {
    if (typeof Audio === 'undefined') return null;
    if (!this._audioEl) {
      const el = new Audio();
      el.preload = 'auto';
      el.crossOrigin = 'anonymous';
      el.addEventListener('ended', () => {
        if (!this.isPlaying) return;
        this.nextTrack();
      });
      el.addEventListener('error', () => {
        if (!this.isPlaying) return;
        // Bascule automatique sur la piste suivante si un flux est momentanément indisponible
        const list = this._getActiveList();
        if (list.length > 1) {
          this._advanceIndex();
          const next = this._getCurrentTrack();
          if (next) {
            el.src = next.url;
            el.loop = Boolean(next.loop);
            el.play().catch(() => {});
            this._notifyTrackChange();
          }
        }
      });
      this._audioEl = el;
    }
    return this._audioEl;
  }

  unlock() {
    this._ensureAudioEl();
  }

  setCustomFiles(fileList) {
    this.clearCustomFiles();
    const files = Array.from(fileList || []).filter((f) => f && (f.type.startsWith('audio/') || /\.(mp3|m4a|wav|ogg|aac|flac)$/i.test(f.name)));
    if (files.length === 0) return 0;

    this.customTracks = files.map((f) => ({
      title: f.name.replace(/\.[^.]+$/, ''),
      url: URL.createObjectURL(f),
      loop: files.length === 1
    }));
    this.customTrackIndex = 0;
    this._notifyTrackChange();
    return this.customTracks.length;
  }

  clearCustomFiles() {
    this.stop(true);
    this.customTracks.forEach((t) => {
      try { URL.revokeObjectURL(t.url); } catch { /* ignore */ }
    });
    this.customTracks = [];
    this.customTrackIndex = 0;
    this._notifyTrackChange();
  }

  hasCustomTracks() {
    return this.customTracks.length > 0;
  }

  _getActiveList() {
    if (this.hasCustomTracks()) return this.customTracks;
    return CURATED_TRACKS[this.currentMode] || CURATED_TRACKS.calm;
  }

  _getCurrentTrack() {
    const list = this._getActiveList();
    if (!list.length) return null;
    if (this.hasCustomTracks()) {
      return list[this.customTrackIndex % list.length];
    }
    const idx = this.trackCursor[this.currentMode] || 0;
    return list[idx % list.length];
  }

  _advanceIndex() {
    const list = this._getActiveList();
    if (!list.length) return;
    if (this.hasCustomTracks()) {
      this.customTrackIndex = (this.customTrackIndex + 1) % list.length;
    } else {
      this.trackCursor[this.currentMode] = ((this.trackCursor[this.currentMode] || 0) + 1) % list.length;
    }
  }

  getSourceSummary() {
    const cur = this._getCurrentTrack();
    if (this.hasCustomTracks()) {
      return `Playlist locale (${this.customTracks.length} piste${this.customTracks.length > 1 ? 's' : ''}) — ${cur ? cur.title : ''}`;
    }
    return `Musique libre de droits studio — ${cur ? cur.title : 'Prête'}`;
  }

  _targetVolume() {
    if (!this.isPlaying || !this.enabled) return 0;
    const factor = this.isDucked ? 0.24 : 1.0;
    return Math.max(0.03, Math.min(0.95, this.userVolume * factor));
  }

  _rampVolume(target, durationMs = 260) {
    const el = this._audioEl;
    if (!el) return;
    if (this._fadeTimer) {
      clearInterval(this._fadeTimer);
      this._fadeTimer = null;
    }
    const startVol = el.volume;
    const clampedTarget = Math.max(0, Math.min(1, target));
    if (Math.abs(clampedTarget - startVol) < 0.015 || durationMs <= 40) {
      el.volume = clampedTarget;
      return;
    }
    const steps = 10;
    const stepMs = Math.max(16, Math.round(durationMs / steps));
    let current = 0;
    this._fadeTimer = setInterval(() => {
      current += 1;
      const ratio = current / steps;
      el.volume = Math.max(0, Math.min(1, startVol + (clampedTarget - startVol) * ratio));
      if (current >= steps) {
        clearInterval(this._fadeTimer);
        this._fadeTimer = null;
      }
    }, stepMs);
  }

  setDucked(ducked) {
    const next = Boolean(ducked);
    if (this.isDucked === next) return;
    this.isDucked = next;
    if (this.isPlaying && this._audioEl) {
      this._rampVolume(this._targetVolume(), next ? 180 : 600);
    }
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

    const el = this._ensureAudioEl();
    if (!el) return;

    const modeChanged = this.currentMode !== mode;
    this.currentMode = mode;

    const track = this._getCurrentTrack();
    if (!track) return;

    this.isPlaying = true;
    if (modeChanged || el.src !== track.url) {
      el.src = track.url;
      el.loop = Boolean(track.loop);
    }
    el.volume = Math.min(0.15, this._targetVolume());
    el.play().then(() => {
      this._rampVolume(this._targetVolume(), 450);
    }).catch(() => {});
    this._notifyTrackChange();
  }

  nextTrack() {
    this._advanceIndex();
    if (!this.isPlaying) {
      this._notifyTrackChange();
      return;
    }
    const el = this._ensureAudioEl();
    const track = this._getCurrentTrack();
    if (!el || !track) return;
    el.src = track.url;
    el.loop = Boolean(track.loop);
    el.volume = this._targetVolume();
    el.play().catch(() => {});
    this._notifyTrackChange();
  }

  preview(moduleId = 'strength', durationMs = 9000) {
    const prevEnabled = this.enabled;
    this.enabled = true;
    this.startForModule(moduleId);
    if (this._previewTimer) clearTimeout(this._previewTimer);
    this._previewTimer = setTimeout(() => {
      this._previewTimer = null;
      this.stop();
      this.enabled = prevEnabled;
    }, durationMs);
  }

  pause() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this._audioEl) {
      try { this._audioEl.pause(); } catch { /* ignore */ }
    }
  }

  resume(moduleId) {
    if (!this.enabled) return;
    const mod = moduleId || (this.currentMode === 'strength' ? 'strength' : this.currentMode === 'pilates' ? 'pilates' : 'mental');
    const el = this._ensureAudioEl();
    if (el && el.src && this.currentMode === (mod === 'strength' ? 'strength' : mod === 'pilates' ? 'pilates' : 'calm')) {
      this.isPlaying = true;
      el.volume = this._targetVolume();
      el.play().catch(() => {});
    } else {
      this.startForModule(mod);
    }
  }

  stop(immediate = false) {
    this.isPlaying = false;
    if (this._previewTimer) {
      clearTimeout(this._previewTimer);
      this._previewTimer = null;
    }
    if (this._fadeTimer) {
      clearInterval(this._fadeTimer);
      this._fadeTimer = null;
    }
    if (this._audioEl) {
      try {
        this._audioEl.pause();
        if (immediate) this._audioEl.currentTime = 0;
      } catch { /* ignore */ }
    }
  }
}

export const ambientMusic = new AmbientMusicEngine();
