/**
 * Bibliothèque Musculation & Callisthénie (Séances de 45 minutes)
 * Croisement des approches civiles (hypertrophie fonctionnelle, anatomie, tempo contrôlé)
 * et militaires (endurance de force, rigueur posturale, gainage strict, résilience).
 *
 * Matériel couvert :
 * - Musculation : Haltères
 * - Callisthénie : Chaise stable et/ou Banc de musculation à dossier inclinable (0°, 30°-45°, 80°)
 *
 * Sécurité équilibre :
 * - Mode Invalide : favorise couché, assis, banc/chaise ou debout sécurisé sans mise en péril de l’équilibre.
 * - Mode Valide : toutes postures autorisées sans restriction.
 */

export const STRENGTH_EXERCISES = [
  // ===== ÉCHAUFFEMENT ARTICULAIRE & NEURO-MUSCULAIRE =====
  {
    id: 'strg_w_activation_scapulaire_libre',
    name: 'Activation scapulaire et ouverture d’épaules (Poids du corps)',
    phase: 'warmup',
    focus: 'upper',
    modality: 'callisthenie',
    equipmentTags: ['chair', 'incline_bench'],
    equipmentLabel: 'Poids du corps • Assis sur chaise ou banc',
    posture: 'Assis sur chaise ou banc (dossier droit 80°)',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Préparation Articulaire Civile & Militaire — Coiffe des Rotateurs',
    setup: 'Asseyez-vous bien stable sur votre chaise ou sur votre banc dossier relevé à quatre-vingts degrés, pieds solidement ancrés à plat au sol écartés de la largeur du bassin. Fléchissez les coudes à quatre-vingt-dix degrés et collez-les contre vos côtes, avant-bras parallèles devant vous, paumes tournées vers le haut, poignets parfaitement alignés.',
    execution: 'Sur une expiration contrôlée de deux secondes, ouvrez lentement vos deux avant-bras vers l’extérieur en gardant les coudes strictement collés aux côtes et en serrant fortement vos omoplates vers l’arrière et vers le bas. Maintenez deux secondes en contraction active, puis revenez lentement devant vous sur deux secondes.',
    midCue: 'Coudes collés au buste ! Sentez l’arrière de vos épaules chauffer proprement. Cette activation protège vos épaules pour toute la séance.',
    safety: 'Ne haussez pas les épaules et ne cambrez pas le bas du dos ; privilégiez la précision articulaire.',
    levelGuidance: {
      0: 'Au poids du corps, 12 ouvertures lentes et fluides, tempo 2-1-2.',
      1: 'Au poids du corps, 15 répétitions propres avec contraction volontaire de deux secondes en ouverture.',
      2: 'Enchaînez ouverture en W puis élévation lente des bras en Y en maintenant les omoplates basses.'
    }
  },
  {
    id: 'strg_w_mobilisation_bas_chaise',
    name: 'Réveil musculaire bas du corps : assis-debout contrôlé devant chaise',
    phase: 'warmup',
    focus: 'lower',
    modality: 'callisthenie',
    equipmentTags: ['chair', 'incline_bench'],
    equipmentLabel: 'Chaise stable ou Banc plat',
    posture: 'Assis-debout sécurisé devant chaise ou banc',
    allowedInvalide: true,
    invalideAdaptation: 'Gardez la chaise ou le banc fermement calé juste derrière vos mollets, pieds bien écartés légèrement plus large que le bassin. Montez et descendez sans jamais perdre le repère tactile arrière.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Préparation Physique Fonctionnelle — Activation Quadriceps & Fessiers',
    setup: 'Asseyez-vous sur le bord avant de votre chaise stable ou de votre banc plat, pieds fermement posés à plat au sol, écartés légèrement plus large que les hanches, pointes de pieds très légèrement ouvertes vers l’extérieur. Dos parfaitement droit, poitrine fière, bras croisés sur le torse ou tendus devant vous pour équilibrer le buste.',
    execution: 'Penchez légèrement le buste droit vers l’avant pour amener le poids au-dessus de vos pieds. Sur une expiration tonique, poussez simultanément dans vos deux talons et toute la plante des pieds pour vous mettre debout en contractant les fessiers en haut. Puis sur une inspiration lente de trois secondes, poussez les hanches en arrière et redescendez vous asseoir doucement sans jamais vous laisser tomber.',
    midCue: 'Descente freinée sur trois secondes ! Vos genoux restent alignés dans l’axe des orteils, votre dos reste droit comme un piquet.',
    safety: 'Ne laissez jamais les genoux rentrer vers l’intérieur ; touchez l’assise avec contrôle avant chaque remontée.',
    levelGuidance: {
      0: 'Asseyez-vous complètement avec contrôle une seconde entre chaque répétition, tempo 3-1-2.',
      1: 'Effleurez simplement l’assise avec les fessiers puis remontez aussitôt avec fluidité.',
      2: 'Tempo 3-1-1 avec pause d’une seconde à deux centimètres au-dessus de l’assise avant de pousser.'
    }
  },

  // ===== HAUT DU CORPS — MUSCULATION (HALTÈRES) =====
  {
    id: 'strg_u_developpe_incline_halteres',
    name: 'Développé couché ou incliné aux haltères (Banc inclinable ou sol)',
    phase: 'main',
    focus: 'upper',
    modality: 'musculation',
    equipmentTags: ['dumbbells', 'incline_bench'],
    equipmentLabel: 'Haltères • Banc plat 0° ou incliné 30° (ou sol)',
    posture: 'Allongé sur banc incliné à 30° ou plat (ou au sol)',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Musculation Classique & Force Militaire — Poussée Horizontale / Inclinée',
    setup: 'Réglez si vous avez un banc le dossier en incliné à trente degrés (ou à plat zéro degré, ou installez-vous allongé sur le dos au sol). Pieds solidement ancrés à plat au sol écartés pour une base immobile, omoplates serrées et plaquées contre le banc, léger creux naturel des lombaires sans excès. Prenez un haltère dans chaque main en prise ferme, poignets droits, coudes ouverts à quarante-cinq degrés par rapport au buste — jamais alignés à quatre-vingt-dix degrés avec les épaules.',
    execution: 'Sur une expiration puissante de deux secondes, poussez les deux haltères vers le plafond en les rapprochant légèrement au sommet sans jamais les entrechoquer et sans verrouiller brutalement les coudes. Sur une inspiration contrôlée de trois secondes, redescendez les coudes lentement jusqu’à hauteur du buste (ou jusqu’au contact léger des coudes au sol) en gardant les avant-bras strictement verticaux.',
    midCue: 'Poussez fort en expirant, freinez la descente sur trois secondes ! Omoplates vissées au banc, poignets droits, contrôle parfait !',
    safety: 'Pour poser les haltères en fin de série, ramenez-les d’abord près de vos cuisses ou contre la poitrine avant de vous redresser ; ne les lâchez jamais bras écartés.',
    levelGuidance: {
      0: 'Charge légère à modérée, 3 séries équivalentes de 10-12 reps, tempo 3-0-2.',
      1: 'Charge moyenne maîtrisée, 12-15 reps contrôlées, pause d’une seconde en bas.',
      2: 'Charge exigeante, tempo militaire 3-1-1 avec contraction maximale des pectoraux en haut.'
    }
  },
  {
    id: 'strg_u_developpe_epaules_assis',
    name: 'Développé épaules assis aux haltères (Chaise ou Banc 80°)',
    phase: 'main',
    focus: 'upper',
    modality: 'musculation',
    equipmentTags: ['dumbbells', 'chair', 'incline_bench'],
    equipmentLabel: 'Haltères • Chaise stable ou Banc dossier à 80°',
    posture: 'Assis dos soutenu sur chaise ou banc relevé',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Force Fonctionnelle — Poussée Verticale Sécurisée',
    setup: 'Asseyez-vous bien calé contre le dossier de votre chaise stable ou de votre banc réglé à quatre-vingts degrés. Pieds écartés largeur d’épaules solidement plantés au sol, abdominaux gainés pour empêcher le bas du dos de se creuser. Montez les deux haltères à hauteur d’oreilles, coudes légèrement avancés de trente degrés devant le plan des épaules (plan scapulaire), paumes tournées vers l’avant ou face à face en prise neutre si vos épaules préfèrent.',
    execution: 'Sur une expiration dynamique de deux secondes, poussez les deux haltères verticalement au-dessus de vos épaules en gardant les coudes légèrement en avant et les côtes rentrées. Arrêtez-vous juste avant le verrouillage complet des coudes. Sur une inspiration lente de trois secondes, redescendez avec maîtrise jusqu’à hauteur des oreilles.',
    midCue: 'Serrez le ventre pendant la poussée ! Zéro cambrure lombaire, trajectoire propre et puissante vers le plafond !',
    safety: 'Préférez la prise neutre (paumes face à face) en cas de sensibilité d’épaule ; ne jetez jamais le dos en arrière.',
    levelGuidance: {
      0: 'Charge légère en prise neutre, 10 répétitions fluides sans fatigue excessive.',
      1: 'Charge modérée, 12 répétitions, tempo 3-0-2 avec gainage costal strict.',
      2: 'Charge soutenue ou rythme alterné un bras en maintien haut pendant que l’autre travaille.'
    }
  },
  {
    id: 'strg_u_rowing_appui_banc_chaise',
    name: 'Rowing haltère unilatéral en appui sur banc ou chaise',
    phase: 'main',
    focus: 'upper',
    modality: 'musculation',
    equipmentTags: ['dumbbells', 'chair', 'incline_bench'],
    equipmentLabel: '1 Haltère • Chaise stable ou Banc plat/incliné 30°',
    posture: 'Assis buste penché appui cuisse/banc ou debout appui ferme',
    allowedInvalide: true,
    invalideAdaptation: 'Exécutez cet exercice assis buste penché sur chaise (avant-bras libre posé fermement sur la cuisse) ou à plat ventre sur banc incliné à 30° (Chest-Supported Row) pour zéro risque d’équilibre.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Musculation Dorsale — Tirage Horizontal & Fixateurs d’Omoplates',
    setup: 'Option 1 (ultra-stable, idéale en mode Invalide) : allongez-vous à plat ventre sur le banc incliné à trente degrés, pieds bien calés au sol, un haltère dans chaque main bras tendus vers le sol. Option 2 (sur chaise) : assis au bord de la chaise, pieds bien écartés et stables, penchez le buste droit à quarante-cinq degrés en appuyant fermement l’avant-bras gauche sur la cuisse gauche, haltère dans la main droite. Dos parfaitement plat, nuque longue.',
    execution: 'Sur une expiration tonique, tirez le coude vers l’arrière et vers votre hanche (et non vers l’oreille) en serrant fortement l’omoplate vers la colonne vertébrale. Maintenez une seconde pleine en haut de tirage. Sur une inspiration contrôlée de trois secondes, redescendez l’haltère lentement en contrôlant l’étirement du grand dorsal. Si vous travaillez unilatéralement, changez de bras à mi-exercice.',
    midCue: 'Tirez par le coude vers la poche arrière de votre pantalon ! Sentez le milieu du dos se contracter puissamment. Pensez à changer de bras à mi-temps si vous êtes en unilatéral.',
    safety: 'Ne tournez jamais le buste pour tricher et gardez le bas du dos parfaitement neutre.',
    levelGuidance: {
      0: 'Allongé ventre sur banc incliné 30° ou assis sur chaise, charge légère, tempo 3-1-2.',
      1: 'Charge modérée avec pause isométrique nette d’une seconde omoplate serrée.',
      2: 'Charge lourde maîtrisée, tempo 3-2-1 avec deux secondes de contraction maximale en haut.'
    }
  },
  {
    id: 'strg_u_oiseau_arriere_epaules_halteres',
    name: 'Oiseau buste penché aux haltères légers (Arrière d’épaules & posture)',
    phase: 'main',
    focus: 'upper',
    modality: 'musculation',
    equipmentTags: ['dumbbells', 'chair', 'incline_bench'],
    equipmentLabel: 'Haltères légers • Assis sur chaise ou allongé ventre sur banc 30°',
    posture: 'Assis buste penché sur chaise ou appui poitrine sur banc incliné',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Préparation Posturale & Force Scapulaire — Chaîne Postérieure Supérieure',
    setup: 'Installez-vous assis au bord avant de votre chaise, pieds solidement ancrés au sol, et penchez le buste parfaitement droit vers vos cuisses (ou allongez-vous à plat ventre sur votre banc incliné à trente degrés). Prenez deux haltères légers, bras pendants vers le sol, paumes face à face, coudes très légèrement fléchis.',
    execution: 'Sur une expiration ferme, ouvrez les deux bras en croix sur les côtés jusqu’à hauteur des épaules en serrant les omoplates l’une vers l’autre sans jamais hausser les trapèzes. Maintenez une seconde pleine en haut, puis freinez la descente sur trois secondes en inspirant.',
    midCue: 'Zéro élan du dos ! Ouvrez proprement par les coudes et serrez entre les omoplates pour blinder votre posture !',
    safety: 'Choisissez des haltères légers pour garder la nuque longue et le bas du dos parfaitement neutre.',
    levelGuidance: {
      0: 'Haltères très légers ou poids des bras seuls, amplitude fluide et contrôlée.',
      1: 'Haltères légers, pause isométrique nette d’une seconde en haut de chaque répétition.',
      2: 'Appui poitrine sur banc incliné à 30°, tempo lent 3-2-1 avec deux secondes de maintien.'
    }
  },
  {
    id: 'strg_u_ecartes_pectoraux_halteres',
    name: 'Écartés contrôlés aux haltères (Banc ou Sol)',
    phase: 'main',
    focus: 'upper',
    modality: 'musculation',
    equipmentTags: ['dumbbells', 'incline_bench'],
    equipmentLabel: 'Haltères • Banc plat/incliné 30° ou Allongé sur tapis au sol',
    posture: 'Allongé sur le dos (banc ou sol)',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Anatomie Fonctionnelle — Ouverture Thoracique & Pectoraux',
    setup: 'Allongez-vous sur le dos sur votre banc plat ou incliné à trente degrés (ou au sol sur votre tapis), pieds à plat solidement ancrés, omoplates serrées et basses. Tendez les deux bras au-dessus de la poitrine, un haltère dans chaque main, paumes tournées face à face, coudes légèrement fléchis et verrouillés à vingt degrés.',
    execution: 'Sur une inspiration lente de trois secondes, ouvrez les bras en grand arc de cercle sur les côtés comme pour enlacer un gros tronc d’arbre, en gardant l’angle des coudes fixe jusqu’à sentir un étirement propre et confortable des pectoraux (au sol, les coudes effleurent doucement le tapis). Sur une expiration contrôlée, ramenez les haltères au-dessus de la poitrine sans les entrechoquer.',
    midCue: 'Coudes légèrement fléchis et angle fixe du début à la fin ! Sentez vos pectoraux s’ouvrir et se contracter avec maîtrise !',
    safety: 'Ne descendez jamais les coudes plus bas que le plan du dos pour protéger l’avant de l’épaule.',
    levelGuidance: {
      0: 'Exécution au sol (amplitude sécurisée par le tapis), haltères légers, tempo 3-0-2.',
      1: 'Sur banc plat ou incliné à 30°, charge modérée, contrôle complet.',
      2: 'Tempo lent 4-1-2 avec pause d’une seconde en ouverture contrôlée.'
    }
  },
  {
    id: 'strg_u_curl_biceps_halteres',
    name: 'Curl biceps supination & marteau aux haltères',
    phase: 'main',
    focus: 'upper',
    modality: 'musculation',
    equipmentTags: ['dumbbells', 'chair', 'incline_bench'],
    equipmentLabel: 'Haltères • Assis sur chaise ou Banc incliné 60-80°',
    posture: 'Assis sur chaise ou banc relevé (ou debout pieds larges stables)',
    allowedInvalide: true,
    invalideAdaptation: 'Exécutez assis sur votre chaise ou votre banc dossier à 75°-80°, pieds bien à plat au sol, zéro balancement du buste.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Musculation Analytique — Fléchisseurs du Coude & Avant-Bras',
    setup: 'Installez-vous assis bien droit sur votre chaise ou banc incliné à soixante-dix degrés, pieds solidement posés au sol, un haltère dans chaque main, bras allongés le long du corps. Collez les coudes proches de vos côtes, épaules tirées en arrière et vers le bas, poignets parfaitement rigides.',
    execution: 'Sur une expiration de deux secondes, fléchissez les coudes pour monter les haltères vers vos épaules en tournant les paumes vers vous, sans jamais avancer les coudes ni basculer le buste en arrière. Contractez fermement les biceps une seconde en haut. Sur une inspiration contrôlée de trois secondes, freinez la descente jusqu’à l’allongement quasi complet des bras.',
    midCue: 'Aucun élan du dos ! Coudes vissés près des côtes, freinage lent sur trois secondes à la descente. Superbe rigueur !',
    safety: 'Ne cassez pas les poignets vers l’arrière ; gardez la nuque détendue.',
    levelGuidance: {
      0: 'Charge légère en prise marteau (paumes face à face), rythme alterné bras droit puis bras gauche.',
      1: 'Montée simultanée des deux bras en supination, tempo 3-1-2.',
      2: 'Sur banc incliné à 60° (étirement maximal du biceps), tempo lent 4-1-2.'
    }
  },
  {
    id: 'strg_u_elevations_laterales_assis',
    name: 'Élévations latérales contrôlées aux haltères assis',
    phase: 'main',
    focus: 'upper',
    modality: 'musculation',
    equipmentTags: ['dumbbells', 'chair'],
    equipmentLabel: 'Haltères légers • Assis sur chaise ou banc',
    posture: 'Assis sur chaise ou banc',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Anatomie Fonctionnelle — Deltoïde Moyen dans le Plan Scapulaire',
    setup: 'Asseyez-vous au bord avant de votre chaise ou banc, pieds solidement ancrés au sol, colonne longue et ventre engagé. Prenez des haltères légers, bras le long du corps, coudes très légèrement fléchis à quinze degrés, paumes face à vos cuisses.',
    execution: 'Sur une expiration de deux secondes, élevez les deux bras sur les côtés légèrement en avant du plan du corps (à vingt degrés vers l’avant pour respecter l’articulation de l’épaule) jusqu’à hauteur exacte des épaules — jamais plus haut. Gardez les coudes légèrement au-dessus des poignets comme pour verser doucement une carafe. Freinez la descente sur trois secondes en inspirant.',
    midCue: 'Épaules basses, ne montez pas les trapèzes vers les oreilles ! Contrôle millimétré à la descente !',
    safety: 'Utilisez une charge légère ; stoppez la montée juste sous la ligne horizontale si une gêne articulaire survient.',
    levelGuidance: {
      0: 'Haltères très légers (ou poids des bras), coudes pliés à 45° pour réduire le bras de levier.',
      1: 'Bras longs coudes souples, pause d’une seconde à l’horizontale.',
      2: 'Tempo 3-2-1 avec maintien isométrique de deux secondes à hauteur d’épaules.'
    }
  },
  {
    id: 'strg_u_extensions_triceps_couche',
    name: 'Extensions triceps allongé (Barre au front haltères — Banc ou Sol)',
    phase: 'main',
    focus: 'upper',
    modality: 'musculation',
    equipmentTags: ['dumbbells', 'incline_bench'],
    equipmentLabel: 'Haltères • Banc plat 0° ou tapis au sol',
    posture: 'Allongé sur le dos sur banc plat ou tapis',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Musculation Classique — Triceps Brachial en Chaîne Ouverte Sécurisée',
    setup: 'Allongez-vous sur le dos sur votre banc plat ou sur votre tapis au sol, genoux fléchis et pieds bien à plat pour une stabilité totale. Montez deux haltères légers à modérés à la verticale au-dessus de vos épaules, paumes face à face (prise neutre), bras tendus et omoplates bien ancrées.',
    execution: 'Gardez la partie haute des bras parfaitement immobile et verticale. Sur une inspiration contrôlée de trois secondes, pliez uniquement les coudes pour descendre les haltères de chaque côté de vos tempes ou de vos oreilles, sans jamais écarter les coudes sur les côtés. Sur une expiration tonique de deux secondes, dépliez les coudes pour remonter les haltères à la verticale en contractant fort l’arrière des bras.',
    midCue: 'Seuls vos avant-bras bougent comme des charnières précises ! Coudes stables pointés vers le plafond, triceps en feu !',
    safety: 'Maîtrisez la charge avec rigueur au-dessus de la tête ; privilégiez toujours une charge sûre et une prise neutre ferme.',
    levelGuidance: {
      0: 'Haltères légers, descente contrôlée à mi-amplitude au-dessus du front.',
      1: 'Amplitude complète sur les côtés des tempes, tempo 3-1-2.',
      2: 'Haltères inclinés légèrement à dix degrés vers l’arrière pour garder une tension constante sur la longue portion du triceps.'
    }
  },

  // ===== HAUT DU CORPS — CALLISTHÉNIE (CHAISE / BANC INCLINABLE) =====
  {
    id: 'strg_u_pompes_inclinees_banc_chaise',
    name: 'Pompes callisthéniques inclinées (Banc inclinable ou Chaise)',
    phase: 'main',
    focus: 'upper',
    modality: 'callisthenie',
    equipmentTags: ['chair', 'incline_bench'],
    equipmentLabel: 'Banc dossier incliné 30°-45° ou Chaise calée au mur',
    posture: 'Gainage incliné mains sur banc ou chaise stable',
    allowedInvalide: true,
    invalideAdaptation: 'Assurez-vous impérativement que le banc ou la chaise est parfaitement calé contre un mur ou lourd et antidérapant. Écartez les pieds largeur d’épaules pour un ancrage solide.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Callisthénie & Préparation Physique Militaire — Pompes Progressives',
    setup: 'Placez vos deux mains fermement sur le bord stable de votre banc de musculation (dossier incliné à quarante-cinq degrés pour débuter, ou assise plate pour plus d’intensité) ou sur l’assise d’une chaise calée contre un mur. Mains un peu plus larges que les épaules, doigts bien ouverts. Reculez les pieds pour former une planche droite et gainée des talons à la nuque, fessiers et abdominaux contractés.',
    execution: 'Sur une inspiration contrôlée de trois secondes, descendez le corps en un seul bloc en pliant les coudes à quarante-cinq degrés par rapport au buste, jusqu’à approcher la poitrine du banc ou de la chaise. Marquez une courte pause. Sur une expiration explosive et maîtrisée, repoussez fermement le support pour revenir en position haute gainée.',
    midCue: 'Gainage militaire ! Le bassin ne creuse jamais, la poitrine descend proprement entre les mains. Excellente puissance !',
    safety: 'Si les poignets sont sensibles, saisissez fermement les bords latéraux du banc en prise neutre.',
    levelGuidance: {
      0: 'Support haut (dossier incliné à 45° ou mur solide), tempo 3-0-2.',
      1: 'Mains sur l’assise plate du banc ou de la chaise calée, amplitude complète.',
      2: 'Mode Valide : pompes au sol complètes ou pieds surélevés sur le banc plat ; Mode Invalide : assise basse avec pause de 2 secondes en bas et tempo 4-2-1.'
    }
  },
  {
    id: 'strg_u_dips_chaise_banc',
    name: 'Dips callisthéniques sur chaise ou banc plat',
    phase: 'main',
    focus: 'upper',
    modality: 'callisthenie',
    equipmentTags: ['chair', 'incline_bench'],
    equipmentLabel: 'Banc plat ou Chaise très stable calée au mur',
    posture: 'Appui mains arrière sur banc/chaise, pieds stables au sol',
    allowedInvalide: true,
    invalideAdaptation: 'Calez la chaise ou le banc contre un mur. Gardez les genoux fléchis à quatre-vingt-dix degrés et les pieds bien à plat au sol proches du support pour garder le contrôle total de la charge.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Callisthénie Classique — Dips sur Support (Triceps & Pectoraux Bas)',
    setup: 'Placez votre chaise (calée au mur) ou votre banc plat derrière vous. Asseyez-vous sur le bord avant, posez les paumes de mains fermement sur le rebord de chaque côté de vos hanches, doigts pointés droit devant vous. Avancez légèrement les fessiers juste devant le rebord (le dos frôle littéralement le banc), épaules roulées en arrière et abaissées loin des oreilles. Pieds solidement plantés à plat au sol.',
    execution: 'Sur une inspiration lente de trois secondes, pliez les coudes droit vers l’arrière (sans jamais les laisser partir sur les côtés) pour descendre les fessiers verticalement le long du banc, jusqu’à ce que vos bras approchent l’horizontale sans forcer sur l’avant de l’épaule. Sur une expiration énergique, poussez dans les paumes pour remonter en contractant les triceps.',
    midCue: 'Dos tout proche du banc, épaules basses et fières, coudes tirés droit derrière vous ! Force propre et sécurisée !',
    safety: 'Ne descendez jamais plus bas que la parallèle des bras si vous sentez la moindre tension sur l’avant de l’épaule.',
    levelGuidance: {
      0: 'Genoux fléchis à 90°, pieds proches du banc, demi-amplitude contrôlée.',
      1: 'Pieds légèrement avancés, amplitude jusqu’à l’horizontale des bras, tempo 3-1-2.',
      2: 'Jambes tendues talons au sol, tempo lent 3-1-1 avec forte contraction en haut.'
    }
  },
  {
    id: 'strg_u_pompes_inclinees_stabilisation',
    name: 'Pompes inclinées de stabilisation (Banc inclinable, Mur ou Tapis)',
    phase: 'main',
    focus: 'upper',
    modality: 'callisthenie',
    equipmentTags: ['incline_bench', 'wall'],
    equipmentLabel: 'Banc calé, Mur (débutant) ou Tapis au sol (Mode Valide)',
    posture: 'Gainage incliné mains sur banc ou contre un mur',
    allowedInvalide: true,
    invalideAdaptation: 'Appuyez les mains fermement contre un mur stable ou sur votre banc parfaitement calé contre le mur, pieds écartés largeur d’épaules pour un équilibre absolu.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Préparation Physique Militaire & Callisthénie — Poussée au Poids du Corps',
    setup: 'Posez les mains un peu plus larges que les épaules contre votre mur (niveau débutant) ou sur l’assise de votre banc calé contre le mur (ou au sol sur votre tapis en Mode Valide). Reculez les pieds en formant une planche parfaitement gainée des talons aux épaules, ventre serré et fessiers engagés.',
    execution: 'Inspirez en descendant lentement la poitrine vers le support sur trois secondes, coudes ouverts à quarante-cinq degrés par rapport au buste sans jamais creuser le bas du dos. Sur une expiration franche, repoussez le support avec puissance pour revenir bras tendus.',
    midCue: 'Corps droit comme une planche du talon à la nuque ! Descente maîtrisée sur trois secondes, poussée solide !',
    safety: 'Vérifiez que votre banc est bien calé contre le mur ou un tapis antidérapant avant de commencer.',
    levelGuidance: {
      0: 'Pompes inclinées contre le mur ou dossier haut du banc, tempo lent 3-1-2.',
      1: 'Mains sur l’assise plate du banc calé, tempo 3-0-2.',
      2: 'Pompes au sol sur le tapis (Mode Valide) ou banc bas avec pause d’une seconde en bas.'
    }
  },

  // ===== BAS DU CORPS — MUSCULATION (2 HALTÈRES) & CALLISTHÉNIE (BANC, TAPIS, MUR) =====
  {
    id: 'strg_l_chaise_contre_mur',
    name: 'Chaise isométrique contre le mur (Wall Sit — avec ou sans haltères)',
    phase: 'main',
    focus: 'lower',
    modality: 'callisthenie',
    equipmentTags: ['wall', 'dumbbells'],
    equipmentLabel: 'Mur disponible (option : 1 ou 2 haltères posés sur les cuisses)',
    posture: 'Dos plaqué solidement contre le mur — équilibre 100 % sécurisé',
    allowedInvalide: true,
    invalideAdaptation: 'Dos intégralement soutenu par le mur du bassin jusqu’aux omoplates : zéro risque de perte d’équilibre. Choisissez une flexion douce (cuisses inclinées à 45°) sans charge au début.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Préparation Physique Militaire & Rééducation — Force Isométrique Quadriceps & Fessiers',
    setup: 'Placez-vous dos complètement plaqué contre votre mur libre, pieds écartés de la largeur des épaules et avancés d’environ cinquante centimètres devant le mur. Laissez doucement glisser votre dos vers le bas jusqu’à fléchir les genoux entre quarante-cinq et quatre-vingt-dix degrés (genoux strictement au-dessus des chevilles, jamais devant les orteils). Mains posées le long du mur, sur les hanches, ou tenant un haltère posé sur chaque cuisse pour les niveaux moyen et confirmé.',
    execution: 'Pressez fermement toute la plante des deux pieds dans le sol et plaquez le bas du dos contre le mur en serrant le ventre. Maintenez cette posture isométrique sans bouger, en respirant calmement et profondément par le nez et la bouche pour oxygéner vos quadriceps.',
    midCue: 'Dos collé au mur, talons ancrés dans le sol, souffle calme et profond ! Vos quadriceps construisent une force solide sans aucun choc articulaire !',
    safety: 'Si une gêne apparaît aux genoux, remontez légèrement le dos de quelques centimètres contre le mur ; pour sortir de la posture, poussez dans les talons en vous aidant de vos mains contre le mur.',
    levelGuidance: {
      0: 'Au poids du corps, flexion confortable à 45-60°, dos bien appuyé contre le mur.',
      1: 'Cuisses proches de l’horizontale (90°), au poids du corps ou avec un haltère léger posé sur les cuisses.',
      2: 'Cuisses strictement parallèles au sol (90°) avec vos deux haltères posés sur le haut des cuisses !'
    }
  },
  {
    id: 'strg_l_box_squat_halteres',
    name: 'Squat contrôlé devant banc avec ou sans haltères (Box Squat sécurisé)',
    phase: 'main',
    focus: 'lower',
    modality: 'musculation',
    equipmentTags: ['dumbbells', 'incline_bench'],
    equipmentLabel: '2 Haltères (ou poids du corps) • Banc plat derrière vous',
    posture: 'Debout sécurisé devant banc plat (repère d’équilibre arrière)',
    allowedInvalide: true,
    invalideAdaptation: 'Le banc plat calé juste derrière vos mollets sert de filet de sécurité permanent : écartez les pieds légèrement plus large que les épaules, gardez le poids centré sur toute la plante des pieds, et travaillez au poids du corps ou avec haltères selon votre stabilité du jour.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Force Athlétique & Préparation Militaire — Box Squat de Précision',
    setup: 'Placez-vous debout juste devant votre banc plat, l’arrière des mollets à cinq centimètres du bord pour un repère tactile rassurant. Pieds écartés légèrement plus large que la largeur des épaules, orteils ouverts de quinze degrés. Travaillez au poids du corps bras devant vous, ou tenez un haltère dans chaque main le long des cuisses (ou un haltère tenu à deux mains contre la poitrine en position Gobelet). Poitrine haute, regard droit devant, ventre gainé.',
    execution: 'Sur une inspiration contrôlée de trois secondes, amorcez le mouvement en poussant les hanches vers l’arrière puis fléchissez les genoux en les gardant alignés au-dessus des orteils jusqu’à toucher l’assise du banc avec vos fessiers sans vous relâcher. Sur une expiration puissante, poussez dans vos talons et tout le pied pour remonter en contractant fort les quadriceps et les fessiers.',
    midCue: 'Poitrine fière, dos droit, poussée franche dans les deux pieds ! Touchez le banc avec contrôle et remontez avec énergie !',
    safety: 'Ne laissez jamais le dos s’arrondir ni les genoux s’effondrer vers l’intérieur. En cas de moindre doute d’équilibre, travaillez sans charge mains prêtes à toucher le banc.',
    levelGuidance: {
      0: 'Au poids du corps ou haltères très légers, pose complète d’une seconde sur le banc à chaque répétition.',
      1: 'Haltère Gobelet contre la poitrine ou deux haltères latéraux, simple effleurement contrôlé du banc.',
      2: 'Deux haltères, pause isométrique de 2 secondes à deux centimètres du banc avant poussée contrôlée (ou squat libre profond en Mode Valide).'
    }
  },
  {
    id: 'strg_l_pont_fessier_leste',
    name: 'Pont fessier / Hip Thrust lesté aux haltères (Tapis ou Banc)',
    phase: 'main',
    focus: 'lower',
    modality: 'musculation',
    equipmentTags: ['dumbbells', 'incline_bench'],
    equipmentLabel: '1 ou 2 Haltères • Tapis de sol ou Appui omoplates sur Banc plat',
    posture: 'Allongé sur le dos sur tapis ou dos appuyé sur banc plat',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Force Athlétique — Puissance de la Chaîne Postérieure (Fessiers / Ischios)',
    setup: 'Allongez-vous sur le dos sur votre tapis de sol (ou placez le haut de vos omoplates contre le bord de votre banc plat calé contre un mur pour la version Hip Thrust), genoux fléchis, pieds bien à plat écartés de la largeur des hanches, tibias verticaux en position haute. Posez un haltère en travers du pli de vos hanches (protégé par une serviette pliée si besoin) et maintenez-le solidement avec vos deux mains.',
    execution: 'Rentrez légèrement les côtes et engagez le ventre. Sur une expiration tonique de deux secondes, poussez vigoureusement dans vos talons pour élever le bassin jusqu’à former une ligne parfaitement droite des genoux aux épaules, en contractant au maximum vos fessiers en haut pendant deux secondes. Sur une inspiration lente de trois secondes, redescendez le bassin sans relâcher brutalement.',
    midCue: 'Serrez les fessiers au maximum pendant deux secondes en haut ! Côtes rentrées, zéro cambrure lombaire, puissance pure !',
    safety: 'Ne montez pas les hanches au-delà de l’alignement genoux-épaules afin de ne jamais hyper-cambrer le bas du dos.',
    levelGuidance: {
      0: 'Allongé sur le tapis, poids du corps ou haltère léger, tempo 3-2-2.',
      1: 'Allongé sur le tapis avec haltère moyen ou dos sur banc plat (Hip Thrust), pause 2 secondes en haut.',
      2: 'Hip Thrust sur banc plat avec charge soutenue ou pont fessier au tapis en tempo 3-3-1 avec trois secondes de contraction isométrique.'
    }
  },
  {
    id: 'strg_l_souleve_terre_roumain_halteres',
    name: 'Soulevé de terre roumain aux 2 haltères (Ischios & Bas du dos)',
    phase: 'main',
    focus: 'lower',
    modality: 'musculation',
    equipmentTags: ['dumbbells', 'wall'],
    equipmentLabel: '2 Haltères • Debout pieds stables (repère mur derrière)',
    posture: 'Debout pieds larges et ancrés',
    allowedInvalide: true,
    invalideAdaptation: 'Placez vos pieds bien écartés largeur d’épaules avec votre mur à vingt centimètres derrière vos fessiers comme repère tactile de recul des hanches, et gardez une charge modérée pour une stabilité parfaite.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Anatomie Fonctionnelle & Haltérophilie — Hip Hinge (Chaîne Postérieure)',
    setup: 'Tenez-vous debout, pieds parallèles écartés de la largeur des hanches à épaules, genoux légèrement déverrouillés à quinze degrés (jambes jamais tendues raides). Tenez un haltère dans chaque main devant vos cuisses, paumes tournées vers vous, omoplates serrées et dos rigoureusement plat, nuque alignée dans l’axe du dos.',
    execution: 'Sur une inspiration lente de trois secondes, poussez vos fessiers loin vers l’arrière (vers le mur derrière vous) en laissant les haltères glisser tout contre vos cuisses jusqu’au niveau des genoux ou du haut des tibias, dès que vous sentez un bon étirement dans l’arrière des cuisses. Gardez le dos absolument droit. Sur une expiration ferme, poussez les hanches vers l’avant et redressez-vous en serrant les fessiers.',
    midCue: 'Les haltères frôlent vos jambes ! Dos plat comme une planche, poussée puissante des hanches au retour. Vous renforcez tout votre dos et vos ischios !',
    safety: 'Arrêtez la descente immédiatement si le bas du dos tend à s’arrondir ; l’amplitude est déterminée par votre souplesse d’ischios.',
    levelGuidance: {
      0: 'Amplitude courte jusqu’au niveau des genoux, charge légère, priorité absolue au dos plat.',
      1: 'Descente jusqu’au haut des tibias, tempo 3-1-2.',
      2: 'Charge soutenue, tempo excentrique 4-1-1 avec verrouillage scapulaire constant.'
    }
  },
  {
    id: 'strg_l_extension_quadriceps_isometrie_chaise',
    name: 'Extension quadriceps avec isométrie assis sur banc',
    phase: 'main',
    focus: 'lower',
    modality: 'callisthenie',
    equipmentTags: ['incline_bench', 'dumbbells'],
    equipmentLabel: 'Banc plat (option : 1 haltère léger calé entre les pieds)',
    posture: 'Assis sur le banc',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Préparation Militaire & Rééducation — Force Isométrique Quadriceps',
    setup: 'Asseyez-vous bien calé sur votre banc plat ou dossier droit, mains tenant solidement les bords latéraux de l’assise, dos droit et abdominaux gainés. Pieds parallèles au sol.',
    execution: 'Sur une expiration de deux secondes, tendez puissamment les deux jambes devant vous (ou une jambe après l’autre en niveau débutant), pieds flexes orteils ramenés vers vous, en contractant volontairement vos quadriceps au maximum. Maintenez cette contraction isométrique intense pendant quatre secondes pleines, puis inspirez en redescendant lentement sur trois secondes.',
    midCue: 'Contractez volontairement le devant des cuisses pendant quatre secondes ! L’isométrie développe une force articulaire remarquable sans aucun impact.',
    safety: 'Ne verrouillez pas brutalement l’articulation du genou et gardez le dos bien droit sans vous affaisser.',
    levelGuidance: {
      0: 'Une jambe à la fois en alternance, maintien isométrique de 3 secondes.',
      1: 'Deux jambes simultanées, maintien isométrique intense de 4 secondes.',
      2: 'Deux jambes simultanées avec un haltère léger calé en sécurité entre les deux pieds, maintien de 3 secondes.'
    }
  },
  {
    id: 'strg_l_fentes_bulgares_banc_valide',
    name: 'Fentes bulgares pied arrière sur banc aux haltères (Mode Valide)',
    phase: 'main',
    focus: 'lower',
    modality: 'musculation',
    equipmentTags: ['incline_bench', 'dumbbells'],
    equipmentLabel: 'Banc plat + 2 Haltères (ou poids du corps)',
    posture: 'Debout unilatéral pied arrière surélevé (Mode Valide)',
    allowedInvalide: false,
    minLevel: 1,
    maxLevel: 2,
    sourceRef: 'Préparation Athlétique & Force Unilatérale — Bulgarian Split Squat',
    setup: 'Placez-vous debout dos à votre banc plat, à environ deux grands pieds de distance. Posez le dessus du pied droit derrière vous sur le banc, pied gauche solidement ancré à plat devant vous, buste droit légèrement incliné de dix degrés vers l’avant, mains sur les hanches ou un haltère dans chaque main.',
    execution: 'Sur une inspiration contrôlée de trois secondes, descendez le genou arrière vers le sol en pliant le genou avant dans l’axe exact des orteils. Descendez jusqu’à la cuisse avant parallèle au sol. Sur une expiration explosive, poussez fort dans le talon avant pour remonter. À mi-exercice, changez de jambe avec contrôle.',
    midCue: 'Changez de jambe maintenant ! Gardez le bassin carré face devant, descente lente et remontée puissante !',
    safety: 'Assurez-vous que votre pied avant est assez avancé pour que le talon reste toujours collé au sol.',
    levelGuidance: {
      1: 'Au poids du corps, mains sur les hanches, amplitude contrôlée.',
      2: 'Avec vos deux haltères dans chaque main, tempo 3-1-1.'
    }
  },
  {
    id: 'strg_l_mollets_lestes_appui',
    name: 'Élévations mollets lestées d’une main en appui contre le mur',
    phase: 'main',
    focus: 'lower',
    modality: 'musculation',
    equipmentTags: ['dumbbells', 'wall'],
    equipmentLabel: '1 Haltère + Mur disponible en appui stable',
    posture: 'Debout en appui ferme contre le mur',
    allowedInvalide: true,
    invalideAdaptation: 'Gardez une main fermement plaquée contre le mur (ou les deux mains au mur sans haltère) et les deux pieds au sol pour un équilibre absolu.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Force Bas du Corps — Triceps Sural & Stabilité de Cheville',
    setup: 'Tenez-vous debout face au mur ou de profil contre votre mur. Posez solidement votre main gauche à plat contre le mur pour une stabilité irréprochable, et tenez un haltère dans la main droite le long de la cuisse (ou deux mains au mur sans haltère en niveau débutant). Pieds parallèles écartés de la largeur du bassin.',
    execution: 'Sur une expiration dynamique, montez haut sur la pointe des deux pieds en poussant à travers les gros orteils, marquez une pause isométrique nette de deux secondes au sommet, puis freinez la descente sur trois secondes jusqu’au sol. Changez l’haltère de main à mi-exercice.',
    midCue: 'Changez l’haltère de côté ! Pause nette de deux secondes tout en haut, descente freinée sur trois secondes !',
    safety: 'Ne rebondissez jamais en bas ; gardez toujours un appui solide contre le mur.',
    levelGuidance: {
      0: 'Deux mains plaquées au mur, poids du corps, pause de 2 secondes en haut.',
      1: 'Un haltère dans une main, l’autre main fermement posée contre le mur, deux pieds au sol.',
      2: 'Mode Valide : travail unilatéral sur une jambe avec haltère et appui d’une main au mur ; Mode Invalide : deux pieds au sol, haltère lourd et tempo 3-3-1.'
    }
  },
  {
    id: 'strg_l_abduction_fessiers_isometrie',
    name: 'Abduction des hanches assis en résistance manuelle (Banc)',
    phase: 'main',
    focus: 'lower',
    modality: 'callisthenie',
    equipmentTags: ['incline_bench'],
    equipmentLabel: 'Banc plat • Résistance manuelle isométrique',
    posture: 'Assis sur le banc',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Stabilité Pelvienne & Force Latérale — Moyen et Petit Fessier',
    setup: 'Asseyez-vous dans la moitié avant de votre banc plat, pieds posés à plat au sol écartés de la largeur des hanches. Placez vos deux paumes fermement à l’extérieur de vos genoux pour créer votre propre résistance progressive. Dos droit légèrement penché de dix degrés en avant, ventre gainé.',
    execution: 'Sur une expiration de deux secondes, poussez fermement vos deux genoux vers l’extérieur contre la résistance active de vos mains en gardant les pieds ancrés au sol. Maintenez trois secondes en poussée maximale en sentant les côtés des fessiers se contracter fortement, puis relâchez doucement sur deux secondes.',
    midCue: 'Poussez fort contre vos mains et tenez trois secondes ! Ce travail blinde la stabilité de vos hanches et de vos genoux !',
    safety: 'Ne laissez pas les pieds basculer brutalement sur la tranche externe ; gardez le buste long et droit.',
    levelGuidance: {
      0: 'Résistance manuelle douce, maintien de 2 secondes.',
      1: 'Résistance manuelle modérée à forte, maintien isométrique de 3 secondes.',
      2: 'Poussées maximales de 5 secondes enchaînées avec 10 ouvertures dynamiques.'
    }
  },

  // ===== GAINAGE & TRONC (CALLISTHÉNIE MILITAIRE / BANC / TAPIS / HALTÈRE) =====
  {
    id: 'strg_c_releves_genoux_chaise_banc',
    name: 'Relevés de genoux gainés assis sur banc (Callisthénie tronc)',
    phase: 'main',
    focus: 'core',
    modality: 'callisthenie',
    equipmentTags: ['incline_bench'],
    equipmentLabel: 'Banc plat',
    posture: 'Assis appui mains sur le banc',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Callisthénie — Préparation L-Sit & Compression Abdominale',
    setup: 'Asseyez-vous solidement sur le bord long de votre banc plat. Saisissez fermement les rebords de l’assise avec vos deux mains de chaque côté de vos hanches, bras tendus et épaules abaissées loin des oreilles. Inclinez très légèrement le buste droit vers l’arrière de dix degrés en verrouillant puissamment vos abdominaux.',
    execution: 'Sur une expiration tonique, soulevez un genou puis l’autre — ou les deux genoux ensemble pour les niveaux moyen et confirmé — vers votre poitrine en arrondissant légèrement le bas du bassin par la force du ventre, jamais par élan. Maintenez une seconde en haut, puis redescendez les pieds avec contrôle sur trois secondes.',
    midCue: 'Zéro élan ! Vos mains repoussent fermement le banc, vos abdominaux font tout le travail. Gainage d’acier !',
    safety: 'Si le bas du dos tire, redressez le buste et alternez simplement un genou après l’autre.',
    levelGuidance: {
      0: 'Un genou après l’autre en alternance lente, dos droit, pieds posés entre chaque rep.',
      1: 'Deux genoux simultanés vers la poitrine, descente freinée jusqu’au toucher léger des talons.',
      2: 'Extension des jambes devant vous (Tuck-to-Extend) sans reposer les pieds au sol entre les répétitions.'
    }
  },
  {
    id: 'strg_c_planche_militaire_support',
    name: 'Gainage planche rigoureux (Banc inclinable ou Tapis de sol)',
    phase: 'main',
    focus: 'core',
    modality: 'callisthenie',
    equipmentTags: ['incline_bench'],
    equipmentLabel: 'Banc incliné/plat ou Tapis de sol',
    posture: 'Planche inclinée sur banc calé ou sur tapis au sol',
    allowedInvalide: true,
    invalideAdaptation: 'Utilisez l’assise de votre banc parfaitement calé contre un mur, ou travaillez sur votre tapis de sol sur les genoux et avant-bras.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Préparation Physique Militaire — Gainage Isométrique Haute Tension',
    setup: 'Installez-vous en planche soit mains ou avant-bras posés sur votre banc calé au mur, soit avant-bras sur votre tapis de sol. Coudes ou poignets strictement sous les épaules, pieds écartés largeur de hanches. Formez une ligne droite impeccable des talons aux épaules, fessiers serrés, cuisses toniques et nombril aspiré.',
    execution: 'Créez une tension volontaire maximale : tirez mentalement vos coudes vers vos pieds et vos pieds vers vos coudes sans bouger d’un millimètre (planche RKC). Respirez par petites expirations rythmées et maîtrisées tout en tenant la posture sans jamais laisser descendre le bassin.',
    midCue: 'Fessiers serrés, ventre bétonné, respiration régulière ! Chaque seconde renforce votre colonne et votre mental !',
    safety: 'Arrêtez et posez les genoux quelques secondes dès que le bas du dos commence à se creuser.',
    levelGuidance: {
      0: 'Planche inclinée haute (banc incliné 30-45° ou genoux sur tapis), respiration fluide.',
      1: 'Planche basse sur assise de banc ou avant-bras sur le tapis, tenue continue haute tension.',
      2: 'Planche sur le tapis RKC haute tension ou touches d’épaules lentes alternées sans aucune rotation du bassin.'
    }
  },
  {
    id: 'strg_c_rotation_russe_halteres',
    name: 'Gainage anti-rotation assis avec haltère (Banc ou Tapis)',
    phase: 'main',
    focus: 'core',
    modality: 'musculation',
    equipmentTags: ['dumbbells', 'incline_bench'],
    equipmentLabel: '1 Haltère • Assis sur banc plat ou tapis',
    posture: 'Assis sur banc ou tapis de sol',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Préparation Athlétique — Anti-Rotation & Obliques Profonds',
    setup: 'Asseyez-vous au bord avant de votre banc plat (ou sur votre tapis de sol jambes pliées talons au sol), pieds solidement ancrés écartés largeur d’épaules. Tenez un haltère à deux mains contre le centre de votre poitrine. Auto-grandissez le dos et verrouillez toute la ceinture abdominale.',
    execution: 'Sur une expiration de deux secondes, poussez l’haltère droit devant vous bras tendus à hauteur de poitrine tout en gardant le buste strictement immobile et vertical. Puis effectuez une petite rotation lente et contrôlée des épaules de trente degrés à droite, revenez au centre, trente degrés à gauche, revenez au centre, et ramenez à la poitrine en inspirant.',
    midCue: 'Les genoux et le bassin ne bougent pas d’un millimètre ! Vos obliques freinent et contrôlent chaque degré de rotation !',
    safety: 'Si le bas du dos fatigue, gardez l’haltère plus près de la poitrine pour réduire le levier.',
    levelGuidance: {
      0: 'Haltère léger, buste droit à la verticale, amplitude de rotation douce.',
      1: 'Haltère moyen bras tendus devant, contrôle précis droite-centre-gauche.',
      2: 'Légère inclinaison arrière du buste droit (15°) en maintenant le contrôle absolu du tronc.'
    }
  },

  // ===== RETOUR AU CALME MUSCULATION =====
  {
    id: 'strg_cd_retour_calme_respiratoire',
    name: 'Retour au calme cardiaque et relâchement musculaire',
    phase: 'cooldown',
    focus: 'core',
    posture: 'Assis sur le banc ou allongé sur le tapis',
    modality: 'callisthenie',
    equipmentTags: ['incline_bench'],
    equipmentLabel: 'Banc ou Tapis de sol',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Récupération Post-Effort Civile & Militaire',
    setup: 'Posez vos deux haltères en sécurité au sol sur le côté. Asseyez-vous confortablement sur votre banc (ou allongez-vous sur votre tapis de sol), pieds à plat, mains posées paumes ouvertes, épaules basses.',
    execution: 'Inspirez profondément par le nez pendant quatre secondes en ouvrant la poitrine, puis expirez très lentement par la bouche pendant six secondes en laissant redescendre votre rythme cardiaque. Faites trois lents cercles d’épaules vers l’arrière, secouez doucement les mains et les poignets, et félicitez-vous de la discipline accomplie.',
    midCue: 'Votre cœur ralentit régulièrement, vos muscles amorcent déjà leur reconstruction. Excellent travail !',
    safety: 'Hydratez-vous par petites gorgées juste après cette phase de retour au calme.',
    levelGuidance: {
      0: 'Respiration 4-6 calme, relâchement complet des bras et des jambes.',
      1: 'Respiration 4-6 combinée à de très doux mouvements de mobilité cervicale et d’épaules.',
      2: 'Respiration 5-7 profonde pour accélérer le basculement parasympathique après un effort intense.'
    }
  }
];
