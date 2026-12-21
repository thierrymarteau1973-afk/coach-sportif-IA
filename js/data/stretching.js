/**
 * Bibliothèque d'Étirements Doux & Mobilité (Séances de 15 minutes = 900 secondes)
 * Postures privilégiées : assis sur chaise, debout en appui sur la chaise, ou allongé/couché.
 * Postures élargies disponibles automatiquement en mode « Valide ».
 * Calibré sur 3 niveaux (Débutant / Moyen / Confirmé) pour mobilité articulaire, souplesse et récupération.
 */

export const STRETCHING_EXERCISES = [
  // ===== HAUT DU CORPS / NUQUE / DOS / ÉPAULES =====
  {
    id: 'str_nuque_trapezes_chaise',
    name: 'Étirement doux de la nuque et des trapèzes sur chaise',
    focus: 'upper',
    posture: 'Assis sur chaise',
    equipment: 'Chaise stable',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Récupération Posturale — Relâchement Cervico-Scapulaire',
    setup: 'Asseyez-vous confortablement sur votre chaise stable, pieds posés à plat au sol écartés de la largeur des hanches, dos droit mais détendu. Laissez le bras gauche pendre lourdement sur le côté vers le sol, ou saisissez délicatement le rebord inférieur de l’assise avec la main gauche pour ancrer l’épaule vers le bas.',
    execution: 'Inspirez en allongeant la colonne. Sur une expiration lente, inclinez doucement l’oreille droite vers l’épaule droite sans jamais monter l’épaule. Maintenez la position en respirant calmement pour sentir un étirement agréable sur le côté gauche du cou. À mi-temps, revenez très lentement au centre et passez de l’autre côté.',
    midCue: 'Revenez doucement au centre, relâchez, puis changez de côté : ancrez l’épaule droite vers le bas et inclinez l’oreille gauche vers l’épaule gauche.',
    safety: 'Ne tirez jamais brutalement sur la tête et évitez toute sensation de pincement du côté où vous inclinez.',
    levelGuidance: {
      0: 'Inclinaison libre par le seul poids de la tête, sans poser la main dessus.',
      1: 'Main gauche tenant légèrement le bord de la chaise pour approfondir l’ancrage de l’épaule.',
      2: 'Posez très délicatement le bout des doigts opposés sur la tempe sans tirer, simplement pour guider la détente.'
    }
  },
  {
    id: 'str_ouverture_pectoraux_chaise',
    name: 'Ouverture thoracique et pectoraux sur chaise',
    focus: 'upper',
    posture: 'Assis sur chaise',
    equipment: 'Chaise stable',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Mobilité Thoracique — Ouverture de la Chaîne Antérieure',
    setup: 'Asseyez-vous dans la moitié avant de votre chaise stable, pieds bien ancrés au sol à largeur du bassin, dos long. Ramenez vos deux mains derrière votre dos, soit en saisissant les côtés du dossier de la chaise derrière vous, soit en croisant doucement les doigts derrière le bassin.',
    execution: 'Sur une inspiration profonde, roulez les épaules vers l’arrière et vers le bas, rapprochez doucement les omoplates et ouvrez largement la poitrine vers l’avant. Gardez la nuque longue, menton légèrement rentré. Respirez amplement dans le haut de la poitrine en relâchant toute tension accumulée dans les épaules.',
    midCue: 'Sentez votre cage thoracique s’ouvrir sur chaque inspiration et vos pectoraux se détendre en profondeur sur chaque expiration.',
    safety: 'Ne cambrez pas excessivement le bas du dos ; gardez un léger soutien abdominal.',
    levelGuidance: {
      0: 'Mains posées sur les côtés du dossier de la chaise, ouverture douce.',
      1: 'Mains jointes derrière le dos en tirant doucement les poings vers le sol.',
      2: 'Mains jointes derrière le dos avec légère élévation contrôlée des bras vers l’arrière sans pencher le buste.'
    }
  },
  {
    id: 'str_dos_chat_chaise',
    name: 'Dos rond / dos creux mobilisateur sur chaise',
    focus: 'upper',
    posture: 'Assis sur chaise',
    equipment: 'Chaise stable',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Mobilité Articulaire Vertébrale — Flexion-Extension Segmentaire',
    setup: 'Asseyez-vous au milieu de la chaise, pieds bien à plat au sol écartés de la largeur du bassin, mains posées à plat sur le dessus de vos genoux, bras souples.',
    execution: 'Sur une inspiration lente de quatre secondes, glissez vos mains légèrement vers vos hanches, ouvrez la poitrine vers l’avant, roulez les épaules en arrière et allongez le buste vers le ciel. Sur une expiration lente de cinq secondes, faites glisser les mains vers les genoux, arrondissez doucement tout le dos vers l’arrière en rentrant le menton et le nombril. Enchaînez comme une vague fluide.',
    midCue: 'Synchronisez parfaitement le souffle et la colonne : chaque vertèbre retrouve souplesse et fluidité.',
    safety: 'Restez toujours dans une amplitude douce, surtout dans le bas du dos.',
    levelGuidance: {
      0: 'Amplitude douce et lente, sans forcer ni l’arrondi ni le creux.',
      1: 'Ajoutez une pause respiratoire de deux secondes dans chaque position extrême.',
      2: 'Enchaînez avec une légère inclinaison latérale fluide entre deux cycles.'
    }
  },
  {
    id: 'str_flancs_grand_dorsal_chaise',
    name: 'Étirement des flancs et du grand dorsal sur chaise',
    focus: 'upper',
    posture: 'Assis sur chaise',
    equipment: 'Chaise stable',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Mobilité Latérale — Libération Costale et Grand Dorsal',
    setup: 'Asseyez-vous bien centré sur votre chaise, pieds à plat au sol. Tenez fermement le bord droit de l’assise avec votre main droite pour sécuriser votre équilibre. Levez le bras gauche vers le plafond, coude légèrement souple si besoin.',
    execution: 'Inspirez en étirant le bout des doigts gauches vers le ciel. Sur l’expiration, inclinez doucement le buste vers la droite en formant un bel arc de cercle, tout en gardant les deux fesses solidement posées sur la chaise. Respirez profondément dans les côtes gauches qui s’ouvrent. À mi-temps, revenez au centre et changez de côté.',
    midCue: 'Revenez lentement au centre et changez de côté : main gauche sur l’assise, bras droit étiré par-dessus la tête vers la gauche.',
    safety: 'Ne vous penchez pas en avant et gardez la fesse opposée parfaitement ancrée sur la chaise.',
    levelGuidance: {
      0: 'Main supérieure posée derrière la tête ou sur l’épaule, coude vers le ciel, inclinaison douce.',
      1: 'Bras allongé au-dessus de la tête en maintenant un bel arc latéral continu.',
      2: 'Allongement maximal du bras supérieur avec trois respirations costales profondes de chaque côté.'
    }
  },
  {
    id: 'str_epaule_triceps_chaise',
    name: 'Étirement arrière d’épaule et triceps sur chaise',
    focus: 'upper',
    posture: 'Assis sur chaise',
    equipment: 'Chaise stable',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Récupération Musculaire — Deltoïde Postérieur & Triceps',
    setup: 'Asseyez-vous droit sur la chaise, pieds bien à plat au sol, dos allongé et épaules détendues.',
    execution: 'Amenez le bras droit tendu horizontalement devant votre poitrine vers la gauche. Avec l’avant-bras ou la main gauche posée au-dessus du coude droit (jamais sur l’articulation), ramenez doucement le bras contre votre buste en veillant à garder l’épaule droite basse loin de l’oreille. Respirez calmement. À mi-temps, relâchez et faites le bras gauche.',
    midCue: 'Relâchez doucement et passez au bras gauche devant la poitrine. Gardez l’épaule basse et la respiration ample.',
    safety: 'Ne forcez jamais en cas de gêne sur l’avant de l’épaule ; relâchez légèrement la pression.',
    levelGuidance: {
      0: 'Pression très légère, étirement doux ressenti à l’arrière de l’épaule.',
      1: 'Maintien régulier en allongeant bien les doigts de la main étirée.',
      2: 'Enchaînez sur la seconde partie avec la main derrière la nuque pour étirer doucement le triceps.'
    }
  },
  {
    id: 'str_dos_appui_chaise_debout',
    name: 'Décompression du dos et des épaules debout en appui sur la chaise',
    focus: 'upper',
    posture: 'Debout en appui sur chaise',
    equipment: 'Chaise stable calée ou lourde',
    allowedInvalide: true,
    invalideAdaptation: 'Calez la chaise contre un mur ou utilisez un support parfaitement immobile. Pieds écartés largeur d’épaules, genoux légèrement fléchis pour un équilibre absolu.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Décompression Axiale — Étirement de la Chaîne Postérieure Supérieure',
    setup: 'Placez-vous debout face au dossier de votre chaise très stable (idéalement calée contre un mur). Posez fermement les deux mains sur le haut du dossier, puis reculez lentement de deux petits pas, pieds écartés de la largeur des épaules et genoux légèrement déverrouillés.',
    execution: 'Sur une longue expiration, poussez doucement le bassin vers l’arrière en laissant le buste s’abaisser légèrement entre vos bras tendus, jusqu’à sentir un étirement long et libérateur sous les aisselles, le long des flancs et dans tout le dos. Gardez la tête alignée entre les bras sans la laisser tomber trop bas. Respirez calmement dans tout le dos.',
    midCue: 'Sentez votre colonne s’allonger et vos épaules se libérer sur chaque expiration. Genoux souples, appuis fermes.',
    safety: 'Ne descendez jamais la tête plus bas que le cœur si vous êtes sujet aux vertiges ; revenez toujours très lentement en avançant les pieds vers la chaise.',
    levelGuidance: {
      0: 'Inclinaison légère à trente degrés, mains fermes sur le haut du dossier.',
      1: 'Buste proche de l’horizontale, bras longs, genoux souples.',
      2: 'Buste à l’horizontale avec léger transfert de poids d’une hanche à l’autre pour libérer chaque grand dorsal.'
    }
  },

  // ===== BAS DU CORPS / HANCHES / JAMBES =====
  {
    id: 'str_ischios_chaise',
    name: 'Étirement doux des ischio-jambiers assis sur chaise',
    focus: 'lower',
    posture: 'Assis sur chaise',
    equipment: 'Chaise stable',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Souplesse Fonctionnelle — Chaîne Postérieure des Membres Inférieurs',
    setup: 'Asseyez-vous solidement sur le tiers avant de votre chaise stable. Gardez le pied gauche fermement à plat au sol, genou à angle droit. Tendez la jambe droite devant vous, talon posé au sol, pointe de pied légèrement ramenée vers vous, genou très légèrement souple. Posez vos deux mains en sécurité sur le haut de la cuisse gauche.',
    execution: 'Inspirez en allongeant parfaitement votre dos droit. Sur l’expiration, penchez légèrement le buste vers l’avant à partir des hanches en gardant le dos plat et la poitrine ouverte, jusqu’à ressentir un étirement doux à l’arrière de la cuisse droite. Maintenez en respirant calmement. À mi-temps, redressez-vous et changez de jambe.',
    midCue: 'Redressez-vous tranquillement, ramenez le pied droit et tendez la jambe gauche devant vous, talon au sol. Dos long et souffle apaisé.',
    safety: 'N’appuyez jamais sur le genou de la jambe tendue et n’arrondissez pas le bas du dos ; l’étirement doit rester confortable.',
    levelGuidance: {
      0: 'Genou légèrement fléchi, petite inclinaison du buste droit, mains en appui sur la cuisse fléchie.',
      1: 'Jambe tendue sans blocage, pied flexe, buste droit penché jusqu’à tension modérée.',
      2: 'Ajoutez de lents mouvements de cheville (pointe puis flexe) pour mobiliser en douceur la chaîne postérieure.'
    }
  },
  {
    id: 'str_fessier_piriforme_chaise',
    name: 'Étirement des fessiers et piriforme sur chaise (Figure 4)',
    focus: 'lower',
    posture: 'Assis sur chaise',
    equipment: 'Chaise stable',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Récupération Hanche & Sciatique — Relâchement du Piriforme',
    setup: 'Asseyez-vous bien stable sur la chaise, dos droit, pied gauche solidement posé à plat au sol. Croisez la cheville droite soit devant la cheville gauche (niveau débutant), soit au-dessus du genou gauche en formant un quatre avec les jambes. Gardez le pied droit légèrement flexe pour protéger le genou.',
    execution: 'Inspirez en grandissant la colonne. Sur l’expiration, laissez simplement le genou droit s’ouvrir doucement par gravité et, si nécessaire, inclinez très légèrement le buste droit vers l’avant de quelques centimètres jusqu’à sentir un étirement profond et agréable dans la fesse droite. Respirez lentement. À mi-temps, décroisez avec soin et changez de côté.',
    midCue: 'Décroisez doucement et passez à la jambe gauche. Respirez calmement vers la hanche pour laisser fondre la tension.',
    safety: 'Aucune douleur dans le genou : si la posture en quatre tire sur le genou, croisez simplement au niveau des chevilles.',
    levelGuidance: {
      0: 'Cheville croisée bas devant le tibia opposé ou genou soutenu doucement avec les mains.',
      1: 'Cheville posée au-dessus du genou opposé, buste droit vertical.',
      2: 'Cheville au-dessus du genou avec légère inclinaison du buste droit vers l’avant sur chaque expiration.'
    }
  },
  {
    id: 'str_mollets_appui_chaise',
    name: 'Étirement des mollets et tendons d’Achille debout en appui chaise',
    focus: 'lower',
    posture: 'Debout en appui sur chaise',
    equipment: 'Chaise stable',
    allowedInvalide: true,
    invalideAdaptation: 'Gardez les deux mains fermement posées sur le haut du dossier de la chaise stable devant vous. Pieds écartés latéralement de la largeur des hanches pour une base parfaitement sûre.',
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Mobilité Cheville — Gastrocnémien & Soléaire',
    setup: 'Tenez-vous debout face au dossier de votre chaise stable, les deux mains fermement posées dessus. Avancez le pied gauche près de la chaise et reculez le pied droit d’un pas confortable, les deux pieds parallèles pointés droit devant vous sur deux rails espacés de la largeur des hanches.',
    execution: 'Gardez la jambe arrière droite tendue et pressez doucement le talon droit vers le sol tout en fléchissant légèrement le genou avant gauche, buste droit. Sentez l’étirement propre dans tout le mollet droit. Respirez calmement. À mi-temps, ramenez le pied arrière et changez de jambe.',
    midCue: 'Revenez doucement et inversez les jambes : pied gauche loin derrière, talon ancré vers le sol, mains stables sur le dossier.',
    safety: 'Gardez le pied arrière strictement droit devant vous sans ouvrir la pointe sur le côté ; ne forcez jamais si le tendon tire trop.',
    levelGuidance: {
      0: 'Pas arrière modéré, talon bien posé au sol, étirement léger et stable.',
      1: 'Pas arrière plus ample en gardant le talon ancré et les hanches bien face à la chaise.',
      2: 'Fléchissez légèrement le genou arrière sur les dix dernières secondes de chaque côté pour cibler le muscle soléaire profond.'
    }
  },
  {
    id: 'str_psoas_chaise_laterale',
    name: 'Étirement doux du psoas-iliaque en appui assis sur chaise',
    focus: 'lower',
    posture: 'Assis latéralement sur chaise',
    equipment: 'Chaise stable sans accoudoirs',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Mobilité Pelvienne — Ouverture des Fléchisseurs de Hanche',
    setup: 'Asseyez-vous de trois-quarts sur votre chaise stable de sorte que la fesse gauche soit pleinement posée sur l’assise, pied gauche bien à plat au sol devant vous, main gauche tenant fermement le dossier pour un équilibre absolu. Laissez la jambe droite glisser légèrement vers l’arrière en dehors de l’assise, genou pointé vers le sol et orteils posés au sol.',
    execution: 'Redressez fièrement le buste et basculez légèrement le bassin en rentrant le bas-ventre et en serrant doucement la fesse droite : vous ressentez aussitôt un étirement délicat sur l’avant de la hanche droite. Respirez calmement. À mi-temps, pivotez prudemment pour étirer le côté gauche.',
    midCue: 'Revenez au centre et installez-vous de l’autre côté de la chaise pour libérer l’avant de la hanche gauche. Mains bien stables.',
    safety: 'Ne creusez jamais le bas du dos ; gardez la main sur le dossier en permanence pour la stabilité.',
    levelGuidance: {
      0: 'Recul modéré du genou, priorité à la légère rétroversion du bassin.',
      1: 'Recul plus ample avec buste grand et contraction douce de la fesse côté étiré.',
      2: 'Levez doucement le bras du côté de la jambe arrière vers le ciel pour étirer toute la chaîne antérieure.'
    }
  },
  {
    id: 'str_genou_poitrine_couche',
    name: 'Genou vers la poitrine allongé (Relâchement lombaire & hanche)',
    focus: 'lower',
    posture: 'Allongé sur le dos',
    equipment: 'Tapis de sol ou lit ferme',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Récupération Rachidienne — Décompression Lombo-Sacrée',
    setup: 'Allongez-vous confortablement sur le dos sur votre tapis, nuque longue et épaules relâchées. Gardez la jambe gauche pliée pied au sol (niveau débutant) ou allongée détendue au tapis. Ramenez doucement le genou droit vers votre poitrine en plaçant vos deux mains à l’arrière de la cuisse droite.',
    execution: 'Sur chaque expiration lente de cinq secondes, attirez très délicatement le genou droit vers votre buste sans jamais décoller les épaules ni crisper la nuque. Sentez le bas du dos s’étaler largement sur le tapis et la hanche se détendre. À mi-temps, reposez doucement le pied droit et passez au genou gauche.',
    midCue: 'Reposez doucement la jambe droite et amenez le genou gauche vers la poitrine. Profitez de la pesanteur pour relâcher tout le dos.',
    safety: 'Placez toujours les mains derrière la cuisse plutôt que sur la rotule si vos genoux sont sensibles.',
    levelGuidance: {
      0: 'Jambe opposée fléchie pied à plat au sol pour zéro tension lombaire.',
      1: 'Jambe opposée allongée détendue au sol pour ouvrir simultanément l’avant de la hanche.',
      2: 'Terminez par de lents cercles de cheville en maintenant le genou proche du buste.'
    }
  },
  {
    id: 'str_torsion_douce_couche',
    name: 'Torsion vertébrale douce allongé sur le dos',
    focus: 'core',
    posture: 'Allongé sur le dos',
    equipment: 'Tapis de sol',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Mobilité Dorsale & Récupération Parasympathique',
    setup: 'Allongez-vous sur le dos sur votre tapis, genoux fléchis et pieds posés à plat au sol collés l’un contre l’autre. Ouvrez les bras sur les côtés à quarante-cinq degrés ou en croix, paumes tournées vers le ciel, épaules lourdes et ancrées au tapis.',
    execution: 'Inspirez au centre. Sur une longue expiration, laissez descendre lentement les deux genoux ensemble vers la droite autant que cela reste confortable, tout en gardant l’omoplate gauche bien posée au sol. La tête reste centrée ou tourne très doucement à gauche. Respirez profondément dans le flanc gauche. À mi-temps, ramenez les genoux un par un au centre et passez à gauche.',
    midCue: 'Engagez doucement le ventre pour ramener vos genoux au centre, puis laissez-les descendre tranquillement vers la gauche.',
    safety: 'Ne forcez jamais les genoux vers le sol ; placez un coussin sous les genoux si besoin et stoppez immédiatement en cas de douleur lombaire.',
    levelGuidance: {
      0: 'Pieds posés au sol, petite amplitude confortable et calme.',
      1: 'Genoux descendus plus largement avec cinq respirations profondes par côté.',
      2: 'Genoux légèrement plus hauts vers le nombril avant de basculer doucement sur le côté, épaules lourdes au tapis.'
    }
  },
  {
    id: 'str_papillon_couche',
    name: 'Ouverture douce des hanches allongé (Papillon couché)',
    focus: 'lower',
    posture: 'Allongé sur le dos',
    equipment: 'Tapis de sol',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Mobilité Pelvienne — Relâchement des Adducteurs',
    setup: 'Allongez-vous sur le dos sur votre tapis, genoux fléchis, pieds à plat au sol. Rapprochez les deux plantes de pieds l’une contre l’autre. Posez vos mains confortablement sur votre ventre ou le long du corps, paumes vers le ciel.',
    execution: 'Sur une longue expiration, laissez simplement vos deux genoux s’ouvrir doucement chacun vers l’extérieur sous le seul effet de la gravité, sans jamais pousser dessus. Laissez l’intérieur des cuisses et le plancher pelvien se relâcher complètement. Respirez amplement par le ventre.',
    midCue: 'Laissez vos hanches s’alourdir un peu plus à chaque expiration. Aucune tension dans les cuisses, zéro effort musculaire.',
    safety: 'Si l’étirement à l’intérieur des cuisses est trop fort, éloignez légèrement les pieds du bassin ou glissez un coussin sous chaque cuisse.',
    levelGuidance: {
      0: 'Pieds éloignés du bassin en grand losange très confortable.',
      1: 'Pieds à distance moyenne, ouverture passive complète avec respiration lente 4-6.',
      2: 'En fin d’exercice, ramenez les mains à l’extérieur des cuisses pour refermer passivement les genoux sans effort.'
    }
  },
  {
    id: 'str_quadriceps_couche_cote',
    name: 'Étirement doux du quadriceps allongé sur le côté',
    focus: 'lower',
    posture: 'Allongé sur le côté',
    equipment: 'Tapis de sol',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Récupération Musculaire — Quadriceps sans Contrainte d’Équilibre',
    setup: 'Allongez-vous confortablement sur le côté gauche, tête posée sur le bras gauche, jambe inférieure légèrement fléchie devant vous pour une stabilité parfaite. Pliez le genou supérieur droit pour amener le talon vers la fesse et saisissez votre cheville, votre chaussette ou le bas de votre pantalon avec la main droite.',
    execution: 'Sans creuser le bas du dos, contractez très légèrement la fesse droite et alignez le genou droit dans le prolongement de votre hanche. Sentez un étirement doux sur tout le devant de la cuisse droite. Respirez calmement. À mi-temps, relâchez en douceur et tournez-vous sur l’autre côté.',
    midCue: 'Relâchez délicatement la jambe droite et installez-vous sur le côté droit pour étirer le quadriceps gauche avec calme.',
    safety: 'Ne tirez jamais brutalement sur le pied ; utilisez votre pantalon ou une serviette si la cheville est hors de portée.',
    levelGuidance: {
      0: 'Saisie souple du pantalon ou de la cheville, genou légèrement en avant de la hanche.',
      1: 'Genou parfaitement aligné dans l’axe de la hanche, fessier engagé.',
      2: 'Talon proche du fessier avec légère bascule postérieure du bassin pour cibler le droit fémoral.'
    }
  },
  {
    id: 'str_fente_basse_valide',
    name: 'Étirement psoas et chaîne antérieure en fente basse (Mode Valide)',
    focus: 'lower',
    posture: 'Chevalier servant au sol (Mode Valide)',
    equipment: 'Tapis de sol',
    allowedInvalide: false,
    minLevel: 1,
    maxLevel: 2,
    sourceRef: 'Mobilité Athlétique — Ouverture Complète des Hanches',
    setup: 'Placez-vous en position de chevalier servant sur votre tapis : genou droit posé au sol (sur un tapis plié pour le confort), pied gauche solidement posé à plat devant vous, genou gauche au-dessus de la cheville, buste droit, mains posées sur la cuisse avant.',
    execution: 'Serrez légèrement la fesse droite pour stabiliser le bassin, puis avancez doucement les hanches de quelques centimètres vers l’avant tout en gardant le dos parfaitement droit. Sentez l’ouverture profonde sur le devant de la hanche droite. Respirez calmement. À mi-temps, changez de jambe.',
    midCue: 'Reculez doucement et changez de côté : genou gauche au tapis, pied droit devant, bassin engagé et buste fier.',
    safety: 'Ne cambrez jamais le bas du dos en avançant ; protégez votre genou au sol avec un pli de tapis.',
    levelGuidance: {
      1: 'Mains posées sur la cuisse avant, avancement doux du bassin.',
      2: 'Levez le bras du côté du genou au sol vers le ciel avec légère inclinaison latérale opposée.'
    }
  },
  {
    id: 'str_auto_grandissement_couche',
    name: 'Étirement total du corps & récupération finale (Allongé ou Chaise)',
    focus: 'core',
    posture: 'Allongé sur le dos ou assis sur chaise',
    equipment: 'Tapis de sol ou chaise stable',
    allowedInvalide: true,
    minLevel: 0,
    maxLevel: 2,
    sourceRef: 'Récupération Globale — Retour au Calme Parasympathique',
    setup: 'Allongez-vous sur le dos sur votre tapis, jambes allongées, ou installez-vous confortablement au fond de votre chaise stable, pieds à plat au sol.',
    execution: 'Sur une inspiration profonde de quatre secondes, allongez doucement les deux bras au-dessus de la tête (ou vers l’avant et le haut si les épaules préfèrent) et poussez doucement vos talons loin devant vous pour étirer tout votre corps comme au réveil. Sur une longue expiration de six secondes, ramenez les bras le long du corps ou sur les cuisses et relâchez absolument tous vos muscles d’un seul coup.',
    midCue: 'Répétez encore deux fois cet étirement doux suivi d’un relâchement total. Sentez la chaleur agréable de récupération dans tout votre corps.',
    safety: 'Respirez lentement et relevez-vous sans précipitation à la fin de la séance.',
    levelGuidance: {
      0: 'Étirement doux en gardant les coudes souples et les genoux confortables.',
      1: 'Allongement alterné côté droit puis côté gauche pour décompresser la taille.',
      2: 'Enchaînez trois cycles complets d’auto-grandissement suivis de trente secondes de détente totale immobile.'
    }
  }
];
