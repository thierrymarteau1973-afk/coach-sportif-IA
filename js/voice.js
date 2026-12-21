/**
 * Moteur Vocal Naturel & Fluide — « Coach Sportif IA »
 * Conçu pour éliminer l'effet robotique de la synthèse vocale standard :
 * 1. Normalisation linguistique française (symboles, degrés, tempos, abréviations -> français oral fluide)
 * 2. Découpage prosodique en groupes de souffle naturels (évite les coupures Chrome >15s et la monotonie)
 * 3. Micro-pauses humaines adaptées à la discipline (dynamique en force/Pilates, apaisante en mental/étirements)
 * 4. Sélection intelligente des meilleures voix neurales / naturelles fr-FR (Edge Neural, Apple Améliorée/Siri, Google Network)
 * 5. Mode optionnel « Voix IA Studio » (OpenAI gpt-4o-mini-tts / ElevenLabs) avec cache audio instantané et repli hors ligne automatique
 * 6. Repères sonores doux sans agression auditive (harmoniques chaudes type bol/marimba) + Screen Wake Lock
 */

const NEURAL_VOICE_PATTERNS = [
  /microsoft.*(denise|henri|vivienne|r[eé]my|eloise|alain|brigitte|celeste|claude|jerome|josephine|maurice|yves).*natural/i,
  /natural|neural|wavenet|studio|chirp/i,
  /google\s+fran[cç]ais/i,
  /fr-fr-x-fr[abcd]-network/i,
  /(am[eé]lie|thomas|audrey|aur[eé]lie|marie|nicolas|daniel).*(enhanced|premium|am[eé]lior[eé]|siri)/i,
  /siri/i
];

const ROBOTIC_PENALTY_PATTERNS = [
  /espeak|compact|whisper|bells|trinoids|zarvox|bad\s*news|good\s*news|boing|bubbles|cellos|deranged|hysterical|organ|superstar|wobble/i
];

class VoiceCoachEngine {
  constructor() {
    this.voiceEnabled = true;
    this.soundEnabled = true;
    this.speedMultiplier = 1.0;
    this.preferredVoiceURI = '';
    this.voiceProvider = 'system'; // 'system' | 'openai' | 'elevenlabs'
    this.aiVoiceKey = '';
    this.aiVoicePreset = 'coral';

    this.availableFrenchVoices = [];
    this.selectedVoice = null;
    this.audioCtx = null;
    this.wakeLock = null;
    this.isSpeaking = false;

    // Identifiant de séquence pour annuler proprement une file prosodique en cours
    this._speechToken = 0;
    this._pauseTimers = new Set();
    this._chromeKeepAliveId = null;
    this._activeAudioEl = null;
    this._aiAudioCache = new Map(); // cache LRU des clips audio courts (-5s, transitions)
    this._voicesListeners = new Set();

    this._initVoices();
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
    if (ROBOTIC_PENALTY_PATTERNS.some((rx) => rx.test(name))) return 'basic';
    if (NEURAL_VOICE_PATTERNS.some((rx) => rx.test(name))) return 'neural';
    return 'standard';
  }

  _scoreVoice(voice) {
    const name = `${voice.name} ${voice.voiceURI}`;
    let score = 0;

    if (/^fr[-_]FR/i.test(voice.lang)) score += 40;
    else if (/^fr[-_](BE|CH|CA)/i.test(voice.lang)) score += 25;

    if (ROBOTIC_PENALTY_PATTERNS.some((rx) => rx.test(name))) score -= 120;

    if (/microsoft.*(vivienne|r[eé]my|denise|henri).*natural/i.test(name)) score += 95;
    else if (/natural|neural|wavenet|studio/i.test(name)) score += 85;
    else if (/premium|enhanced|am[eé]lior[eé]|siri/i.test(name)) score += 80;
    else if (/google\s+fran[cç]ais|fr-fr-x-fr[abcd]-network/i.test(name)) score += 72;
    else if (/(am[eé]lie|thomas|audrey|aur[eé]lie|denise|henri|julie|paul)/i.test(name)) score += 45;

    // Bonus léger pour voix cloud haute fidélité sur desktop Chrome/Edge
    if (!voice.localService) score += 8;
    if (voice.default) score += 4;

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
      tierLabel: tier === 'neural' ? 'Neurale / Naturelle' : tier === 'standard' ? 'Standard' : 'Basique'
    }));
  }

  getActiveVoiceLabel() {
    if (this.voiceProvider === 'openai' && this.aiVoiceKey) {
      return `Studio IA OpenAI (${this.aiVoicePreset})`;
    }
    if (this.voiceProvider === 'elevenlabs' && this.aiVoiceKey) {
      return 'Studio IA ElevenLabs (Multilingue FR)';
    }
    if (this.selectedVoice) {
      const tier = this._getVoiceTier(this.selectedVoice);
      const badge = tier === 'neural' ? ' • Naturelle' : '';
      return `${this.selectedVoice.name}${badge}`;
    }
    return 'Synthèse française automatique';
  }

  configure({ voiceEnabled, soundEnabled, speechSpeed, voiceURI, voiceProvider, aiVoiceKey, aiVoicePreset }) {
    if (typeof voiceEnabled === 'boolean') this.voiceEnabled = voiceEnabled;
    if (typeof soundEnabled === 'boolean') this.soundEnabled = soundEnabled;
    if (typeof speechSpeed === 'number') this.speedMultiplier = speechSpeed;
    if (typeof voiceURI === 'string') {
      this.preferredVoiceURI = voiceURI;
      this._resolveSelectedVoice();
    }
    if (typeof voiceProvider === 'string') this.voiceProvider = voiceProvider;
    if (typeof aiVoiceKey === 'string') this.aiVoiceKey = aiVoiceKey.trim();
    if (typeof aiVoicePreset === 'string') this.aiVoicePreset = aiVoicePreset;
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
      // Silencieux si bloqué
    }
  }

  async requestWakeLock() {
    try {
      if ('wakeLock' in navigator && !this.wakeLock) {
        this.wakeLock = await navigator.wakeLock.request('screen');
        this.wakeLock.addEventListener('release', () => {
          this.wakeLock = null;
        });
      }
    } catch {
      // Non supporté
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
    if (this._chromeKeepAliveId) {
      clearInterval(this._chromeKeepAliveId);
      this._chromeKeepAliveId = null;
    }
  }

  stopSpeech() {
    this._speechToken += 1;
    this._clearTimers();
    this.isSpeaking = false;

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
   * Prépare un texte écrit pour une diction orale française fluide et naturelle :
   * élimine les symboles lus maladroitement par les moteurs TTS.
   */
  _normalizeForNaturalFrench(rawText) {
    let txt = String(rawText || '').trim();
    if (!txt) return '';

    txt = txt
      // Symboles typographiques & puces
      .replace(/[•·]/g, ', ')
      .replace(/\s*[—–]\s*/g, ', ')
      .replace(/\s*\/\s*/g, ' ou ')
      .replace(/↻|✓|→|←/g, '')
      // Angles et degrés
      .replace(/(\d+)\s*°/g, '$1 degrés')
      // Tempos chiffrés (ex: 3-1-2 -> tempo trois, un, deux)
      .replace(/\b(\d)-(\d)-(\d)-(\d)\b/g, '$1, $2, $3, $4')
      .replace(/\b(\d)-(\d)-(\d)\b/g, '$1, $2, $3')
      .replace(/\b(\d)-(\d)\b/g, '$1, $2')
      // Unités fréquentes
      .replace(/(\d+)\s*min\b/gi, '$1 minutes')
      .replace(/(\d+)\s*s\b/g, '$1 secondes')
      .replace(/(\d+)\s*cm\b/gi, '$1 centimètres')
      .replace(/\b(\d+)\s*h\b/gi, '$1 heures')
      .replace(/\breps?\b/gi, 'répétitions')
      // Guillemets -> respiration légère
      .replace(/[«»"]/g, '')
      // Espaces multiples
      .replace(/\s{2,}/g, ' ')
      .trim();

    return txt;
  }

  /**
   * Découpe un paragraphe en groupes de souffle naturels (60 à 160 caractères max)
   * pour une cadence humaine, respirée et sans gel sur Chrome/Safari.
   */
  _segmentIntoBreathPhrases(text) {
    const clean = this._normalizeForNaturalFrench(text);
    if (!clean) return [];

    // Découpage primaire par phrases complètes
    const rawSentences = clean.match(/[^.!?;]+[.!?;]*/g) || [clean];
    const phrases = [];

    for (const raw of rawSentences) {
      const sentence = raw.trim();
      if (!sentence) continue;

      if (sentence.length <= 150) {
        phrases.push(sentence);
        continue;
      }

      // Découpage secondaire doux aux virgules / deux-points pour les phrases longues
      const clauses = sentence.split(/(?<=,|;|:)\s+/);
      let buffer = '';
      for (const clause of clauses) {
        if (buffer && (buffer.length + clause.length + 1) > 135) {
          phrases.push(buffer.trim());
          buffer = clause;
        } else {
          buffer = buffer ? `${buffer} ${clause}` : clause;
        }
      }
      if (buffer.trim()) phrases.push(buffer.trim());
    }

    return phrases;
  }

  /**
   * Paramètres prosodiques nuancés selon la discipline et l'intention de la phrase.
   */
  _getProsodyForPhrase(phrase, tone) {
    const baseProfiles = {
      energetic: { rate: 1.00, pitch: 1.03, pauseMs: 210, volume: 1.0 },
      calm:      { rate: 0.84, pitch: 0.94, pauseMs: 520, volume: 0.95 },
      gentle:    { rate: 0.89, pitch: 0.97, pauseMs: 380, volume: 0.97 },
      alert:     { rate: 1.06, pitch: 1.06, pauseMs: 130, volume: 1.0 },
      ui:        { rate: 1.02, pitch: 1.01, pauseMs: 160, volume: 1.0 }
    };

    const p = { ...(baseProfiles[tone] || baseProfiles.energetic) };

    // Nuances micro-prosodiques humaines
    if (/!$/.test(phrase) && tone === 'energetic') {
      p.rate += 0.03;
      p.pitch += 0.03;
    } else if (/^S[eé]curit[eé]|Consigne s[eé]curit[eé]/i.test(phrase)) {
      p.rate -= 0.04;
      p.pitch -= 0.02;
      p.pauseMs += 100;
    } else if (/^Installation|^Ex[eé]cution|^Calibration/i.test(phrase)) {
      p.rate -= 0.02;
    }

    p.rate = Math.min(1.28, Math.max(0.72, p.rate * this.speedMultiplier));
    p.pitch = Math.min(1.18, Math.max(0.84, p.pitch));
    return p;
  }

  /**
   * Point d'entrée principal de parole du Coach.
   */
  speak(text, { tone = 'energetic', interrupt = true, onEnd = null } = {}) {
    if (!text) {
      if (onEnd) onEnd();
      return;
    }

    if (!this.voiceEnabled) {
      if (onEnd) onEnd();
      return;
    }

    if (interrupt) {
      this.stopSpeech();
    }

    const token = this._speechToken;

    // Si l'utilisateur a configuré une clé Studio IA locale (OpenAI ou ElevenLabs),
    // on tente la voix neuronale studio avec repli transparent instantané sur la voix système.
    if ((this.voiceProvider === 'openai' || this.voiceProvider === 'elevenlabs') && this.aiVoiceKey) {
      this._speakWithStudioAI(text, tone, token, onEnd).catch(() => {
        if (token === this._speechToken) {
          this._speakWithNaturalSystemVoice(text, tone, token, onEnd);
        }
      });
      return;
    }

    this._speakWithNaturalSystemVoice(text, tone, token, onEnd);
  }

  /**
   * Synthèse Web Speech API haute fluidité : file prosodique + micro-pauses + watchdog Chrome.
   */
  _speakWithNaturalSystemVoice(text, tone, token, onEnd) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onEnd) onEnd();
      return;
    }

    const phrases = this._segmentIntoBreathPhrases(text);
    if (phrases.length === 0) {
      if (onEnd) onEnd();
      return;
    }

    this.isSpeaking = true;

    // Watchdog anti-gel Chrome Desktop (évite la coupure silencieuse à ~15s)
    if (!this._chromeKeepAliveId) {
      this._chromeKeepAliveId = setInterval(() => {
        if (this.isSpeaking && window.speechSynthesis && window.speechSynthesis.speaking) {
          try {
            window.speechSynthesis.pause();
            window.speechSynthesis.resume();
          } catch {
            // Ignorer
          }
        }
      }, 11000);
    }

    const speakIndex = (idx) => {
      if (token !== this._speechToken) return;
      if (idx >= phrases.length) {
        this._clearTimers();
        this.isSpeaking = false;
        if (onEnd) onEnd();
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

        const next = () => {
          if (token !== this._speechToken) return;
          if (idx + 1 >= phrases.length) {
            this._clearTimers();
            this.isSpeaking = false;
            if (onEnd) onEnd();
            return;
          }
          // Pause respiratoire humaine entre deux phrases
          const delay = /[.!?]$/.test(phrase) ? prosody.pauseMs : Math.round(prosody.pauseMs * 0.55);
          const tid = setTimeout(() => {
            this._pauseTimers.delete(tid);
            speakIndex(idx + 1);
          }, delay);
          this._pauseTimers.add(tid);
        };

        utt.onend = next;
        utt.onerror = next;
        window.speechSynthesis.speak(utt);
      } catch {
        this._clearTimers();
        this.isSpeaking = false;
        if (onEnd) onEnd();
      }
    };

    speakIndex(0);
  }

  /**
   * Mode optionnel « Voix IA Studio » (OpenAI gpt-4o-mini-tts ou ElevenLabs)
   * avec cache local en mémoire pour les alertes répétées (-5 s, reprise, etc.)
   */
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
          energetic: 'Coach sportif français d’élite, voix naturelle, chaleureuse, motivante et dynamique, articulation très claire sans précipitation.',
          calm: 'Praticien expert en sophrologie et cohérence cardiaque, voix française très posée, douce, rassurante et respirée.',
          gentle: 'Coach bien-être français, voix apaisante, fluide et bienveillante pour des étirements doux.',
          alert: 'Coach sportif français, annonce brève, nette et énergique pour un compte à rebours.',
          ui: 'Voix française naturelle, claire et concise.'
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
            speed: Math.min(1.25, Math.max(0.8, this.speedMultiplier))
          })
        });
      } else {
        // ElevenLabs Multilingual v2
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

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const blob = await response.blob();
      objectUrl = URL.createObjectURL(blob);

      // Limite du cache à 40 clips pour maîtriser la mémoire
      if (this._aiAudioCache.size > 40) {
        const oldestKey = this._aiAudioCache.keys().next().value;
        URL.revokeObjectURL(this._aiAudioCache.get(oldestKey));
        this._aiAudioCache.delete(oldestKey);
      }
      this._aiAudioCache.set(cacheKey, objectUrl);
    }

    if (token !== this._speechToken) return;

    this.isSpeaking = true;
    const audio = new Audio(objectUrl);
    this._activeAudioEl = audio;

    await new Promise((resolve, reject) => {
      audio.onended = () => {
        if (token === this._speechToken) {
          this.isSpeaking = false;
          this._activeAudioEl = null;
          if (onEnd) onEnd();
        }
        resolve();
      };
      audio.onerror = reject;
      audio.play().catch(reject);
    });
  }

  /**
   * Synthèse acoustique chaleureuse (Web Audio API) — enveloppes douces anti-sursaut,
   * fréquences rondes harmoniques (aucun bip strident).
   */
  _playWarmHarmonic(freq, durationSec, { gain = 0.15, delaySec = 0, addFifth = false } = {}) {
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
      if (addFifth) {
        playPartial(freq * 1.5, gain * 0.25);
      }
    } catch {
      // Ignorer
    }
  }

  playStartWarn5s() {
    // Carillon ascendant chaud à -5 secondes avant début
    this._playWarmHarmonic(440, 0.22, { gain: 0.16, delaySec: 0, addFifth: true });
    this._playWarmHarmonic(554.37, 0.28, { gain: 0.18, delaySec: 0.16, addFifth: true });
  }

  playCountdownTick(remaining) {
    const freq = remaining === 1 ? 659.25 : 493.88;
    this._playWarmHarmonic(freq, 0.11, { gain: 0.12 });
  }

  playStartGo() {
    // Accord majeur doux et dynamisant
    this._playWarmHarmonic(440, 0.22, { gain: 0.14, delaySec: 0 });
    this._playWarmHarmonic(554.37, 0.24, { gain: 0.15, delaySec: 0.07 });
    this._playWarmHarmonic(659.25, 0.36, { gain: 0.17, delaySec: 0.14, addFifth: true });
  }

  playEndWarn5s() {
    // Double repère rond à -5 secondes avant la fin
    this._playWarmHarmonic(523.25, 0.18, { gain: 0.16, delaySec: 0 });
    this._playWarmHarmonic(523.25, 0.22, { gain: 0.16, delaySec: 0.2 });
  }

  playEndDone() {
    // Résolution descendante apaisante
    this._playWarmHarmonic(523.25, 0.22, { gain: 0.15, delaySec: 0 });
    this._playWarmHarmonic(392.0, 0.36, { gain: 0.16, delaySec: 0.16 });
  }

  playBreathCue(isInhale) {
    // Repère bol doux pour cohérence cardiaque
    this._playWarmHarmonic(isInhale ? 329.63 : 261.63, 0.42, { gain: 0.07 });
  }

  playSessionComplete() {
    this._playWarmHarmonic(392.0, 0.24, { gain: 0.14, delaySec: 0 });
    this._playWarmHarmonic(493.88, 0.24, { gain: 0.15, delaySec: 0.15 });
    this._playWarmHarmonic(587.33, 0.26, { gain: 0.16, delaySec: 0.30 });
    this._playWarmHarmonic(783.99, 0.55, { gain: 0.18, delaySec: 0.45, addFifth: true });
  }

  playUiConfirm() {
    this._playWarmHarmonic(440, 0.09, { gain: 0.08 });
  }
}

export const voiceEngine = new VoiceCoachEngine();
