/**
 * Bibliothèque Musculation & Callisthénie (Séances de 45 minutes)
 * Croisement des approches civiles (hypertrophie fonctionnelle, anatomie, tempo contrôlé)
 * et militaires (endurance de force, rigueur posturale, gainage strict, résilience).
 *
 * Matériel couvert :
 * - Musculation : Haltères + Élastique reliant les deux poignets (mini-bande poignets)
 * - Callisthénie : Chaise stable et/ou Banc de musculation à dossier inclinable (0°, 30°-45°, 80°)
 *
 * Sécurité équilibre :
 * - Mode Invalide : favorise couché, assis, banc/chaise ou debout sécurisé sans mise en péril de l’équilibre.
 * - Mode Valide : toutes postures autorisées sans restriction.
 */

export const STRENGTH_EXERCISES = [
  // ===== ÉCHAUFFEMENT ARTICULAIRE & NEURO-MUSCULAIRE =====
  {
    id: 'strg_w_activation_elastique_poignets',
    name: 'Activation scapulaire avec élastique aux poignets',
    phase: 'warmup',
    focus: 'upper',
    modality: 'musculation',
    equipmentTags: ['wrist_band', 'chair'],
    equipmentLabel: 'Élastique aux poignets • Assis sur chaise ou banc',
    posture: 'Assis sur chaise ou banc (dossier droit 80°)',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Préparation Articulaire Civile & Militaire — Coiffe des Rotateurs',
    setup: 'Asseyez-vous bien stable sur votre chaise ou sur votre banc dossier relevé à quatre-vingts degrés, pieds solidement ancrés à plat au sol écartés de la largeur du bassin. Passez votre bande élastique autour de vos deux poignets. Fléchissez les coudes à quatre-vingt-dix degrés et collez-les contre vos côtes, avant-bras parallèles devant vous, paumes face à face, poignets parfaitement alignés sans casser le poignet.',
    execution: 'Sur une expiration contrôlée de deux secondes, écartez lentement vos deux poignets vers l’extérieur contre la résistance de l’élastique tout en gardant les coudes strictement collés aux côtes et les omoplates serrées vers le bas du dos. Maintenez une seconde en tension maximale, puis revenez lentement sur deux secondes sans jamais détendre totalement l’élastique.',
    midCue: 'Coudes collés au buste ! Sentez l’arrière de vos épaules chauffer proprement. Cette activation protège vos épaules pour toute la séance.',
    safety: 'Ne haussez pas les épaules et ne cambrez pas le bas du dos ; utilisez une tension modérée pour l’échauffement.',
    levelGuidance: {
      0: 'Tension élastique légère, 12 répétitions lentes, tempo 2-1-2.',
      1: 'Tension moyenne, 15 répétitions propres avec pause d’une seconde en ouverture.',
      2: 'Tension soutenue, 15 répétitions puis 5 secondes d’isométrie en ouverture maximale.'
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

  // ===== HAUT DU CORPS — MUSCULATION (HALTÈRES & ÉLASTIQUE POIGNETS) =====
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
    id: 'strg_u_elastique_pull_apart_poignets',
    name: 'Tirage d’écartement haute tension — Élastique aux poignets',
    phase: 'main',
    focus: 'upper',
    modality: 'musculation',
    equipmentTags: ['wrist_band', 'chair'],
    equipmentLabel: 'Élastique aux poignets • Assis sur chaise ou debout stable',
    posture: 'Assis sur chaise ou banc (ou debout pieds larges)',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Préparation Posturale & Force Scapulaire — Chaîne Postérieure Supérieure',
    setup: 'Installez-vous assis bien droit sur votre chaise ou votre banc, pieds à plat solidement ancrés au sol, colonne auto-grandie et épaules basses. Placez l’élastique autour de vos deux poignets. Tendez les deux bras droit devant vous à hauteur de la poitrine, paumes tournées face à face, poignets solides dans l’axe des avant-bras.',
    execution: 'Sur une expiration ferme, écartez puissamment vos deux poignets vers l’extérieur en mettant l’élastique sous forte tension tout en ramenant les omoplates l’une vers l’autre et vers le bas. Maintenez deux secondes en écartement maximal sans jamais monter les trapèzes, puis revenez lentement sur trois secondes en gardant une tension constante.',
    midCue: 'Tension constante ! Ne laissez jamais l’élastique devenir mou au retour. Vos épaules s’ouvrent, votre posture se blinde !',
    safety: 'Gardez les côtes rentrées pour ne pas cambrer le dos lors de l’écartement.',
    levelGuidance: {
      0: 'Tension modérée, bras légèrement sous la ligne des épaules, maintien d’une seconde.',
      1: 'Bras à hauteur de poitrine, maintien isométrique de deux secondes à chaque répétition.',
      2: 'Enchaînez écartement bras tendus devant puis élévation contrôlée au-dessus de la tête en maintenant la tension continue de l’élastique !'
    }
  },
  {
    id: 'strg_u_poussee_verticale_elastique_poignets',
    name: 'Poussée verticale résistée avec élastique aux poignets',
    phase: 'main',
    focus: 'upper',
    modality: 'musculation',
    equipmentTags: ['wrist_band', 'chair'],
    equipmentLabel: 'Élastique aux poignets • Assis sur chaise ou banc',
    posture: 'Assis sur chaise ou banc',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Anatomie Fonctionnelle — Dentelé Antérieur & Stabilisateurs d’Épaule',
    setup: 'Asseyez-vous bien droit sur votre chaise ou banc, pieds à plat, ventre gainé. Passez votre élastique autour des deux poignets. Placez vos coudes fléchis à quatre-vingt-dix degrés devant votre poitrine, avant-bras verticaux parallèles, paumes face à face. Mettez déjà l’élastique en légère tension en écartant légèrement les poignets à largeur d’épaules.',
    execution: 'Tout en maintenant en permanence cette tension latérale sur l’élastique pour empêcher les mains de se rapprocher, expirez et poussez lentement les bras vers le haut au-dessus de votre tête sur deux secondes. Inspirez en redescendant les coudes devant la poitrine sur trois secondes sans jamais relâcher la tension latérale des poignets.',
    midCue: 'Gardez vos avant-bras strictement parallèles contre l’élastique ! Sentez la brûlure profonde dans les deltoïdes et les muscles profonds des omoplates !',
    safety: 'Arrêtez la montée juste avant que le bas du dos ne se creuse ou que les épaules ne montent vers les oreilles.',
    levelGuidance: {
      0: 'Tension élastique légère, montée jusqu’au niveau du front avec contrôle.',
      1: 'Tension moyenne, extension complète contrôlée au-dessus de la tête.',
      2: 'Tension forte avec pause isométrique de deux secondes en haut et trois pulsations d’écartement des poignets.'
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
      0: 'Haltères très légers (ou élastique léger), coudes pliés à 45° pour réduire le bras de levier.',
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
    id: 'strg_u_pompes_elastique_poignets',
    name: 'Pompes inclinées avec élastique aux poignets (Stabilisation scapulaire)',
    phase: 'main',
    focus: 'upper',
    modality: 'callisthenie',
    equipmentTags: ['wrist_band', 'chair', 'incline_bench'],
    equipmentLabel: 'Élastique aux poignets + Banc ou Chaise calée',
    posture: 'Gainage incliné sur banc/chaise stable',
    allowedInvalide: true,
    invalideAdaptation: 'Support parfaitement calé contre un mur, pieds écartés largeur d’épaules.',
    minLevel: 1,
    maxLevel: 2,
    sourceRef: 'Préparation Physique Hybride — Callisthénie + Résistance Élastique',
    setup: 'Passez votre élastique autour de vos deux poignets. Posez les mains sur le banc ou la chaise calée contre un mur à un peu plus que la largeur des épaules : l’élastique exerce déjà une traction vers l’intérieur que vos épaules doivent activement contrer. Reculez les pieds en planche gainée.',
    execution: 'Maintenez une poussée active des mains vers l’extérieur contre le support (sans glisser) pour stabiliser la coiffe des rotateurs. Inspirez en descendant la poitrine en trois secondes, coudes à quarante-cinq degrés, puis expirez en repoussant puissamment vers la position haute.',
    midCue: 'L’élastique aux poignets oblige vos muscles profonds des épaules à travailler à cent pour cent ! Maintenez un gainage irréprochable !',
    safety: 'Assurez-vous que vos mains ne glissent pas sur le banc sous la traction de l’élastique.',
    levelGuidance: {
      1: 'Support incliné à 30-45° ou assise de chaise calée, tempo 3-0-2.',
      2: 'Assise basse ou sol (mode Valide), tempo 3-1-1 avec pause en bas.'
    }
  },

  // ===== BAS DU CORPS — MUSCULATION & CALLISTHÉNIE =====
  {
    id: 'strg_l_box_squat_halteres',
    name: 'Squat contrôlé devant chaise ou banc aux haltères (Box Squat sécurisé)',
    phase: 'main',
    focus: 'lower',
    modality: 'musculation',
    equipmentTags: ['dumbbells', 'chair', 'incline_bench'],
    equipmentLabel: 'Haltères • Chaise ou Banc plat derrière vous',
    posture: 'Debout sécurisé devant chaise/banc (repère d’équilibre arrière)',
    allowedInvalide: true,
    invalideAdaptation: 'La chaise ou le banc calé juste derrière vos mollets sert de filet de sécurité permanent : écartez les pieds légèrement plus large que les épaules, gardez le poids centré sur toute la plante des pieds, et n’utilisez des haltères que si votre équilibre est totalement assuré.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Force Athlétique & Préparation Militaire — Box Squat de Précision',
    setup: 'Placez-vous debout juste devant votre chaise stable ou votre banc plat, l’arrière des mollets à cinq centimètres du bord pour un repère tactile rassurant. Pieds écartés légèrement plus large que la largeur des épaules, orteils ouverts de quinze degrés. Tenez un haltère dans chaque main le long des cuisses (ou un seul haltère tenu à deux mains contre votre poitrine en position Gobelet). Poitrine haute, regard droit devant, ventre gainé.',
    execution: 'Sur une inspiration contrôlée de trois secondes, amorcez le mouvement en poussant les hanches vers l’arrière puis fléchissez les genoux en les gardant alignés au-dessus des orteils jusqu’à toucher l’assise de la chaise ou du banc avec vos fessiers sans vous relâcher. Sur une expiration puissante, poussez dans vos talons et tout le pied pour remonter en contractant fort les quadriceps et les fessiers.',
    midCue: 'Poitrine fière, dos droit, poussée franche dans les deux pieds ! Touchez le support avec contrôle et remontez avec énergie !',
    safety: 'Ne laissez jamais le dos s’arrondir ni les genoux s’effondrer vers l’intérieur. En cas de moindre doute d’équilibre, travaillez au poids du corps mains prêtes à toucher le support.',
    levelGuidance: {
      0: 'Au poids du corps ou haltères très légers, pose complète d’une seconde sur la chaise à chaque répétition.',
      1: 'Haltère Gobelet contre la poitrine ou haltères latéraux, simple effleurement contrôlé du support.',
      2: 'Charge soutenue, pause isométrique de 2 secondes à deux centimètres du support avant poussée explosive contrôlée.'
    }
  },
  {
    id: 'strg_l_pont_fessier_leste',
    name: 'Pont fessier / Hip Thrust lesté aux haltères (Sol ou Banc)',
    phase: 'main',
    focus: 'lower',
    modality: 'musculation',
    equipmentTags: ['dumbbells', 'incline_bench'],
    equipmentLabel: 'Haltère(s) • Tapis au sol ou Appui omoplates sur Banc plat',
    posture: 'Allongé sur le dos au sol ou dos appuyé sur banc plat',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Force Athlétique — Puissance de la Chaîne Postérieure (Fessiers / Ischios)',
    setup: 'Allongez-vous sur le dos sur votre tapis (ou placez le haut de vos omoplates contre le bord d’un banc plat calé pour la version Hip Thrust), genoux fléchis, pieds bien à plat écartés de la largeur des hanches, tibias verticaux en position haute. Posez un haltère en travers du pli de vos hanches (protégé par une serviette pliée si besoin) et maintenez-le solidement avec vos deux mains.',
    execution: 'Rentrez légèrement les côtes et engagez le ventre. Sur une expiration tonique de deux secondes, poussez vigoureusement dans vos talons pour élever le bassin jusqu’à former une ligne parfaitement droite des genoux aux épaules, en contractant au maximum vos fessiers en haut pendant deux secondes. Sur une inspiration lente de trois secondes, redescendez le bassin sans relâcher brutalement.',
    midCue: 'Serrez les fessiers au maximum pendant deux secondes en haut ! Côtes rentrées, zéro cambrure lombaire, puissance pure !',
    safety: 'Ne montez pas les hanches au-delà de l’alignement genoux-épaules afin de ne jamais hyper-cambrer le bas du dos.',
    levelGuidance: {
      0: 'Allongé au sol, poids du corps ou haltère léger, tempo 3-2-2.',
      1: 'Allongé au sol avec haltère moyen ou dos sur banc plat (Hip Thrust), pause 2 secondes en haut.',
      2: 'Hip Thrust sur banc plat avec charge soutenue ou pont fessier au sol en tempo 3-3-1 avec trois secondes de contraction isométrique.'
    }
  },
  {
    id: 'strg_l_souleve_terre_roumain_halteres',
    name: 'Soulevé de terre roumain aux haltères (Charnière de hanche)',
    phase: 'main',
    focus: 'lower',
    modality: 'musculation',
    equipmentTags: ['dumbbells'],
    equipmentLabel: 'Haltères • Debout pieds stables',
    posture: 'Debout pieds larges et ancrés',
    allowedInvalide: true,
    invalideAdaptation: 'Uniquement si l’équilibre debout est pleinement assuré aujourd’hui : placez vos pieds bien écartés largeur d’épaules, un mur ou le dossier d’une chaise à vingt centimètres derrière vos fessiers comme repère tactile de recul des hanches, et gardez une charge légère.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Anatomie Fonctionnelle & Haltérophilie — Hip Hinge (Chaîne Postérieure)',
    setup: 'Tenez-vous debout, pieds parallèles écartés de la largeur des hanches à épaules, genoux légèrement déverrouillés à quinze degrés (jambes jamais tendues raides). Tenez un haltère dans chaque main devant vos cuisses, paumes tournées vers vous, omoplates serrées et dos rigoureusement plat, nuque alignée dans l’axe du dos.',
    execution: 'Sur une inspiration lente de trois secondes, poussez vos fessiers loin vers l’arrière comme pour fermer une porte avec le bassin, en laissant les haltères glisser tout contre vos cuisses jusqu’au niveau des genoux ou du haut des tibias, dès que vous sentez un bon étirement dans l’arrière des cuisses. Gardez le dos absolument droit. Sur une expiration ferme, poussez les hanches vers l’avant et redressez-vous en serrant les fessiers.',
    midCue: 'Les haltères frôlent vos jambes ! Dos plat comme une planche, poussée puissante des hanches au retour. Vous renforcez tout votre dos et vos ischios !',
    safety: 'Arrêtez la descente immédiatement si le bas du dos tend à s’arrondir ; l’amplitude est déterminée par votre souplesse d’ischios.',
    levelGuidance: {
      0: 'Amplitude courte jusqu’au niveau des genoux, charge légère, priorité absolue au dos plat.',
      1: 'Descente jusqu’au haut des tibias, tempo 3-1-2.',
      2: 'Charge modérée à lourde, tempo excentrique 4-1-1 avec verrouillage scapulaire constant.'
    }
  },
  {
    id: 'strg_l_extension_quadriceps_isometrie_chaise',
    name: 'Extension quadriceps avec résistance et isométrie sur chaise ou banc',
    phase: 'main',
    focus: 'lower',
    modality: 'callisthenie',
    equipmentTags: ['chair', 'incline_bench'],
    equipmentLabel: 'Chaise stable ou Banc (option : haltère léger entre les pieds)',
    posture: 'Assis sur chaise ou banc',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Préparation Militaire & Rééducation — Force Isométrique Quadriceps',
    setup: 'Asseyez-vous bien calé sur votre chaise ou sur l’extrémité de votre banc, mains tenant solidement les bords latéraux de l’assise, dos droit et abdominaux gainés. Pieds parallèles au sol.',
    execution: 'Sur une expiration de deux secondes, tendez puissamment les deux jambes devant vous (ou une jambe après l’autre en niveau débutant), pieds flexes orteils ramenés vers vous, en contractant volontairement vos quadriceps au maximum comme si vous souleviez une charge lourde. Maintenez cette contraction isométrique intense pendant quatre secondes pleines, puis inspirez en redescendant lentement sur trois secondes.',
    midCue: 'Contractez volontairement le devant des cuisses pendant quatre secondes ! L’isométrie développe une force articulaire remarquable sans aucun impact.',
    safety: 'Ne verrouillez pas brutalement l’articulation du genou et gardez le dos bien droit sans vous affaisser.',
    levelGuidance: {
      0: 'Une jambe à la fois en alternance, maintien isométrique de 3 secondes.',
      1: 'Deux jambes simultanées, maintien isométrique intense de 4 secondes.',
      2: 'Deux jambes simultanées avec haltère léger calé en sécurité entre les deux pieds, maintien de 3 secondes.'
    }
  },
  {
    id: 'strg_l_fentes_bulgares_banc_valide',
    name: 'Fentes bulgares pied arrière sur banc ou chaise (Mode Valide)',
    phase: 'main',
    focus: 'lower',
    modality: 'callisthenie',
    equipmentTags: ['chair', 'incline_bench', 'dumbbells'],
    equipmentLabel: 'Banc plat ou Chaise (poids du corps ou haltères)',
    posture: 'Debout unilatéral pied arrière surélevé (Mode Valide)',
    allowedInvalide: false,
    minLevel: 1,
    maxLevel: 2,
    sourceRef: 'Préparation Athlétique & Force Unilatérale — Bulgarian Split Squat',
    setup: 'Placez-vous debout dos à votre banc plat ou à votre chaise stable, à environ deux grands pieds de distance. Posez le dessus du pied droit derrière vous sur le banc, pied gauche solidement ancré à plat devant vous, buste droit légèrement incliné de dix degrés vers l’avant, mains sur les hanches ou un haltère dans chaque main.',
    execution: 'Sur une inspiration contrôlée de trois secondes, descendez le genou arrière vers le sol en pliant le genou avant dans l’axe exact des orteils. Descendez jusqu’à la cuisse avant parallèle au sol. Sur une expiration explosive, poussez fort dans le talon avant pour remonter. À mi-exercice, changez de jambe avec contrôle.',
    midCue: 'Changez de jambe maintenant ! Gardez le bassin carré face devant, descente lente et remontée puissante !',
    safety: 'Assurez-vous que votre pied avant est assez avancé pour que le talon reste toujours collé au sol.',
    levelGuidance: {
      1: 'Au poids du corps, mains sur les hanches, amplitude contrôlée.',
      2: 'Avec haltères dans chaque main, tempo 3-1-1.'
    }
  },
  {
    id: 'strg_l_mollets_lestes_appui',
    name: 'Élévations mollets lestées d’une main en appui chaise ou banc',
    phase: 'main',
    focus: 'lower',
    modality: 'musculation',
    equipmentTags: ['dumbbells', 'chair', 'incline_bench'],
    equipmentLabel: '1 Haltère + Chaise ou Banc stable en appui',
    posture: 'Debout en appui ferme sur chaise ou banc',
    allowedInvalide: true,
    invalideAdaptation: 'Gardez une main fermement ancrée sur le dossier de la chaise stable (ou les deux mains sur le dossier sans haltère) et les deux pieds au sol pour un équilibre absolu.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Force Bas du Corps — Triceps Sural & Stabilité de Cheville',
    setup: 'Tenez-vous debout à côté du dossier de votre chaise stable (ou face au dossier). Posez solidement votre main gauche sur le dossier pour une stabilité irréprochable, et tenez un haltère dans la main droite le long de la cuisse (ou deux mains au dossier sans haltère en niveau débutant). Pieds parallèles écartés de la largeur du bassin.',
    execution: 'Sur une expiration dynamique, montez haut sur la pointe des deux pieds en poussant à travers les gros orteils, marquez une pause isométrique nette de deux secondes au sommet, puis freinez la descente sur trois secondes jusqu’au sol. Changez l’haltère de main à mi-exercice.',
    midCue: 'Changez l’haltère de côté ! Pause nette de deux secondes tout en haut, descente freinée sur trois secondes !',
    safety: 'Ne rebondissez jamais en bas ; gardez toujours un appui solide sur la chaise.',
    levelGuidance: {
      0: 'Deux mains sur le dossier de la chaise, poids du corps, pause de 2 secondes en haut.',
      1: 'Un haltère dans une main, l’autre main fermement posée sur la chaise, deux pieds au sol.',
      2: 'Mode Valide : travail unilatéral sur une jambe avec haltère et appui d’une main ; Mode Invalide : deux pieds au sol, haltère lourd et tempo 3-3-1.'
    }
  },
  {
    id: 'strg_l_abduction_fessiers_elastique',
    name: 'Abduction des hanches assis avec résistance (Chaise ou Banc)',
    phase: 'main',
    focus: 'lower',
    modality: 'musculation',
    equipmentTags: ['chair', 'incline_bench', 'wrist_band'],
    equipmentLabel: 'Élastique placé au-dessus des genoux (ou résistance manuelle) • Chaise/Banc',
    posture: 'Assis sur chaise ou banc',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Stabilité Pelvienne & Force Latérale — Moyen et Petit Fessier',
    setup: 'Asseyez-vous dans la moitié avant de votre chaise stable ou de votre banc plat, pieds posés à plat au sol écartés de la largeur des hanches. Si votre élastique est assez large, passez-le juste au-dessus des genoux ; sinon, placez vos propres paumes à l’extérieur de vos genoux pour créer une résistance manuelle ferme et progressive. Dos droit légèrement penché de dix degrés en avant, ventre gainé.',
    execution: 'Sur une expiration de deux secondes, poussez fermement les deux genoux vers l’extérieur contre l’élastique (ou contre la résistance de vos mains) en gardant les pieds ancrés au sol. Maintenez deux secondes en ouverture maximale en sentant les côtés des fessiers se contracter fortement, puis revenez lentement sur trois secondes.',
    midCue: 'Poussez fort vers l’extérieur et tenez deux secondes ! Ce travail blinde la stabilité de vos hanches et de vos genoux !',
    safety: 'Ne laissez pas les pieds basculer brutalement sur la tranche externe ; gardez le buste long et droit.',
    levelGuidance: {
      0: 'Résistance douce, tempo lent 2-1-2.',
      1: 'Résistance modérée à forte, pause de 2 secondes en ouverture maximale.',
      2: 'Enchaînez 10 ouvertures lentes puis 15 petites pulsations rapides en fin de série.'
    }
  },

  // ===== GAINAGE & TRONC (CALLISTHÉNIE MILITAIRE / CHAISE / BANC) =====
  {
    id: 'strg_c_releves_genoux_chaise_banc',
    name: 'Relevés de genoux gainés assis sur banc ou chaise (Callisthénie tronc)',
    phase: 'main',
    focus: 'core',
    modality: 'callisthenie',
    equipmentTags: ['chair', 'incline_bench'],
    equipmentLabel: 'Banc plat ou Chaise stable',
    posture: 'Assis appui mains sur banc ou chaise',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Callisthénie — Préparation L-Sit & Compression Abdominale',
    setup: 'Asseyez-vous solidement sur votre chaise stable ou sur le bord long de votre banc plat. Saisissez fermement les rebords de l’assise avec vos deux mains de chaque côté de vos hanches, bras tendus et épaules abaissées loin des oreilles. Inclinez très légèrement le buste droit vers l’arrière de dix degrés en verrouillant puissamment vos abdominaux.',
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
    name: 'Gainage planche rigoureux (Banc inclinable, Chaise ou Sol)',
    phase: 'main',
    focus: 'core',
    modality: 'callisthenie',
    equipmentTags: ['chair', 'incline_bench'],
    equipmentLabel: 'Banc incliné/plat, Chaise calée ou Tapis',
    posture: 'Planche inclinée sur support stable ou au sol',
    allowedInvalide: true,
    invalideAdaptation: 'Utilisez l’assise d’un banc lourd ou d’une chaise parfaitement calée contre un mur, ou travaillez au sol sur les genoux et avant-bras.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Préparation Physique Militaire — Gainage Isométrique Haute Tension',
    setup: 'Installez-vous en planche soit mains ou avant-bras posés sur votre banc/chaise calé au mur, soit avant-bras au tapis. Coudes ou poignets strictement sous les épaules, pieds écartés largeur de hanches. Formez une ligne droite impeccable des talons aux épaules, fessiers serrés, cuisses toniques et nombril aspiré.',
    execution: 'Créez une tension volontaire maximale : tirez mentalement vos coudes vers vos pieds et vos pieds vers vos coudes sans bouger d’un millimètre (planche RKC). Respirez par petites expirations rythmées et maîtrisées tout en tenant la posture sans jamais laisser descendre le bassin.',
    midCue: 'Fessiers serrés, ventre bétonné, respiration régulière ! Chaque seconde renforce votre colonne et votre mental !',
    safety: 'Arrêtez et posez les genoux quelques secondes dès que le bas du dos commence à se creuser.',
    levelGuidance: {
      0: 'Planche inclinée haute (banc incliné 30-45° ou chaise calée), respiration fluide.',
      1: 'Planche basse sur assise ou avant-bras au sol, tenue continue haute tension.',
      2: 'Planche au sol RKC haute tension ou touches d’épaules lentes alternées sans aucune rotation du bassin.'
    }
  },
  {
    id: 'strg_c_rotation_russe_halteres',
    name: 'Gainage anti-rotation & Pallof assis avec haltère ou élastique',
    phase: 'main',
    focus: 'core',
    modality: 'musculation',
    equipmentTags: ['dumbbells', 'wrist_band', 'chair'],
    equipmentLabel: '1 Haltère ou Élastique aux poignets • Assis sur chaise/banc',
    posture: 'Assis sur chaise ou banc',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Préparation Athlétique — Anti-Rotation & Obliques Profonds',
    setup: 'Asseyez-vous au bord avant de votre chaise stable ou de votre banc plat, pieds solidement ancrés au sol écartés largeur d’épaules. Tenez un haltère à deux mains contre le centre de votre poitrine (ou gardez l’élastique tendu entre vos deux poignets). Auto-grandissez le dos et verrouillez toute la ceinture abdominale.',
    execution: 'Sur une expiration de deux secondes, poussez l’haltère droit devant vous bras tendus à hauteur de poitrine tout en gardant le buste strictement immobile et vertical. Puis effectuez une petite rotation lente et contrôlée des épaules de trente degrés à droite, revenez au centre, trente degrés à gauche, revenez au centre, et ramenez à la poitrine en inspirant.',
    midCue: 'Les genoux et le bassin ne bougent pas d’un millimètre ! Vos obliques freinent et contrôlent chaque degré de rotation !',
    safety: 'Si le bas du dos fatigue, gardez l’haltère plus près de la poitrine pour réduire le levier.',
    levelGuidance: {
      0: 'Haltère léger (ou élastique aux poignets), buste droit à la verticale, amplitude de rotation douce.',
      1: 'Haltère moyen bras tendus devant, contrôle précis droite-centre-gauche.',
      2: 'Légère inclinaison arrière du buste droit (15°) en maintenant le contrôle absolu du tronc.'
    }
  },

  // ===== RETOUR AU CALME MUSCULATION =====
  {
    id: 'strg_cd_retour_calme_respiratoire',
    name: 'Retour au calme cardiaque et relâchement musculaire assis',
    phase: 'cooldown',
    focus: 'core',
    posture: 'Assis sur chaise ou banc',
    modality: 'callisthenie',
    equipmentTags: ['chair', 'incline_bench'],
    equipmentLabel: 'Chaise ou Banc',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Récupération Post-Effort Civile & Militaire',
    setup: 'Posez vos haltères et votre élastique en sécurité sur le côté. Asseyez-vous confortablement sur votre chaise ou votre banc, pieds à plat au sol, mains posées paumes ouvertes sur vos cuisses, épaules basses.',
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
