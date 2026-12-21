/**
 * Gestionnaire de persistance locale (localStorage) pour Coach Sportif IA.
 * Sauvegarde les préférences d'accessibilité, le mode Valide / Invalide,
 * le niveau sportif (Débutant / Moyen / Confirmé), l'équipement,
 * l'alternance Haut / Bas du corps et l'historique complet des séances.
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

const DEFAULT_STATE = {
  profileMode: 'invalide', // 'invalide' | 'valide'
  level: 0, // 0 = Débutant, 1 = Moyen, 2 = Confirmé
  supportPreference: 'both', // 'both' | 'chair' | 'bench'
  visualTheme: 'amber', // 'amber' (Photophobe Ambre) | 'fl41' (Filtre FL-41 Sépia-Rosé) | 'contrast' (Contraste Renforcé)
  voiceEnabled: true,
  soundEnabled: true,
  speechSpeed: 1.0, // multiplicateur utilisateur 0.85 à 1.15
  voiceURI: '', // '' = sélection automatique de la meilleure voix naturelle/neurale FR
  voiceProvider: 'system', // 'system' | 'openai' | 'elevenlabs'
  aiVoiceKey: '', // Clé personnelle locale uniquement (optionnelle, jamais transmise ailleurs qu'au fournisseur choisi)
  aiVoicePreset: 'coral', // Voix studio OpenAI par défaut (chaleureuse et expressive en français)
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
    exerciseIds: session.uniqueExerciseIds || []
  };

  state.history.unshift(entry);
  if (state.history.length > 60) {
    state.history = state.history.slice(0, 60);
  }

  // Alternance automatique Haut / Bas du corps pour la séance suivante
  if (session.moduleId === 'pilates' || session.moduleId === 'strength') {
    const current = session.dominance || state.nextDominance[session.moduleId] || 'upper';
    state.nextDominance[session.moduleId] = current === 'upper' ? 'lower' : 'upper';
  }

  // Mémorisation des exercices récents pour le renouvellement intelligent
  const recentBucket = state.recentExercises[session.moduleId] || [];
  const usedIds = session.moduleId === 'mental'
    ? [session.protocolId]
    : (session.uniqueExerciseIds || []);
  const merged = [...usedIds, ...recentBucket.filter((id) => !usedIds.includes(id))];
  state.recentExercises[session.moduleId] = merged.slice(0, 18);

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
  saveState(state);
  return state;
}
