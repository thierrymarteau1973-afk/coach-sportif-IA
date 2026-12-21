/**
 * Gestionnaire de persistance locale (localStorage) pour Coach Sportif IA.
 * Sauvegarde : profil Valide / Invalide, niveau sportif, confort photophobe,
 * préférences vocales & commandes mains libres, calibrage adaptatif par ressenti,
 * alternance Haut / Bas du corps et historique complet des séances.
 */

const STORAGE_KEY = 'coach_sportif_ia_state_v1';

export const LEVEL_META = [
  {
    index: 0,
    key: 'debutant',
    label: 'Débutant',
    shortDesc: 'Amplitudes douces, appuis sécurisés, temps d’effort progressifs et récupérations généreuses.',
    effortRatio: 'Effort 35 s • Récupération 25 s',
    setsPerExercise: 2
  },
  {
    index: 1,
    key: 'moyen',
    label: 'Moyen',
    shortDesc: 'Intensité équilibrée, tempo contrôlé, charges modérées et enchaînement fluide.',
    effortRatio: 'Effort 45 s • Récupération 20 s',
    setsPerExercise: 3
  },
  {
    index: 2,
    key: 'confirme',
    label: 'Confirmé',
    shortDesc: 'Haute exigence posturale, temps sous tension prolongé, pauses isométriques et rythme athlétique.',
    effortRatio: 'Effort 55 s • Récupération 15 s',
    setsPerExercise: 3
  }
];

export const FEELING_META = {
  easy: {
    key: 'easy',
    label: 'Trop facile',
    summary: 'Prochaine séance légèrement intensifiée (+5 s d’effort) pour progresser.'
  },
  good: {
    key: 'good',
    label: 'Juste bien',
    summary: 'Calibration idéale maintenue pour la prochaine séance.'
  },
  hard: {
    key: 'hard',
    label: 'Trop difficile',
    summary: 'Protection anti-blessure activée : prochaine séance allégée (-5 s d’effort, +5 s de récupération).'
  }
};

const DEFAULT_STATE = {
  profileMode: 'invalide',
  level: 0,
  supportPreference: 'both',
  visualTheme: 'amber',
  voiceEnabled: true,
  soundEnabled: true,
  musicEnabled: true,
  musicVolume: 0.50,
  playlistUrl: '',
  voiceCommandsEnabled: false,
  speechSpeed: 1.0,
  voiceURI: '',
  voiceProvider: 'piper',
  piperVoiceId: 'fr_FR-siwis-medium',
  geminiApiKey: '',
  geminiVoiceName: 'Aoede',
  aiVoiceKey: '',
  aiVoicePreset: 'coral',
  effortBiasSec: 0, // -5 (allégé anti-blessure), 0 (normal), +5 (progressif)
  lastFeeling: null,
  nextDominance: {
    pilates: 'upper',
    strength: 'upper'
  },
  recentExercises: {
    mental: [],
    pilates: [],
    strength: [],
    stretching: []
  },
  history: []
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      nextDominance: {
        ...DEFAULT_STATE.nextDominance,
        ...(parsed.nextDominance || {})
      },
      recentExercises: {
        ...DEFAULT_STATE.recentExercises,
        ...(parsed.recentExercises || {})
      },
      history: Array.isArray(parsed.history) ? parsed.history : []
    };
  } catch (err) {
    console.warn('Erreur lecture localStorage, utilisation des valeurs par défaut.', err);
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Impossible de sauvegarder localStorage.', err);
  }
}

export function updatePreference(key, value) {
  const state = loadState();
  state[key] = value;
  saveState(state);
  return state;
}

export function recordCompletedSession(session, actualDurationSec) {
  const state = loadState();

  const entry = {
    id: `sess_${Date.now()}`,
    dateISO: new Date().toISOString(),
    moduleId: session.moduleId,
    moduleName: session.moduleName,
    protocolName: session.title,
    targetDurationSec: session.totalDurationSec,
    actualDurationSec: Math.max(10, Math.round(actualDurationSec)),
    level: session.level,
    levelLabel: LEVEL_META[session.level]?.label || 'Débutant',
    profileMode: session.profileMode,
    dominance: session.dominance || null,
    dominanceLabel: session.dominanceLabel || null,
    feeling: null,
    feelingLabel: null,
    exerciseIds: session.uniqueExerciseIds || []
  };

  state.history.unshift(entry);
  if (state.history.length > 60) {
    state.history = state.history.slice(0, 60);
  }

  if (session.moduleId === 'pilates' || session.moduleId === 'strength') {
    const current = session.dominance || state.nextDominance[session.moduleId] || 'upper';
    state.nextDominance[session.moduleId] = current === 'upper' ? 'lower' : 'upper';
  }

  const recentBucket = state.recentExercises[session.moduleId] || [];
  const usedIds = session.moduleId === 'mental'
    ? [session.protocolId]
    : (session.uniqueExerciseIds || []);
  const merged = [...usedIds, ...recentBucket.filter((id) => !usedIds.includes(id))];
  state.recentExercises[session.moduleId] = merged.slice(0, 18);

  saveState(state);
  return state;
}

export function recordSessionFeeling(feelingKey) {
  const meta = FEELING_META[feelingKey];
  if (!meta) return loadState();
  const state = loadState();
  state.lastFeeling = feelingKey;

  if (feelingKey === 'hard') {
    state.effortBiasSec = -5;
  } else if (feelingKey === 'easy') {
    state.effortBiasSec = 5;
  } else {
    state.effortBiasSec = 0;
  }

  if (state.history.length > 0) {
    state.history[0].feeling = feelingKey;
    state.history[0].feelingLabel = meta.label;
  }

  saveState(state);
  return state;
}

export function getTodayProgress(state) {
  const today = new Date().toISOString().slice(0, 10);
  const todaySessions = (state.history || []).filter(
    (item) => (item.dateISO || '').slice(0, 10) === today
  );
  const totalSec = todaySessions.reduce((acc, s) => acc + (s.actualDurationSec || 0), 0);
  const completedModules = new Set(todaySessions.map((s) => s.moduleId));
  return {
    minutes: Math.round(totalSec / 60),
    sessionsCount: todaySessions.length,
    completedModules
  };
}

export function clearHistory() {
  const state = loadState();
  state.history = [];
  state.recentExercises = { mental: [], pilates: [], strength: [], stretching: [] };
  state.effortBiasSec = 0;
  state.lastFeeling = null;
  saveState(state);
  return state;
}
