/**
 * Pilotage Vocal Mains Libres — « Coach Sportif IA » (v2 — Fiabilisé Chrome Android & Bureau)
 * Utilise l'API Web SpeechRecognition (fr-FR) pour commander la séance sans toucher l'écran :
 * - « Pause » / « Pose » / « Stop » / « Arrête » / « Attends »
 * - « Poursuivre » / « Reprendre » / « Démarrer » / « Continue »
 * - « Répéter » / « Consignes » / « Relire »
 * - « Suivant » / « Passer »
 * - « Terminer » / « Fin de séance »
 *
 * Correctifs Android Chrome :
 * - Détection immédiate sur résultats intermédiaires ET finaux (évite les ratés d'Android)
 * - Prise en compte des homophones ASR français (« pose » -> pause, « stoppe » -> pause)
 * - Mode single-shot avec relance rapide sur Android (évite le gel de continuous=true)
 * - Demande explicite d'autorisation micro via getUserMedia pour afficher la fenêtre système
 * - Anti-écho intelligent : autorise toujours « Pause / Stop » mais filtre l'écho du coach
 */

import { voiceEngine } from './voice.js';

const COMMAND_RULES = [
  { action: 'pause', pattern: /\b(pause|pose|pauses?|stop|stoppe|arr[eê]te[rz]?|attends?)\b/i },
  { action: 'resume', pattern: /\b(poursuivre|poursuis|reprendre|reprends|continue[rz]?|d[eé]marre[rz]?|commence[rz]?|c['’]?est parti|go)\b/i },
  { action: 'repeat', pattern: /\b(r[eé]p[eè]te[rz]?|consignes?|relis|relire|r[eé]explique[rz]?)\b/i },
  { action: 'next', pattern: /\b(suivant|suivante|passe[rz]?|exercice suivant|[eé]tape suivante)\b/i },
  { action: 'end', pattern: /\b(terminer|termine|fin de s[eé]ance|quitter|finir)\b/i }
];

class VoiceCommandController {
  constructor() {
    this.active = false;
    this.recognition = null;
    this.onCommand = null;
    this.onStatusChange = null;
    this.onHeard = null;
    this._lastTriggerAt = 0;
    this._restartTimer = null;
    this._consecutiveErrors = 0;
  }

  isSupported() {
    return typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  _isMobileAndroid() {
    if (typeof navigator === 'undefined') return false;
    return /Android/i.test(navigator.userAgent || '');
  }

  parseCommand(transcript) {
    const text = String(transcript || '').trim();
    if (!text) return null;
    for (const rule of COMMAND_RULES) {
      if (rule.pattern.test(text)) return rule.action;
    }
    return null;
  }

  async ensureMicPermission() {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      return true;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
      return true;
    } catch (err) {
      if (err && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError')) {
        return false;
      }
      // Autre cas (ex: micro virtuel) : on tente quand même SpeechRecognition
      return true;
    }
  }

  async start({ onCommand, onStatusChange, onHeard } = {}) {
    if (!this.isSupported()) {
      onStatusChange?.('unsupported');
      return false;
    }
    this.onCommand = onCommand || this.onCommand;
    this.onStatusChange = onStatusChange || this.onStatusChange;
    this.onHeard = onHeard || this.onHeard;

    if (this.active) return true;

    const granted = await this.ensureMicPermission();
    if (!granted) {
      this.active = false;
      this.onStatusChange?.('denied');
      return false;
    }

    this.active = true;
    this._consecutiveErrors = 0;
    this._launchInstance();
    return true;
  }

  stop() {
    this.active = false;
    if (this._restartTimer) {
      clearTimeout(this._restartTimer);
      this._restartTimer = null;
    }
    if (this.recognition) {
      try {
        this.recognition.onend = null;
        this.recognition.onerror = null;
        this.recognition.stop();
      } catch {
        // Ignorer
      }
      this.recognition = null;
    }
    this.onStatusChange?.('off');
  }

  _launchInstance() {
    if (!this.active || !this.isSupported()) return;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

    try {
      const rec = new SR();
      rec.lang = 'fr-FR';
      // Sur Chrome Android, continuous=false + relance auto est beaucoup plus fiable que continuous=true
      rec.continuous = !this._isMobileAndroid();
      rec.interimResults = true;
      rec.maxAlternatives = 3;

      rec.onstart = () => {
        this._consecutiveErrors = 0;
        this.onStatusChange?.('listening');
      };

      rec.onresult = (event) => {
        const now = Date.now();
        if (now - this._lastTriggerAt < 1400) return;

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          for (let alt = 0; alt < res.length; alt++) {
            const transcript = (res[alt]?.transcript || '').trim();
            if (!transcript) continue;

            const action = this.parseCommand(transcript);
            if (!action) continue;

            // Anti-écho intelligent :
            // Pendant que le coach parle, on bloque les phrases longues (écho du haut-parleur)
            // mais on accepte un mot court net « Pause / Stop » prononcé par l'utilisateur !
            const wordCount = transcript.split(/\s+/).length;
            if (voiceEngine.isSpeaking) {
              if (action !== 'pause' || wordCount > 3) continue;
            }

            this._lastTriggerAt = now;
            this.onHeard?.(transcript, action);
            this.onCommand?.(action, transcript);
            return;
          }
        }
      };

      rec.onerror = (e) => {
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
          this.active = false;
          this.onStatusChange?.('denied');
          return;
        }
        if (e.error === 'audio-capture') {
          this.active = false;
          this.onStatusChange?.('no-mic');
          return;
        }
        // 'no-speech' et 'aborted' sont normaux : on laisse onend relancer proprement
        this._consecutiveErrors += 1;
      };

      rec.onend = () => {
        this.recognition = null;
        if (!this.active) return;
        const delay = this._consecutiveErrors > 3 ? 1200 : 320;
        this._restartTimer = setTimeout(() => {
          this._restartTimer = null;
          if (this.active) this._launchInstance();
        }, delay);
      };

      this.recognition = rec;
      rec.start();
    } catch {
      this.active = false;
      this.onStatusChange?.('error');
    }
  }
}

export const voiceCommands = new VoiceCommandController();
