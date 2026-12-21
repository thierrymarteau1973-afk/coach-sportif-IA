/**
 * Moteur de chronomètre de séance haute précision pour Coach Sportif IA.
 * Phases :
 * - 'briefing' : présentation de la séance (prêt à démarrer)
 * - 'prep'     : description posturale chirurgicale & installation + ALERTE VOCALE À -5 SECONDES AVANT DÉBUT
 * - 'work'     : exécution active, relance technique à mi-parcours + ALERTE VOCALE À -5 SECONDES AVANT FIN
 * - 'rest'     : récupération entre séries/exercices avec transition fluide
 * - 'completed': fin de séance et sauvegarde
 */

import { voiceEngine } from './voice.js';

export class WorkoutTimerEngine {
  constructor(session, callbacks) {
    this.session = session;
    this.cb = callbacks; // { onUpdate, onComplete, onAlertBanner }

    this.state = 'briefing'; // 'briefing' | 'prep' | 'work' | 'rest' | 'completed'
    this.paused = false;
    this.stepIndex = 0;
    this.remainingSec = 0;
    this.phaseDurationSec = 0;
    this.elapsedTotalSec = 0;
    this.intervalId = null;

    // Drapeaux anti-doublon par étape/phase
    this.flags = {
      warnStart5s: false,
      midCueSpoken: false,
      warnEnd5s: false,
      waitingForBriefingEnd: false,
      briefingHoldTicks: 0
    };
  }

  get currentStep() {
    return this.session.steps[this.stepIndex] || null;
  }

  get progressRatio() {
    const total = Math.max(1, this.session.steps.length);
    return Math.min(1, this.stepIndex / total);
  }

  startSession() {
    voiceEngine.unlockAudio();
    voiceEngine.requestWakeLock();
    this.stepIndex = 0;
    this.elapsedTotalSec = 0;
    this.paused = false;
    this._enterPrep();
    this._startLoop();
  }

  togglePause() {
    if (this.state === 'briefing') {
      this.startSession();
      return;
    }
    if (this.state === 'completed') return;

    this.paused = !this.paused;
    if (this.paused) {
      voiceEngine.stopSpeech();
      voiceEngine.playUiConfirm();
      voiceEngine.speak('Séance mise en pause. Appuyez sur Poursuivre quand vous êtes prêt.', {
        tone: 'ui',
        interrupt: true
      });
    } else {
      voiceEngine.unlockAudio();
      voiceEngine.playUiConfirm();
      voiceEngine.speak('Reprise de la séance.', {
        tone: this.session.tone,
        interrupt: true
      });
    }
    this._emit();
  }

  repeatInstructions() {
    const step = this.currentStep;
    if (!step) return;
    voiceEngine.unlockAudio();
    const text = step.briefingText || `${step.name}. ${step.setup} ${step.execution}`;
    voiceEngine.speak(text, { tone: this.session.tone, interrupt: true });
    this.cb.onAlertBanner?.('Lecture complète des consignes posturales en cours…', 'info');
  }

  nextStep() {
    if (this.state === 'completed') return;
    voiceEngine.stopSpeech();
    voiceEngine.playUiConfirm();

    if (this.state === 'briefing') {
      this.startSession();
      return;
    }

    if (this.stepIndex + 1 < this.session.steps.length) {
      this.stepIndex += 1;
      this.paused = false;
      this._enterPrep();
      if (!this.intervalId) this._startLoop();
    } else {
      this._finishSession();
    }
  }

  stopEarly() {
    this._stopLoop();
    voiceEngine.stopSpeech();
    voiceEngine.releaseWakeLock();
    this.state = 'completed';
    this._emit();
    this.cb.onComplete?.(this.elapsedTotalSec, true);
  }

  destroy() {
    this._stopLoop();
    voiceEngine.stopSpeech();
    voiceEngine.releaseWakeLock();
  }

  _startLoop() {
    this._stopLoop();
    this.intervalId = setInterval(() => this._tick(), 1000);
  }

  _stopLoop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  _resetFlags() {
    this.flags = {
      warnStart5s: false,
      midCueSpoken: false,
      warnEnd5s: false,
      waitingForBriefingEnd: false,
      briefingHoldTicks: 0
    };
  }

  _enterPrep() {
    const step = this.currentStep;
    if (!step) {
      this._finishSession();
      return;
    }
    this._resetFlags();
    this.state = 'prep';
    this.phaseDurationSec = Math.max(8, step.prepDuration || 18);
    this.remainingSec = this.phaseDurationSec;

    this.cb.onAlertBanner?.('Installation & consignes posturales', 'prep');

    // Lecture vocale chirurgicale complète
    voiceEngine.speak(step.briefingText, {
      tone: this.session.tone,
      interrupt: true
    });

    this._emit();
  }

  _enterWork() {
    const step = this.currentStep;
    if (!step) {
      this._finishSession();
      return;
    }
    this._resetFlags();
    this.state = 'work';
    this.phaseDurationSec = Math.max(10, step.workDuration || 45);
    this.remainingSec = this.phaseDurationSec;

    voiceEngine.playStartGo();

    const startLine = this.session.moduleId === 'mental'
      ? 'Commencez doucement. Laissez le souffle guider votre rythme.'
      : this.session.moduleId === 'stretching'
        ? 'Installez-vous dans l’étirement en expirant calmement.'
        : 'Top ! C’est parti ! Gardez une posture impeccable !';

    voiceEngine.speak(startLine, {
      tone: this.session.tone === 'calm' ? 'calm' : this.session.tone === 'gentle' ? 'gentle' : 'energetic',
      interrupt: true
    });
    this.cb.onAlertBanner?.('Exercice en cours', 'work');
    this._emit();
  }

  _enterRest() {
    const step = this.currentStep;
    this._resetFlags();
    this.state = 'rest';
    this.phaseDurationSec = Math.max(8, step.restAfter || 15);
    this.remainingSec = this.phaseDurationSec;

    voiceEngine.playEndDone();
    const restLine = this.session.moduleId === 'mental' || this.session.moduleId === 'stretching'
      ? 'Relâchez doucement et reprenez une respiration libre.'
      : 'Stop ! Superbe effort ! Récupérez et respirez calmement.';

    voiceEngine.speak(restLine, {
      tone: this.session.tone,
      interrupt: true
    });
    this.cb.onAlertBanner?.('Récupération active', 'rest');
    this._emit();
  }

  _finishSession() {
    this._stopLoop();
    this.state = 'completed';
    this.remainingSec = 0;
    voiceEngine.playSessionComplete();
    voiceEngine.releaseWakeLock();

    const bravo = this.session.moduleId === 'mental'
      ? 'Votre séance de préparation mentale est terminée. Vous êtes centré, calme et disponible.'
      : this.session.moduleId === 'stretching'
        ? 'Votre séance d’étirements doux est terminée. Excellent travail de mobilité et de récupération.'
        : 'Bravo ! Séance terminée avec brio ! Votre historique et votre alternance haut et bas du corps ont été mis à jour.';

    voiceEngine.speak(bravo, { tone: this.session.tone, interrupt: true });
    this._emit();
    this.cb.onComplete?.(this.elapsedTotalSec, false);
  }

  _tick() {
    if (this.paused || this.state === 'briefing' || this.state === 'completed') return;

    const step = this.currentStep;
    if (!step) {
      this._finishSession();
      return;
    }

    this.elapsedTotalSec += 1;

    // Pendant la phase d'installation : si la voix lit encore la description posturale
    // quand le compteur arrive à 6 secondes, on lui laisse finir (max 35 s de marge)
    // afin que l'alerte -5 s avant début ne coupe jamais une consigne de sécurité !
    if (this.state === 'prep' && this.remainingSec === 6 && voiceEngine.isSpeaking && this.flags.briefingHoldTicks < 35) {
      this.flags.briefingHoldTicks += 1;
      this.flags.waitingForBriefingEnd = true;
      this._emit();
      return;
    }
    this.flags.waitingForBriefingEnd = false;

    this.remainingSec -= 1;

    // === GESTION PHASE PREP (Alerte vocale -5 secondes avant début) ===
    if (this.state === 'prep') {
      if (this.remainingSec === 5 && !this.flags.warnStart5s) {
        this.flags.warnStart5s = true;
        voiceEngine.playStartWarn5s();
        const msg = this.session.moduleId === 'mental'
          ? 'Début dans cinq secondes.'
          : 'Attention, début de l’exercice dans cinq secondes !';
        voiceEngine.speak(msg, {
          tone: this.session.moduleId === 'mental' ? 'calm' : 'alert',
          interrupt: true
        });
        this.cb.onAlertBanner?.('DÉBUT DANS 5 SECONDES !', 'warn-start');
      } else if (this.remainingSec <= 3 && this.remainingSec >= 1) {
        voiceEngine.playCountdownTick(this.remainingSec);
      }

      if (this.remainingSec <= 0) {
        this._enterWork();
        return;
      }
    }

    // === GESTION PHASE WORK (Relance technique + Alerte vocale -5 secondes avant fin) ===
    else if (this.state === 'work') {
      const elapsedInWork = this.phaseDurationSec - this.remainingSec;

      // Relance vocale motivante ou guidage à mi-exercice (si au moins 16 s d'effort)
      const midPoint = Math.floor(this.phaseDurationSec / 2);
      if (
        !this.flags.midCueSpoken &&
        this.phaseDurationSec >= 16 &&
        elapsedInWork === midPoint &&
        this.remainingSec > 8 &&
        step.midCue
      ) {
        this.flags.midCueSpoken = true;
        voiceEngine.speak(step.midCue, {
          tone: this.session.tone,
          interrupt: false
        });
      }

      // Repères sonores doux de respiration pour Cohérence cardiaque (Mental)
      if (this.session.moduleId === 'mental' && step.breathPattern && this.remainingSec > 7) {
        const bp = step.breathPattern;
        const cycle = (bp.inhale || 4) + (bp.holdIn || 0) + (bp.exhale || 4) + (bp.holdOut || 0);
        if (cycle >= 6) {
          const pos = elapsedInWork % cycle;
          if (pos === 0 && elapsedInWork > 2) {
            voiceEngine.playBreathCue(true);
          } else if (pos === (bp.inhale || 4) + (bp.holdIn || 0)) {
            voiceEngine.playBreathCue(false);
          }
        }
      }

      // Alerte vocale obligatoire à -5 secondes avant la fin de chaque exercice
      if (this.remainingSec === 5 && !this.flags.warnEnd5s) {
        this.flags.warnEnd5s = true;
        voiceEngine.playEndWarn5s();
        const endMsg = this.session.moduleId === 'mental'
          ? 'Plus que cinq secondes sur cette étape.'
          : this.session.moduleId === 'stretching'
            ? 'Plus que cinq secondes, relâchez doucement ensuite.'
            : 'Plus que cinq secondes ! Tenez bon jusqu’au bout !';
        voiceEngine.speak(endMsg, {
          tone: this.session.moduleId === 'mental' ? 'calm' : 'alert',
          interrupt: true
        });
        this.cb.onAlertBanner?.('FIN DANS 5 SECONDES !', 'warn-end');
      } else if (this.remainingSec <= 3 && this.remainingSec >= 1) {
        voiceEngine.playCountdownTick(this.remainingSec);
      }

      if (this.remainingSec <= 0) {
        if (step.restAfter > 0 && this.stepIndex + 1 < this.session.steps.length) {
          this._enterRest();
        } else {
          voiceEngine.playEndDone();
          if (this.stepIndex + 1 < this.session.steps.length) {
            this.stepIndex += 1;
            this._enterPrep();
          } else {
            this._finishSession();
          }
        }
        return;
      }
    }

    // === GESTION PHASE REST ===
    else if (this.state === 'rest') {
      if (this.remainingSec <= 0) {
        if (this.stepIndex + 1 < this.session.steps.length) {
          this.stepIndex += 1;
          this._enterPrep();
        } else {
          this._finishSession();
        }
        return;
      }
    }

    this._emit();
  }

  _emit() {
    this.cb.onUpdate?.({
      state: this.state,
      paused: this.paused,
      stepIndex: this.stepIndex,
      totalSteps: this.session.steps.length,
      step: this.currentStep,
      remainingSec: Math.max(0, this.remainingSec),
      phaseDurationSec: this.phaseDurationSec,
      elapsedTotalSec: this.elapsedTotalSec,
      waitingForBriefingEnd: this.flags.waitingForBriefingEnd
    });
  }
}
