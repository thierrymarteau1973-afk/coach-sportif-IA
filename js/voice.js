/**
 * Moteur Vocal Fluide & Naturel — « Coach Sportif IA » (v2)
 * Conçu pour une diction française naturelle, posée ou entraînante, sans coupures ni bégaiements :
 * - Normalisation orale française (zéro symbole lu maladroitement)
 * - Découpage par phrases complètes uniquement (intonation fluide, zéro hachage aux virgules)
 * - Fin garantie de chaque consigne posturale (callback onEnd fiable pour le minuteur)
 * - Sélection prioritaire des voix neurales/naturelles fr-FR (Edge Natural, Apple Améliorée/Siri, Google Network)
 *   et détection transparente si le navigateur n'offre qu'une ancienne voix robotique (ex. Hortense)
 * - Option Voix IA Studio (OpenAI gpt-4o-mini-tts / ElevenLabs) avec cache audio instantané
 * - Repères acoustiques harmoniques doux anti-sursaut + Screen Wake Lock
 */

const VITS_WEB_CDN_URL = 'https://cdn.jsdelivr.net/npm/@diffusionstudio/vits-web@1.0.3/+esm';

export const GEMINI_VOICES = [
  { id: 'Aoede', gender: 'female', label: 'Aoede — Voix féminine douce et chaleureuse (Gemini)' },
  { id: 'Kore', gender: 'female', label: 'Kore — Voix féminine claire et dynamique (Gemini)' },
  { id: 'Leda', gender: 'female', label: 'Leda — Voix féminine posée et bienveillante (Gemini)' },
  { id: 'Charon', gender: 'male', label: 'Charon — Voix masculine calme et rassurante (Gemini)' },
  { id: 'Puck', gender: 'male', label: 'Puck — Voix masculine naturelle et motivante (Gemini)' },
  { id: 'Fenrir', gender: 'male', label: 'Fenrir — Voix masculine grave et structurée (Gemini)' }
];

export const PIPER_FRENCH_VOICES = [
  { id: 'fr_FR-siwis-medium', label: 'Siwis — Voix féminine neurale (Gratuite • ~60 Mo)', sizeHint: '~60 Mo' },
  { id: 'fr_FR-upmc-medium', label: 'UPMC — Voix française neurale claire (Gratuite • ~60 Mo)', sizeHint: '~60 Mo' },
  { id: 'fr_FR-siwis-low', label: 'Siwis Légère — Féminine rapide (Gratuite • ~25 Mo)', sizeHint: '~25 Mo' },
  { id: 'fr_FR-tom-medium', label: 'Tom — Voix masculine neurale posée (Gratuite • ~60 Mo)', sizeHint: '~60 Mo' },
  { id: 'fr_FR-gilles-low', label: 'Gilles — Voix masculine rapide (Gratuite • ~25 Mo)', sizeHint: '~25 Mo' },
  { id: 'fr_FR-mls-medium', label: 'MLS — Voix masculine posée (Gratuite • ~60 Mo)', sizeHint: '~60 Mo' }
];

const NEURAL_VOICE_PATTERNS = [
  /microsoft.*(vivienne|r[eé]my|denise|henri|eloise|alain|brigitte|celeste|claude|jerome|josephine|maurice|yves).*natural/i,
  /natural|neural|wavenet|studio|chirp|multilingual/i,
  /google\s+fran[cç]ais/i,
  /fr-fr-x-fr[abcd]-network/i,
  /(am[eé]lie|thomas|audrey|aur[eé]lie|marie|nicolas|daniel).*(enhanced|premium|am[eé]lior[eé]|siri)/i,
  /siri/i
];

const ROBOTIC_VOICE_PATTERNS = [
  /espeak|compact|whisper|bells|trinoids|zarvox|bad\s*news|good\s*news|boing|bubbles|cellos|deranged|hysterical|organ|superstar|wobble/i,
  /microsoft\s+(hortense|paul|julie)\b(?!.*natural)/i
];

class VoiceCoachEngine {
  constructor() {
    this.voiceEnabled = true;
    this.soundEnabled = true;
    this.speedMultiplier = 1.0;
    this.preferredVoiceURI = '';
    this.voiceProvider = 'piper'; // 'piper' | 'system' | 'openai' | 'elevenlabs'
    this.piperVoiceId = 'fr_FR-siwis-medium';
    this.aiVoiceKey = '';
    this.aiVoicePreset = 'coral';

    this.availableFrenchVoices = [];
    this.selectedVoice = null;
    this.audioCtx = null;
    this.wakeLock = null;
    this.isSpeaking = false;

    this._speechToken = 0;
    this._pauseTimers = new Set();
    this._activeAudioEl = null;
    this._aiAudioCache = new Map();
    this._voicesListeners = new Set();
    this._speakingListeners = new Set();

    // État moteur neural GitHub Piper (@diffusionstudio/vits-web)
    this._piperLibPromise = null;
    this._piperReadyVoices = new Set();
    this._piperDownloading = false;
    this._piperAutoAttempted = false;
    this._piperStatus = { status: 'idle', progress: 0, voiceId: this.piperVoiceId, message: 'Voix neurale prête à télécharger (100 % gratuite & hors ligne)' };
    this._piperStatusListeners = new Set();

    this._initVoices();
  }

  onSpeakingChange(listener) {
    this._speakingListeners.add(listener);
  }

  onPiperStatusChange(listener) {
    this._piperStatusListeners.add(listener);
    listener(this._piperStatus);
  }

  _emitPiperStatus(patch) {
    this._piperStatus = { ...this._piperStatus, ...patch };
    this._piperStatusListeners.forEach((fn) => {
      try { fn(this._piperStatus); } catch { /* ignore */ }
    });
  }

  async _loadPiperLib() {
    if (typeof window === 'undefined') return null;
    if (!this._piperLibPromise) {
      this._piperLibPromise = import(VITS_WEB_CDN_URL).catch((err) => {
        this._piperLibPromise = null;
        throw err;
      });
    }
    return this._piperLibPromise;
  }

  async refreshPiperStored() {
    if (typeof window === 'undefined' || !navigator.storage?.getDirectory) return false;
    try {
      const lib = await this._loadPiperLib();
      if (!lib || typeof lib.stored !== 'function') return false;
      const list = await lib.stored();
      if (Array.isArray(list)) {
        list.forEach((id) => this._piperReadyVoices.add(id));
      }
      if (this._piperReadyVoices.has(this.piperVoiceId)) {
        const meta = PIPER_FRENCH_VOICES.find((v) => v.id === this.piperVoiceId);
        this._emitPiperStatus({
          status: 'ready',
          progress: 100,
          voiceId: this.piperVoiceId,
          message: `Voix neurale active en cache local : ${meta ? meta.label : this.piperVoiceId}`
        });
        return true;
      }
    } catch {
      // Silencieux si hors ligne ou CDN inaccessible
    }
    return false;
  }

  async downloadPiperVoice(voiceId = this.piperVoiceId) {
    if (typeof window === 'undefined') return false;
    if (this._piperReadyVoices.has(voiceId)) {
      const meta = PIPER_FRENCH_VOICES.find((v) => v.id === voiceId);
      this._emitPiperStatus({
        status: 'ready',
        progress: 100,
        voiceId,
        message: `Voix neurale active en cache local : ${meta ? meta.label : voiceId}`
      });
      return true;
    }
    if (this._piperDownloading) return false;
    this._piperDownloading = true;
    this._emitPiperStatus({
      status: 'downloading',
      progress: 1,
      voiceId,
      message: 'Téléchargement de la voix neurale française en cours (1 %)...'
    });

    try {
      const lib = await this._loadPiperLib();
      await lib.download(voiceId, (prog) => {
        const pct = prog && prog.total > 0 ? Math.min(99, Math.max(1, Math.round((prog.loaded / prog.total) * 100))) : 50;
        this._emitPiperStatus({
          status: 'downloading',
          progress: pct,
          voiceId,
          message: `Téléchargement de la voix neurale française : ${pct} % (mise en cache hors ligne)...`
        });
      });
      this._piperReadyVoices.add(voiceId);
      const meta = PIPER_FRENCH_VOICES.find((v) => v.id === voiceId);
      this._emitPiperStatus({
        status: 'ready',
        progress: 100,
        voiceId,
        message: `Voix neurale française prête (100 % hors ligne) : ${meta ? meta.label : voiceId}`
      });
      return true;
    } catch (err) {
      this._emitPiperStatus({
        status: 'error',
        progress: 0,
        voiceId,
        message: 'Téléchargement neural indisponible hors connexion — voix système fluide utilisée automatiquement.'
      });
      return false;
    } finally {
      this._piperDownloading = false;
    }
  }

  _setSpeaking(flag) {
    const next = Boolean(flag);
    if (this.isSpeaking === next) return;
    this.isSpeaking = next;
    this._speakingListeners.forEach((fn) => {
      try { fn(next); } catch { /* ignore */ }
    });
  }

  _initVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const refresh = () => {
      const all = window.speechSynthesis.getVoices() || [];
      if (all.length === 0) return;

      const frVoices = all
        .filter((v) => /^fr([-_]|$)/i.test(v.lang))
        .map((v) => ({ voice: v, score: this._scoreVoice(v), tier: this._getVoiceTier(v) }))
        .sort((a, b) => b.score - a.score);

      this.availableFrenchVoices = frVoices;
      this._resolveSelectedVoice(all);
      this._voicesListeners.forEach((fn) => fn(this.getVoiceCatalog()));
    };

    refresh();
    window.speechSynthesis.onvoiceschanged = refresh;
  }

  _getVoiceTier(voice) {
    const name = `${voice.name} ${voice.voiceURI}`;
    if (ROBOTIC_VOICE_PATTERNS.some((rx) => rx.test(name))) return 'basic';
    if (NEURAL_VOICE_PATTERNS.some((rx) => rx.test(name))) return 'neural';
    return 'standard';
  }

  _scoreVoice(voice) {
    const name = `${voice.name} ${voice.voiceURI}`;
    let score = 0;

    if (/^fr[-_]FR/i.test(voice.lang)) score += 50;
    else if (/^fr[-_](BE|CH|CA)/i.test(voice.lang)) score += 30;

    if (ROBOTIC_VOICE_PATTERNS.some((rx) => rx.test(name))) score -= 220;

    if (/microsoft.*(vivienne|r[eé]my|denise|henri).*natural/i.test(name)) score += 140;
    else if (/natural|neural|wavenet|studio|multilingual/i.test(name)) score += 125;
    else if (/premium|enhanced|am[eé]lior[eé]|siri/i.test(name)) score += 115;
    else if (/google\s+fran[cç]ais|fr-fr-x-fr[abcd]-network/i.test(name)) score += 110;
    else if (/(am[eé]lie|thomas|audrey|aur[eé]lie|denise|henri)/i.test(name)) score += 50;

    // Priorité nette aux voix réseau/neurales plutôt qu'aux anciennes voix locales synthétiques
    if (!voice.localService) score += 28;
    if (voice.default) score += 3;

    return score;
  }

  _resolveSelectedVoice(allVoices = null) {
    const voices = allVoices || (window.speechSynthesis ? window.speechSynthesis.getVoices() : []);
    if (this.preferredVoiceURI) {
      const explicit = voices.find((v) => v.voiceURI === this.preferredVoiceURI);
      if (explicit) {
        this.selectedVoice = explicit;
        return;
      }
    }
    if (this.availableFrenchVoices.length > 0) {
      this.selectedVoice = this.availableFrenchVoices[0].voice;
    } else if (voices.length > 0) {
      this.selectedVoice = voices[0];
    }
  }

  onVoicesUpdated(listener) {
    this._voicesListeners.add(listener);
    if (this.availableFrenchVoices.length > 0) {
      listener(this.getVoiceCatalog());
    }
  }

  getVoiceCatalog() {
    return this.availableFrenchVoices.map(({ voice, tier }) => ({
      voiceURI: voice.voiceURI,
      name: voice.name,
      lang: voice.lang,
      tier,
      tierLabel: tier === 'neural' ? 'Neurale / Naturelle' : tier === 'standard' ? 'Standard' : 'Ancienne voix système'
    }));
  }

  isUsingLegacyRoboticVoice() {
    if (this.voiceProvider === 'gemini' && this.geminiApiKey) {
      return false;
    }
    if (this.voiceProvider === 'piper' && this._piperReadyVoices.has(this.piperVoiceId)) {
      return false;
    }
    if ((this.voiceProvider === 'openai' || this.voiceProvider === 'elevenlabs') && this.aiVoiceKey) {
      return false;
    }
    if (!this.selectedVoice) return false;
    return this._getVoiceTier(this.selectedVoice) === 'basic';
  }

  getActiveVoiceLabel() {
    if (this.voiceProvider === 'gemini' && this.geminiApiKey) {
      const meta = GEMINI_VOICES.find((v) => v.id === this.geminiVoiceName);
      return `Voix Gemini — ${meta ? meta.label : this.geminiVoiceName}`;
    }
    if (this.voiceProvider === 'piper') {
      const meta = PIPER_FRENCH_VOICES.find((v) => v.id === this.piperVoiceId);
      const ready = this._piperReadyVoices.has(this.piperVoiceId);
      return ready
        ? `Voix Neurale Piper — ${meta ? meta.label : this.piperVoiceId} (Hors ligne)`
        : `Voix Neurale Piper — ${meta ? meta.label : this.piperVoiceId} (prête au téléchargement)`;
    }
    if (this.voiceProvider === 'openai' && this.aiVoiceKey) {
      return `Voix IA Studio OpenAI (${this.aiVoicePreset})`;
    }
    if (this.voiceProvider === 'elevenlabs' && this.aiVoiceKey) {
      return 'Voix IA Studio ElevenLabs (Multilingue FR)';
    }
    if (this.selectedVoice) {
      const tier = this._getVoiceTier(this.selectedVoice);
      const badge = tier === 'neural' ? ' • Neurale / Naturelle' : tier === 'basic' ? ' • Voix système ancienne' : '';
      return `${this.selectedVoice.name}${badge}`;
    }
    return 'Synthèse française automatique';
  }

  configure({ voiceEnabled, soundEnabled, speechSpeed, voiceURI, voiceProvider, piperVoiceId, geminiApiKey, geminiVoiceName, aiVoiceKey, aiVoicePreset }) {
    if (typeof voiceEnabled === 'boolean') this.voiceEnabled = voiceEnabled;
    if (typeof soundEnabled === 'boolean') this.soundEnabled = soundEnabled;
    if (typeof speechSpeed === 'number') this.speedMultiplier = speechSpeed;
    if (typeof voiceURI === 'string') {
      this.preferredVoiceURI = voiceURI;
      this._resolveSelectedVoice();
    }
    if (typeof voiceProvider === 'string') this.voiceProvider = voiceProvider;
    if (typeof piperVoiceId === 'string' && piperVoiceId) {
      this.piperVoiceId = piperVoiceId;
    }
    if (typeof geminiApiKey === 'string') this.geminiApiKey = geminiApiKey.trim();
    if (typeof geminiVoiceName === 'string' && geminiVoiceName) this.geminiVoiceName = geminiVoiceName;
    if (typeof aiVoiceKey === 'string') this.aiVoiceKey = aiVoiceKey.trim();
    if (typeof aiVoicePreset === 'string') this.aiVoicePreset = aiVoicePreset;
    if (this.voiceProvider === 'piper') {
      this.refreshPiperStored();
    }
  }

  unlockAudio() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.audioCtx) {
        this.audioCtx = new AudioCtx();
      }
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }
    } catch {
      // Ignorer
    }
  }

  /**
   * Maintien actif de l'écran tant que l'application reste ouverte (jusqu'à fermeture).
   * Réacquiert automatiquement le Wake Lock lors de chaque retour au premier plan ou interaction.
   */
  enablePermanentWakeLock() {
    if (typeof document === 'undefined' || this._permanentWakeLockBound) return;
    this._permanentWakeLockBound = true;
    this.requestWakeLock();

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        this.requestWakeLock();
      }
    });

    const rearmOnGesture = () => {
      if (!this.wakeLock && document.visibilityState === 'visible') {
        this.requestWakeLock();
      }
    };
    window.addEventListener('pointerdown', rearmOnGesture, { passive: true });
    window.addEventListener('keydown', rearmOnGesture, { passive: true });
  }

  async requestWakeLock() {
    try {
      if ('wakeLock' in navigator && !this.wakeLock && document.visibilityState === 'visible') {
        this.wakeLock = await navigator.wakeLock.request('screen');
        this.wakeLock.addEventListener('release', () => {
          this.wakeLock = null;
        });
      }
    } catch {
      // Non supporté ou en attente d'un geste utilisateur
    }
  }

  async releaseWakeLock() {
    try {
      if (this.wakeLock) {
        await this.wakeLock.release();
        this.wakeLock = null;
      }
    } catch {
      this.wakeLock = null;
    }
  }

  _clearTimers() {
    this._pauseTimers.forEach((id) => clearTimeout(id));
    this._pauseTimers.clear();
  }

  stopSpeech() {
    this._speechToken += 1;
    this._speechQueue = [];
    this._currentUtterance = null;
    this._clearTimers();
    this._setSpeaking(false);

    if (this._activeAudioEl) {
      try {
        this._activeAudioEl.pause();
        this._activeAudioEl.currentTime = 0;
      } catch {
        // Ignorer
      }
      this._activeAudioEl = null;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignorer
      }
    }
  }

  /**
   * Normalisation orale française fluide (aucun symbole technique prononcé).
   */
  _normalizeForNaturalFrench(rawText) {
    let txt = String(rawText || '').trim();
    if (!txt) return '';

    txt = txt
      .replace(/[•·]/g, ', ')
      .replace(/\s*[—–]\s*/g, ', ')
      .replace(/\s*\/\s*/g, ' ou ')
      .replace(/[↻✓→←▶⏸]/g, '')
      .replace(/(\d+)\s*°/g, '$1 degrés')
      .replace(/\b(\d)-(\d)-(\d)-(\d)\b/g, '$1, $2, $3, $4')
      .replace(/\b(\d)-(\d)-(\d)\b/g, '$1, $2, $3')
      .replace(/\b(\d)-(\d)\b/g, '$1, $2')
      .replace(/(\d+)\s*min\b/gi, '$1 minutes')
      .replace(/(\d+)\s*s\b/g, '$1 secondes')
      .replace(/(\d+)\s*cm\b/gi, '$1 centimètres')
      .replace(/\b(\d+)\s*h\b/gi, '$1 heures')
      .replace(/\breps?\b/gi, 'répétitions')
      .replace(/[«»"]/g, '')
      .replace(/\s+,/g, ',')
      .replace(/\s{2,}/g, ' ')
      .trim();

    return txt;
  }

  /**
   * Découpage fluide par PHRASES COMPLÈTES uniquement (évite le hachage robotique aux virgules,
   * tout en gardant chaque phrase sous ~220 caractères pour ne jamais geler Chrome).
   */
  _segmentIntoBreathPhrases(text) {
    const clean = this._normalizeForNaturalFrench(text);
    if (!clean) return [];

    const rawSentences = clean.match(/[^.!?]+[.!?]*/g) || [clean];
    const phrases = [];

    for (const raw of rawSentences) {
      const s = raw.trim();
      if (!s) continue;

      if (s.length <= 150) {
        phrases.push(s);
      } else {
        // Découpe douce à la ponctuation interne sous 145 caractères pour éviter le bug de coupure Chrome Android (~15 s)
        const parts = s.split(/(?<=;|,|:)\s+/);
        let buf = '';
        for (const p of parts) {
          if (buf && (buf.length + p.length + 1) > 145) {
            phrases.push(buf.trim());
            buf = p;
          } else {
            buf = buf ? `${buf} ${p}` : p;
          }
        }
        if (buf.trim()) phrases.push(buf.trim());
      }
    }

    return phrases;
  }

  _getProsodyForPhrase(phrase, tone) {
    // Garder pitch très proche de 1.0 évite toute distorsion métallique/robotique sur Windows, Android et iOS
    const baseProfiles = {
      energetic: { rate: 0.98, pitch: 1.00, pauseMs: 120, volume: 1.0 },
      calm:      { rate: 0.88, pitch: 0.98, pauseMs: 320, volume: 0.97 },
      gentle:    { rate: 0.92, pitch: 0.99, pauseMs: 240, volume: 0.98 },
      alert:     { rate: 1.02, pitch: 1.01, pauseMs: 80,  volume: 1.0 },
      ui:        { rate: 0.99, pitch: 1.00, pauseMs: 100, volume: 1.0 }
    };

    const p = { ...(baseProfiles[tone] || baseProfiles.energetic) };

    if (/!$/.test(phrase) && tone === 'energetic') {
      p.rate += 0.02;
    } else if (/s[eé]curit[eé]|prot[eé]gez|ne forcez|ne bloquez/i.test(phrase)) {
      p.rate -= 0.03;
      p.pauseMs += 80;
    }

    p.rate = Math.min(1.16, Math.max(0.78, p.rate * this.speedMultiplier));
    p.pitch = Math.min(1.03, Math.max(0.95, p.pitch));
    return p;
  }

  _drainQueue() {
    if (this.isSpeaking || !this._speechQueue || this._speechQueue.length === 0) return;
    const next = this._speechQueue.shift();
    if (next) {
      this.speak(next.text, { tone: next.tone, interrupt: false, onEnd: next.onEnd });
    }
  }

  speak(text, { tone = 'energetic', interrupt = true, onEnd = null } = {}) {
    if (!text || !this.voiceEnabled) {
      if (onEnd) onEnd();
      return;
    }

    if (interrupt) {
      this.stopSpeech();
    } else if (this.isSpeaking) {
      this._speechQueue = this._speechQueue || [];
      if (this._speechQueue.length < 4) {
        this._speechQueue.push({ text, tone, onEnd });
      }
      return;
    }

    const token = this._speechToken;
    const finishAndDrain = () => {
      if (onEnd) onEnd();
      this._drainQueue();
    };

    if (this.voiceProvider === 'gemini' && this.geminiApiKey) {
      this._speakWithGeminiTTS(text, tone, token, finishAndDrain).catch(() => {
        if (token === this._speechToken) {
          this._speakWithNaturalSystemVoice(text, tone, token, onEnd);
        }
      });
      return;
    }

    if (this.voiceProvider === 'piper') {
      if (this._piperReadyVoices.has(this.piperVoiceId)) {
        this._speakWithPiperNeural(text, tone, token, finishAndDrain).catch(() => {
          if (token === this._speechToken) {
            this._speakWithNaturalSystemVoice(text, tone, token, onEnd);
          }
        });
        return;
      }
      if (!this._piperAutoAttempted && !this._piperDownloading) {
        this._piperAutoAttempted = true;
        this.downloadPiperVoice(this.piperVoiceId).catch(() => {});
      }
      this._speakWithNaturalSystemVoice(text, tone, token, onEnd);
      return;
    }

    if ((this.voiceProvider === 'openai' || this.voiceProvider === 'elevenlabs') && this.aiVoiceKey) {
      this._speakWithStudioAI(text, tone, token, finishAndDrain).catch(() => {
        if (token === this._speechToken) {
          this._speakWithNaturalSystemVoice(text, tone, token, onEnd);
        }
      });
      return;
    }

    this._speakWithNaturalSystemVoice(text, tone, token, onEnd);
  }

  _pcmBase64ToWavBlob(base64Pcm, sampleRate = 24000) {
    const binary = atob(base64Pcm);
    const pcmLen = binary.length;
    const buffer = new ArrayBuffer(44 + pcmLen);
    const view = new DataView(buffer);
    const writeStr = (offset, s) => {
      for (let i = 0; i < s.length; i += 1) view.setUint8(offset + i, s.charCodeAt(i));
    };
    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + pcmLen, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // Mono
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, pcmLen, true);
    const out = new Uint8Array(buffer, 44);
    for (let i = 0; i < pcmLen; i += 1) out[i] = binary.charCodeAt(i);
    return new Blob([buffer], { type: 'audio/wav' });
  }

  async _speakWithGeminiTTS(rawText, tone, token, onEnd) {
    const clean = this._normalizeForNaturalFrench(rawText);
    if (!clean) {
      if (onEnd) onEnd();
      return;
    }

    const voiceName = this.geminiVoiceName || 'Aoede';
    const cacheKey = `gemini:${voiceName}:${tone}:${clean}`;
    let objectUrl = this._aiAudioCache.get(cacheKey);

    if (!objectUrl) {
      const stylePrompt = {
        energetic: 'Lis en français d’une voix de coach sportif professionnelle, chaleureuse, naturelle et encourageante : ',
        calm: 'Lis en français d’une voix de sophrologue douce, apaisante, posée et naturelle : ',
        gentle: 'Lis en français d’une voix douce, fluide et rassurante pour le retour au calme : ',
        alert: 'Lis en français d’une voix claire, dynamique et naturelle : ',
        ui: 'Lis naturellement en français : '
      }[tone] || 'Lis naturellement en français : ';

      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(this.geminiApiKey)}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${stylePrompt}${clean}` }] }],
          generationConfig: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName }
              }
            }
          }
        })
      });

      if (!response.ok) throw new Error(`Gemini TTS HTTP ${response.status}`);
      const json = await response.json();
      const inlineData = json?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      if (!inlineData?.data) throw new Error('Gemini TTS audio manquant');

      const mime = String(inlineData.mimeType || '');
      const rateMatch = mime.match(/rate=(\d+)/i);
      const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
      const wavBlob = /wav|mpeg|ogg/i.test(mime)
        ? new Blob([Uint8Array.from(atob(inlineData.data), (c) => c.charCodeAt(0))], { type: mime })
        : this._pcmBase64ToWavBlob(inlineData.data, sampleRate);

      objectUrl = URL.createObjectURL(wavBlob);
      if (this._aiAudioCache.size > 64) {
        const oldestKey = this._aiAudioCache.keys().next().value;
        URL.revokeObjectURL(this._aiAudioCache.get(oldestKey));
        this._aiAudioCache.delete(oldestKey);
      }
      this._aiAudioCache.set(cacheKey, objectUrl);
    }

    if (token !== this._speechToken) return;

    this._setSpeaking(true);
    const audio = new Audio(objectUrl);
    audio.playbackRate = Math.min(1.18, Math.max(0.84, this.speedMultiplier));
    if ('preservesPitch' in audio) audio.preservesPitch = true;
    this._activeAudioEl = audio;

    await new Promise((resolve, reject) => {
      audio.onended = () => {
        if (token === this._speechToken) {
          this._setSpeaking(false);
          this._activeAudioEl = null;
          if (onEnd) onEnd();
        }
        resolve();
      };
      audio.onerror = reject;
      audio.play().catch(reject);
    });
  }

  async _synthesizePiperSentence(lib, voiceId, phrase) {
    const cacheKey = `piper:${voiceId}:${phrase}`;
    const cached = this._aiAudioCache.get(cacheKey);
    if (cached) return cached;

    const wavBlob = await lib.predict({ text: phrase, voiceId });
    const objectUrl = URL.createObjectURL(wavBlob);

    if (this._aiAudioCache.size > 64) {
      const oldestKey = this._aiAudioCache.keys().next().value;
      URL.revokeObjectURL(this._aiAudioCache.get(oldestKey));
      this._aiAudioCache.delete(oldestKey);
    }
    this._aiAudioCache.set(cacheKey, objectUrl);
    return objectUrl;
  }

  async _speakWithPiperNeural(text, tone, token, onEnd) {
    const phrases = this._segmentIntoBreathPhrases(text);
    if (phrases.length === 0) {
      if (onEnd) onEnd();
      return;
    }

    const lib = await this._loadPiperLib();
    if (!lib || typeof lib.predict !== 'function') {
      throw new Error('Piper library unavailable');
    }

    const voiceId = this.piperVoiceId || 'fr_FR-siwis-medium';
    const baseRate = tone === 'calm' ? 0.94 : tone === 'gentle' ? 0.96 : tone === 'alert' ? 1.04 : 1.0;
    const playbackRate = Math.min(1.18, Math.max(0.84, baseRate * this.speedMultiplier));
    const pauseBetweenMs = tone === 'calm' ? 280 : tone === 'gentle' ? 200 : 110;

    let nextPromise = this._synthesizePiperSentence(lib, voiceId, phrases[0]);
    this._setSpeaking(true);

    try {
      for (let i = 0; i < phrases.length; i += 1) {
        if (token !== this._speechToken) return;

        const currentUrl = await nextPromise;
        if (token !== this._speechToken) return;

        // Pré-synthèse en parallèle de la phrase suivante pendant la lecture de la phrase courante
        if (i + 1 < phrases.length) {
          nextPromise = this._synthesizePiperSentence(lib, voiceId, phrases[i + 1]).catch(() => null);
        }

        const audio = new Audio(currentUrl);
        audio.playbackRate = playbackRate;
        if ('preservesPitch' in audio) audio.preservesPitch = true;
        this._activeAudioEl = audio;

        await new Promise((resolve, reject) => {
          audio.onended = resolve;
          audio.onerror = reject;
          audio.play().catch(reject);
        });

        if (token !== this._speechToken) return;
        this._activeAudioEl = null;

        if (i + 1 < phrases.length) {
          await new Promise((resolve) => {
            const tid = setTimeout(() => {
              this._pauseTimers.delete(tid);
              resolve();
            }, pauseBetweenMs);
            this._pauseTimers.add(tid);
          });
        }
      }

      if (token === this._speechToken) {
        this._setSpeaking(false);
        if (onEnd) onEnd();
      }
    } catch (err) {
      if (token === this._speechToken) {
        this._activeAudioEl = null;
        this._setSpeaking(false);
      }
      throw err;
    }
  }

  _speakWithNaturalSystemVoice(text, tone, token, onEnd) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onEnd) onEnd();
      this._drainQueue();
      return;
    }

    const phrases = this._segmentIntoBreathPhrases(text);
    if (phrases.length === 0) {
      if (onEnd) onEnd();
      this._drainQueue();
      return;
    }

    this._setSpeaking(true);

    const speakIndex = (idx) => {
      if (token !== this._speechToken) return;
      if (idx >= phrases.length) {
        this._clearTimers();
        this._currentUtterance = null;
        this._setSpeaking(false);
        if (onEnd) onEnd();
        this._drainQueue();
        return;
      }

      const phrase = phrases[idx];
      const prosody = this._getProsodyForPhrase(phrase, tone);

      try {
        const utt = new SpeechSynthesisUtterance(phrase);
        utt.lang = 'fr-FR';
        if (this.selectedVoice) utt.voice = this.selectedVoice;
        utt.rate = prosody.rate;
        utt.pitch = prosody.pitch;
        utt.volume = prosody.volume;
        // Référence forte indispensable pour empêcher le garbage collector Chrome de couper la phrase en cours
        this._currentUtterance = utt;

        let finished = false;
        let safetyExtensions = 0;
        let safetyId = null;

        const clearSafety = () => {
          if (safetyId) {
            clearTimeout(safetyId);
            this._pauseTimers.delete(safetyId);
            safetyId = null;
          }
        };

        const advance = () => {
          if (finished || token !== this._speechToken) return;
          finished = true;
          clearSafety();
          this._currentUtterance = null;

          if (idx + 1 >= phrases.length) {
            this._clearTimers();
            this._setSpeaking(false);
            if (onEnd) onEnd();
            this._drainQueue();
            return;
          }

          const tid = setTimeout(() => {
            this._pauseTimers.delete(tid);
            speakIndex(idx + 1);
          }, prosody.pauseMs);
          this._pauseTimers.add(tid);
        };

        // Filet de sécurité anti-blocage respectant la parole active (ne coupe JAMAIS une consigne en train d'être lue)
        const baseEstimatedMs = Math.max(
          8000,
          Math.round((phrase.length / 5.5) * 1000 / Math.max(0.7, prosody.rate)) + 6000
        );
        const scheduleSafety = (delayMs) => {
          clearSafety();
          safetyId = setTimeout(() => {
            this._pauseTimers.delete(safetyId);
            safetyId = null;
            if (finished || token !== this._speechToken) return;
            try {
              if (window.speechSynthesis.speaking && safetyExtensions < 4) {
                safetyExtensions += 1;
                scheduleSafety(3500);
                return;
              }
            } catch {
              // Ignorer
            }
            advance();
          }, delayMs);
          this._pauseTimers.add(safetyId);
        };
        scheduleSafety(baseEstimatedMs);

        utt.onend = advance;
        utt.onerror = (ev) => {
          // Sur certains mobiles Chrome, "interrupted" ou "canceled" suit un cancel volontaire : ne pas enchaîner sur un ancien token
          if (token !== this._speechToken) return;
          if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
          advance();
        };
        window.speechSynthesis.speak(utt);
      } catch {
        this._clearTimers();
        this._currentUtterance = null;
        this._setSpeaking(false);
        if (onEnd) onEnd();
        this._drainQueue();
      }
    };

    speakIndex(0);
  }

  async _speakWithStudioAI(rawText, tone, token, onEnd) {
    const clean = this._normalizeForNaturalFrench(rawText);
    if (!clean) {
      if (onEnd) onEnd();
      return;
    }

    const cacheKey = `${this.voiceProvider}:${this.aiVoicePreset}:${tone}:${clean}`;
    let objectUrl = this._aiAudioCache.get(cacheKey);

    if (!objectUrl) {
      let response;
      if (this.voiceProvider === 'openai') {
        const styleInstructions = {
          energetic: 'Coach sportif français humain, voix chaleureuse, dynamique, naturelle et encourageante, diction fluide sans précipitation.',
          calm: 'Sophrologue français expérimenté, voix douce, chaude, posée et apaisante, rythme respiratoire calme.',
          gentle: 'Coach bien-être français, voix douce, fluide et rassurante pour des étirements et le retour au calme.',
          alert: 'Coach sportif français, annonce claire, énergique et naturelle pour un compte à rebours.',
          ui: 'Voix française naturelle, chaleureuse et concise.'
        }[tone] || 'Voix française naturelle et claire.';

        response = await fetch('https://api.openai.com/v1/audio/speech', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.aiVoiceKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini-tts',
            voice: this.aiVoicePreset || 'coral',
            input: clean,
            instructions: styleInstructions,
            speed: Math.min(1.22, Math.max(0.82, this.speedMultiplier))
          })
        });
      } else {
        const voiceId = this.aiVoicePreset && this.aiVoicePreset.length > 10
          ? this.aiVoicePreset
          : '21m00Tcm4TlvDq8ikWAM';
        response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`, {
          method: 'POST',
          headers: {
            'xi-api-key': this.aiVoiceKey,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            text: clean,
            model_id: 'eleven_multilingual_v2',
            voice_settings: {
              stability: tone === 'calm' ? 0.72 : 0.55,
              similarity_boost: 0.78,
              style: tone === 'energetic' ? 0.45 : 0.15
            }
          })
        });
      }

      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const blob = await response.blob();
      objectUrl = URL.createObjectURL(blob);

      if (this._aiAudioCache.size > 48) {
        const oldestKey = this._aiAudioCache.keys().next().value;
        URL.revokeObjectURL(this._aiAudioCache.get(oldestKey));
        this._aiAudioCache.delete(oldestKey);
      }
      this._aiAudioCache.set(cacheKey, objectUrl);
    }

    if (token !== this._speechToken) return;

    this._setSpeaking(true);
    const audio = new Audio(objectUrl);
    this._activeAudioEl = audio;

    await new Promise((resolve, reject) => {
      audio.onended = () => {
        if (token === this._speechToken) {
          this._setSpeaking(false);
          this._activeAudioEl = null;
          if (onEnd) onEnd();
        }
        resolve();
      };
      audio.onerror = reject;
      audio.play().catch(reject);
    });
  }

  _playWarmHarmonic(freq, durationSec, { gain = 0.14, delaySec = 0, addFifth = false } = {}) {
    if (!this.soundEnabled) return;
    this.unlockAudio();
    if (!this.audioCtx) return;

    try {
      const now = this.audioCtx.currentTime + delaySec;
      const playPartial = (f, amp) => {
        const osc = this.audioCtx.createOscillator();
        const env = this.audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now);

        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(amp, now + 0.025);
        env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

        osc.connect(env);
        env.connect(this.audioCtx.destination);
        osc.start(now);
        osc.stop(now + durationSec + 0.03);
      };

      playPartial(freq, gain);
      if (addFifth) playPartial(freq * 1.5, gain * 0.24);
    } catch {
      // Ignorer
    }
  }

  playStartWarn5s() {
    this._playWarmHarmonic(440, 0.22, { gain: 0.15, delaySec: 0, addFifth: true });
    this._playWarmHarmonic(554.37, 0.28, { gain: 0.17, delaySec: 0.16, addFifth: true });
  }

  playCountdownTick(remaining) {
    const freq = remaining === 1 ? 659.25 : 493.88;
    this._playWarmHarmonic(freq, 0.11, { gain: 0.11 });
  }

  playStartGo() {
    this._playWarmHarmonic(440, 0.22, { gain: 0.14, delaySec: 0 });
    this._playWarmHarmonic(554.37, 0.24, { gain: 0.15, delaySec: 0.07 });
    this._playWarmHarmonic(659.25, 0.36, { gain: 0.16, delaySec: 0.14, addFifth: true });
  }

  playEndWarn5s() {
    this._playWarmHarmonic(523.25, 0.18, { gain: 0.15, delaySec: 0 });
    this._playWarmHarmonic(523.25, 0.22, { gain: 0.15, delaySec: 0.2 });
  }

  playEndDone() {
    this._playWarmHarmonic(523.25, 0.22, { gain: 0.14, delaySec: 0 });
    this._playWarmHarmonic(392.0, 0.36, { gain: 0.15, delaySec: 0.16 });
  }

  playBreathCue(isInhale) {
    this._playWarmHarmonic(isInhale ? 329.63 : 261.63, 0.42, { gain: 0.08 });
  }

  /**
   * Repères sonores & haptiques doux et distincts pour chaque temps respiratoire :
   * - 'startInhale' : douce montée harmonique (2 notes ascendantes) + vibration courte
   * - 'endInhale'   : petite note cristalline douce au sommet
   * - 'startExhale' : douce descente harmonique (2 notes descendantes) + double vibration douce
   * - 'endExhale'   : note grave apaisante de fin de cycle
   */
  playBreathMilestone(milestone) {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        if (milestone === 'startInhale') navigator.vibrate(35);
        else if (milestone === 'startExhale') navigator.vibrate([25, 45, 25]);
      } catch { /* ignore */ }
    }
    if (!this.soundEnabled) return;
    if (milestone === 'startInhale') {
      this._playWarmHarmonic(293.66, 0.34, { gain: 0.11, delaySec: 0 });
      this._playWarmHarmonic(392.00, 0.44, { gain: 0.12, delaySec: 0.14, addFifth: true });
    } else if (milestone === 'endInhale') {
      this._playWarmHarmonic(440.00, 0.28, { gain: 0.085, delaySec: 0 });
    } else if (milestone === 'startExhale') {
      this._playWarmHarmonic(392.00, 0.34, { gain: 0.11, delaySec: 0 });
      this._playWarmHarmonic(261.63, 0.48, { gain: 0.12, delaySec: 0.14 });
    } else if (milestone === 'endExhale') {
      this._playWarmHarmonic(220.00, 0.32, { gain: 0.085, delaySec: 0 });
    }
  }

  playSessionComplete() {
    this._playWarmHarmonic(392.0, 0.24, { gain: 0.14, delaySec: 0 });
    this._playWarmHarmonic(493.88, 0.24, { gain: 0.15, delaySec: 0.15 });
    this._playWarmHarmonic(587.33, 0.26, { gain: 0.16, delaySec: 0.30 });
    this._playWarmHarmonic(783.99, 0.55, { gain: 0.17, delaySec: 0.45, addFifth: true });
  }

  playUiConfirm() {
    this._playWarmHarmonic(440, 0.09, { gain: 0.08 });
  }
}

export const voiceEngine = new VoiceCoachEngine();
