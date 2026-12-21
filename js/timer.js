/**
 * Moteur de chronomètre de séance haute précision — « Coach Sportif IA » (v2)
 * GARANTIES CLÉS :
 * 1. CONSIGNES TOUJOURS COMPLÈTES : la phase d'installation attend systématiquement la fin intégrale
 *    de la description posturale avant de lancer le compte à rebours final (-5 s avant début).
 *    Aucune consigne de placement ou de sécurité n'est jamais coupée !
 * 2. GUIDAGE & ENCOURAGEMENTS RÉCURRENTS SUR TOUTE LA DURÉE DE CHAQUE EXERCICE :
 *    - En Pilates & Musculation/Callisthénie : relances motivantes et rappels techniques à 25%, 50% (consigne dédiée) et 75%.
 *    - En Préparation mentale : accompagnement respiratoire et apaisant continu toutes les ~28 secondes (zéro long silence).
 *    - En Étirements doux : rappels de relâchement respiratoire à 30%, 50% (changement de côté / détente) et 75%.
 * 3. ALERTES EXACTES À -5 SECONDES AVANT DÉBUT ET -5 SECONDES AVANT FIN de chaque exercice.
 */

import { voiceEngine } from './voice.js';
import { ambientMusic } from './ambient-music.js';

const ACTIVE_CUES_EARLY = [
  'Très beau départ ! Gardez le dos bien aligné, les épaules basses et le souffle fluide.',
  'Excellent rythme ! Engagez bien le centre et contrôlez chaque centimètre du mouvement.',
  'C’est parfait, restez bien stable sur vos appuis et respirez régulièrement.',
  'Superbe maîtrise ! Ne vous précipitez pas, la qualité du geste fait toute la différence.'
];

const ACTIVE_CUES_LATE = [
  'Vous êtes dans le dernier quart ! Restez solide sur votre posture, vous gérez parfaitement !',
  'Continuez comme ça, encore quelques secondes ! Gardez un gainage propre jusqu’au bout !',
  'Bravo, vous tenez un rythme remarquable ! Gardez le contrôle et le souffle actif !',
  'Dernière ligne droite sur cet exercice ! Restez concentré et précis jusqu’au signal !'
];

const STRETCH_CUES_EARLY = [
  'Installez-vous sans forcer. Sur chaque expiration longue, laissez les tensions se relâcher doucement.',
  'Respirez calmement par le ventre, relâchez la mâchoire et laissez le poids du corps agir.'
];

const STRETCH_CUES_LATE = [
  'Prenez encore deux respirations profondes et appréciez la souplesse qui s’installe tranquillement.',
  'Relâchez les épaules sur la dernière expiration, sans aucun à-coup.'
];

const MENTAL_RECURRING_CUES = [
  'Restez simplement connecté à la régularité de votre souffle. Inspirez calmement par le nez, expirez longuement et relâchez les épaules.',
  'Votre rythme est juste et apaisé. Sentez la stabilité de vos appuis et la tranquillité qui s’installe dans tout le corps.',
  'Laissez passer les pensées sans vous y accrocher, et revenez doucement à la sensation de l’air frais à l’inspiration et tiède à l’expiration.',
  'Chaque cycle respiratoire renforce votre calme intérieur et votre clarté mentale. Continuez exactement à cette cadence.',
  'Relâchez le front, la mâchoire et les mains. Vous êtes parfaitement centré, serein et disponible.'
];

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

    this.flags = this._createEmptyFlags();
  }

  _createEmptyFlags() {
    return {
      briefingDone: false,
      warnStart5s: false,
      earlyCueSpoken: false,
      midCueSpoken: false,
      lateCueSpoken: false,
      lastMentalCueElapsed: 0,
      mentalCueCursor: 0,
      warnEnd5s: false,
      waitingForBriefingEnd: false
    };
  }

  get currentStep() {
    return this.session.steps[this.stepIndex] || null;
  }

  startSession() {
    voiceEngine.unlockAudio();
    voiceEngine.requestWakeLock();
    ambientMusic.startForModule(this.session.moduleId);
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
      ambientMusic.pause();
      voiceEngine.playUiConfirm();
      voiceEngine.speak('Séance en pause. Dites Poursuivre ou appuyez sur le bouton quand vous êtes prêt.', {
        tone: 'ui',
        interrupt: true
      });
    } else {
      voiceEngine.unlockAudio();
      ambientMusic.resume(this.session.moduleId);
      voiceEngine.playUiConfirm();
      if (this.state === 'prep' && !this.flags.briefingDone) {
        this.flags.briefingDone = true;
      }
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
    if (this.state === 'prep') {
      this.flags.briefingDone = false;
      if (this.remainingSec < 6) this.remainingSec = 6;
      this.flags.warnStart5s = false;
    }
    voiceEngine.speak(text, {
      tone: this.session.tone,
      interrupt: true,
      onEnd: () => {
        if (this.state === 'prep') this.flags.briefingDone = true;
      }
    });
    this.cb.onAlertBanner?.('Lecture complète des consignes posturales…', 'prep');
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
    ambientMusic.stop();
    this.state = 'completed';
    this._emit();
    this.cb.onComplete?.(this.elapsedTotalSec, true);
  }

  destroy() {
    this._stopLoop();
    voiceEngine.stopSpeech();
    ambientMusic.stop(true);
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

  _enterPrep() {
    const step = this.currentStep;
    if (!step) {
      this._finishSession();
      return;
    }
    this.flags = this._createEmptyFlags();
    this.state = 'prep';
    // Minimum 10 s d'installation ; le chrono attendra la fin COMPLÈTE de la voix avant de passer sous 6 s
    this.phaseDurationSec = Math.max(10, step.prepDuration || 18);
    this.remainingSec = this.phaseDurationSec;

    this.cb.onAlertBanner?.('Écoute complète des consignes & installation', 'prep');

    const stepAtStart = this.stepIndex;
    voiceEngine.speak(step.briefingText, {
      tone: this.session.tone,
      interrupt: true,
      onEnd: () => {
        if (this.state === 'prep' && this.stepIndex === stepAtStart) {
          this.flags.briefingDone = true;
          // Une fois la consigne terminée, si le décompte est encore > 7s on laisse 6s propres pour se caler
          if (this.remainingSec > 7) {
            this.remainingSec = 7;
          }
        }
      }
    });

    this._emit();
  }

  _enterWork() {
    const step = this.currentStep;
    if (!step) {
      this._finishSession();
      return;
    }
    this.flags = this._createEmptyFlags();
    this.state = 'work';
    this.phaseDurationSec = Math.max(10, step.workDuration || 45);
    this.remainingSec = this.phaseDurationSec;

    voiceEngine.playStartGo();

    let startLine;
    if (this.session.moduleId === 'mental') {
      const bp = step.breathPattern?.label ? ` Rythme : ${step.breathPattern.label}.` : '';
      startLine = `C’est parti en douceur.${bp} Inspirez calmement par le nez, puis expirez longuement.`;
    } else if (this.session.moduleId === 'stretching') {
      startLine = 'Installez-vous progressivement dans l’étirement en expirant doucement.';
    } else {
      startLine = 'Top ! C’est parti ! Gardez une posture impeccable et un souffle régulier !';
    }

    voiceEngine.speak(startLine, {
      tone: this.session.tone,
      interrupt: true
    });
    this.cb.onAlertBanner?.('Exercice en cours', 'work');
    this._emit();
  }

  _enterRest() {
    const step = this.currentStep;
    this.flags = this._createEmptyFlags();
    this.state = 'rest';
    this.phaseDurationSec = Math.max(10, step.restAfter || 15);
    this.remainingSec = this.phaseDurationSec;

    voiceEngine.playEndDone();
    const restLine = this.session.moduleId === 'mental' || this.session.moduleId === 'stretching'
      ? 'Relâchez doucement, reprenez une respiration naturelle et préparez la suite.'
      : 'Stop ! Bravo, superbe série ! Relâchez les épaules, buvez une petite gorgée si besoin et respirez calmement.';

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
    ambientMusic.stop();
    voiceEngine.playSessionComplete();

    const bravo = this.session.moduleId === 'mental'
      ? 'Votre séance de préparation mentale est terminée. Bravo, vous êtes calme, aligné et concentré.'
      : this.session.moduleId === 'stretching'
        ? 'Votre séance d’étirements et de retour au calme est terminée. Excellent travail pour votre mobilité et votre récupération.'
        : 'Félicitations ! Séance terminée avec brio ! Votre historique et votre alternance haut et bas du corps sont enregistrés.';

    voiceEngine.speak(bravo, { tone: this.session.tone, interrupt: true });
    this._emit();
    this.cb.onComplete?.(this.elapsedTotalSec, false);
  }

  _speakRecurringWorkGuidance(step, elapsedInWork) {
    // Ne jamais déclencher une relance dans les 16 dernières secondes (garantit zéro coupure avant l'alerte -5 s)
    if (this.remainingSec <= 16 || voiceEngine.isSpeaking) return;

    const total = this.phaseDurationSec;

    // 1. Préparation mentale : accompagnement calme récurrent toutes les ~28 secondes
    if (this.session.moduleId === 'mental') {
      const midPoint = Math.floor(total / 2);
      if (!this.flags.midCueSpoken && elapsedInWork >= midPoint && step.midCue) {
        this.flags.midCueSpoken = true;
        this.flags.lastMentalCueElapsed = elapsedInWork;
        voiceEngine.speak(step.midCue, { tone: 'calm', interrupt: false });
        return;
      }
      if (elapsedInWork >= 25 && (elapsedInWork - this.flags.lastMentalCueElapsed) >= 28) {
        this.flags.lastMentalCueElapsed = elapsedInWork;
        const cue = MENTAL_RECURRING_CUES[(this.stepIndex + this.flags.mentalCueCursor) % MENTAL_RECURRING_CUES.length];
        this.flags.mentalCueCursor += 1;
        voiceEngine.speak(cue, { tone: 'calm', interrupt: false });
      }
      return;
    }

    // 2. Étirements doux : rappels de détente à 30%, 50% (changement côté / consigne) et 75%
    if (this.session.moduleId === 'stretching') {
      if (!this.flags.earlyCueSpoken && total >= 35 && elapsedInWork >= Math.floor(total * 0.28)) {
        this.flags.earlyCueSpoken = true;
        const cue = STRETCH_CUES_EARLY[this.stepIndex % STRETCH_CUES_EARLY.length];
        voiceEngine.speak(cue, { tone: 'gentle', interrupt: false });
        return;
      }
      if (!this.flags.midCueSpoken && elapsedInWork >= Math.floor(total * 0.50) && step.midCue) {
        this.flags.midCueSpoken = true;
        voiceEngine.speak(step.midCue, { tone: 'gentle', interrupt: false });
        return;
      }
      if (!this.flags.lateCueSpoken && total >= 45 && elapsedInWork >= Math.floor(total * 0.76)) {
        this.flags.lateCueSpoken = true;
        const cue = STRETCH_CUES_LATE[this.stepIndex % STRETCH_CUES_LATE.length];
        voiceEngine.speak(cue, { tone: 'gentle', interrupt: false });
      }
      return;
    }

    // 3. Pilates & Musculation / Callisthénie : encouragements et rappels techniques récurrents (25%, 50%, 75%)
    if (!this.flags.earlyCueSpoken && total >= 35 && elapsedInWork >= Math.floor(total * 0.25)) {
      this.flags.earlyCueSpoken = true;
      const cue = ACTIVE_CUES_EARLY[(this.stepIndex + step.setIndex) % ACTIVE_CUES_EARLY.length];
      voiceEngine.speak(cue, { tone: 'energetic', interrupt: false });
      return;
    }
    if (!this.flags.midCueSpoken && total >= 20 && elapsedInWork >= Math.floor(total * 0.50) && step.midCue) {
      this.flags.midCueSpoken = true;
      voiceEngine.speak(step.midCue, { tone: 'energetic', interrupt: false });
      return;
    }
    if (!this.flags.lateCueSpoken && total >= 40 && elapsedInWork >= Math.floor(total * 0.76)) {
      this.flags.lateCueSpoken = true;
      const cue = ACTIVE_CUES_LATE[(this.stepIndex + step.setIndex) % ACTIVE_CUES_LATE.length];
      voiceEngine.speak(cue, { tone: 'energetic', interrupt: false });
    }
  }

  _tick() {
    if (this.paused || this.state === 'briefing' || this.state === 'completed') return;

    const step = this.currentStep;
    if (!step) {
      this._finishSession();
      return;
    }

    this.elapsedTotalSec += 1;

    // GARANTIE ZERO COUPURE : tant que la consigne posturale complète n'a pas fini de parler,
    // le décompte patiente à 6 secondes afin de ne JAMAIS couper une description avant le signal -5 s !
    if (this.state === 'prep' && this.remainingSec <= 6 && !this.flags.briefingDone && voiceEngine.voiceEnabled) {
      this.flags.waitingForBriefingEnd = true;
      this.remainingSec = 6;
      this._emit();
      return;
    }
    this.flags.waitingForBriefingEnd = false;

    this.remainingSec -= 1;

    // === PHASE PREP : Alerte vocale obligatoire à -5 s avant début ===
    if (this.state === 'prep') {
      if (this.remainingSec === 5 && !this.flags.warnStart5s) {
        this.flags.warnStart5s = true;
        voiceEngine.playStartWarn5s();
        const msg = this.session.moduleId === 'mental'
          ? 'Nous commençons dans cinq secondes.'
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

    // === PHASE WORK : Relances récurrentes + Alerte vocale obligatoire à -5 s avant fin ===
    else if (this.state === 'work') {
      const elapsedInWork = this.phaseDurationSec - this.remainingSec;

      this._speakRecurringWorkGuidance(step, elapsedInWork);

      // Repères sonores & haptiques distincts pour début/fin inspiration & début/fin expiration
      if (this.session.moduleId === 'mental' && step.breathPattern && this.remainingSec > 6) {
        const bp = step.breathPattern;
        const inhale = bp.inhale || 4;
        const holdIn = bp.holdIn || 0;
        const exhale = bp.exhale || 4;
        const holdOut = bp.holdOut || 0;
        const cycle = inhale + holdIn + exhale + holdOut;
        if (cycle >= 6) {
          const pos = elapsedInWork % cycle;
          if (pos === 0) {
            voiceEngine.playBreathMilestone('startInhale');
          } else if (pos === inhale - 1 && inhale >= 2) {
            voiceEngine.playBreathMilestone('endInhale');
          } else if (pos === inhale + holdIn) {
            voiceEngine.playBreathMilestone('startExhale');
          } else if (pos === inhale + holdIn + exhale - 1 && exhale >= 2) {
            voiceEngine.playBreathMilestone('endExhale');
          }
        }
      }

      // Alerte vocale obligatoire à -5 s avant fin de chaque exercice
      if (this.remainingSec === 5 && !this.flags.warnEnd5s) {
        this.flags.warnEnd5s = true;
        voiceEngine.playEndWarn5s();
        const endMsg = this.session.moduleId === 'mental'
          ? 'Plus que cinq secondes sur cette étape.'
          : this.session.moduleId === 'stretching'
            ? 'Plus que cinq secondes, puis relâchez tout en douceur.'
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

    // === PHASE REST ===
    else if (this.state === 'rest') {
      if (this.remainingSec === 5 && this.phaseDurationSec >= 12) {
        voiceEngine.playStartWarn5s();
        voiceEngine.speak('Préparez-vous pour la suite dans cinq secondes.', {
          tone: this.session.tone,
          interrupt: true
        });
      }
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

  _computeBreathState() {
    const step = this.currentStep;
    if (this.state !== 'work' || !step || !step.breathPattern || !step.breathPattern.inhale || !step.breathPattern.exhale) {
      return null;
    }
    const bp = step.breathPattern;
    const inhale = bp.inhale || 4;
    const holdIn = bp.holdIn || 0;
    const exhale = bp.exhale || 4;
    const holdOut = bp.holdOut || 0;
    const cycle = inhale + holdIn + exhale + holdOut;
    if (cycle <= 0) return null;

    const workElapsed = Math.max(0, this.phaseDurationSec - this.remainingSec);
    const pos = workElapsed % cycle;

    if (pos < inhale) {
      const rem = inhale - pos;
      const milestone = pos === 0 ? 'startInhale' : (rem === 1 ? 'endInhale' : 'inhale');
      return {
        phase: 'inhale',
        phaseLabel: 'INSPIREZ',
        milestone,
        milestoneLabel: pos === 0 ? 'Début d’inspiration' : (rem === 1 ? 'Fin d’inspiration' : 'Inspiration…'),
        remainingSec: rem,
        durationSec: inhale,
        progress: (pos + 1) / inhale,
        scale: 0.56 + 0.44 * ((pos + 1) / inhale)
      };
    }
    if (pos < inhale + holdIn) {
      const p = pos - inhale;
      const rem = holdIn - p;
      return {
        phase: 'holdIn',
        phaseLabel: 'RETENEZ',
        milestone: 'endInhale',
        milestoneLabel: 'Poumons pleins',
        remainingSec: rem,
        durationSec: holdIn,
        progress: (p + 1) / holdIn,
        scale: 1.0
      };
    }
    if (pos < inhale + holdIn + exhale) {
      const p = pos - inhale - holdIn;
      const rem = exhale - p;
      const milestone = p === 0 ? 'startExhale' : (rem === 1 ? 'endExhale' : 'exhale');
      return {
        phase: 'exhale',
        phaseLabel: 'EXPIREZ',
        milestone,
        milestoneLabel: p === 0 ? 'Début d’expiration' : (rem === 1 ? 'Fin d’expiration' : 'Expiration…'),
        remainingSec: rem,
        durationSec: exhale,
        progress: (p + 1) / exhale,
        scale: 1.0 - 0.44 * ((p + 1) / exhale)
      };
    }
    const p = pos - inhale - holdIn - exhale;
    const rem = Math.max(1, holdOut - p);
    return {
      phase: 'holdOut',
      phaseLabel: 'PAUSE',
      milestone: 'endExhale',
      milestoneLabel: 'Poumons vides',
      remainingSec: rem,
      durationSec: Math.max(1, holdOut),
      progress: (p + 1) / Math.max(1, holdOut),
      scale: 0.56
    };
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
      waitingForBriefingEnd: this.flags.waitingForBriefingEnd,
      breathState: this._computeBreathState()
    });
  }
}
