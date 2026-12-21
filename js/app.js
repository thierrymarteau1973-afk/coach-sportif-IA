/**
 * Contrôleur principal de la PWA « Coach Sportif IA »
 * - Charte optique confort photophobe (Ambre doux, Filtre FL-41, Contraste +)
 * - Profil Valide / Invalide et curseur Débutant / Moyen / Confirmé mémorisés
 * - 4 modules principaux (logique globale 2 heures = 120 min)
 * - Moteur vocal français fluide & naturel (prosodie respirée + option Studio IA)
 * - Chronomètre circulaire anti-halation avec alertes vocales & sonores à -5 s
 */

import {
  LEVEL_META,
  FEELING_META,
  loadState,
  updatePreference,
  recordCompletedSession,
  recordSessionFeeling,
  getTodayProgress,
  clearHistory
} from './storage.js';
import { voiceEngine } from './voice.js';
import { voiceCommands } from './voice-commands.js';
import { ambientMusic } from './ambient-music.js';
import { MODULES, getModuleMeta, generateSession } from './generator.js';
import { WorkoutTimerEngine } from './timer.js';

let appState = loadState();
let currentSession = null;
let timerEngine = null;
let renewalCounter = 0;
let deferredInstallPrompt = null;

const RING_CIRCUMFERENCE = 2 * Math.PI * 98; // r = 98 -> ~615.75

const THEME_META = {
  amber: { label: 'Ambre Photophobe', metaColor: '#12100E' },
  fl41: { label: 'Filtre FL-41 Doux', metaColor: '#161112' },
  contrast: { label: 'Contraste Renforcé', metaColor: '#0E0D0B' }
};

// ==================== RÉFÉRENCES DOM ====================
const $ = (id) => document.getElementById(id);

const els = {
  srPolite: $('sr-live-polite'),
  srAssertive: $('sr-live-assertive'),
  metaThemeColor: document.querySelector('meta[name="theme-color"]'),

  // Vues
  viewHome: $('view-home'),
  viewSession: $('view-session'),
  viewSettings: $('view-settings'),

  // Accueil
  btnInstall: $('btn-install-pwa'),
  btnOpenSettings: $('btn-open-settings'),
  btnHomeShare: $('btn-home-share'),
  dailyMinutesLabel: $('daily-minutes-label'),
  dailyAlternanceLabel: $('daily-alternance-label'),
  dailyProgressBar: $('daily-progress-bar'),
  dailyProgressFill: $('daily-progress-fill'),

  // Profil Valide / Invalide
  btnModeInvalide: $('btn-mode-invalide'),
  btnModeValide: $('btn-mode-valide'),
  profileExplanation: $('profile-explanation'),

  // Boutons Niveau (Débutant / Moyen / Confirmé)
  levelExplanation: $('level-explanation'),
  levelStepBtns: [$('btn-level-0'), $('btn-level-1'), $('btn-level-2')],

  // 4 boutons modules
  moduleBtns: {
    mental: $('btn-module-mental'),
    pilates: $('btn-module-pilates'),
    strength: $('btn-module-strength'),
    stretching: $('btn-module-stretching')
  },
  moduleMeta: {
    mental: $('meta-mental'),
    pilates: $('meta-pilates'),
    strength: $('meta-strength'),
    stretching: $('meta-stretching')
  },

  // Écran séance
  btnBackHome: $('btn-back-home'),
  btnSessionVoiceToggle: $('btn-session-voice-toggle'),
  btnSessionMicToggle: $('btn-session-mic-toggle'),
  btnSessionMusicToggle: $('btn-session-music-toggle'),
  btnSessionPlaylist: $('btn-session-playlist'),
  micHintBar: $('mic-hint-bar'),
  sessionModuleTitle: $('session-module-title'),
  sessionStepCounter: $('session-step-counter'),
  sessionProgressFill: $('session-progress-fill'),
  sessionAlertBanner: $('session-alert-banner'),

  // Briefing
  briefingPanel: $('session-briefing-panel'),
  briefingTitle: $('briefing-title'),
  briefingSubtitle: $('briefing-subtitle'),
  briefingDuration: $('briefing-duration'),
  briefingProfileLevel: $('briefing-profile-level'),
  briefingDominance: $('briefing-dominance'),
  briefingEquipment: $('briefing-equipment'),
  briefingSources: $('briefing-sources'),
  btnRenewSession: $('btn-renew-session'),

  // Actif
  activePanel: $('session-active-panel'),
  timerDisplayBox: $('timer-display-box'),
  timerCompactCorner: $('timer-compact-corner'),
  timerCompactPhase: $('timer-compact-phase'),
  timerCompactClock: $('timer-compact-clock'),
  breathCoachStage: $('breath-coach-stage'),
  breathOrb: $('breath-orb'),
  breathOrbLabel: $('breath-orb-label'),
  breathOrbCount: $('breath-orb-count'),
  breathMilestoneBanner: $('breath-milestone-banner'),
  msStartIn: $('ms-start-in'),
  msEndIn: $('ms-end-in'),
  msStartOut: $('ms-start-out'),
  msEndOut: $('ms-end-out'),
  timerRingWrap: $('timer-ring-wrap'),
  timerRingProgress: $('timer-ring-progress'),
  timerPhaseLabel: $('timer-phase-label'),
  timerDigits: $('timer-digits'),
  timerSubInfo: $('timer-sub-info'),
  breathCueBox: $('breath-cue-box'),
  breathCueText: $('breath-cue-text'),
  exFocusBadge: $('ex-focus-badge'),
  exEquipmentBadge: $('ex-equipment-badge'),
  exName: $('ex-name'),
  exPosture: $('ex-posture'),
  exInvalideBox: $('ex-invalide-box'),
  exInvalideText: $('ex-invalide-text'),
  exSetup: $('ex-setup'),
  exExecution: $('ex-execution'),
  exLevelCue: $('ex-level-cue'),
  exSafety: $('ex-safety'),

  // Fin de séance + ressenti
  completePanel: $('session-complete-panel'),
  completeTitle: $('complete-title'),
  completeSummary: $('complete-summary'),
  completeNextInfo: $('complete-next-info'),
  feelingBtns: document.querySelectorAll('.feeling-btn'),
  feelingFeedbackText: $('feeling-feedback-text'),
  btnChainNextModule: $('btn-chain-next-module'),
  btnCompleteHome: $('btn-complete-home'),

  // Dock géant
  controlsDock: $('session-controls-dock'),
  btnGiantPause: $('btn-giant-pause'),
  btnRepeatCues: $('btn-repeat-cues'),
  btnNextStep: $('btn-next-step'),
  btnEndSession: $('btn-end-session'),

  // Réglages intuitifs (4 onglets) & Historique
  btnCloseSettings: $('btn-close-settings'),
  btnShareApp: $('btn-share-app'),
  settingsTabBtns: document.querySelectorAll('.settings-tab-btn'),
  settingsPanels: {
    voice: $('settings-panel-voice'),
    music: $('settings-panel-music'),
    display: $('settings-panel-display'),
    history: $('settings-panel-history')
  },
  themeActiveBadge: $('theme-active-badge'),
  themeBtns: document.querySelectorAll('.theme-btn'),
  voiceActiveBadge: $('voice-active-badge'),
  voiceCurrentLabel: $('voice-current-label'),
  voiceQualityTip: $('voice-quality-tip'),
  geminiVoiceBtns: document.querySelectorAll('.gemini-voice-btn'),
  geminiApiKeyInput: $('gemini-api-key-input'),
  btnSaveGeminiVoice: $('btn-save-gemini-voice'),
  btnGetGeminiKey: $('btn-get-gemini-key'),
  piperVoiceSelect: $('piper-voice-select'),
  piperStatusText: $('piper-status-text'),
  btnDownloadPiper: $('btn-download-piper'),
  voiceSelect: $('voice-select'),
  providerBtns: document.querySelectorAll('.provider-btn'),
  aiVoiceConfigFields: $('ai-voice-config-fields'),
  aiVoiceKeyInput: $('ai-voice-key'),
  aiVoicePresetInput: $('ai-voice-preset'),
  btnSaveAiVoice: $('btn-save-ai-voice'),
  btnClearAiVoice: $('btn-clear-ai-voice'),
  btnPrefMusic: $('btn-pref-music'),
  btnPrefMic: $('btn-pref-mic'),
  btnSourceRoyaltyFree: $('btn-source-royalty-free'),
  musicVolumeSlider: $('music-volume-slider'),
  btnTestMusic: $('btn-test-music'),
  btnNextTrack: $('btn-next-track'),
  musicSourceSummary: $('music-source-summary'),
  inputLocalMusic: $('input-local-music'),
  btnImportMusic: $('btn-import-music'),
  btnClearLocalMusic: $('btn-clear-local-music'),
  playlistUrlInput: $('playlist-url-input'),
  btnSavePlaylistUrl: $('btn-save-playlist-url'),
  btnOpenSavedPlaylist: $('btn-open-saved-playlist'),
  platformBtns: document.querySelectorAll('.platform-btn'),
  supportBtns: document.querySelectorAll('.support-btn'),
  speedBtns: document.querySelectorAll('.speed-btn'),
  btnPrefVoice: $('btn-pref-voice'),
  btnPrefSound: $('btn-pref-sound'),
  btnTestVoice: $('btn-test-voice'),
  btnClearHistory: $('btn-clear-history'),
  historyAlternanceSummary: $('history-alternance-summary'),
  historyList: $('history-list')
};

// ==================== UTILITAIRES ====================
function formatMMSS(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function announceSR(text, assertive = false) {
  const el = assertive ? els.srAssertive : els.srPolite;
  if (!el) return;
  el.textContent = '';
  requestAnimationFrame(() => {
    el.textContent = text;
  });
}

function showView(name) {
  els.viewHome.hidden = name !== 'home';
  els.viewSession.hidden = name !== 'session';
  els.viewSettings.hidden = name !== 'settings';
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function switchSettingsTab(tabKey) {
  const key = els.settingsPanels[tabKey] ? tabKey : 'voice';
  els.settingsTabBtns.forEach((btn) => {
    const active = btn.dataset.settingsTab === key;
    btn.setAttribute('aria-selected', String(active));
  });
  Object.entries(els.settingsPanels).forEach(([k, panel]) => {
    if (panel) panel.hidden = k !== key;
  });
}

function applyVisualTheme() {
  const themeKey = THEME_META[appState.visualTheme] ? appState.visualTheme : 'amber';
  document.documentElement.setAttribute('data-theme', themeKey);
  if (els.metaThemeColor) {
    els.metaThemeColor.setAttribute('content', THEME_META[themeKey].metaColor);
  }
}

function syncVoiceConfig() {
  voiceEngine.configure({
    voiceEnabled: appState.voiceEnabled,
    soundEnabled: appState.soundEnabled,
    speechSpeed: appState.speechSpeed,
    voiceURI: appState.voiceURI || '',
    voiceProvider: appState.voiceProvider || 'piper',
    piperVoiceId: appState.piperVoiceId || 'fr_FR-siwis-medium',
    geminiApiKey: appState.geminiApiKey || '',
    geminiVoiceName: appState.geminiVoiceName || 'Aoede',
    aiVoiceKey: appState.aiVoiceKey || '',
    aiVoicePreset: appState.aiVoicePreset || 'coral'
  });
  ambientMusic.configure({
    musicEnabled: appState.musicEnabled !== false,
    musicVolume: typeof appState.musicVolume === 'number' ? appState.musicVolume : 0.50
  });
  els.btnSessionVoiceToggle.textContent = appState.voiceEnabled ? 'Voix : ON' : 'Voix : OFF';
  els.btnSessionVoiceToggle.setAttribute('aria-pressed', String(appState.voiceEnabled));
  if (els.btnSessionMusicToggle) {
    const mOn = appState.musicEnabled !== false;
    els.btnSessionMusicToggle.textContent = mOn ? 'Musique : ON' : 'Musique : OFF';
    els.btnSessionMusicToggle.setAttribute('aria-pressed', String(mOn));
  }
  if (els.btnSessionMicToggle) {
    const micOn = Boolean(appState.voiceCommandsEnabled && voiceCommands.active);
    els.btnSessionMicToggle.textContent = micOn ? 'Micro mains libres : ON' : 'Micro mains libres : OFF';
    els.btnSessionMicToggle.setAttribute('aria-pressed', String(micOn));
  }
  if (els.micHintBar) {
    els.micHintBar.hidden = !(appState.voiceCommandsEnabled && voiceCommands.active);
  }
}

function populateVoiceSelect(catalog) {
  if (!els.voiceSelect) return;
  const current = appState.voiceURI || '';
  els.voiceSelect.innerHTML = '';

  const autoOpt = document.createElement('option');
  autoOpt.value = '';
  autoOpt.textContent = catalog.length > 0
    ? `Automatique — ${catalog[0].name} (${catalog[0].tierLabel})`
    : 'Automatique (meilleure voix française détectée)';
  els.voiceSelect.appendChild(autoOpt);

  catalog.forEach((v) => {
    const opt = document.createElement('option');
    opt.value = v.voiceURI;
    opt.textContent = `${v.name} — ${v.tierLabel} (${v.lang})`;
    els.voiceSelect.appendChild(opt);
  });

  els.voiceSelect.value = current;
  updateVoiceStatusDisplay();
}

function updateVoiceStatusDisplay() {
  if (!els.voiceCurrentLabel) return;
  const activeLabel = voiceEngine.getActiveVoiceLabel();
  const isGemini = appState.voiceProvider === 'gemini' && Boolean(appState.geminiApiKey);
  const isStudio = (appState.voiceProvider === 'openai' || appState.voiceProvider === 'elevenlabs') && Boolean(appState.aiVoiceKey);
  const isPiper = (appState.voiceProvider || 'piper') === 'piper';
  els.voiceCurrentLabel.textContent = `Voix active : ${activeLabel}.`;
  els.voiceActiveBadge.textContent = isGemini
    ? `Gemini (${appState.geminiVoiceName || 'Aoede'})`
    : isStudio
      ? 'Voix IA Studio'
      : isPiper
        ? 'Piper Gratuit'
        : 'Voix Appareil';
  if (els.voiceQualityTip) {
    els.voiceQualityTip.hidden = !voiceEngine.isUsingLegacyRoboticVoice();
  }
}

// ==================== RENDU ÉCRAN D'ACCUEIL ====================
function renderHome() {
  applyVisualTheme();
  syncVoiceConfig();

  // 1. Profil Valide / Invalide
  const isInvalide = appState.profileMode === 'invalide';
  els.btnModeInvalide.setAttribute('aria-checked', String(isInvalide));
  els.btnModeValide.setAttribute('aria-checked', String(!isInvalide));
  if (els.profileExplanation) {
    els.profileExplanation.textContent = isInvalide
      ? 'Mode Invalide : couché, assis sur chaise ou debout en appui sécurisé.'
      : 'Mode Valide : toutes positions libres sans restriction.';
  }

  // 2. Boutons Niveau Sportif (Débutant / Moyen / Confirmé)
  const lvl = LEVEL_META[appState.level] || LEVEL_META[0];
  if (els.levelExplanation) {
    els.levelExplanation.textContent = `${lvl.label} — ${lvl.effortRatio} — ${lvl.shortDesc}`;
  }

  els.levelStepBtns.forEach((btn, idx) => {
    btn.setAttribute('aria-pressed', String(idx === lvl.index));
  });

  // 3. Progression du jour (vers 2 heures = 120 min)
  const today = getTodayProgress(appState);
  const cappedMin = Math.min(120, today.minutes);
  const pct = Math.round((cappedMin / 120) * 100);
  els.dailyMinutesLabel.textContent = `Aujourd’hui : ${today.minutes} / 120 min (2 h)`;
  els.dailyProgressBar.setAttribute('aria-valuenow', String(cappedMin));
  els.dailyProgressFill.style.width = `${pct}%`;

  const nextStr = appState.nextDominance.strength === 'upper' ? 'Haut du corps' : 'Bas du corps';
  const nextPil = appState.nextDominance.pilates === 'upper' ? 'Haut du corps' : 'Bas du corps';
  els.dailyAlternanceLabel.textContent = `Alternance : ${nextStr}`;

  // 4. Métadonnées nettes sur les 4 grands boutons carrés
  els.moduleMeta.mental.textContent = today.completedModules.has('mental')
    ? 'Fait • Nouvelle variante'
    : 'Hypnose • Cohérence • Sophro';

  els.moduleMeta.pilates.textContent = `${nextPil} • ${lvl.label}`;

  const supportShort = appState.supportPreference === 'chair'
    ? '2 Haltères & Mur'
    : '2 Haltères & Banc';
  els.moduleMeta.strength.textContent = `${nextStr} • ${supportShort}`;

  els.moduleMeta.stretching.textContent = today.completedModules.has('stretching')
    ? 'Fait • Nouvelle routine'
    : isInvalide
      ? 'Chaise, appui & couché'
      : 'Mobilité & récupération';

  Object.entries(els.moduleBtns).forEach(([id, btn]) => {
    if (btn) btn.classList.toggle('module-tile--done', today.completedModules.has(id));
  });
}

// ==================== RENDU RÉGLAGES & HISTORIQUE ====================
function renderSettings() {
  applyVisualTheme();

  // Thème optique photophobe
  const themeKey = THEME_META[appState.visualTheme] ? appState.visualTheme : 'amber';
  els.themeActiveBadge.textContent = THEME_META[themeKey].label;
  els.themeBtns.forEach((btn) => {
    const active = btn.dataset.themeChoice === themeKey;
    btn.setAttribute('aria-pressed', String(active));
    btn.classList.toggle('level-step-btn--active', active);
  });

  // Voix, sons, musique de fond & micro mains libres
  els.btnPrefVoice.textContent = `Voix du Coach : ${appState.voiceEnabled ? 'ACTIVÉE' : 'COUPÉE'}`;
  els.btnPrefVoice.setAttribute('aria-pressed', String(appState.voiceEnabled));
  els.btnPrefSound.textContent = `Signaux doux (-5 s) : ${appState.soundEnabled ? 'ACTIVÉS' : 'COUPÉS'}`;
  els.btnPrefSound.setAttribute('aria-pressed', String(appState.soundEnabled));
  if (els.btnPrefMusic) {
    const mOn = appState.musicEnabled !== false;
    els.btnPrefMusic.textContent = `Musique de fond : ${mOn ? 'ACTIVÉE' : 'COUPÉE'}`;
    els.btnPrefMusic.setAttribute('aria-pressed', String(mOn));
  }
  if (els.btnPrefMic) {
    const micPref = Boolean(appState.voiceCommandsEnabled);
    els.btnPrefMic.textContent = `Micro mains libres : ${micPref ? 'ACTIVÉ' : 'DÉSACTIVÉ'}`;
    els.btnPrefMic.setAttribute('aria-pressed', String(micPref));
  }
  if (els.musicVolumeSlider) {
    els.musicVolumeSlider.value = String(Math.round((appState.musicVolume || 0.50) * 100));
  }
  if (els.btnSourceRoyaltyFree) {
    const rfActive = appState.musicEnabled !== false && !ambientMusic.hasCustomTracks();
    els.btnSourceRoyaltyFree.setAttribute('aria-pressed', String(rfActive));
    els.btnSourceRoyaltyFree.textContent = rfActive
      ? '✓ Musique libre de droits intégrée (ACTIVE — 100 % gratuite & hors ligne)'
      : 'Activer la musique libre de droits intégrée (100 % gratuite & hors ligne)';
  }
  if (els.musicSourceSummary) {
    els.musicSourceSummary.textContent = `${ambientMusic.getSourceSummary()}. Le volume baisse automatiquement dès que le coach parle.`;
  }
  if (els.btnClearLocalMusic) {
    els.btnClearLocalMusic.hidden = !ambientMusic.hasCustomTracks();
  }
  if (els.playlistUrlInput) {
    els.playlistUrlInput.value = appState.playlistUrl || '';
  }

  // 6 Voix Gemini (3 féminines + 3 masculines) + clé API personnelle
  const activeGeminiVoice = appState.geminiVoiceName || 'Aoede';
  els.geminiVoiceBtns.forEach((btn) => {
    const active = btn.dataset.geminiVoice === activeGeminiVoice;
    btn.setAttribute('aria-pressed', String(active));
    btn.classList.toggle('level-step-btn--active', active);
  });
  if (els.geminiApiKeyInput) {
    els.geminiApiKeyInput.value = appState.geminiApiKey || '';
  }

  // Liste des voix FR & fournisseur Piper / Studio IA
  if (els.piperVoiceSelect) {
    els.piperVoiceSelect.value = appState.piperVoiceId || 'fr_FR-siwis-medium';
  }
  if (els.voiceSelect) {
    els.voiceSelect.value = appState.voiceURI || '';
  }
  const provider = appState.voiceProvider || 'piper';
  els.providerBtns.forEach((btn) => {
    const active = btn.dataset.provider === provider;
    btn.setAttribute('aria-pressed', String(active));
    btn.classList.toggle('level-step-btn--active', active);
  });
  els.aiVoiceConfigFields.hidden = provider !== 'openai' && provider !== 'elevenlabs';
  els.aiVoiceKeyInput.value = appState.aiVoiceKey || '';
  els.aiVoicePresetInput.value = appState.aiVoicePreset || 'coral';
  updateVoiceStatusDisplay();

  // Support préférence
  els.supportBtns.forEach((btn) => {
    const active = btn.dataset.support === appState.supportPreference;
    btn.setAttribute('aria-pressed', String(active));
    btn.classList.toggle('level-step-btn--active', active);
  });

  // Vitesse
  els.speedBtns.forEach((btn) => {
    const active = Math.abs(Number(btn.dataset.speed) - appState.speechSpeed) < 0.04;
    btn.setAttribute('aria-pressed', String(active));
    btn.classList.toggle('level-step-btn--active', active);
  });

  // Résumé alternance
  const pilNext = appState.nextDominance.pilates === 'upper' ? 'Haut du corps' : 'Bas du corps';
  const strNext = appState.nextDominance.strength === 'upper' ? 'Haut du corps' : 'Bas du corps';
  els.historyAlternanceSummary.textContent =
    `Prochaine alternance automatique — Pilates : ${pilNext} • Musculation & Callisthénie : ${strNext}.`;

  // Liste historique
  els.historyList.innerHTML = '';
  if (!appState.history || appState.history.length === 0) {
    const li = document.createElement('li');
    li.className = 'history-empty';
    li.textContent = 'Aucune séance enregistrée pour le moment. Lancez un module depuis l’écran d’accueil.';
    els.historyList.appendChild(li);
    return;
  }

  appState.history.slice(0, 20).forEach((entry) => {
    const li = document.createElement('li');
    li.className = 'history-item';

    const dateObj = new Date(entry.dateISO);
    const dateFmt = dateObj.toLocaleDateString('fr-FR', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
    const mins = Math.max(1, Math.round((entry.actualDurationSec || 0) / 60));
    const modeLabel = entry.profileMode === 'invalide' ? 'Mode Invalide' : 'Mode Valide';
    const domStr = entry.dominanceLabel ? ` • ${entry.dominanceLabel}` : '';
    const feelStr = entry.feelingLabel ? ` • Ressenti : ${entry.feelingLabel}` : '';

    li.innerHTML = `
      <div class="history-item__top">
        <span class="history-item__title">${entry.moduleName} — ${entry.protocolName}</span>
        <span class="history-item__date">${dateFmt}</span>
      </div>
      <div class="history-item__meta">
        ${mins} min • Niveau ${entry.levelLabel} • ${modeLabel}${domStr}${feelStr}
      </div>
    `;
    els.historyList.appendChild(li);
  });
}

// ==================== CYCLE DE VIE D'UNE SÉANCE ====================
function setAlertBanner(text, variant = 'info') {
  els.sessionAlertBanner.textContent = text;
  els.sessionAlertBanner.className = `alert-banner alert-banner--${variant}`;
  if (variant === 'warn-start' || variant === 'warn-end' || variant === 'paused') {
    announceSR(text, true);
  }
}

function updateTimerRing(remainingSec, phaseDurationSec, state, paused) {
  if (!els.timerRingProgress) return;
  const total = Math.max(1, phaseDurationSec || 1);
  const ratio = Math.max(0, Math.min(1, remainingSec / total));
  const offset = RING_CIRCUMFERENCE * (1 - ratio);
  els.timerRingProgress.style.strokeDashoffset = String(offset.toFixed(2));

  els.timerRingProgress.classList.remove(
    'timer-ring__progress--work',
    'timer-ring__progress--warn',
    'timer-ring__progress--paused'
  );
  if (paused) {
    els.timerRingProgress.classList.add('timer-ring__progress--paused');
  } else if (remainingSec <= 5 && (state === 'prep' || state === 'work')) {
    els.timerRingProgress.classList.add('timer-ring__progress--warn');
  } else if (state === 'work') {
    els.timerRingProgress.classList.add('timer-ring__progress--work');
  }
}

function handleVoiceCommand(action) {
  if (els.viewSession.hidden || !timerEngine) return;
  if (action === 'pause') {
    if (timerEngine.state !== 'briefing' && timerEngine.state !== 'completed' && !timerEngine.paused) {
      setAlertBanner('Commande vocale : Pause', 'paused');
      timerEngine.togglePause();
    }
  } else if (action === 'resume') {
    if (timerEngine.state === 'briefing' || timerEngine.paused) {
      setAlertBanner('Commande vocale : Poursuivre', 'work');
      timerEngine.togglePause();
    }
  } else if (action === 'repeat') {
    setAlertBanner('Commande vocale : Répéter les consignes', 'prep');
    els.btnRepeatCues.click();
  } else if (action === 'next') {
    setAlertBanner('Commande vocale : Étape suivante', 'info');
    timerEngine.nextStep();
  } else if (action === 'end') {
    setAlertBanner('Commande vocale : Terminer la séance', 'info');
    els.btnEndSession.click();
  }
}

async function startVoiceCommandsIfEnabled() {
  if (!appState.voiceCommandsEnabled) {
    voiceCommands.stop();
    syncVoiceConfig();
    return false;
  }
  const ok = await voiceCommands.start({
    onCommand: handleVoiceCommand,
    onHeard: (transcript) => {
      if (els.micHintBar) {
        els.micHintBar.hidden = false;
        els.micHintBar.textContent = `Commande entendue : « ${transcript} »`;
      }
    },
    onStatusChange: (status) => {
      if (status === 'listening' && els.micHintBar) {
        els.micHintBar.hidden = false;
        els.micHintBar.textContent = 'Micro actif — Dites : « Pause », « Poursuivre », « Répéter », « Suivant » ou « Terminer »';
      } else if (status === 'unsupported') {
        appState = updatePreference('voiceCommandsEnabled', false);
        setAlertBanner('Micro mains libres non pris en charge par ce navigateur.', 'info');
        announceSR('Micro mains libres non pris en charge par ce navigateur.', true);
      } else if (status === 'denied') {
        appState = updatePreference('voiceCommandsEnabled', false);
        setAlertBanner('Accès au micro refusé — autorisez le micro dans Chrome (icône cadenas en haut).', 'info');
        announceSR('Accès au micro refusé.', true);
      } else if (status === 'no-mic') {
        appState = updatePreference('voiceCommandsEnabled', false);
        setAlertBanner('Aucun microphone détecté sur cet appareil.', 'info');
      }
      syncVoiceConfig();
    }
  });
  syncVoiceConfig();
  return ok;
}

function openModuleSession(moduleId, { isRenewal = false } = {}) {
  voiceEngine.unlockAudio();
  ambientMusic.unlock();
  ambientMusic.stop(true);
  if (timerEngine) {
    timerEngine.destroy();
    timerEngine = null;
  }

  const avoidProto = isRenewal && currentSession ? currentSession.protocolId : null;
  if (isRenewal) {
    renewalCounter += 1;
  } else {
    renewalCounter = 0;
  }

  currentSession = generateSession(moduleId, appState, {
    avoidProtocolId: avoidProto,
    renewalCounter
  });

  showView('session');
  els.briefingPanel.hidden = false;
  els.activePanel.hidden = true;
  els.completePanel.hidden = true;
  els.controlsDock.hidden = false;

  els.sessionModuleTitle.textContent = currentSession.moduleName;
  els.sessionStepCounter.textContent = `${currentSession.steps.length} séquences calibrées`;
  els.sessionProgressFill.style.width = '0%';

  const targetMin = Math.round(currentSession.totalDurationSec / 60);
  const levelLabel = LEVEL_META[currentSession.level]?.label || 'Débutant';
  const modeLabel = currentSession.profileMode === 'invalide' ? 'Mode Invalide' : 'Mode Valide';

  els.briefingTitle.textContent = currentSession.title;
  els.briefingSubtitle.textContent = currentSession.subtitle;
  els.briefingDuration.textContent = `${targetMin} minutes (${currentSession.steps.length} séquences)`;
  els.briefingProfileLevel.textContent = `${modeLabel} • ${levelLabel}`;
  els.briefingDominance.textContent = currentSession.dominanceLabel;
  els.briefingEquipment.textContent = currentSession.equipmentSummary;
  els.briefingSources.textContent = `Méthodologie ouverte : ${currentSession.sourceRef}`;

  setAlertBanner('Séance prête — Appuyez sur Démarrer en bas de l’écran', 'info');

  els.btnGiantPause.textContent = '▶ DÉMARRER LA SÉANCE';
  els.btnGiantPause.className = 'btn-giant btn-giant--start';

  timerEngine = new WorkoutTimerEngine(currentSession, {
    onUpdate: handleTimerUpdate,
    onComplete: handleSessionComplete,
    onAlertBanner: setAlertBanner
  });

  startVoiceCommandsIfEnabled();

  const introText = isRenewal
    ? `Nouvelle variante prête : ${currentSession.title}. Équipement : ${currentSession.equipmentSummary}. Appuyez sur Démarrer la séance.`
    : `Séance prête : ${currentSession.title}. Durée : ${targetMin} minutes, ${modeLabel}, niveau ${levelLabel}. Équipement : ${currentSession.equipmentSummary}. Appuyez sur le grand bouton Démarrer la séance en bas de l’écran.`;
  voiceEngine.speak(introText, { tone: currentSession.tone, interrupt: true });
}

function handleTimerUpdate(snap) {
  if (!snap || !snap.step) return;

  els.briefingPanel.hidden = true;
  els.activePanel.hidden = false;
  els.completePanel.hidden = true;

  const { step, state, paused, stepIndex, totalSteps, remainingSec, phaseDurationSec, waitingForBriefingEnd, breathState } = snap;
  const pct = Math.round(((stepIndex + (state === 'work' ? 0.5 : state === 'rest' ? 0.9 : 0.1)) / Math.max(1, totalSteps)) * 100);
  els.sessionProgressFill.style.width = `${Math.min(100, pct)}%`;
  els.sessionStepCounter.textContent = `Étape ${stepIndex + 1} / ${totalSteps}`;

  const phaseTitles = {
    prep: waitingForBriefingEnd ? 'CONSIGNES EN COURS' : 'INSTALLATION',
    work: currentSession.moduleId === 'mental'
      ? 'PRATIQUE GUIDÉE'
      : currentSession.moduleId === 'stretching'
        ? 'ÉTIREMENT DOUX'
        : 'EN EFFORT',
    rest: 'RÉCUPÉRATION'
  };
  const activePhaseTitle = paused ? 'EN PAUSE' : (phaseTitles[state] || 'EN COURS');
  const clockFormatted = formatMMSS(remainingSec);

  els.timerPhaseLabel.textContent = activePhaseTitle;
  els.timerDigits.textContent = clockFormatted;
  els.timerSubInfo.textContent = step.totalSets > 1
    ? `Série ${step.setIndex} / ${step.totalSets} • ${step.focusLabel}`
    : `${step.phaseLabel} • ${step.focusLabel}`;

  updateTimerRing(remainingSec, phaseDurationSec, state, paused);

  if (breathState && !paused) {
    els.timerDisplayBox?.classList.add('timer-display--breathing');
    if (els.timerRingWrap) els.timerRingWrap.hidden = true;
    if (els.timerCompactCorner) els.timerCompactCorner.hidden = false;
    if (els.timerCompactPhase) els.timerCompactPhase.textContent = activePhaseTitle;
    if (els.timerCompactClock) els.timerCompactClock.textContent = clockFormatted;
    if (els.breathCoachStage) els.breathCoachStage.hidden = false;
    if (els.breathOrb) {
      els.breathOrb.className = `breath-orb breath-orb--${breathState.phase}`;
      els.breathOrb.style.transform = `scale(${breathState.scale.toFixed(3)})`;
    }
    if (els.breathOrbLabel) els.breathOrbLabel.textContent = breathState.phaseLabel;
    if (els.breathOrbCount) els.breathOrbCount.textContent = String(breathState.remainingSec);
    if (els.breathMilestoneBanner) els.breathMilestoneBanner.textContent = breathState.milestoneLabel;

    const ms = breathState.milestone;
    els.msStartIn?.classList.toggle('breath-milestone--active', ms === 'startInhale');
    els.msEndIn?.classList.toggle('breath-milestone--active', ms === 'endInhale');
    els.msStartOut?.classList.toggle('breath-milestone--exhale-active', ms === 'startExhale');
    els.msEndOut?.classList.toggle('breath-milestone--exhale-active', ms === 'endExhale');
  } else {
    els.timerDisplayBox?.classList.remove('timer-display--breathing');
    if (els.timerRingWrap) els.timerRingWrap.hidden = false;
    if (els.timerCompactCorner) els.timerCompactCorner.hidden = true;
    if (els.breathCoachStage) els.breathCoachStage.hidden = true;
  }

  if (step.breathPattern && step.breathPattern.label) {
    els.breathCueBox.hidden = false;
    els.breathCueText.textContent = step.breathPattern.label;
  } else {
    els.breathCueBox.hidden = true;
  }

  els.exFocusBadge.textContent = step.focusLabel;
  els.exEquipmentBadge.textContent = step.equipment || 'Aucun matériel';
  els.exName.textContent = step.name;
  els.exPosture.textContent = `Posture : ${step.posture}`;

  if (step.invalideCue) {
    els.exInvalideBox.hidden = false;
    els.exInvalideText.textContent = step.invalideCue;
  } else {
    els.exInvalideBox.hidden = true;
  }

  els.exSetup.textContent = step.setup;
  els.exExecution.textContent = step.execution;
  els.exLevelCue.textContent = step.levelCue || '';
  els.exSafety.textContent = step.safety ? `Sécurité : ${step.safety}` : '';

  if (paused) {
    els.btnGiantPause.textContent = '▶ POURSUIVRE LA SÉANCE';
    els.btnGiantPause.className = 'btn-giant btn-giant--resume';
    setAlertBanner('SÉANCE EN PAUSE — Appuyez sur POURSUIVRE', 'paused');
  } else {
    els.btnGiantPause.textContent = '⏸ PAUSE';
    els.btnGiantPause.className = 'btn-giant btn-giant--pause';
    if (els.sessionAlertBanner.classList.contains('alert-banner--paused')) {
      const resumeMap = {
        prep: ['Installation & consignes posturales', 'prep'],
        work: ['Exercice en cours', 'work'],
        rest: ['Récupération active', 'rest']
      };
      const [label, variant] = resumeMap[state] || ['Séance en cours', 'work'];
      setAlertBanner(label, variant);
    }
  }
}

function handleSessionComplete(elapsedSec, stoppedEarly) {
  voiceCommands.stop();
  ambientMusic.stop();
  syncVoiceConfig();

  els.briefingPanel.hidden = true;
  els.activePanel.hidden = true;
  els.completePanel.hidden = false;
  els.controlsDock.hidden = true;
  els.sessionProgressFill.style.width = '100%';
  setAlertBanner('Séance enregistrée dans votre historique local', 'work');

  appState = recordCompletedSession(currentSession, stoppedEarly ? Math.max(60, elapsedSec) : currentSession.totalDurationSec);
  const today = getTodayProgress(appState);

  const minsDone = Math.max(1, Math.round((stoppedEarly ? elapsedSec : currentSession.totalDurationSec) / 60));
  els.completeTitle.textContent = stoppedEarly
    ? 'Séance interrompue et sauvegardée'
    : `Bravo ! ${currentSession.moduleName} terminé !`;

  els.completeSummary.textContent =
    `${currentSession.title} • ${minsDone} min enregistrées • Cumul du jour : ${today.minutes} / 120 min.`;

  // Réinitialisation du retour de ressenti
  els.feelingBtns.forEach((btn) => {
    btn.setAttribute('aria-pressed', 'false');
    btn.classList.remove('level-step-btn--active');
  });
  if (els.feelingFeedbackText) {
    els.feelingFeedbackText.textContent = 'Votre réponse adapte automatiquement l’intensité de votre prochaine séance.';
  }

  const modMeta = getModuleMeta(currentSession.moduleId);
  if (modMeta.nextModuleId) {
    const nextMeta = getModuleMeta(modMeta.nextModuleId);
    els.completeNextInfo.textContent =
      `Suite conseillée dans votre parcours 2 heures : ${nextMeta.name} (${nextMeta.durationMin} min).`;
    els.btnChainNextModule.hidden = false;
    els.btnChainNextModule.textContent = `Enchaîner : ${nextMeta.name} (${nextMeta.durationMin} min)`;
    els.btnChainNextModule.dataset.nextModule = nextMeta.id;
  } else {
    els.completeNextInfo.textContent =
      'Parcours complet achevé ! Votre corps et votre esprit ont reçu un entraînement de haute qualité.';
    els.btnChainNextModule.hidden = true;
  }

  voiceEngine.speak(
    'Comment avez-vous ressenti cette séance : trop facile, juste bien, ou trop difficile ?',
    { tone: 'calm', interrupt: Boolean(stoppedEarly) }
  );

  renderHome();
}

// ==================== ÉVÉNEMENTS UTILISATEUR ====================
function bindEvents() {
  // 1. Sélecteur Valide / Invalide
  const handleProfileChange = (mode) => {
    voiceEngine.unlockAudio();
    voiceEngine.playUiConfirm();
    appState = updatePreference('profileMode', mode);
    renderHome();
    const spoken = mode === 'invalide'
      ? 'Mode Invalide activé. Les positions couchées, assises sur chaise et debout en appui sécurisé sont privilégiées.'
      : 'Mode Valide activé. Toutes les positions d’entraînement sont autorisées.';
    announceSR(spoken, true);
    voiceEngine.speak(spoken, { tone: 'ui', interrupt: true });
  };

  els.btnModeInvalide.addEventListener('click', () => handleProfileChange('invalide'));
  els.btnModeValide.addEventListener('click', () => handleProfileChange('valide'));

  // 2. Curseur de niveau Débutant / Moyen / Confirmé
  const handleLevelChange = (newLevel, speakIt = true) => {
    const clamped = Math.max(0, Math.min(2, Number(newLevel)));
    voiceEngine.unlockAudio();
    voiceEngine.playUiConfirm();
    appState = updatePreference('level', clamped);
    renderHome();
    const meta = LEVEL_META[clamped];
    const msg = `Niveau sportif réglé sur ${meta.label}. ${meta.effortRatio}.`;
    announceSR(msg, true);
    if (speakIt) {
      voiceEngine.speak(msg, { tone: 'ui', interrupt: true });
    }
  };

  els.levelStepBtns.forEach((btn) => {
    btn.addEventListener('click', () => handleLevelChange(btn.dataset.level, true));
  });

  // 3. Les 4 grands boutons principaux
  MODULES.forEach((mod) => {
    els.moduleBtns[mod.id]?.addEventListener('click', () => {
      openModuleSession(mod.id, { isRenewal: false });
    });
  });

  // 4. Contrôles séance
  els.btnRenewSession.addEventListener('click', () => {
    if (!currentSession) return;
    voiceEngine.playUiConfirm();
    openModuleSession(currentSession.moduleId, { isRenewal: true });
  });

  els.btnGiantPause.addEventListener('click', () => {
    if (!timerEngine) return;
    voiceEngine.unlockAudio();
    ambientMusic.unlock();
    timerEngine.togglePause();
  });

  els.btnRepeatCues.addEventListener('click', () => {
    if (!timerEngine) return;
    if (timerEngine.state === 'briefing') {
      const targetMin = Math.round(currentSession.totalDurationSec / 60);
      voiceEngine.speak(
        `${currentSession.title}. Durée ${targetMin} minutes. Équipement : ${currentSession.equipmentSummary}. Appuyez sur Démarrer la séance.`,
        { tone: currentSession.tone, interrupt: true }
      );
    } else {
      timerEngine.repeatInstructions();
    }
  });

  els.btnNextStep.addEventListener('click', () => {
    if (!timerEngine) return;
    timerEngine.nextStep();
  });

  els.btnEndSession.addEventListener('click', () => {
    if (!timerEngine) return;
    if (timerEngine.state === 'briefing') {
      voiceCommands.stop();
      ambientMusic.stop(true);
      timerEngine.destroy();
      timerEngine = null;
      showView('home');
      renderHome();
      return;
    }
    timerEngine.stopEarly();
  });

  els.btnBackHome.addEventListener('click', () => {
    voiceCommands.stop();
    ambientMusic.stop(true);
    if (timerEngine) {
      timerEngine.destroy();
      timerEngine = null;
    }
    showView('home');
    renderHome();
  });

  els.btnSessionVoiceToggle.addEventListener('click', () => {
    voiceEngine.unlockAudio();
    const next = !appState.voiceEnabled;
    appState = updatePreference('voiceEnabled', next);
    syncVoiceConfig();
    if (!next) {
      voiceEngine.stopSpeech();
    } else {
      voiceEngine.speak('Guidage vocal réactivé.', { tone: 'ui', interrupt: true });
    }
  });

  const toggleMusicPreference = (announce = true) => {
    voiceEngine.unlockAudio();
    ambientMusic.unlock();
    const next = !(appState.musicEnabled !== false);
    appState = updatePreference('musicEnabled', next);
    syncVoiceConfig();
    if (next) {
      if (currentSession && timerEngine && timerEngine.state !== 'briefing' && timerEngine.state !== 'completed' && !timerEngine.paused) {
        ambientMusic.startForModule(currentSession.moduleId);
      }
      if (announce) voiceEngine.speak('Musique de fond activée.', { tone: 'ui', interrupt: true });
    } else {
      ambientMusic.stop();
      if (announce) voiceEngine.speak('Musique de fond coupée.', { tone: 'ui', interrupt: true });
    }
  };

  if (els.btnSessionMusicToggle) {
    els.btnSessionMusicToggle.addEventListener('click', () => toggleMusicPreference(true));
  }

  const openSavedOrDefaultPlaylist = () => {
    const saved = (appState.playlistUrl || '').trim();
    const targetUrl = /^https?:\/\//i.test(saved)
      ? saved
      : 'https://music.youtube.com/search?q=musique+libre+de+droit+sport+relaxation';
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  if (els.btnSessionPlaylist) {
    els.btnSessionPlaylist.addEventListener('click', () => {
      voiceEngine.unlockAudio();
      openSavedOrDefaultPlaylist();
    });
  }

  const toggleMicPreference = async (inSession = false) => {
    voiceEngine.unlockAudio();
    if (!voiceCommands.isSupported()) {
      appState = updatePreference('voiceCommandsEnabled', false);
      syncVoiceConfig();
      renderSettings();
      const msg = 'Le micro mains libres n’est pas pris en charge par ce navigateur. Utilisez les grands boutons tactiles.';
      announceSR(msg, true);
      voiceEngine.speak(msg, { tone: 'ui', interrupt: true });
      return;
    }
    const next = !appState.voiceCommandsEnabled;
    appState = updatePreference('voiceCommandsEnabled', next);
    let startedOk = true;
    if (next) {
      if (inSession) {
        startedOk = await startVoiceCommandsIfEnabled();
      } else {
        const granted = await voiceCommands.ensureMicPermission();
        if (!granted) {
          appState = updatePreference('voiceCommandsEnabled', false);
          startedOk = false;
        }
      }
    } else {
      voiceCommands.stop();
    }
    syncVoiceConfig();
    renderSettings();
    const msg = !startedOk
      ? 'Autorisation du micro refusée. Autorisez le microphone dans les réglages Chrome pour ce site.'
      : next
        ? 'Micro mains libres activé. Vous pouvez dire Pause, Poursuivre, Répéter, Suivant ou Terminer.'
        : 'Micro mains libres désactivé.';
    announceSR(msg, true);
    voiceEngine.speak(msg, { tone: 'ui', interrupt: true });
  };

  if (els.btnSessionMicToggle) {
    els.btnSessionMicToggle.addEventListener('click', () => toggleMicPreference(true));
  }

  // Bilan de ressenti post-séance
  els.feelingBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      voiceEngine.unlockAudio();
      voiceEngine.playUiConfirm();
      const key = btn.dataset.feeling;
      const meta = FEELING_META[key];
      if (!meta) return;

      appState = recordSessionFeeling(key);
      els.feelingBtns.forEach((b) => {
        const active = b.dataset.feeling === key;
        b.setAttribute('aria-pressed', String(active));
        b.classList.toggle('level-step-btn--active', active);
      });
      if (els.feelingFeedbackText) {
        els.feelingFeedbackText.textContent = meta.summary;
      }
      announceSR(`Ressenti enregistré : ${meta.label}. ${meta.summary}`, true);
      voiceEngine.speak(`Merci, c’est noté : ${meta.label}. ${meta.summary}`, { tone: 'calm', interrupt: true });
      renderHome();
    });
  });

  els.btnChainNextModule.addEventListener('click', () => {
    const nextMod = els.btnChainNextModule.dataset.nextModule;
    if (nextMod) openModuleSession(nextMod, { isRenewal: false });
  });

  els.btnCompleteHome.addEventListener('click', () => {
    showView('home');
    renderHome();
  });

  // 5. Réglages visuels photophobes, vocaux & historique
  els.btnOpenSettings.addEventListener('click', () => {
    renderSettings();
    showView('settings');
  });

  els.btnCloseSettings.addEventListener('click', () => {
    renderHome();
    showView('home');
  });

  const handleShareApp = async (triggerBtn, defaultLabel) => {
    voiceEngine.unlockAudio();
    voiceEngine.playUiConfirm();
    const shareUrl = 'https://thierrymarteau1973-afk.github.io/coach-sportif-IA/';
    const shareData = {
      title: 'Coach Sportif IA',
      text: 'Découvrez Coach Sportif IA : entraînement vocal complet (préparation mentale, Pilates, musculation, étirements), gratuit et installable sur téléphone.',
      url: shareUrl
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        announceSR('Lien Coach Sportif IA partagé.', true);
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      if (triggerBtn) {
        triggerBtn.textContent = 'Lien copié ✓';
        setTimeout(() => { triggerBtn.textContent = defaultLabel; }, 2500);
      }
      const msg = 'Lien de l’application copié ! Vous pouvez maintenant le coller sur WhatsApp ou par message.';
      announceSR(msg, true);
      voiceEngine.speak(msg, { tone: 'ui', interrupt: true });
    } catch {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${shareData.text} ${shareUrl}`)}`, '_blank', 'noopener,noreferrer');
    }
  };

  if (els.btnShareApp) {
    els.btnShareApp.addEventListener('click', () => handleShareApp(els.btnShareApp, 'Partager l’application (WhatsApp / SMS)'));
  }
  if (els.btnHomeShare) {
    els.btnHomeShare.addEventListener('click', () => handleShareApp(els.btnHomeShare, 'Partager l’application (WhatsApp / SMS)'));
  }

  els.settingsTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      voiceEngine.unlockAudio();
      voiceEngine.playUiConfirm();
      switchSettingsTab(btn.dataset.settingsTab);
    });
  });

  els.geminiVoiceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      voiceEngine.unlockAudio();
      voiceEngine.playUiConfirm();
      const voiceName = btn.dataset.geminiVoice || 'Aoede';
      appState = updatePreference('geminiVoiceName', voiceName);
      if (appState.geminiApiKey) {
        appState = updatePreference('voiceProvider', 'gemini');
      }
      syncVoiceConfig();
      renderSettings();
      if (appState.geminiApiKey) {
        voiceEngine.speak(
          `Bonjour ! Je suis ${voiceName}, votre nouvelle voix Gemini. Nous allons réussir une superbe séance ensemble.`,
          { tone: 'energetic', interrupt: true }
        );
      } else {
        const msg = `Voix Gemini ${voiceName} sélectionnée. Collez votre clé API gratuite Google AI Studio juste en dessous puis appuyez sur Activer ma voix Gemini.`;
        announceSR(msg, true);
        voiceEngine.speak(msg, { tone: 'ui', interrupt: true });
      }
    });
  });

  if (els.btnSaveGeminiVoice && els.geminiApiKeyInput) {
    els.btnSaveGeminiVoice.addEventListener('click', () => {
      voiceEngine.unlockAudio();
      const key = (els.geminiApiKeyInput.value || '').trim();
      appState = updatePreference('geminiApiKey', key);
      appState = updatePreference('voiceProvider', key ? 'gemini' : 'piper');
      syncVoiceConfig();
      renderSettings();
      if (key) {
        const vName = appState.geminiVoiceName || 'Aoede';
        announceSR(`Voix Gemini ${vName} activée.`, true);
        voiceEngine.speak(
          `Parfait ! Votre voix Gemini ${vName} est maintenant activée pour vous guider avec fluidité.`,
          { tone: 'energetic', interrupt: true }
        );
      } else {
        announceSR('Clé Gemini effacée. Retour sur la voix neurale gratuite Piper.', true);
        voiceEngine.speak('Clé Gemini effacée. Retour sur la voix neurale gratuite Piper.', { tone: 'ui', interrupt: true });
      }
    });
  }

  if (els.btnGetGeminiKey) {
    els.btnGetGeminiKey.addEventListener('click', () => {
      voiceEngine.unlockAudio();
      window.open('https://aistudio.google.com/apikey', '_blank', 'noopener,noreferrer');
    });
  }

  els.themeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      voiceEngine.unlockAudio();
      voiceEngine.playUiConfirm();
      const chosen = btn.dataset.themeChoice;
      appState = updatePreference('visualTheme', chosen);
      renderSettings();
      renderHome();
      const label = THEME_META[chosen]?.label || 'Ambre Photophobe';
      announceSR(`Confort visuel réglé sur ${label}.`, true);
      voiceEngine.speak(`Confort visuel réglé sur ${label}.`, { tone: 'ui', interrupt: true });
    });
  });

  if (els.piperVoiceSelect) {
    els.piperVoiceSelect.addEventListener('change', (e) => {
      voiceEngine.unlockAudio();
      appState = updatePreference('piperVoiceId', e.target.value);
      appState = updatePreference('voiceProvider', 'piper');
      syncVoiceConfig();
      renderSettings();
      voiceEngine.downloadPiperVoice(e.target.value).then((ok) => {
        updateVoiceStatusDisplay();
        if (ok) {
          voiceEngine.speak(
            'Bonjour ! Voici votre nouvelle voix neurale française. Respirez calmement, vos épaules sont détendues et votre posture est parfaitement alignée.',
            { tone: 'energetic', interrupt: true }
          );
        }
      });
    });
  }

  if (els.btnDownloadPiper) {
    els.btnDownloadPiper.addEventListener('click', async () => {
      voiceEngine.unlockAudio();
      appState = updatePreference('voiceProvider', 'piper');
      syncVoiceConfig();
      renderSettings();
      const voiceId = appState.piperVoiceId || 'fr_FR-siwis-medium';
      const ok = await voiceEngine.downloadPiperVoice(voiceId);
      updateVoiceStatusDisplay();
      if (ok) {
        voiceEngine.speak(
          'Votre voix neurale française est installée et prête hors ligne. Nous allons faire d’excellentes séances ensemble !',
          { tone: 'energetic', interrupt: true }
        );
      }
    });
  }

  els.voiceSelect.addEventListener('change', (e) => {
    voiceEngine.unlockAudio();
    appState = updatePreference('voiceURI', e.target.value);
    syncVoiceConfig();
    updateVoiceStatusDisplay();
    voiceEngine.speak(
      'Voici la voix française sélectionnée. Respirez calmement, vos épaules sont détendues et votre posture est parfaitement alignée.',
      { tone: 'energetic', interrupt: true }
    );
  });

  els.providerBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      voiceEngine.unlockAudio();
      voiceEngine.playUiConfirm();
      appState = updatePreference('voiceProvider', btn.dataset.provider);
      syncVoiceConfig();
      renderSettings();
    });
  });

  els.btnSaveAiVoice.addEventListener('click', () => {
    voiceEngine.unlockAudio();
    appState = updatePreference('aiVoiceKey', els.aiVoiceKeyInput.value.trim());
    appState = updatePreference('aiVoicePreset', els.aiVoicePresetInput.value.trim() || 'coral');
    syncVoiceConfig();
    renderSettings();
    announceSR('Paramètres Voix IA Studio enregistrés localement.', true);
    voiceEngine.speak(
      'Voix Studio enregistrée. En cas de perte de réseau, le coach basculera automatiquement sur votre voix locale.',
      { tone: 'energetic', interrupt: true }
    );
  });

  els.btnClearAiVoice.addEventListener('click', () => {
    appState = updatePreference('aiVoiceKey', '');
    appState = updatePreference('voiceProvider', 'piper');
    syncVoiceConfig();
    renderSettings();
    announceSR('Clé API effacée. Retour sur la voix neurale Piper.', true);
  });

  els.supportBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      voiceEngine.unlockAudio();
      voiceEngine.playUiConfirm();
      appState = updatePreference('supportPreference', btn.dataset.support);
      renderSettings();
      renderHome();
    });
  });

  els.btnPrefVoice.addEventListener('click', () => {
    voiceEngine.unlockAudio();
    appState = updatePreference('voiceEnabled', !appState.voiceEnabled);
    syncVoiceConfig();
    renderSettings();
    if (appState.voiceEnabled) {
      voiceEngine.speak('Voix du coach activée.', { tone: 'ui', interrupt: true });
    } else {
      voiceEngine.stopSpeech();
    }
  });

  els.btnPrefSound.addEventListener('click', () => {
    voiceEngine.unlockAudio();
    appState = updatePreference('soundEnabled', !appState.soundEnabled);
    syncVoiceConfig();
    renderSettings();
    if (appState.soundEnabled) voiceEngine.playStartWarn5s();
  });

  if (els.btnPrefMusic) {
    els.btnPrefMusic.addEventListener('click', () => {
      toggleMusicPreference(true);
      renderSettings();
    });
  }

  if (els.btnPrefMic) {
    els.btnPrefMic.addEventListener('click', () => toggleMicPreference(false));
  }

  if (els.btnSourceRoyaltyFree) {
    els.btnSourceRoyaltyFree.addEventListener('click', () => {
      voiceEngine.unlockAudio();
      ambientMusic.unlock();
      ambientMusic.clearCustomFiles();
      appState = updatePreference('musicEnabled', true);
      syncVoiceConfig();
      renderSettings();
      ambientMusic.preview('strength', 5000);
      announceSR('Musique libre de droits intégrée activée.', true);
    });
  }

  if (els.musicVolumeSlider) {
    els.musicVolumeSlider.addEventListener('input', (e) => {
      const vol = Math.max(0.15, Math.min(0.90, Number(e.target.value) / 100));
      appState = updatePreference('musicVolume', vol);
      ambientMusic.configure({ musicVolume: vol });
    });
  }

  if (els.btnTestMusic) {
    els.btnTestMusic.addEventListener('click', () => {
      voiceEngine.unlockAudio();
      ambientMusic.preview('strength', 6000);
      announceSR('Pré-écoute de la musique de fond pendant six secondes.', true);
    });
  }

  if (els.btnNextTrack) {
    els.btnNextTrack.addEventListener('click', () => {
      voiceEngine.unlockAudio();
      ambientMusic.unlock();
      const summary = ambientMusic.nextTrack();
      if (els.musicSourceSummary && summary) {
        els.musicSourceSummary.textContent = `${summary}. Le volume baisse automatiquement dès que le coach parle.`;
      }
      if (!ambientMusic.playing) {
        ambientMusic.preview(currentSession?.moduleId || 'strength', 6000);
      }
      announceSR(`Piste suivante : ${summary || ambientMusic.getSourceSummary()}.`, true);
    });
  }

  if (els.btnImportMusic && els.inputLocalMusic) {
    els.btnImportMusic.addEventListener('click', () => {
      voiceEngine.unlockAudio();
      ambientMusic.unlock();
      els.inputLocalMusic.click();
    });
    els.inputLocalMusic.addEventListener('change', (e) => {
      const count = ambientMusic.setCustomFiles(e.target.files);
      if (count > 0) {
        appState = updatePreference('musicEnabled', true);
        syncVoiceConfig();
        renderSettings();
        const msg = `${count} piste${count > 1 ? 's' : ''} audio importée${count > 1 ? 's' : ''} pour votre fond musical.`;
        announceSR(msg, true);
        voiceEngine.speak(msg, { tone: 'ui', interrupt: true });
      }
      els.inputLocalMusic.value = '';
    });
  }

  if (els.btnClearLocalMusic) {
    els.btnClearLocalMusic.addEventListener('click', () => {
      ambientMusic.clearCustomFiles();
      renderSettings();
      announceSR('Retour aux ambiances libres de droits intégrées.', true);
      voiceEngine.speak('Retour aux ambiances libres de droits intégrées.', { tone: 'ui', interrupt: true });
    });
  }

  els.platformBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      voiceEngine.unlockAudio();
      const url = btn.dataset.url;
      if (url) window.open(url, '_blank', 'noopener,noreferrer');
    });
  });

  if (els.btnSavePlaylistUrl && els.playlistUrlInput) {
    els.btnSavePlaylistUrl.addEventListener('click', () => {
      voiceEngine.unlockAudio();
      const raw = (els.playlistUrlInput.value || '').trim();
      if (raw && !/^https?:\/\//i.test(raw)) {
        announceSR('Veuillez coller une adresse web commençant par https://', true);
        voiceEngine.speak('Veuillez coller un lien complet commençant par https.', { tone: 'ui', interrupt: true });
        return;
      }
      appState = updatePreference('playlistUrl', raw);
      renderSettings();
      const msg = raw ? 'Lien de votre playlist enregistré localement.' : 'Lien de playlist effacé.';
      announceSR(msg, true);
      voiceEngine.speak(msg, { tone: 'ui', interrupt: true });
    });
  }

  if (els.btnOpenSavedPlaylist) {
    els.btnOpenSavedPlaylist.addEventListener('click', () => {
      voiceEngine.unlockAudio();
      openSavedOrDefaultPlaylist();
    });
  }

  els.speedBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      voiceEngine.unlockAudio();
      appState = updatePreference('speechSpeed', Number(btn.dataset.speed));
      syncVoiceConfig();
      renderSettings();
      voiceEngine.speak('Cadence respirée enregistrée.', { tone: 'energetic', interrupt: true });
    });
  });

  els.btnTestVoice.addEventListener('click', () => {
    voiceEngine.unlockAudio();
    voiceEngine.playStartWarn5s();
    voiceEngine.speak(
      'Bonjour, je suis votre Coach Sportif IA. Attention, début de l’exercice dans cinq secondes ! Ancrez solidement vos pieds au sol, abaissez les épaules, et respirez avec maîtrise.',
      { tone: 'energetic', interrupt: true }
    );
  });

  els.btnClearHistory.addEventListener('click', () => {
    appState = clearHistory();
    renderSettings();
    renderHome();
    announceSR('Historique local effacé.', true);
  });

  // 6. Raccourcis clavier d'accessibilité en séance
  window.addEventListener('keydown', (e) => {
    if (els.viewSession.hidden || !timerEngine) return;
    if (e.target && ['INPUT', 'TEXTAREA', 'BUTTON', 'SELECT'].includes(e.target.tagName)) return;

    if (e.code === 'Space') {
      e.preventDefault();
      timerEngine.togglePause();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      timerEngine.nextStep();
    } else if (e.key.toLowerCase() === 'r') {
      e.preventDefault();
      timerEngine.repeatInstructions();
    }
  });
}

// ==================== PWA : SERVICE WORKER & INSTALLATION ====================
function initPWA() {
  if ('serviceWorker' in navigator) {
    let swReloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (swReloading) return;
      swReloading = true;
      window.location.reload();
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        reg.update().catch(() => {});
      }).catch((err) => {
        console.warn('Service Worker non enregistré :', err);
      });
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    els.btnInstall.hidden = false;
  });

  els.btnInstall.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    try {
      await deferredInstallPrompt.userChoice;
    } catch {
      // Ignorer
    }
    deferredInstallPrompt = null;
    els.btnInstall.hidden = true;
  });

  window.addEventListener('appinstalled', () => {
    els.btnInstall.hidden = true;
    deferredInstallPrompt = null;
    announceSR('Coach Sportif IA installé sur votre écran d’accueil.', true);
  });
}

// ==================== DÉMARRAGE ====================
voiceEngine.onVoicesUpdated(populateVoiceSelect);
voiceEngine.onSpeakingChange((speaking) => {
  ambientMusic.setDucked(speaking);
});
voiceEngine.onPiperStatusChange((st) => {
  if (els.piperStatusText && st?.message) {
    els.piperStatusText.textContent = st.message;
  }
  if (els.btnDownloadPiper) {
    if (st.status === 'downloading') {
      els.btnDownloadPiper.disabled = true;
      els.btnDownloadPiper.textContent = `Téléchargement voix neurale… ${st.progress || 1} %`;
    } else if (st.status === 'ready') {
      els.btnDownloadPiper.disabled = false;
      els.btnDownloadPiper.textContent = '✓ Voix neurale française prête (hors ligne) — Tester';
    } else {
      els.btnDownloadPiper.disabled = false;
      els.btnDownloadPiper.textContent = 'Activer & télécharger la voix neurale (1 seul chargement)';
    }
  }
  updateVoiceStatusDisplay();
});
ambientMusic.onTrackChange((summary) => {
  if (els.musicSourceSummary && summary) {
    els.musicSourceSummary.textContent = `${summary}. Le volume baisse automatiquement dès que le coach parle.`;
  }
});
voiceEngine.enablePermanentWakeLock();
renderHome();
bindEvents();
initPWA();
