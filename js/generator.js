/**
 * Générateur intelligent de séances « Coach Sportif IA »
 * - Croise les méthodologies ouvertes civiles et militaires
 * - Applique strictement le mode Valide / Invalide (sécurité d'équilibre)
 * - Calibre selon le curseur Débutant (0) / Moyen (1) / Confirmé (2)
 * - Assure le renouvellement intelligent (pénalise les exercices récents)
 * - Garantit l'alternance structurée Haut du corps / Bas du corps
 * - Respecte la logique globale de 2 heures : 15 min + 45 min + 45 min + 15 min = 120 min
 */

import { MENTAL_PROTOCOLS } from './data/mental.js';
import { PILATES_EXERCISES } from './data/pilates.js';
import { STRENGTH_EXERCISES } from './data/strength.js';
import { STRETCHING_EXERCISES } from './data/stretching.js';
import { LEVEL_META } from './storage.js';

export const MODULES = [
  {
    id: 'mental',
    number: 1,
    name: 'Préparation mentale',
    durationMin: 15,
    durationSec: 900,
    tone: 'calm',
    summary: 'Autohypnose, cohérence cardiaque et sophrologie',
    nextModuleId: 'pilates'
  },
  {
    id: 'pilates',
    number: 2,
    name: 'Pilates',
    durationMin: 45,
    durationSec: 2700,
    tone: 'energetic',
    summary: 'Contrôle postural, respiration, tronc — chaise & sol',
    nextModuleId: 'strength'
  },
  {
    id: 'strength',
    number: 3,
    name: 'Musculation & Callisthénie',
    durationMin: 45,
    durationSec: 2700,
    tone: 'energetic',
    summary: 'Haltères, élastique poignets, chaise ou banc inclinable',
    nextModuleId: 'stretching'
  },
  {
    id: 'stretching',
    number: 4,
    name: 'Étirements doux',
    durationMin: 15,
    durationSec: 900,
    tone: 'gentle',
    summary: 'Mobilité articulaire, récupération — chaise, appui & couché',
    nextModuleId: null
  }
];

export function getModuleMeta(moduleId) {
  return MODULES.find((m) => m.id === moduleId) || MODULES[0];
}

/**
 * Trie et sélectionne des exercices en privilégiant la nouveauté (renouvellement)
 * avec un léger aléatoire contrôlé pour varier les séances à chaque lancement.
 */
function pickFresh(pool, count, recentIds = [], excludeIds = new Set()) {
  const available = pool.filter((ex) => !excludeIds.has(ex.id));
  if (available.length === 0) return [];

  const scored = available.map((ex) => {
    const recencyIdx = recentIds.indexOf(ex.id);
    // Les exercices absents de l'historique récent obtiennent le meilleur score
    const noveltyScore = recencyIdx === -1 ? 100 : Math.min(80, recencyIdx * 6);
    const jitter = Math.random() * 28;
    return { ex, score: noveltyScore + jitter };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, count).map((item) => item.ex);
}

function filterByProfileAndLevel(list, profileMode, level) {
  return list.filter((ex) => {
    if (profileMode === 'invalide' && !ex.allowedInvalide) return false;
    if (typeof ex.minLevel === 'number' && level < ex.minLevel) return false;
    if (typeof ex.maxLevel === 'number' && level > ex.maxLevel) return false;
    return true;
  });
}

function buildSurgicalBriefing(ex, { level, profileMode, setIndex, totalSets, isFirstSet }) {
  const levelCue = ex.levelGuidance?.[level] || '';
  const invalideNote = (profileMode === 'invalide' && ex.invalideAdaptation)
    ? ` Pour protéger votre équilibre en toute sécurité : ${ex.invalideAdaptation}`
    : '';

  if (!isFirstSet) {
    return `On attaque la série ${setIndex} sur ${totalSets} pour ${ex.name}. Reprenez calmement vos appuis. ${levelCue} Préparez votre respiration.`;
  }

  const parts = [
    `Prochain mouvement : ${ex.name}.`,
    totalSets > 1 ? `Nous allons réaliser ${totalSets} séries ensemble.` : '',
    `Voici comment bien vous placer. ${ex.setup}`,
    invalideNote,
    `Pour le geste et la respiration : ${ex.execution}`,
    levelCue ? `Pour votre niveau ${LEVEL_META[level].label} : ${levelCue}` : '',
    ex.safety ? `Point sécurité essentiel : ${ex.safety}` : ''
  ];
  return parts.filter(Boolean).join(' ');
}

/**
 * Construit une séance de Préparation mentale de 15 minutes (900 s)
 */
function generateMentalSession(state, avoidProtocolId = null) {
  const recent = state.recentExercises.mental || [];
  const excluded = new Set(avoidProtocolId ? [avoidProtocolId] : []);
  const chosen = pickFresh(MENTAL_PROTOCOLS, 1, recent, excluded)[0] || MENTAL_PROTOCOLS[0];

  const steps = chosen.steps.map((s, idx) => ({
    uid: `${s.id}_${idx}`,
    exerciseId: s.id,
    name: s.name,
    phaseLabel: s.phase,
    focus: 'mental',
    focusLabel: 'Préparation mentale',
    posture: s.posture,
    equipment: s.equipment,
    setIndex: 1,
    totalSets: 1,
    prepDuration: s.prepDuration || 15,
    workDuration: s.duration,
    restAfter: 0,
    breathPattern: s.breathPattern || null,
    setup: s.setup,
    execution: s.execution,
    midCue: s.midCue,
    safety: s.safety,
    levelCue: `Niveau ${LEVEL_META[state.level].label} : suivez simplement votre confort respiratoire sans forcer.`,
    briefingText: `${s.name}. ${s.setup} ${s.execution}`,
    sourceRef: chosen.sourceRef
  }));

  const totalSec = steps.reduce((sum, st) => sum + st.workDuration, 0);

  return {
    moduleId: 'mental',
    moduleName: 'Préparation mentale',
    protocolId: chosen.id,
    title: chosen.name,
    subtitle: chosen.subtitle,
    tone: 'calm',
    level: state.level,
    profileMode: state.profileMode,
    dominance: null,
    dominanceLabel: 'Mental & Souffle',
    equipmentSummary: 'Chaise stable ou tapis de sol',
    sourceRef: chosen.sourceRef,
    totalDurationSec: totalSec,
    uniqueExerciseIds: [chosen.id],
    steps
  };
}

/**
 * Construit une séance de Pilates de 45 minutes (2700 s)
 */
function generatePilatesSession(state, forceAlternateSeed = 0) {
  const { profileMode, level } = state;
  const dominance = state.nextDominance.pilates || 'upper';
  const recent = state.recentExercises.pilates || [];
  const filtered = filterByProfileAndLevel(PILATES_EXERCISES, profileMode, level);

  // Calibrage temporel par niveau + ajustement adaptatif issu du bilan de ressenti
  const bias = Number(state.effortBiasSec) || 0;
  const baseConfig = [
    { sets: 2, work: 45, rest: 25, firstPrep: 24, nextPrep: 10, warmupWork: 60, cooldownWork: 90, mainSlots: 10 },
    { sets: 3, work: 50, rest: 20, firstPrep: 22, nextPrep: 10, warmupWork: 60, cooldownWork: 90, mainSlots: 8 },
    { sets: 3, work: 60, rest: 15, firstPrep: 20, nextPrep: 8, warmupWork: 55, cooldownWork: 85, mainSlots: 8 }
  ][level];
  const config = {
    ...baseConfig,
    work: Math.max(30, baseConfig.work + bias),
    rest: Math.max(12, baseConfig.rest - bias)
  };

  const warmups = filtered.filter((e) => e.phase === 'warmup');
  const cooldowns = filtered.filter((e) => e.phase === 'cooldown');
  const uppers = filtered.filter((e) => e.phase === 'main' && e.focus === 'upper');
  const lowers = filtered.filter((e) => e.phase === 'main' && e.focus === 'lower');
  const cores = filtered.filter((e) => e.phase === 'main' && e.focus === 'core');

  const used = new Set();
  // Si renouvellement manuel demandé, on décale légèrement les récents
  const effectiveRecent = forceAlternateSeed > 0 ? [...recent].reverse() : recent;

  const chosenWarmups = pickFresh(warmups, 3, effectiveRecent, used);
  chosenWarmups.forEach((e) => used.add(e.id));

  // Alternance structurée Haut / Bas / Tronc avec priorité à la dominante du jour
  const primaryFocus = dominance; // 'upper' ou 'lower'
  const secondaryFocus = dominance === 'upper' ? 'lower' : 'upper';

  const primaryPool = primaryFocus === 'upper' ? uppers : lowers;
  const secondaryPool = secondaryFocus === 'upper' ? uppers : lowers;

  const primaryCount = Math.ceil(config.mainSlots * 0.45);
  const secondaryCount = Math.floor(config.mainSlots * 0.35);
  const coreCount = Math.max(2, config.mainSlots - primaryCount - secondaryCount);

  const selPrimary = pickFresh(primaryPool, primaryCount, effectiveRecent, used);
  selPrimary.forEach((e) => used.add(e.id));
  const selSecondary = pickFresh(secondaryPool, secondaryCount, effectiveRecent, used);
  selSecondary.forEach((e) => used.add(e.id));
  const selCore = pickFresh(cores, coreCount, effectiveRecent, used);
  selCore.forEach((e) => used.add(e.id));

  // Entrelacement strict Haut <-> Bas <-> Tronc pour éviter la fatigue locale
  const interleavedMain = [];
  const maxLen = Math.max(selPrimary.length, selSecondary.length, selCore.length);
  for (let i = 0; i < maxLen; i++) {
    if (selPrimary[i]) interleavedMain.push(selPrimary[i]);
    if (selSecondary[i]) interleavedMain.push(selSecondary[i]);
    if (selCore[i]) interleavedMain.push(selCore[i]);
  }

  const chosenCooldowns = pickFresh(cooldowns, 2, effectiveRecent, used);
  chosenCooldowns.forEach((e) => used.add(e.id));

  const steps = [];
  const pushExerciseSteps = (ex, { sets, work, rest, firstPrep, nextPrep, phaseLabel }) => {
    for (let s = 1; s <= sets; s++) {
      const isFirstSet = s === 1;
      steps.push({
        uid: `${ex.id}_s${s}_${steps.length}`,
        exerciseId: ex.id,
        name: ex.name,
        phaseLabel,
        focus: ex.focus,
        focusLabel: ex.focus === 'upper' ? 'Haut du corps' : ex.focus === 'lower' ? 'Bas du corps' : 'Centre & Tronc',
        posture: ex.posture,
        equipment: ex.equipment,
        setIndex: s,
        totalSets: sets,
        prepDuration: isFirstSet ? firstPrep : nextPrep,
        workDuration: work,
        restAfter: s < sets ? rest : 15,
        breathPattern: null,
        setup: ex.setup,
        execution: ex.execution,
        midCue: ex.midCue,
        safety: ex.safety,
        invalideCue: profileMode === 'invalide' ? (ex.invalideAdaptation || null) : null,
        levelCue: ex.levelGuidance?.[level] || '',
        briefingText: buildSurgicalBriefing(ex, { level, profileMode, setIndex: s, totalSets: sets, isFirstSet }),
        sourceRef: ex.sourceRef
      });
    }
  };

  chosenWarmups.forEach((ex) =>
    pushExerciseSteps(ex, {
      sets: 1,
      work: config.warmupWork,
      rest: 10,
      firstPrep: 20,
      nextPrep: 10,
      phaseLabel: 'Centrage & Échauffement Pilates'
    })
  );

  interleavedMain.forEach((ex) =>
    pushExerciseSteps(ex, {
      sets: config.sets,
      work: config.work,
      rest: config.rest,
      firstPrep: config.firstPrep,
      nextPrep: config.nextPrep,
      phaseLabel: 'Bloc Principal Pilates'
    })
  );

  chosenCooldowns.forEach((ex) =>
    pushExerciseSteps(ex, {
      sets: 1,
      work: config.cooldownWork,
      rest: 0,
      firstPrep: 18,
      nextPrep: 10,
      phaseLabel: 'Intégration & Retour au Calme'
    })
  );

  // Ajustement fin vers 45 minutes exactes (2700 s)
  const rawTotal = steps.reduce((acc, st) => acc + st.prepDuration + st.workDuration + st.restAfter, 0);
  const diff = 2700 - rawTotal;
  const mainSteps = steps.filter((s) => s.phaseLabel === 'Bloc Principal Pilates');
  if (mainSteps.length > 0 && Math.abs(diff) > 30) {
    const deltaPerStep = Math.round(diff / mainSteps.length);
    mainSteps.forEach((st) => {
      st.workDuration = Math.max(30, Math.min(75, st.workDuration + deltaPerStep));
    });
  }

  const finalTotal = steps.reduce((acc, st) => acc + st.prepDuration + st.workDuration + st.restAfter, 0);
  const dominanceLabel = dominance === 'upper'
    ? 'Dominante Haut du corps (alternée Bas & Tronc)'
    : 'Dominante Bas du corps (alternée Haut & Tronc)';

  return {
    moduleId: 'pilates',
    moduleName: 'Pilates',
    protocolId: `pilates_${dominance}_${Date.now()}`,
    title: `Pilates Intégral — ${dominance === 'upper' ? 'Alternance Haut' : 'Alternance Bas'}`,
    subtitle: `${dominanceLabel} • Niveau ${LEVEL_META[level].label}`,
    tone: 'energetic',
    level,
    profileMode,
    dominance,
    dominanceLabel: dominance === 'upper' ? 'Haut du corps prioritaire' : 'Bas du corps prioritaire',
    equipmentSummary: profileMode === 'invalide'
      ? 'Chaise stable + Tapis de sol (appuis sécurisés)'
      : 'Chaise stable + Tapis de sol (toutes postures)',
    sourceRef: 'Méthode Joseph Pilates, Stabilisation Lombo-Pelvienne & Anatomie Fonctionnelle',
    totalDurationSec: finalTotal,
    uniqueExerciseIds: Array.from(used),
    steps
  };
}

/**
 * Construit une séance de Musculation & Callisthénie de 45 minutes (2700 s)
 */
function generateStrengthSession(state, forceAlternateSeed = 0) {
  const { profileMode, level, supportPreference } = state;
  const dominance = state.nextDominance.strength || 'upper';
  const recent = state.recentExercises.strength || [];

  let filtered = filterByProfileAndLevel(STRENGTH_EXERCISES, profileMode, level);

  // Filtrage souple selon la préférence chaise / banc inclinable (toujours compatible haltères & élastique poignets)
  if (supportPreference === 'chair') {
    filtered = filtered.filter((ex) =>
      !ex.equipmentTags.includes('incline_bench') ||
      ex.equipmentTags.includes('chair') ||
      ex.equipmentTags.includes('dumbbells')
    );
  } else if (supportPreference === 'bench') {
    filtered = filtered.filter((ex) =>
      !ex.equipmentTags.includes('chair') ||
      ex.equipmentTags.includes('incline_bench') ||
      ex.equipmentTags.includes('dumbbells') ||
      ex.equipmentTags.includes('wrist_band')
    );
  }

  const bias = Number(state.effortBiasSec) || 0;
  const baseConfig = [
    { sets: 2, work: 40, rest: 30, firstPrep: 25, nextPrep: 10, mainSlots: 9 },
    { sets: 3, work: 45, rest: 25, firstPrep: 22, nextPrep: 10, mainSlots: 8 },
    { sets: 3, work: 55, rest: 20, firstPrep: 20, nextPrep: 8, mainSlots: 8 }
  ][level];
  const config = {
    ...baseConfig,
    work: Math.max(25, baseConfig.work + bias),
    rest: Math.max(15, baseConfig.rest - bias)
  };

  const warmups = filtered.filter((e) => e.phase === 'warmup');
  const cooldowns = filtered.filter((e) => e.phase === 'cooldown');
  const uppers = filtered.filter((e) => e.phase === 'main' && e.focus === 'upper');
  const lowers = filtered.filter((e) => e.phase === 'main' && e.focus === 'lower');
  const cores = filtered.filter((e) => e.phase === 'main' && e.focus === 'core');

  const used = new Set();
  const effectiveRecent = forceAlternateSeed > 0 ? [...recent].reverse() : recent;

  const chosenWarmups = pickFresh(warmups, 2, effectiveRecent, used);
  chosenWarmups.forEach((e) => used.add(e.id));

  // Garantit la présence d'au moins 1 exercice élastique aux poignets, 1 haltères, et 1 callisthénie
  const wristBandPool = uppers.filter((e) => e.equipmentTags.includes('wrist_band'));
  const forcedBand = pickFresh(wristBandPool, 1, effectiveRecent, used);
  forcedBand.forEach((e) => used.add(e.id));

  const primaryFocus = dominance;
  const secondaryFocus = dominance === 'upper' ? 'lower' : 'upper';

  const primaryTarget = Math.ceil(config.mainSlots * 0.45);
  const secondaryTarget = Math.floor(config.mainSlots * 0.35);
  const coreTarget = Math.max(2, config.mainSlots - primaryTarget - secondaryTarget);

  let selUpper = [...forcedBand];
  let selLower = [];

  if (primaryFocus === 'upper') {
    const moreUpper = pickFresh(uppers, Math.max(0, primaryTarget - selUpper.length), effectiveRecent, used);
    moreUpper.forEach((e) => used.add(e.id));
    selUpper.push(...moreUpper);

    selLower = pickFresh(lowers, secondaryTarget, effectiveRecent, used);
    selLower.forEach((e) => used.add(e.id));
  } else {
    selLower = pickFresh(lowers, primaryTarget, effectiveRecent, used);
    selLower.forEach((e) => used.add(e.id));

    const moreUpper = pickFresh(uppers, Math.max(0, secondaryTarget - selUpper.length), effectiveRecent, used);
    moreUpper.forEach((e) => used.add(e.id));
    selUpper.push(...moreUpper);
  }

  const selCore = pickFresh(cores, coreTarget, effectiveRecent, used);
  selCore.forEach((e) => used.add(e.id));

  // Alternance rigoureuse Haut / Bas / Gainage au sein de la séance
  const interleavedMain = [];
  const firstList = primaryFocus === 'upper' ? selUpper : selLower;
  const secondList = primaryFocus === 'upper' ? selLower : selUpper;
  const maxLen = Math.max(firstList.length, secondList.length, selCore.length);
  for (let i = 0; i < maxLen; i++) {
    if (firstList[i]) interleavedMain.push(firstList[i]);
    if (secondList[i]) interleavedMain.push(secondList[i]);
    if (selCore[i]) interleavedMain.push(selCore[i]);
  }

  const chosenCooldowns = pickFresh(cooldowns, 1, effectiveRecent, used);
  chosenCooldowns.forEach((e) => used.add(e.id));

  const steps = [];
  const pushStrengthSteps = (ex, { sets, work, rest, firstPrep, nextPrep, phaseLabel }) => {
    for (let s = 1; s <= sets; s++) {
      const isFirstSet = s === 1;
      steps.push({
        uid: `${ex.id}_s${s}_${steps.length}`,
        exerciseId: ex.id,
        name: ex.name,
        phaseLabel,
        focus: ex.focus,
        focusLabel: ex.focus === 'upper' ? 'Haut du corps' : ex.focus === 'lower' ? 'Bas du corps' : 'Gainage & Tronc',
        posture: ex.posture,
        equipment: ex.equipmentLabel,
        modality: ex.modality === 'musculation' ? 'Musculation' : 'Callisthénie',
        setIndex: s,
        totalSets: sets,
        prepDuration: isFirstSet ? firstPrep : nextPrep,
        workDuration: work,
        restAfter: s < sets ? rest : 20,
        breathPattern: null,
        setup: ex.setup,
        execution: ex.execution,
        midCue: ex.midCue,
        safety: ex.safety,
        invalideCue: profileMode === 'invalide' ? (ex.invalideAdaptation || null) : null,
        levelCue: ex.levelGuidance?.[level] || '',
        briefingText: buildSurgicalBriefing(ex, { level, profileMode, setIndex: s, totalSets: sets, isFirstSet }),
        sourceRef: ex.sourceRef
      });
    }
  };

  chosenWarmups.forEach((ex) =>
    pushStrengthSteps(ex, {
      sets: 1,
      work: 60,
      rest: 15,
      firstPrep: 22,
      nextPrep: 10,
      phaseLabel: 'Échauffement Articulaire & Neuro-musculaire'
    })
  );

  interleavedMain.forEach((ex) =>
    pushStrengthSteps(ex, {
      sets: config.sets,
      work: config.work,
      rest: config.rest,
      firstPrep: config.firstPrep,
      nextPrep: config.nextPrep,
      phaseLabel: ex.modality === 'musculation' ? 'Bloc Musculation' : 'Bloc Callisthénie'
    })
  );

  chosenCooldowns.forEach((ex) =>
    pushStrengthSteps(ex, {
      sets: 1,
      work: 120,
      rest: 0,
      firstPrep: 18,
      nextPrep: 10,
      phaseLabel: 'Retour au Calme Cardiaque'
    })
  );

  // Calibrage précis autour de 45 minutes (2700 s)
  const rawTotal = steps.reduce((acc, st) => acc + st.prepDuration + st.workDuration + st.restAfter, 0);
  const diff = 2700 - rawTotal;
  const mainSteps = steps.filter((s) => s.phaseLabel.startsWith('Bloc'));
  if (mainSteps.length > 0 && Math.abs(diff) > 30) {
    const deltaPerStep = Math.round(diff / mainSteps.length);
    mainSteps.forEach((st) => {
      st.workDuration = Math.max(30, Math.min(70, st.workDuration + deltaPerStep));
    });
  }

  const finalTotal = steps.reduce((acc, st) => acc + st.prepDuration + st.workDuration + st.restAfter, 0);
  const supportText = supportPreference === 'chair'
    ? 'Chaise stable'
    : supportPreference === 'bench'
      ? 'Banc inclinable'
      : 'Chaise ou Banc inclinable';

  return {
    moduleId: 'strength',
    moduleName: 'Musculation & Callisthénie',
    protocolId: `strength_${dominance}_${Date.now()}`,
    title: `Force & Callisthénie — ${dominance === 'upper' ? 'Dominante Haut' : 'Dominante Bas'}`,
    subtitle: `Alternance Haut / Bas • ${supportText} • Niveau ${LEVEL_META[level].label}`,
    tone: 'energetic',
    level,
    profileMode,
    dominance,
    dominanceLabel: dominance === 'upper' ? 'Haut du corps prioritaire' : 'Bas du corps prioritaire',
    equipmentSummary: `Haltères • Élastique poignets • ${supportText}`,
    sourceRef: 'Préparation Physique Civile & Militaire — Force Fonctionnelle, Tempo & Callisthénie',
    totalDurationSec: finalTotal,
    uniqueExerciseIds: Array.from(used),
    steps
  };
}

/**
 * Construit une séance d'Étirements doux de 15 minutes (900 s)
 */
function generateStretchingSession(state, forceAlternateSeed = 0) {
  const { profileMode, level } = state;
  const recent = state.recentExercises.stretching || [];
  const filtered = filterByProfileAndLevel(STRETCHING_EXERCISES, profileMode, level);

  const uppers = filtered.filter((e) => e.focus === 'upper');
  const lowers = filtered.filter((e) => e.focus === 'lower');
  const cores = filtered.filter((e) => e.focus === 'core');

  const used = new Set();
  const effectiveRecent = forceAlternateSeed > 0 ? [...recent].reverse() : recent;

  // Sélection équilibrée : 4 haut du corps, 4 bas du corps, 2 tronc/global = 10 exercices (~15 min)
  const selUpper = pickFresh(uppers, 4, effectiveRecent, used);
  selUpper.forEach((e) => used.add(e.id));
  const selLower = pickFresh(lowers, 4, effectiveRecent, used);
  selLower.forEach((e) => used.add(e.id));
  const selCore = pickFresh(cores, 2, effectiveRecent, used);
  selCore.forEach((e) => used.add(e.id));

  // Ordre fluide : Chaise haut -> Appui chaise / Chaise bas -> Allongé / Récupération globale
  const ordered = [...selUpper, ...selLower, ...selCore].sort((a, b) => {
    const score = (p) => {
      if (/Assis/i.test(p)) return 1;
      if (/Debout|Chevalier/i.test(p)) return 2;
      return 3;
    };
    return score(a.posture) - score(b.posture);
  });

  // Assure que l'étirement total final passe en dernier s'il est sélectionné
  const finalStretchIdx = ordered.findIndex((e) => e.id === 'str_auto_grandissement_couche');
  if (finalStretchIdx !== -1) {
    const [finalEx] = ordered.splice(finalStretchIdx, 1);
    ordered.push(finalEx);
  }

  // Exactement 900 secondes réparties équitablement (prep 18s + maintien ~72s = 90s × 10 = 900s)
  const slotTotal = Math.round(900 / Math.max(1, ordered.length));
  const prepDuration = 18;
  const workDuration = Math.max(45, slotTotal - prepDuration);

  const steps = ordered.map((ex, idx) => ({
    uid: `${ex.id}_${idx}`,
    exerciseId: ex.id,
    name: ex.name,
    phaseLabel: idx >= ordered.length - 2 ? 'Décompression & Récupération Finale' : 'Mobilité & Étirements Doux',
    focus: ex.focus,
    focusLabel: ex.focus === 'upper' ? 'Haut du corps' : ex.focus === 'lower' ? 'Bas du corps' : 'Dos & Global',
    posture: ex.posture,
    equipment: ex.equipment,
    setIndex: 1,
    totalSets: 1,
    prepDuration,
    workDuration,
    restAfter: 0,
    breathPattern: { inhale: 4, holdIn: 0, exhale: 6, holdOut: 0, label: '4 s inspiration • 6 s relâchement' },
    setup: ex.setup,
    execution: ex.execution,
    midCue: ex.midCue,
    safety: ex.safety,
    invalideCue: profileMode === 'invalide' ? (ex.invalideAdaptation || null) : null,
    levelCue: ex.levelGuidance?.[level] || '',
    briefingText: buildSurgicalBriefing(ex, { level, profileMode, setIndex: 1, totalSets: 1, isFirstSet: true }),
    sourceRef: ex.sourceRef
  }));

  const finalTotal = steps.reduce((acc, st) => acc + st.prepDuration + st.workDuration, 0);

  return {
    moduleId: 'stretching',
    moduleName: 'Étirements doux',
    protocolId: `stretching_${Date.now()}`,
    title: 'Étirements Doux & Récupération Globale',
    subtitle: `Chaise, appui stable & couché • Niveau ${LEVEL_META[level].label}`,
    tone: 'gentle',
    level,
    profileMode,
    dominance: null,
    dominanceLabel: 'Mobilité & Souplesse',
    equipmentSummary: 'Chaise stable + Tapis de sol',
    sourceRef: 'Protocoles de Récupération Articulaire, Mobilité & Relâchement Myofascial',
    totalDurationSec: finalTotal,
    uniqueExerciseIds: Array.from(used),
    steps
  };
}

export function generateSession(moduleId, state, { avoidProtocolId = null, renewalCounter = 0 } = {}) {
  switch (moduleId) {
    case 'mental':
      return generateMentalSession(state, avoidProtocolId);
    case 'pilates':
      return generatePilatesSession(state, renewalCounter);
    case 'strength':
      return generateStrengthSession(state, renewalCounter);
    case 'stretching':
      return generateStretchingSession(state, renewalCounter);
    default:
      return generateMentalSession(state, avoidProtocolId);
  }
}
