/**
 * Bibliothèque Pilates (Séances de 45 minutes)
 * Sources ouvertes civiles & préparation posturale fonctionnelle :
 * - Méthode Joseph Pilates (centrage Powerhouse, neutre pelvien, respiration thoracique latérale)
 * - Stabilisation lombo-pelvienne (McGill / réhabilitation fonctionnelle)
 * - Exercices sur chaise stable et au sol (tapis), plus variantes debout sécurisées / libres selon le mode Valide / Invalide
 */

export const PILATES_EXERCISES = [
  // ===== ÉCHAUFFEMENT & CENTRAGE (WARMUP) =====
  {
    id: 'pil_w_respiration_centrage',
    name: 'Respiration thoracique Pilates & engagement du transverse',
    phase: 'warmup',
    focus: 'core',
    posture: 'Assis sur chaise ou allongé sur le dos',
    equipment: 'Chaise stable ou tapis de sol',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Pilates Classique — Respiration Thoracique & Powerhouse',
    setup: 'Installez-vous assis à l’avant d’une chaise stable, pieds posés à plat au sol écartés de la largeur du bassin, genoux à quatre-vingt-dix degrés, dos auto-grandi sans toucher le dossier ; ou allongé sur le dos sur tapis, genoux fléchis, pieds à plat. Placez vos deux mains sur les côtés de votre cage thoracique, doigts tournés vers l’avant, coudes relâchés et épaules basses.',
    execution: 'Inspirez lentement par le nez pendant trois secondes en écartant les côtes latéralement sous vos mains, sans gonfler le ventre ni monter les épaules. Expirez longuement par la bouche entrouverte pendant quatre secondes comme pour faire de la buée sur un miroir : rentrez délicatement le nombril vers la colonne vertébrale et remontez légèrement le plancher pelvien comme une fermeture éclair interne. Gardez ce maintien à trente pour cent sur la respiration suivante.',
    midCue: 'Sentez votre taille s’affiner sur chaque expiration et votre colonne s’allonger par le sommet du crâne. Votre centre est solide et verrouillé.',
    safety: 'Ne creusez jamais le bas du dos et ne crispez pas la nuque. L’engagement abdominal est profond et progressif, jamais brutal.',
    levelGuidance: {
      0: 'Engagement doux à vingt-cinq pour cent, rythme lent de quatre secondes par souffle.',
      1: 'Maintien constant du transverse pendant toute l’inspiration thoracique.',
      2: 'Maintien profond continu associé à un auto-agrandissement maximal de la colonne.'
    }
  },
  {
    id: 'pil_w_horloge_pelvienne',
    name: 'Horloge pelvienne & mobilité lombaire au sol ou sur chaise',
    phase: 'warmup',
    focus: 'lower',
    posture: 'Allongé sur le dos ou assis sur chaise',
    equipment: 'Tapis de sol ou chaise stable',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Pilates Fonctionnel — Mobilité Lombo-Pelvienne',
    setup: 'Allongez-vous sur le dos sur votre tapis, genoux pliés, pieds à plat écartés de la largeur des hanches, talons à une trentaine de centimètres des fessiers, bras allongés le long du corps paumes au sol, nuque longue. Variante chaise : assis sur l’avant de la chaise, pieds solidement ancrés, mains posées sur les cuisses.',
    execution: 'Imaginez un cadran d’horloge posé sur votre bas-ventre : midi au nombril, six heures au pubis. Sur l’expiration, basculez doucement le bassin vers midi en plaquant délicatement le bas du dos vers le tapis, sans décoller les fessiers. Sur l’inspiration, revenez par le neutre puis basculez très légèrement vers six heures. Enchaînez lentement avec une fluidité totale, puis stabilisez au centre exact, en bassin neutre.',
    midCue: 'Le mouvement est subtil, précis et entièrement piloté par votre bas-ventre, jamais en poussant fort dans les jambes. Épaules lourdes et détendues.',
    safety: 'Aucune douleur dans les lombaires : restez toujours dans une micro-amplitude confortable et fluide.',
    levelGuidance: {
      0: 'Bascule avant-arrière douce (midi / six heures) sur une petite amplitude.',
      1: 'Ajoutez de lents cercles complets du bassin dans un sens puis dans l’autre.',
      2: 'Cercles pelviens lents avec contrôle millimétré sans aucun mouvement des genoux.'
    }
  },
  {
    id: 'pil_w_mobilite_scapulaire',
    name: 'Protraction et rétraction scapulaire sur chaise',
    phase: 'warmup',
    focus: 'upper',
    posture: 'Assis sur chaise',
    equipment: 'Chaise stable',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Anatomie Fonctionnelle — Centrage de la Ceinture Scapulaire',
    setup: 'Asseyez-vous bien droit sur une chaise stable, pieds à plat au sol, genoux dans l’axe des hanches, buste long et auto-grandi. Tendez les deux bras droit devant vous à hauteur des épaules, paumes face à face, doigts longs et joints, coudes souples.',
    execution: 'Sur l’inspiration, avancez vos doigts de trois à cinq centimètres devant vous en laissant vos omoplates glisser autour des côtes, sans arrondir le haut du dos ni avancer la tête. Sur l’expiration, glissez les omoplates l’une vers l’autre et légèrement vers le bas dans les poches arrière imaginaires, en ouvrant la poitrine. Tempo lent : deux secondes aller, deux secondes retour.',
    midCue: 'Sentez vos omoplates coulisser proprement sur votre cage thoracique. Les épaules restent toujours loin des oreilles.',
    safety: 'Gardez la nuque longue et le menton légèrement rentré ; ne basculez pas le buste en avant.',
    levelGuidance: {
      0: 'Amplitude modérée, bras légèrement sous la ligne des épaules si besoin.',
      1: 'Bras exactement à hauteur d’épaules avec engagement continu du transverse.',
      2: 'Enchaînez ensuite des cercles lents des bras tendus en gardant les côtes parfaitement fixes.'
    }
  },

  // ===== BLOC PRINCIPAL — HAUT DU CORPS (UPPER) =====
  {
    id: 'pil_u_hundred_assis',
    name: 'La Centaine adaptée sur chaise (Seated Hundred)',
    phase: 'main',
    focus: 'upper',
    posture: 'Assis sur chaise',
    equipment: 'Chaise stable',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Méthode Pilates — The Hundred (Adaptation Chaise)',
    setup: 'Asseyez-vous au bord avant de votre chaise stable, pieds fermement posés à plat au sol écartés de la largeur du bassin. Grandissez votre colonne, puis inclinez légèrement le buste droit d’une dizaine de degrés vers l’arrière en engageant fortement le ventre, sans arrondir le dos. Tendez les bras le long du corps légèrement vers l’avant, paumes tournées vers le sol, épaules basses et omoplates stabilisées.',
    execution: 'Effectuez des battements énergiques, courts et contrôlés des bras tendus de haut en bas sur cinq centimètres d’amplitude, comme si vous tapotiez fermement la surface de l’eau. Synchronisez votre souffle : inspirez sur cinq battements rapides par le nez, expirez sur cinq battements toniques par la bouche en creusant encore plus le ventre.',
    midCue: 'Bras tendus et toniques jusqu’au bout des doigts ! Votre buste reste immobile comme une statue malgré les battements dynamiques.',
    safety: 'Si le bas du dos se fait sentir, redressez le buste à la verticale stricte et accentuez l’engagement du bas-ventre.',
    levelGuidance: {
      0: 'Buste droit à la verticale, battements fluides et rythmés sans tension cervicale.',
      1: 'Légère inclinaison arrière du buste droit (10°), battements vigoureux et précis.',
      2: 'Inclinaison à 15° avec décollement alterné d’un talon puis de l’autre en gardant le tronc verrouillé.'
    }
  },
  {
    id: 'pil_u_swimming_sol',
    name: 'Nage Pilates au sol (Swimming — Chaîne postérieure)',
    phase: 'main',
    focus: 'upper',
    posture: 'Allongé sur le ventre au sol',
    equipment: 'Tapis de sol',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Pilates Classique — Swimming & Renforcement Dorsal',
    setup: 'Allongez-vous à plat ventre sur votre tapis, jambes allongées et écartées de la largeur des hanches, dessus des pieds au sol. Allongez les bras devant vous ou coudes légèrement fléchis en losange si les épaules sont raides, paumes face au sol. Front légèrement décollé à deux centimètres du tapis, regard orienté strictement vers le sol pour garder la nuque longue. Pressez délicatement le pubis dans le tapis et rentrez le nombril comme pour glisser un glaçon sous votre ventre.',
    execution: 'Sur l’expiration, allongez puis décollez simultanément le bras droit et la jambe gauche de quelques centimètres seulement en cherchant la longueur avant la hauteur. Inspirez en reposant avec contrôle. Sur l’expiration suivante, changez : bras gauche et jambe droite. Gardez le bassin totalement immobile sur le tapis.',
    midCue: 'Allongez-vous du bout des doigts jusqu’au bout des orteils ! Travail profond des dorsaux et des épaules, zéro pincement lombaire.',
    safety: 'Ne relevez jamais le menton ; gardez le nombril aspiré vers la colonne pour protéger les lombaires.',
    levelGuidance: {
      0: 'Uniquement les bras en alternance, jambes posées au sol, tempo lent 3-1-3.',
      1: 'Bras et jambe opposés en alternance contrôlée avec pause d’une seconde en haut.',
      2: 'Décollement simultané des quatre membres à deux centimètres et battements alternés fluides (Swimming complet).'
    }
  },
  {
    id: 'pil_u_cercles_bras_chaise',
    name: 'Cercles de bras Pilates & ouverture thoracique sur chaise',
    phase: 'main',
    focus: 'upper',
    posture: 'Assis sur chaise',
    equipment: 'Chaise stable',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Pilates Postural — Dissociation Épaules / Cage Thoracique',
    setup: 'Asseyez-vous bien stable au centre de la chaise, pieds solidement ancrés au sol à largeur de bassin, colonne longue et neutre. Allongez les deux bras sur les côtés à hauteur d’épaules ou légèrement en dessous, paumes tournées vers le bas, doigts étirés comme pour toucher les murs opposés.',
    execution: 'Engagez votre centre pour empêcher vos côtes de partir en avant. Dessinez des cercles précis et tendus de la taille d’un ballon de handball avec les bras tendus, en expirant sur un cercle et en inspirant sur le suivant. Gardez la cage thoracique parfaitement calme et les trapèzes détendus. À mi-parcours, inversez le sens des cercles.',
    midCue: 'Inversez maintenant le sens de vos cercles ! Gardez les bras actifs jusqu’au bout des doigts et les épaules loin des oreilles.',
    safety: 'Abaissez légèrement les bras sous la ligne des épaules en cas de fatigue des deltoïdes ; ne cambrez jamais le bas du dos.',
    levelGuidance: {
      0: 'Petits cercles lents, bras légèrement en dessous de la ligne des épaules.',
      1: 'Bras strictement à l’horizontale, rythme constant et tension isométrique continue.',
      2: 'Grands cercles contrôlés avec paumes tournées vers le ciel sur la seconde moitié pour engager les fixateurs d’omoplates.'
    }
  },
  {
    id: 'pil_u_swan_prep',
    name: 'Préparation du Cygne (Swan Prep — Extension dorsale)',
    phase: 'main',
    focus: 'upper',
    posture: 'Allongé sur le ventre au sol',
    equipment: 'Tapis de sol',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Pilates Classique — Swan Dive Preparation',
    setup: 'Allongez-vous sur le ventre, jambes allongées largeur de hanches, coups de pied posés au tapis. Placez vos avant-bras au sol de chaque côté de la tête en position de chandelier, coudes pliés à quatre-vingt-dix degrés, paumes à plat au sol à hauteur des oreilles. Front posé ou à un centimètre du sol, nuque étirée, nombril aspiré vers la colonne.',
    execution: 'Sur l’inspiration, glissez d’abord vos omoplates vers le bas du dos, puis allongez le haut de la colonne et soulevez doucement la poitrine et la tête en un seul bloc, sans pousser fort dans les mains. Sentez le travail entre vos omoplates. Maintenez deux secondes en haut en gardant les côtes basses en contact avec le tapis, puis expirez en redescendant vertèbre par vertèbre.',
    midCue: 'Pensez longueur plutôt que hauteur ! Vos muscles du haut du dos font le travail, pas vos mains.',
    safety: 'Gardez les fessiers légèrement engagés et le nombril rentré ; aucune compression dans le bas du dos.',
    levelGuidance: {
      0: 'Micro-extension thoracique avec avant-bras posés au sol en appui doux.',
      1: 'Soulevez la poitrine en décollant légèrement les mains et avant-bras d’un centimètre du tapis.',
      2: 'Décollez poitrine et bras en chandelier, tendez les bras devant vous sur l’expiration puis revenez en chandelier avant de reposer.'
    }
  },
  {
    id: 'pil_u_spine_twist_chaise',
    name: 'Rotation thoracique Pilates (Spine Twist) sur chaise',
    phase: 'main',
    focus: 'upper',
    posture: 'Assis sur chaise',
    equipment: 'Chaise stable',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Pilates Classique — Spine Twist',
    setup: 'Asseyez-vous solidement sur la chaise, pieds à plat collés ou largeur du bassin, deux ischions également ancrés sur l’assise. Croisez les mains sur vos épaules opposées (niveau débutant) ou ouvrez les bras en croix à hauteur d’épaules, paumes vers l’avant. Auto-grandissez votre colonne comme si le sommet du crâne repoussait le plafond.',
    execution: 'Inspirez pour grandir la colonne. Sur une expiration en deux temps courts — souffle, souffle — faites pivoter uniquement la cage thoracique, les épaules et la tête d’un seul bloc vers la droite, en gardant les hanches et les genoux totalement immobiles. Inspirez en revenant exactement au centre, puis expirez en deux temps vers la gauche.',
    midCue: 'Vérifiez que vos deux genoux restent strictement à la même hauteur : le bassin est coulé dans le béton, seul le haut du dos pivote !',
    safety: 'Ne forcez jamais la torsion avec les bras ; la rotation vient exclusivement des muscles obliques et dorsaux.',
    levelGuidance: {
      0: 'Mains posées sur les épaules opposées, rotation douce sur un temps d’expiration.',
      1: 'Bras ouverts en croix, expiration pulsée en deux temps pour affiner le contrôle.',
      2: 'Bras en croix avec maintien isométrique de deux secondes en fin de rotation et grandissement maximal.'
    }
  },
  {
    id: 'pil_u_pushup_chaise_pilates',
    name: 'Pompes Pilates inclinées en appui chaise stable',
    phase: 'main',
    focus: 'upper',
    posture: 'Debout en appui sur chaise stable',
    equipment: 'Chaise très stable calée contre un mur',
    allowedInvalide: true,
    invalideAdaptation: 'Calez impérativement le dossier ou l’avant de la chaise contre un mur pour zéro glissement. Gardez les pieds bien écartés de la largeur des épaules pour un polygone de sustentation maximal.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Pilates & Callisthénie Posturale — Contrôle Scapulaire en Chaîne Fermée',
    setup: 'Placez votre chaise solidement calée contre un mur. Posez les deux mains fermement sur les bords latéraux du dossier haut (plus facile) ou de l’assise (plus intense), bras tendus sous les épaules. Reculez les pieds d’un grand pas, écartés de la largeur des épaules, corps gainé formant une ligne droite des talons au sommet du crâne.',
    execution: 'Sur une inspiration contrôlée en trois secondes, fléchissez les coudes en les gardant proches des côtes à quarante-cinq degrés pour amener la poitrine vers le support. Maintenez le gainage abdominal strict. Sur une expiration tonique en deux secondes, repoussez fermement la chaise pour revenir bras tendus sans verrouiller brutalement les coudes.',
    midCue: 'Corps droit comme une planche ! Les hanches ne tombent pas et les coudes restent près du buste. Excellent contrôle !',
    safety: 'Ne laissez jamais le bas du dos se creuser. Si la chaise risque de bouger, travaillez mains contre un mur solide.',
    levelGuidance: {
      0: 'Appui haut (dossier stable ou mur), amplitude modérée, tempo lent 3-1-2.',
      1: 'Appui sur l’assise de la chaise calée contre un mur, amplitude complète contrôlée.',
      2: 'Appui sur l’assise avec tempo excentrique 4 secondes à la descente et pause isométrique 2 secondes en bas.'
    }
  },
  {
    id: 'pil_u_triceps_sol_pont',
    name: 'Extension triceps Pilates & ouverture pectorale au sol',
    phase: 'main',
    focus: 'upper',
    posture: 'Allongé sur le dos',
    equipment: 'Tapis de sol',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Pilates Matwork — Stabilisation Thoraco-Scapulaire',
    setup: 'Allongez-vous sur le dos, genoux fléchis, pieds à plat au sol écartés largeur du bassin, bassin neutre, nuque longue. Tendez les deux bras à la verticale vers le plafond au-dessus des épaules, paumes face à face, omoplates lourdes et ancrées dans le tapis.',
    execution: 'Engagez fortement le transverse pour fixer les côtes au sol. Sur l’expiration, abaissez lentement les deux bras tendus vers l’arrière au-dessus de la tête sans jamais laisser les côtes se soulever ni le dos se creuser. Arrêtez-vous dès que les côtes veulent décoller. Sur l’inspiration, ramenez les bras en arc de cercle par les côtés le long du corps puis vers le plafond.',
    midCue: 'Gardez vos côtes basses lourdement ancrées dans le tapis ! Le contrôle du centre est la clé de cet exercice.',
    safety: 'Limitez l’amplitude vers l’arrière si une épaule pince ; travaillez toujours sans douleur articulaire.',
    levelGuidance: {
      0: 'Bras à quarante-cinq degrés vers l’arrière, pieds au sol bien stables.',
      1: 'Amplitude complète vers l’arrière avec contrôle costal strict, tempo 3-1-3.',
      2: 'Exécutez le mouvement jambes en chaise renversée (genoux au-dessus des hanches, tibias parallèles au sol).'
    }
  },

  // ===== BLOC PRINCIPAL — BAS DU CORPS (LOWER) =====
  {
    id: 'pil_l_shoulder_bridge',
    name: 'Pont d’épaules Pilates (Shoulder Bridge)',
    phase: 'main',
    focus: 'lower',
    posture: 'Allongé sur le dos au sol',
    equipment: 'Tapis de sol',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Pilates Classique — Articulation Vertébrale & Chaîne Postérieure',
    setup: 'Allongez-vous sur le dos sur votre tapis, genoux fléchis, pieds posés à plat au sol parallèles et écartés de la largeur exacte des hanches, talons proches des fessiers sans tension dans les genoux. Bras longs posés au sol de chaque côté, paumes vers le tapis, épaules ouvertes et nuque libre sans coussin épais.',
    execution: 'Inspirez pour préparer. Sur l’expiration, basculez le bassin en rétroversion, engagez les fessiers et les ischio-jambiers, puis décollez lentement le bassin et la colonne vertèbre par vertèbre jusqu’à former une belle ligne diagonale des genoux aux omoplates. Inspirez en haut en vérifiant que les genoux restent parallèles. Expirez en redéroulant la colonne vertèbre après vertèbre du haut vers le bas jusqu’au neutre.',
    midCue: 'Poussez uniformément dans vos deux talons et vos gros orteils ! Fessiers actifs, côtes rentrées et nuque totalement détendue.',
    safety: 'Ne montez jamais sur les cervicales : le poids reste uniquement sur les omoplates et les pieds.',
    levelGuidance: {
      0: 'Montée et descente articulées fluides, pieds bien à plat au sol.',
      1: 'Ajoutez une pause isométrique de trois secondes en haut en contractant fort les fessiers.',
      2: 'En position haute stable, décollez alternativement un pied de deux centimètres ou tendez une jambe dans l’axe sans laisser tomber la hanche.'
    }
  },
  {
    id: 'pil_l_marche_assise_chaise',
    name: 'Marche Pilates assise & contrôle psoas-transverse',
    phase: 'main',
    focus: 'lower',
    posture: 'Assis sur chaise',
    equipment: 'Chaise stable',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Pilates sur Chaise — Dissociation Hanche / Bassin',
    setup: 'Asseyez-vous dans la moitié avant d’une chaise stable, pieds à plat au sol écartés de la largeur du bassin, genoux à angle droit. Posez vos mains de chaque côté de l’assise pour un léger repère tactile sans vous affaisser. Allongez la colonne vertébrale et verrouillez votre sangle abdominale.',
    execution: 'Sur une expiration contrôlée en trois secondes, soulevez doucement le genou droit de dix à quinze centimètres vers le plafond tout en gardant le buste strictement vertical, sans jamais reculer le dos ni pencher sur le côté gauche. Maintenez une seconde en haut, puis inspirez en reposant le pied avec la légèreté d’une plume. Alternez ensuite avec la jambe gauche.',
    midCue: 'Aucun balancement du buste ! Votre bassin reste fixe et droit pendant que la hanche travaille proprement.',
    safety: 'Si le dos s’arrondit, réduisez la hauteur du genou à cinq centimètres : la qualité posturale prime toujours.',
    levelGuidance: {
      0: 'Lever de genou modéré (5 à 10 cm) avec mains légèrement posées sur les côtés de la chaise.',
      1: 'Lever de genou à 15 cm, bras croisés sur la poitrine, pause isométrique de 2 secondes.',
      2: 'Levez le genou, tendez lentement la jambe devant vous à l’horizontale sur l’expiration, repliez puis reposez sans bouger le buste.'
    }
  },
  {
    id: 'pil_l_side_kick_allonge',
    name: 'Coups de pied latéraux allongé (Side Kick — Moyen fessier)',
    phase: 'main',
    focus: 'lower',
    posture: 'Allongé sur le côté au sol',
    equipment: 'Tapis de sol',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Pilates Classique — Side Kick Series (Stabilité Latérale de Hanche)',
    setup: 'Allongez-vous sur le côté droit sur votre tapis, bras droit tendu sous votre tête qui repose confortablement dessus, main gauche posée à plat devant votre poitrine pour stabiliser parfaitement le buste. Pliez légèrement la jambe inférieure à quarante-cinq degrés pour créer une base très stable, et allongez la jambe supérieure dans l’axe du corps, pied flexe. Créez un tout petit creux sous la taille inférieure pour aligner le bassin.',
    execution: 'Engagez le centre. Sur l’expiration, montez la jambe supérieure tendue de trente centimètres vers le plafond en poussant par le talon, orteils pointés droit devant vous (ne tournez pas la pointe vers le ciel). Inspirez en redescendant lentement sans reposer complètement la jambe. À mi-exercice, changez de côté avec calme.',
    midCue: 'Pensez à changer de côté maintenant si ce n’est pas déjà fait ! Travail ciblé du moyen fessier, essentiel pour votre équilibre au quotidien.',
    safety: 'Ne basculez pas les hanches vers l’arrière : les deux os du bassin restent empilés l’un au-dessus de l’autre.',
    levelGuidance: {
      0: 'Jambe inférieure bien fléchie pour stabilité maximale, élévations lentes de haut en bas.',
      1: 'Élévations lentes suivies de petits battements contrôlés en haut de mouvement.',
      2: 'Balancier avant-arrière lent (Side Kick) sur deux temps d’expiration devant et une inspiration derrière sans bouger le bassin.'
    }
  },
  {
    id: 'pil_l_clamshell',
    name: 'Coquillage Pilates (Clamshell — Rotateurs externes de hanche)',
    phase: 'main',
    focus: 'lower',
    posture: 'Allongé sur le côté au sol',
    equipment: 'Tapis de sol',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Kinésithérapie & Pilates — Renforcement des Stabilisateurs Pelviens',
    setup: 'Allongez-vous sur un côté, tête posée sur votre bras inférieur tendu ou sur un coussin fin, main supérieure posée devant le buste au sol. Fléchissez les deux genoux à environ quarante-cinq degrés devant vous en gardant les talons exactement dans l’alignement des fessiers et de la colonne.',
    execution: 'Collez fermement vos deux pieds l’un contre l’autre. Sur l’expiration, ouvrez le genou supérieur vers le plafond comme un coquillage qui s’entrouvre, uniquement grâce à la contraction du fessier profond, sans jamais laisser le bassin rouler en arrière. Marquez une pause d’une seconde en haut, puis inspirez en refermant lentement. Changez de côté à mi-parcours.',
    midCue: 'Changez de côté avec contrôle ! Sentez la brûlure saine dans le côté du fessier, bassin toujours parfaitement vertical.',
    safety: 'Si la hanche roule en arrière, réduisez l’ouverture du genou pour garder une exécution pure.',
    levelGuidance: {
      0: 'Pieds posés au sol, ouverture lente et précise sur trois secondes.',
      1: 'Pause isométrique de deux secondes en haut à chaque répétition.',
      2: 'Décollez les deux pieds de dix centimètres du tapis tout en effectuant l’ouverture du genou.'
    }
  },
  {
    id: 'pil_l_mollets_appui_chaise',
    name: 'Élévations sur pointes Pilates en appui chaise (Relevés)',
    phase: 'main',
    focus: 'lower',
    posture: 'Debout en appui sur le dossier de chaise',
    equipment: 'Chaise stable',
    allowedInvalide: true,
    invalideAdaptation: 'Gardez les deux mains fermement posées sur le dossier de la chaise stable devant vous pendant toute la durée de l’exercice. Pieds parallèles écartés de la largeur du bassin.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Pilates Debout & Proprioception Cheville-Mollet',
    setup: 'Placez-vous debout face au dossier de votre chaise stable, à une longueur d’avant-bras. Posez les deux mains à plat et en sécurité sur le haut du dossier, épaules basses. Pieds parallèles écartés de la largeur du bassin, genoux déverrouillés, ventre engagé et sommet du crâne étiré vers le ciel.',
    execution: 'Sur une expiration contrôlée de deux secondes, montez lentement sur la pointe des deux pieds en répartissant le poids de façon égale entre le gros orteil et le deuxième orteil, sans jamais laisser les chevilles partir vers l’extérieur. Maintenez deux secondes en haut en serrant les fessiers et le ventre, puis descendez lentement sur trois secondes.',
    midCue: 'Montée fluide, descente freinée sur trois secondes ! Vos chevilles restent parfaitement dans l’axe, votre posture est royale.',
    safety: 'Ne quittez pas l’appui du dossier si votre équilibre oscille ; reposez immédiatement les talons si une crampe apparaît.',
    levelGuidance: {
      0: 'Deux mains stables sur le dossier, montée modérée et contrôlée.',
      1: 'Montée haute complète avec maintien isométrique de deux secondes au sommet.',
      2: 'En mode Valide : mains effleurant à peine le dossier ou alternance lente pied droit / pied gauche (Prancing Pilates).'
    }
  },
  {
    id: 'pil_l_extension_jambe_chaise',
    name: 'Extension de jambe contrôlée sur chaise (Quadriceps & alignement)',
    phase: 'main',
    focus: 'lower',
    posture: 'Assis sur chaise',
    equipment: 'Chaise stable',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Pilates Fonctionnel — Renforcement Quadriceps sans Impact',
    setup: 'Asseyez-vous bien stable sur la chaise, dos long sans vous affaisser contre le dossier, pieds posés à plat au sol écartés de la largeur des hanches. Mains posées sur les hanches ou tenant légèrement les bords de l’assise. Engagez la sangle abdominale.',
    execution: 'Sur une expiration de trois secondes, dépliez lentement le genou droit pour tendre la jambe devant vous, pied flexe (orteils ramenés vers le tibia), en contractant fermement le devant de la cuisse sans jamais soulever la fesse droite ni arrondir le dos. Maintenez deux secondes jambe tendue, puis inspirez en ramenant le pied au sol sur trois secondes. Alternez droite et gauche.',
    midCue: 'Allongez par le talon et grandissez le dos au moment où la jambe se tend ! Zéro élan, cent pour cent maîtrise.',
    safety: 'Ne verrouillez pas brutalement l’articulation du genou ; gardez une contraction musculaire fluide du quadriceps.',
    levelGuidance: {
      0: 'Extension fluide à trois secondes avec maintien d’une seconde.',
      1: 'Maintien isométrique de trois secondes jambe tendue et flexe-pointe contrôlé de la cheville.',
      2: 'Maintien de trois secondes puis trois petits cercles lents de la jambe tendue avant de reposer.'
    }
  },
  {
    id: 'pil_l_single_leg_stretch',
    name: 'Étirement d’une jambe Pilates (Single Leg Stretch)',
    phase: 'main',
    focus: 'lower',
    posture: 'Allongé sur le dos au sol',
    equipment: 'Tapis de sol',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Pilates Classique — Série Abdominale des Cinq',
    setup: 'Allongez-vous sur le dos sur votre tapis, tête posée confortablement au sol (nuque longue) ou légèrement relevée au niveau des omoplates pour le niveau confirmé. Amenez les jambes en chaise renversée ou gardez un pied au sol en niveau débutant. Plaquer délicatement le centre sans écraser les lombaires, bras le long du corps ou mains proches des genoux.',
    execution: 'Sur une expiration tonique, allongez la jambe droite devant vous en diagonale haute à quarante-cinq degrés (ou plus haut si le dos tire), en pointant les orteils et en verrouillant le nombril vers le tapis. Sur l’inspiration, ramenez le genou droit au-dessus de la hanche. Changez sur l’expiration suivante avec la jambe gauche. Le bassin ne bouge pas d’un millimètre.',
    midCue: 'Rentrez le ventre encore plus fort à chaque allongement de jambe ! Contrôle absolu du bassin, fluidité exemplaire.',
    safety: 'Si le bas du dos décolle du tapis, pointez la jambe plus haut vers le plafond ou gardez la tête posée au sol.',
    levelGuidance: {
      0: 'Tête au sol, un pied reste posé au tapis pendant que l’autre jambe s’allonge vers le haut à 60°.',
      1: 'Tête au sol, deux jambes en chaise renversée, allongement alterné à 45° sur tempo lent.',
      2: 'Omoplates légèrement décollées du tapis (C-curve), mains guidant le genou fléchi, allongement alterné précis à 30-45°.'
    }
  },
  {
    id: 'pil_l_fente_pilates_valide',
    name: 'Fente Pilates descendante contrôlée (Debout libre — Mode Valide)',
    phase: 'main',
    focus: 'lower',
    posture: 'Debout libre',
    equipment: 'Aucun matériel',
    allowedInvalide: false,
    minLevel: 1,
    maxLevel: 2,
    sourceRef: 'Pilates Debout Athlétique — Contrôle Excentrique Unilatéral',
    setup: 'Placez-vous debout, pieds parallèles écartés de la largeur du bassin. Faites un grand pas en arrière avec le pied gauche, talon arrière décollé, buste parfaitement vertical, mains posées sur les hanches ou bras tendus devant vous. Engagez le centre et alignez le genou avant au-dessus de la cheville.',
    execution: 'Sur une inspiration lente de trois secondes, descendez verticalement le genou arrière vers le sol en gardant le buste droit et le bassin neutre. Arrêtez-vous à quelques centimètres du sol sans jamais heurter le genou. Sur une expiration dynamique, repoussez fermement dans le talon avant pour remonter. Changez de jambe à mi-temps.',
    midCue: 'Changez de jambe maintenant ! Descente verticale lente, poussée puissante et buste fier.',
    safety: 'Le genou avant ne rentre jamais vers l’intérieur ; gardez les pieds sur deux rails parallèles, jamais sur une seule ligne.',
    levelGuidance: {
      1: 'Amplitude modérée contrôlée, mains sur les hanches.',
      2: 'Amplitude complète avec rotation thoracique contrôlée du buste vers la jambe avant en position basse.'
    }
  },

  // ===== BLOC PRINCIPAL — CENTRE / GAINAGE (CORE) =====
  {
    id: 'pil_c_dead_bug',
    name: 'Insecte Mort Pilates (Dead Bug — Stabilisation anti-extension)',
    phase: 'main',
    focus: 'core',
    posture: 'Allongé sur le dos au sol',
    equipment: 'Tapis de sol',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Stuart McGill & Pilates Clinique — Anti-Extension Lombaire',
    setup: 'Allongez-vous sur le dos sur votre tapis, nuque longue et détendue, épaules loin des oreilles. Montez les deux bras tendus à la verticale vers le plafond, paumes face à face. Placez vos genoux exactement au-dessus de vos hanches, tibias parallèles au sol (ou pieds posés au sol pour débuter). Verrouillez votre sangle abdominale pour garder le bas du dos stable.',
    execution: 'Sur une expiration lente de trois secondes, abaissez simultanément le bras droit vers l’arrière et tendez la jambe gauche vers l’avant en diagonale haute, sans que le bas du dos ne se cambre d’un seul millimètre. Inspirez en revenant proprement au centre. Alternez ensuite bras gauche et jambe droite.',
    midCue: 'Bras et jambe opposés, contrôle chirurgical ! Votre dos reste imperturbable sur le tapis, votre centre fait un travail d’élite.',
    safety: 'Dès que le bas du dos tend à se creuser, réduisez l’amplitude de la jambe ou tapotez simplement le talon au sol genou plié.',
    levelGuidance: {
      0: 'Genoux pliés, tapotez alternativement un talon au sol tout en gardant les bras verticaux (Toe Taps).',
      1: 'Bras opposé vers l’arrière et tapotement du talon opposé genou fléchi.',
      2: 'Extension complète bras et jambe opposés à trente degrés du sol avec tempo 3-1-3.'
    }
  },
  {
    id: 'pil_c_quadrupedie_bird_dog',
    name: 'Équilibre quadrupédique (Bird Dog — Gainage croisé)',
    phase: 'main',
    focus: 'core',
    posture: 'À quatre pattes sur tapis',
    equipment: 'Tapis de sol',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'McGill Big 3 & Pilates — Stabilité Vertébrale Multidirectionnelle',
    setup: 'Placez-vous à quatre pattes sur votre tapis : poignets exactement sous les épaules, doigts bien écartés pour répartir l’appui, genoux exactement sous les hanches, écartés de la largeur du bassin. Dos parfaitement plat comme une table, regard vers le tapis entre les mains, nombril rentré vers la colonne.',
    execution: 'Sur une expiration de trois secondes, faites glisser puis allongez lentement le bras droit devant vous à hauteur d’épaule et la jambe gauche derrière vous à hauteur de hanche, talon poussé vers l’arrière. Imaginez un verre d’eau posé sur le bas de votre dos : rien ne doit bouger. Maintenez deux secondes, inspirez en reposant avec douceur, puis inversez.',
    midCue: 'Ne cherchez pas à lever la jambe haut : cherchez la longueur horizontale parfaite ! Bassin parallèle au sol.',
    safety: 'Si les poignets sont sensibles, travaillez sur les poings fermés neutres ou sur les avant-bras ; en mode débutant, glissez simplement pied et main au sol sans décoller.',
    levelGuidance: {
      0: 'Allongez un seul membre à la fois (uniquement un bras, puis uniquement une jambe) en gardant trois appuis solides.',
      1: 'Bras et jambe opposés simultanés avec pause de deux secondes en alignement parfait.',
      2: 'Maintien de trois secondes puis léger rapprochement coude-genou sous le ventre avant de réallonger.'
    }
  },
  {
    id: 'pil_c_demi_roll_back',
    name: 'Demi-enroulé arrière assis (Half Roll Back sur chaise ou tapis)',
    phase: 'main',
    focus: 'core',
    posture: 'Assis sur tapis ou bord avant de chaise',
    equipment: 'Tapis de sol ou chaise stable',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Pilates Classique — Contrôle Excentrique des Abdominaux',
    setup: 'Asseyez-vous au tapis genoux fléchis, pieds bien à plat écartés largeur du bassin (ou assis sur la moitié avant d’une chaise stable, pieds ancrés au sol). Tendez les bras droit devant vous à hauteur des épaules, paumes face à face, épaules basses et colonne longue.',
    execution: 'Inspirez pour grandir. Sur l’expiration, basculez le bassin en arrondissant doucement le bas du dos en forme de C, et descendez lentement le buste vers l’arrière sur vingt à trente degrés en creusant profondément le ventre. Maintenez deux secondes en respirant dans les côtes, puis expirez en revenant vous redresser exactement sur vos ischions.',
    midCue: 'Les pieds restent collés au sol, les épaules restent loin des oreilles et tout le contrôle vient de votre sangle abdominale.',
    safety: 'Arrêtez la descente dès que vous sentez une tension dans le bas du dos ou que vos pieds veulent décoller.',
    levelGuidance: {
      0: 'Mains posées légèrement derrière les cuisses pour guider une petite bascule arrière fluide.',
      1: 'Bras tendus devant, descente contrôlée à vingt-cinq degrés avec pause de deux secondes.',
      2: 'En position inclinée stable, ouvrez un bras en rotation contrôlée sur l’expiration puis revenez avant de remonter.'
    }
  },
  {
    id: 'pil_c_planche_avant_bras',
    name: 'Gainage planche Pilates (Avant-bras au sol ou mains sur chaise)',
    phase: 'main',
    focus: 'core',
    posture: 'Allongé face au sol ou en appui chaise stable',
    equipment: 'Tapis de sol ou chaise calée contre un mur',
    allowedInvalide: true,
    invalideAdaptation: 'Optez au choix pour la planche inclinée mains sur chaise calée contre un mur (très accessible et zéro chute) ou sur genoux et avant-bras au tapis.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Préparation Physique Militaire & Pilates — Gainage Isométrique Global',
    setup: 'Placez-vous soit en planche inclinée, mains fermement posées sur l’assise d’une chaise calée contre un mur, soit au sol sur les avant-bras, coudes exactement sous les épaules, genoux au sol (débutant) ou jambes tendues sur les pointes de pieds. Nuque dans le prolongement du dos, regard vers vos mains.',
    execution: 'Repoussez activement le sol ou la chaise avec vos bras pour dégager les épaules. Basculez légèrement le bassin en rétroversion, serrez les fessiers et aspirez le nombril vers la colonne. Maintenez cette ligne droite rigoureuse en respirant calmement et régulièrement par la cage thoracique sans jamais bloquer le souffle.',
    midCue: 'Respirez régulièrement ! Ne laissez pas le bassin descendre. Tenue exemplaire, vous êtes solide comme du granit !',
    safety: 'Dès que le bas du dos creuse ou tremble excessivement, posez doucement les genoux et reprenez votre souffle trois secondes.',
    levelGuidance: {
      0: 'Planche inclinée sur chaise stable ou au sol sur les genoux, séries fractionnées si nécessaire.',
      1: 'Planche complète avant-bras et pointes de pieds au sol, maintien continu et respiration contrôlée.',
      2: 'Planche complète avec léger transfert de poids avant-arrière par les chevilles (Plank Saw) ou décollement alterné d’un pied.'
    }
  },
  {
    id: 'pil_c_equilibre_debout_valide',
    name: 'Équilibre Pilates sur une jambe (Standing Leg Lift — Mode Valide)',
    phase: 'main',
    focus: 'core',
    posture: 'Debout libre',
    equipment: 'Aucun matériel',
    allowedInvalide: false,
    minLevel: 1,
    maxLevel: 2,
    sourceRef: 'Pilates Fonctionnel — Proprioception & Alignement Unipodal',
    setup: 'Placez-vous debout, pieds parallèles largeur du bassin, colonne auto-grandie, mains sur les hanches ou bras ouverts sur les côtés pour la stabilité. Ancrez solidement le pied gauche dans le sol sur trois points : talon, base du gros orteil et base du petit orteil.',
    execution: 'Sur l’expiration, transférez calmement votre poids sur la jambe gauche sans déhancher, et montez le genou droit à hauteur de hanche, tibia relâché. Maintenez la posture parfaitement immobile pendant cinq secondes en respirant dans les côtes, puis reposez doucement. Changez de côté à chaque cycle.',
    midCue: 'Grandissez-vous sur votre jambe d’appui ! Le moyen fessier et les obliques verrouillent votre bassin à l’horizontale.',
    safety: 'Gardez un point d’appui à proximité si besoin ; gardez le genou d’appui très légèrement souple.',
    levelGuidance: {
      1: 'Montée du genou à quatre-vingt-dix degrés avec maintien de trois à cinq secondes.',
      2: 'Montée du genou suivie d’une extension lente de la jambe devant vous puis sur le côté sans reposer le pied.'
    }
  },

  // ===== RETOUR AU CALME PILATES (COOLDOWN) =====
  {
    id: 'pil_cd_spine_stretch',
    name: 'Étirement de la colonne Pilates (Spine Stretch assis)',
    phase: 'cooldown',
    focus: 'core',
    posture: 'Assis sur chaise ou au sol',
    equipment: 'Chaise stable ou tapis',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Pilates Classique — Spine Stretch Forward',
    setup: 'Asseyez-vous bien stable sur votre chaise, pieds à plat écartés légèrement plus large que les hanches, mains posées sur vos cuisses. Dos long, épaules basses et détendues.',
    execution: 'Inspirez profondément pour grandir votre colonne. Sur une longue expiration, enroulez d’abord le menton vers la poitrine, puis le haut du dos, puis le milieu du dos en laissant glisser vos mains le long de vos tibias, tout en gardant le nombril doucement rentré comme pour passer par-dessus un gros ballon. Inspirez en bas dans l’arrière des côtes, puis expirez en déroulant lentement vertèbre après vertèbre jusqu’à la verticale.',
    midCue: 'Sentez chaque vertèbre s’espacer agréablement. Aucune précipitation : savourez ce retour au calme mérité.',
    safety: 'Si vous ressentez une gêne en descendant bas, arrêtez l’enroulement au niveau des genoux en appui sur les avant-bras.',
    levelGuidance: {
      0: 'Enroulement doux avec avant-bras posés sur les cuisses en position basse.',
      1: 'Enroulement fluide jusqu’aux tibias avec respiration costale postérieure.',
      2: 'Enroulement complet avec maintien respiratoire de deux cycles profonds en position basse.'
    }
  },
  {
    id: 'pil_cd_decompression_genoux',
    name: 'Décompression lombaire & respiration apaisante au sol ou sur chaise',
    phase: 'cooldown',
    focus: 'lower',
    posture: 'Allongé sur le dos ou assis sur chaise',
    equipment: 'Tapis de sol ou chaise stable',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Pilates Récupération — Décompression Vertébrale',
    setup: 'Allongez-vous sur le dos sur votre tapis et ramenez doucement vos deux genoux vers la poitrine, mains posées sur les tibias ou l’arrière des cuisses, tête lourde au sol. Variante chaise : assis au fond de la chaise, dos relâché contre le dossier, mains posées sur le ventre.',
    execution: 'Sur chaque expiration lente de cinq secondes, pressez très légèrement les genoux vers vous ou laissez tout votre dos s’enfoncer dans le tapis ou le dossier. Si vous êtes allongé, effectuez de très petits bercements circulaires pour masser le sacrum et relâcher profondément les lombaires.',
    midCue: 'Relâchez complètement les abdominaux, la mâchoire et les épaules. Votre séance de Pilates est parfaitement intégrée.',
    safety: 'Ne tirez jamais sur les rotules ; placez les mains à l’arrière des cuisses si les genoux sont sensibles.',
    levelGuidance: {
      0: 'Respiration douce et immobile, mains derrière les cuisses ou assis calé au dossier.',
      1: 'Bercements circulaires très lents pour masser le bas du dos.',
      2: 'Enchaînez avec une légère torsion douce genoux d’un côté puis de l’autre en gardant les deux épaules au sol.'
    }
  }
];
