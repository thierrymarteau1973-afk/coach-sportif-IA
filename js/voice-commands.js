/**
 * Pilotage Vocal Mains Libres — « Coach Sportif IA »
 * Utilise l'API Web SpeechRecognition (fr-FR) pour commander la séance sans toucher l'écran :
 * - « Pause » / « Stop » / « Attends »
 * - « Poursuivre » / « Reprendre » / « Démarrer » / « Continue »
 * - « Répéter » / « Consignes »
 * - « Suivant » / « Passer »
 * - « Terminer » / « Fin de séance »
 *
 * Protection anti-écho : ignore automatiquement les captures pendant que la voix du coach parle.
 */

import { voiceEngine } from './voice.js';

const COMMAND_RULES = [
  { action: 'pause', pattern: /\b(pause|stop|arr[eê]te|attends?)\b/i },
  { action: 'resume', pattern: /\b(poursuivre|poursuis|reprendre|reprends|continue[rz]?|d[eé]marre[rz]?|commence[rz]?|c['’]?est parti)\b/i },
  { action: 'repeat', pattern: /\b(r[eé]p[eè]te[rz]?|consignes?|relis|relire)\b/i },
  { action: 'next', pattern: /\b(suivant|suivante|passe[rz]?|exercice suivant)\b/i },
  { action: 'end', pattern: /\b(terminer|termine|fin de s[eé]ance|quitter|finir)\b/i }
];

class VoiceCommandController {
  constructor() {
    this.active = false;
    this.recognition = null;
    this.onCommand = null;
    this.onStatusChange = null;
    this._lastTriggerAt = 0;
    this._restartTimer = null;
  }

  isSupported() {
    return typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  parseCommand(transcript) {
    const text = String(transcript || '').trim();
    if (!text) return null;
    for (const rule of COMMAND_RULES) {
      if (rule.pattern.test(text)) return rule.action;
    }
    return null;
  }

  start({ onCommand, onStatusChange } = {}) {
    if (!this.isSupported()) {
      onStatusChange?.('unsupported');
      return false;
    }
    this.onCommand = onCommand || this.onCommand;
    this.onStatusChange = onStatusChange || this.onStatusChange;

    if (this.active) return true;
    this.active = true;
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
      rec.continuous = true;
      rec.interimResults = false;
      rec.maxAlternatives = 2;

      rec.onstart = () => {
        this.onStatusChange?.('listening');
      };

      rec.onresult = (event) => {
        // Anti-écho : on ignore les captures quand la voix du coach est en train de parler
        if (voiceEngine.isSpeaking) return;

        const now = Date.now();
        if (now - this._lastTriggerAt < 1400) return;

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          if (!res.isFinal) continue;
          const transcript = res[0]?.transcript || '';
          const action = this.parseCommand(transcript);
          if (action) {
            this._lastTriggerAt = now;
            this.onCommand?.(action, transcript);
            break;
          }
        }
      };

      rec.onerror = (e) => {
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
          this.active = false;
          this.onStatusChange?.('denied');
        }
      };

      rec.onend = () => {
        if (!this.active) return;
        this._restartTimer = setTimeout(() => {
          this._restartTimer = null;
          if (this.active) this._launchInstance();
        }, 450);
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
