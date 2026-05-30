/* ============================================================================
   QUIZ PHYSIO — Banque de 150 questions d’examen (PY.0110 / PY.0111)
   ----------------------------------------------------------------------------
   7 modules. 3 types : flashcard | qcm | dragdrop.
   Pour ajouter une question : copie un objet et adapte-le (mêmes champs).
     flashcard : { id, type:"flashcard", theme, question, answer, explanation? }
     qcm       : { id, type:"qcm", theme, question, options:[...], correct:<index>, explanation? }
     dragdrop  : { id, type:"dragdrop", theme, question, zones:[{id,accepts,placeholder,icon?}], labels:[{id,text}], explanation? }
   Choix du nombre / du thème : géré par l’écran d’accueil (engine.js).
   ========================================================================== */

const QUESTIONS = [
  {
    "id": "cardio-debit",
    "type": "qcm",
    "theme": "Cardiovasculaire",
    "question": "Comment calcule-t-on le débit cardiaque (DC) ?",
    "options": [
      "Fréquence cardiaque × Volume d’éjection systolique",
      "Pression artérielle × Résistances périphériques",
      "Volume télédiastolique − Volume télésystolique",
      "Fréquence cardiaque × Pression artérielle moyenne"
    ],
    "correct": 0,
    "explanation": "DC = FC × VES. Au repos : ~70 bpm × ~70 mL ≈ 5 L/min."
  },
  {
    "id": "cardio-ves",
    "type": "flashcard",
    "theme": "Cardiovasculaire",
    "question": "Comment définit-on le volume d’éjection systolique (VES) ?",
    "answer": "VES = VTD − VTS (volume télédiastolique − volume télésystolique). Soit ~120 − 50 = 70 mL.",
    "explanation": "Le VTD est le volume max en fin de remplissage ; le VTS est le volume résiduel après éjection."
  },
  {
    "id": "cardio-fe",
    "type": "qcm",
    "theme": "Cardiovasculaire",
    "question": "Quelle est la valeur normale de la fraction d’éjection (FE) du ventricule gauche ?",
    "options": [
      "60 – 70 %",
      "30 – 40 %",
      "90 – 100 %",
      "10 – 20 %"
    ],
    "correct": 0,
    "explanation": "FE = (VES / VTD) × 100 ≈ 70/120 ≈ 60-70 %. Une FE abaissée signe une insuffisance cardiaque."
  },
  {
    "id": "cardio-starling",
    "type": "flashcard",
    "theme": "Cardiovasculaire",
    "question": "Énonce la loi de Frank-Starling.",
    "answer": "Plus le ventricule est rempli (précharge / VTD élevé), plus la force de contraction et donc le VES sont grands : le cœur adapte le volume éjecté au volume de remplissage.",
    "explanation": "Mécanisme intrinsèque au myocarde, indépendant du système nerveux."
  },
  {
    "id": "cardio-b1",
    "type": "qcm",
    "theme": "Cardiovasculaire",
    "question": "Le premier bruit cardiaque (B1) correspond à la fermeture de quelles valves ?",
    "options": [
      "Les valves auriculo-ventriculaires (mitrale et tricuspide)",
      "Les valves sigmoïdes (aortique et pulmonaire)",
      "Uniquement la valve aortique",
      "Uniquement la valve pulmonaire"
    ],
    "correct": 0,
    "explanation": "B1 = fermeture des valves AV (début de la systole ventriculaire). B2 = fermeture des valves sigmoïdes (début de la diastole)."
  },
  {
    "id": "cardio-ecg",
    "type": "dragdrop",
    "theme": "Cardiovasculaire",
    "question": "L’électrocardiogramme : associe chaque onde à l’événement électrique qu’elle représente.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Dépolarisation des oreillettes",
        "icon": "🅿️"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Dépolarisation des ventricules",
        "icon": "📈"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Repolarisation des ventricules",
        "icon": "📉"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Onde P"
      },
      {
        "id": "l2",
        "text": "Complexe QRS"
      },
      {
        "id": "l3",
        "text": "Onde T"
      }
    ],
    "explanation": "P = dépolarisation auriculaire ; QRS = dépolarisation ventriculaire (masque la repolarisation auriculaire) ; T = repolarisation ventriculaire."
  },
  {
    "id": "cardio-noeud",
    "type": "qcm",
    "theme": "Cardiovasculaire",
    "question": "Quelle structure est le pacemaker naturel (rythmeur) du cœur ?",
    "options": [
      "Le nœud sino-auriculaire (sinusal)",
      "Le nœud auriculo-ventriculaire",
      "Le faisceau de His",
      "Les fibres de Purkinje"
    ],
    "correct": 0,
    "explanation": "Le nœud sino-auriculaire impose le rythme (~75/min). Le nœud AV introduit un délai avant les ventricules."
  },
  {
    "id": "cardio-pa",
    "type": "flashcard",
    "theme": "Cardiovasculaire",
    "question": "De quoi dépend la pression artérielle (PA) moyenne ?",
    "answer": "PA = Débit cardiaque × Résistances périphériques totales.",
    "explanation": "Augmenter le DC ou vasoconstricter (↑ résistances) augmente la PA. Valeurs normales : 120/80 mmHg."
  },
  {
    "id": "cardio-dc-valeur",
    "type": "qcm",
    "theme": "Cardiovasculaire",
    "question": "Quel est l’ordre de grandeur du débit cardiaque au repos chez l’adulte ?",
    "options": [
      "≈ 5 L/min",
      "≈ 0,5 L/min",
      "≈ 20 L/min",
      "≈ 50 L/min"
    ],
    "correct": 0,
    "explanation": "Repos ≈ 5 L/min. À l’effort il peut atteindre 20-25 L/min (jusqu’à ~35 L/min chez l’athlète)."
  },
  {
    "id": "card-1",
    "type": "qcm",
    "theme": "Cardiovasculaire",
    "question": "Quelle est la séquence correcte des 4 phases du cycle cardiaque ?",
    "options": [
      "Éjection → contraction isovolumétrique → relaxation isovolumétrique → remplissage",
      "Contraction isovolumétrique → éjection → relaxation isovolumétrique → remplissage",
      "Remplissage → relaxation isovolumétrique → contraction isovolumétrique → éjection",
      "Contraction isovolumétrique → remplissage → éjection → relaxation isovolumétrique"
    ],
    "correct": 1,
    "explanation": "Le cycle débute par la systole auriculaire (remplissage), puis la contraction isovolumétrique (valves fermées, pression monte), suivie de l'éjection ventriculaire, et enfin la relaxation isovolumétrique avant un nouveau remplissage."
  },
  {
    "id": "card-2",
    "type": "qcm",
    "theme": "Cardiovasculaire",
    "question": "Lors de la contraction isovolumétrique, qu'arrive-t-il au volume du ventricule ?",
    "options": [
      "Il augmente progressivement",
      "Il diminue de moitié",
      "Il reste constant car toutes les valves sont fermées",
      "Il diminue car la valve aortique s'ouvre immédiatement"
    ],
    "correct": 2,
    "explanation": "La contraction isovolumétrique se déroule valves AV et valves sigmoïdes toutes fermées ; la pression monte sans que le volume intraventriculaire ne change, d'où le terme « isovolumétrique »."
  },
  {
    "id": "card-3",
    "type": "qcm",
    "theme": "Cardiovasculaire",
    "question": "Le bruit cardiaque B2 correspond à :",
    "options": [
      "La fermeture des valves auriculo-ventriculaires (mitrale et tricuspide)",
      "L'ouverture des valves sigmoïdes aortique et pulmonaire",
      "La fermeture des valves sigmoïdes aortique et pulmonaire",
      "La contraction des muscles papillaires"
    ],
    "correct": 2,
    "explanation": "B2 est produit par la fermeture des valves sigmoïdes (aortique et pulmonaire) en fin de systole ventriculaire. B1 correspond, lui, à la fermeture des valves AV."
  },
  {
    "id": "card-4",
    "type": "qcm",
    "theme": "Cardiovasculaire",
    "question": "Quel est le potentiel de repos des cardiomyocytes (cellules contractiles) ?",
    "options": [
      "−60 mV, instable",
      "−70 mV, comme un neurone",
      "−85 à −90 mV, stable",
      "0 mV, dépolarisé en permanence"
    ],
    "correct": 2,
    "explanation": "Les cardiomyocytes ont un potentiel de repos stable d'environ −85 à −90 mV, grâce à la prédominance du K⁺ intracellulaire. Les cellules du nœud sinusal ont un potentiel plus bas (−60 mV) et instable, ce qui explique leur automaticité."
  },
  {
    "id": "card-5",
    "type": "qcm",
    "theme": "Cardiovasculaire",
    "question": "Où sont localisés les barorécepteurs artériels impliqués dans le baroréflexe ?",
    "options": [
      "Dans les artérioles musculaires et les capillaires",
      "Dans la paroi de l'aorte et des artères carotides",
      "Dans l'oreillette droite et le nœud AV",
      "Dans les veines caves et l'oreillette gauche"
    ],
    "correct": 1,
    "explanation": "Les barorécepteurs artériels se trouvent dans la paroi de l'arche aortique (nerf de Cyon) et des artères carotides (nerf de Héring). Ils détectent les variations de pression et déclenchent un réflexe nerveux pour ajuster la FC et la résistance périphérique."
  },
  {
    "id": "card-6",
    "type": "qcm",
    "theme": "Cardiovasculaire",
    "question": "Une fréquence cardiaque de repos à 45 bpm chez un sportif correspond à :",
    "options": [
      "Une tachycardie pathologique",
      "Une fibrillation ventriculaire",
      "Une bradycardie physiologique liée à l'entraînement",
      "Une insuffisance cardiaque débutante"
    ],
    "correct": 2,
    "explanation": "La bradycardie d'entraînement (FC < 60 bpm) est physiologique chez l'athlète : l'hypertrophie cardiaque et une plus grande compliance ventriculaire permettent un VES plus élevé, donc un débit cardiaque maintenu avec moins de battements."
  },
  {
    "id": "card-7",
    "type": "qcm",
    "theme": "Cardiovasculaire",
    "question": "La postcharge ventriculaire gauche correspond principalement à :",
    "options": [
      "Le volume de sang qui remplit le ventricule en diastole",
      "La fréquence de stimulation par le nœud sinusal",
      "La pression aortique que le ventricule doit surmonter pour éjecter le sang",
      "La force de contraction des muscles papillaires"
    ],
    "correct": 2,
    "explanation": "La postcharge est la résistance à l'éjection : chez un individu sain, elle est principalement représentée par la pression dans l'aorte. Une hypertension artérielle augmente la postcharge et réduit le VES."
  },
  {
    "id": "card-8",
    "type": "flashcard",
    "theme": "Cardiovasculaire",
    "question": "Qu'est-ce que la précharge ventriculaire et quel en est l'effet sur le volume d'éjection systolique ?",
    "answer": "La précharge est le volume de sang qui remplit le ventricule en fin de diastole (volume télédiastolique). Plus la précharge est élevée, plus les fibres myocardiques sont étirées, ce qui — selon la loi de Frank-Starling — génère une contraction plus forte et augmente le VES.",
    "explanation": "La précharge reflète le retour veineux. Elle dépend du volume sanguin, de la pompe musculaire, de la pompe respiratoire et de la compliance veineuse. Toute augmentation du retour veineux accroît la précharge et donc le VES."
  },
  {
    "id": "card-9",
    "type": "flashcard",
    "theme": "Cardiovasculaire",
    "question": "Quel est le rôle du nœud auriculo-ventriculaire (nœud AV) dans la conduction cardiaque ?",
    "answer": "Le nœud AV introduit un délai de conduction (environ 100–200 ms) entre la dépolarisation des oreillettes et celle des ventricules, permettant aux oreillettes de se contracter et de compléter le remplissage ventriculaire avant que les ventricules ne se contractent.",
    "explanation": "Ce délai est rendu possible par la dépolarisation plus lente des cellules du nœud AV. L'anneau fibreux isole électriquement les oreillettes des ventricules, de sorte que la seule voie de passage est le nœud AV, puis le faisceau de His et les fibres de Purkinje."
  },
  {
    "id": "card-10",
    "type": "flashcard",
    "theme": "Cardiovasculaire",
    "question": "Comment le monoxyde d'azote (NO) agit-il sur la circulation locale pendant l'exercice ?",
    "answer": "Le NO est produit par les cellules endothéliales en réponse à l'augmentation du flux sanguin. Il diffuse vers les cellules musculaires lisses adjacentes, provoque leur relaxation et entraîne une vasodilatation locale, augmentant le débit sanguin vers les muscles actifs.",
    "explanation": "Le NO a une demi-vie très courte (< 10 s) et agit de façon localisée. Il améliore l'apport en O₂ et nutriments, facilite l'évacuation des déchets métaboliques (CO₂, lactate) et limite la hausse excessive de la résistance périphérique à l'effort."
  },
  {
    "id": "card-11",
    "type": "flashcard",
    "theme": "Cardiovasculaire",
    "question": "Quels mécanismes favorisent le retour veineux vers le cœur contre la gravité ?",
    "answer": "Trois mécanismes principaux : (1) les valvules veineuses empêchent le reflux du sang ; (2) la pompe musculaire — les contractions des muscles squelettiques compriment les veines et propulsent le sang vers le cœur ; (3) la pompe respiratoire — l'inspiration crée une dépression intrathoracique qui aspire le sang vers les veines centrales.",
    "explanation": "En position verticale, la gravité s'oppose au retour veineux depuis les membres inférieurs. Ces trois mécanismes compensent cette force. La stimulation sympathique peut aussi contracter les veines et mobiliser le réservoir veineux."
  },
  {
    "id": "card-12",
    "type": "dragdrop",
    "theme": "Cardiovasculaire",
    "question": "Associe chaque structure du système de conduction cardiaque à son rôle fonctionnel en glissant chaque étiquette vers la bonne zone.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Structure initiatrice",
        "icon": "⚡"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Structure de délai"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Structure de diffusion rapide"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Nœud sino-auriculaire"
      },
      {
        "id": "l2",
        "text": "Nœud auriculo-ventriculaire"
      },
      {
        "id": "l3",
        "text": "Fibres de Purkinje"
      }
    ],
    "explanation": "Le nœud sino-auriculaire (SA) est le pacemaker naturel : il initie chaque potentiel d'action. Le nœud AV introduit un délai protecteur avant de transmettre l'influx aux ventricules. Les fibres de Purkinje propagent ensuite très rapidement l'onde de dépolarisation dans toute la paroi ventriculaire, assurant une contraction coordonnée."
  },
  {
    "id": "card-13",
    "type": "dragdrop",
    "theme": "Cardiovasculaire",
    "question": "Classe chacun des trois événements suivants dans la bonne phase du cycle cardiaque en glissant l'étiquette vers la zone correspondante.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Phase à volume constant, pression montante",
        "icon": "❤️"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Phase d'ouverture des valves sigmoïdes"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Phase à volume constant, pression descendante"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Contraction isovolumétrique"
      },
      {
        "id": "l2",
        "text": "Éjection ventriculaire"
      },
      {
        "id": "l3",
        "text": "Relaxation isovolumétrique"
      }
    ],
    "explanation": "Durant la contraction isovolumétrique, toutes les valves sont fermées et la pression ventriculaire monte sans que le volume change. L'éjection commence quand la pression dépasse la pression aortique et que les valves sigmoïdes s'ouvrent. La relaxation isovolumétrique survient après la fermeture des valves sigmoïdes (bruit B2) : la pression chute, le volume reste constant jusqu'à l'ouverture des valves AV."
  },
  {
    "id": "neuro-depol",
    "type": "qcm",
    "theme": "Neurophysiologie",
    "question": "Lors de la dépolarisation du potentiel d’action, quel ion entre massivement dans le neurone ?",
    "options": [
      "Le sodium (Na⁺)",
      "Le potassium (K⁺)",
      "Le calcium (Ca²⁺)",
      "Le chlorure (Cl⁻)"
    ],
    "correct": 0,
    "explanation": "Ouverture des canaux Na⁺ voltage-dépendants → entrée de Na⁺ → dépolarisation jusqu’à ~+30 mV."
  },
  {
    "id": "neuro-types",
    "type": "flashcard",
    "theme": "Neurophysiologie",
    "question": "Cite les 3 grands types de neurones selon leur fonction.",
    "answer": "Neurones sensitifs (afférents), neurones moteurs (efférents) et interneurones.",
    "explanation": "Afférents : vers le SNC. Efférents : vers les effecteurs. Interneurones : relient les neurones entre eux."
  },
  {
    "id": "neuro-repos",
    "type": "qcm",
    "theme": "Neurophysiologie",
    "question": "Quelle est la valeur approximative du potentiel de repos d’un neurone ?",
    "options": [
      "≈ −70 mV",
      "≈ 0 mV",
      "≈ +30 mV",
      "≈ +70 mV"
    ],
    "correct": 0,
    "explanation": "Repos ≈ −70 mV. Seuil de déclenchement ≈ −55 mV, pic du PA ≈ +30 mV."
  },
  {
    "id": "neuro-repol",
    "type": "qcm",
    "theme": "Neurophysiologie",
    "question": "Qu’est-ce qui provoque la phase de repolarisation du potentiel d’action ?",
    "options": [
      "La sortie de K⁺ (canaux potassiques voltage-dépendants)",
      "L’entrée de Na⁺",
      "L’entrée de Cl⁻",
      "La sortie de Ca²⁺"
    ],
    "correct": 0,
    "explanation": "Après le pic, les canaux K⁺ s’ouvrent : la sortie de K⁺ ramène le potentiel vers le repos."
  },
  {
    "id": "neuro-saltatoire",
    "type": "flashcard",
    "theme": "Neurophysiologie",
    "question": "Qu’est-ce que la conduction saltatoire ?",
    "answer": "La propagation du potentiel d’action « de saut en saut » d’un nœud de Ranvier au suivant, dans les axones myélinisés. Elle accélère fortement la conduction.",
    "explanation": "Les canaux Na⁺ sont concentrés aux nœuds. Vitesse : jusqu’à 120 m/s (myélinisé) vs < 3 m/s (non myélinisé)."
  },
  {
    "id": "neuro-neurone",
    "type": "dragdrop",
    "theme": "Neurophysiologie",
    "question": "Anatomie fonctionnelle du neurone : place chaque partie selon son rôle.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Reçoit les signaux des autres neurones",
        "icon": "🌿"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Conduit le potentiel d’action",
        "icon": "➰"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Libère les neurotransmetteurs",
        "icon": "🔘"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Dendrites"
      },
      {
        "id": "l2",
        "text": "Axone"
      },
      {
        "id": "l3",
        "text": "Terminaison présynaptique"
      }
    ],
    "explanation": "Dendrites (réception) → corps cellulaire → cône axonique (gâchette) → axone (conduction) → terminaison (libération des neurotransmetteurs)."
  },
  {
    "id": "neuro-myeline",
    "type": "qcm",
    "theme": "Neurophysiologie",
    "question": "Quelles cellules forment la gaine de myéline dans le système nerveux CENTRAL ?",
    "options": [
      "Les oligodendrocytes",
      "Les cellules de Schwann",
      "Les astrocytes",
      "La microglie"
    ],
    "correct": 0,
    "explanation": "Oligodendrocytes = myéline du SNC ; cellules de Schwann = myéline du SNP. Piège classique !"
  },
  {
    "id": "neuro-tout-ou-rien",
    "type": "flashcard",
    "theme": "Neurophysiologie",
    "question": "Explique la « loi du tout ou rien » du potentiel d’action.",
    "answer": "Si le stimulus atteint le seuil (~−55 mV), un PA d’amplitude constante est déclenché ; sinon rien. L’intensité du stimulus est codée par la FRÉQUENCE des PA, pas par leur amplitude.",
    "explanation": "L’amplitude du PA (~100 mV) reste fixe quelle que soit la force du stimulus au-delà du seuil."
  },
  {
    "id": "neu-1",
    "type": "qcm",
    "theme": "Neurophysiologie",
    "question": "Quel rôle principal distingue les astrocytes parmi les cellules gliales du SNC ?",
    "options": [
      "Former les gaines de myéline autour des axones",
      "Assurer la nutrition, le soutien et réguler la transmission synaptique",
      "Tapisser les cavités de l'encéphale et favoriser la circulation du LCR",
      "Détruire les microbes et les débris cellulaires"
    ],
    "correct": 1,
    "explanation": "Les astrocytes, en forme d'étoile, ont un double rôle : nutrition et soutien des neurones, et régulation de la transmission synaptique. Les oligodendrocytes forment la myéline, les épendymocytes tapissent les cavités, et la microglie joue un rôle immunitaire."
  },
  {
    "id": "neu-2",
    "type": "qcm",
    "theme": "Neurophysiologie",
    "question": "Quelle cellule gliale du système nerveux périphérique est l'équivalent fonctionnel des oligodendrocytes du SNC ?",
    "options": [
      "Les astrocytes",
      "Les épendymocytes",
      "Les cellules de Schwann",
      "Les cellules satellites gliales"
    ],
    "correct": 2,
    "explanation": "Les cellules de Schwann forment les gaines de myéline autour des axones du SNP, tout comme les oligodendrocytes le font dans le SNC. Les cellules satellites gliales soutiennent les neurones dans les ganglions du SNP mais ne produisent pas de myéline."
  },
  {
    "id": "neu-3",
    "type": "qcm",
    "theme": "Neurophysiologie",
    "question": "Comment l'intensité d'un stimulus est-elle codée dans la fibre nerveuse après déclenchement d'un potentiel d'action ?",
    "options": [
      "Par une amplitude croissante de chaque potentiel d'action",
      "Par une durée plus longue de chaque potentiel d'action",
      "Par une fréquence plus élevée de potentiels d'action",
      "Par l'activation d'un plus grand nombre de canaux Na⁺ par PA"
    ],
    "correct": 2,
    "explanation": "Conformément à la loi du tout ou rien, chaque PA a une amplitude fixe (~100 mV). L'intensité du stimulus est codée en fréquence : plus le stimulus est intense, plus les PA se succèdent rapidement."
  },
  {
    "id": "neu-4",
    "type": "qcm",
    "theme": "Neurophysiologie",
    "question": "Quelle est la principale différence entre une synapse électrique et une synapse chimique ?",
    "options": [
      "La synapse chimique est plus rapide que la synapse électrique",
      "La synapse électrique utilise des neurotransmetteurs, la synapse chimique non",
      "La synapse électrique transmet le signal via des connexons (gap junctions) et peut être bidirectionnelle",
      "La synapse chimique ne nécessite aucun délai synaptique"
    ],
    "correct": 2,
    "explanation": "La synapse électrique fonctionne grâce à des connexons formant des gap junctions qui relient directement les cytoplasmes des deux cellules ; la transmission peut être bidirectionnelle et est très rapide. La synapse chimique utilise des neurotransmetteurs, implique un délai synaptique (0,5–1 ms) et est unidirectionnelle."
  },
  {
    "id": "neu-5",
    "type": "qcm",
    "theme": "Neurophysiologie",
    "question": "À la jonction neuromusculaire, quel neurotransmetteur est libéré et sur quel type de récepteur agit-il principalement ?",
    "options": [
      "Noradrénaline sur des récepteurs muscariniques",
      "Acétylcholine sur des récepteurs nicotiniques",
      "Acétylcholine sur des récepteurs muscariniques",
      "GABA sur des récepteurs ionotropes"
    ],
    "correct": 1,
    "explanation": "La jonction neuromusculaire utilise l'acétylcholine (ACh) qui se fixe sur des récepteurs nicotiniques ionotropes. Ces récepteurs-canaux laissent passer Na⁺ et K⁺, provoquant une dépolarisation rapide du sarcolemme."
  },
  {
    "id": "neu-6",
    "type": "qcm",
    "theme": "Neurophysiologie",
    "question": "Dans le système nerveux autonome, quel neurotransmetteur est libéré par les neurones postganglionnaires sympathiques ?",
    "options": [
      "Acétylcholine sur des récepteurs nicotiniques",
      "Acétylcholine sur des récepteurs muscariniques",
      "Noradrénaline sur des récepteurs muscariniques",
      "Noradrénaline sur des récepteurs adrénergiques"
    ],
    "correct": 3,
    "explanation": "Les neurones postganglionnaires du système sympathique libèrent de la noradrénaline (NA) qui agit sur des récepteurs adrénergiques. À l'inverse, les neurones postganglionnaires parasympathiques libèrent de l'ACh sur des récepteurs muscariniques."
  },
  {
    "id": "neu-7",
    "type": "flashcard",
    "theme": "Neurophysiologie",
    "question": "Quelle est la différence entre la période réfractaire absolue et la période réfractaire relative ?",
    "answer": "Durant la période réfractaire absolue (~1 ms), aucun nouveau PA ne peut être déclenché, quelles que soient l'intensité du stimulus, car les canaux sodiques sont inactivés. Durant la période réfractaire relative (> 1 ms), un nouveau PA est possible mais nécessite un stimulus plus intense que la normale, car les canaux potassiques restent ouverts (hyperpolarisation).",
    "explanation": "La réfractarité absolue est due à l'inactivation des canaux Na⁺ voltage-dépendants ; la réfractarité relative est due à l'ouverture prolongée des canaux K⁺. Ces deux périodes garantissent la propagation unidirectionnelle du PA et limitent la fréquence maximale de décharge (~1000 Hz)."
  },
  {
    "id": "neu-8",
    "type": "flashcard",
    "theme": "Neurophysiologie",
    "question": "Qu'est-ce qu'un PPSE et qu'est-ce qu'un PPSI ? Quels ions sont impliqués dans chaque cas ?",
    "answer": "Le PPSE (Potentiel Post-Synaptique Excitateur) est une dépolarisation locale transitoire causée par l'ouverture de canaux à Na⁺ : les ions Na⁺ entrent dans la cellule. Le PPSI (Potentiel Post-Synaptique Inhibiteur) est une hyperpolarisation locale transitoire causée par l'ouverture de canaux à Cl⁻ (entrée) ou à K⁺ (sortie).",
    "explanation": "Les PPSE et PPSI sont des potentiels gradués dont l'amplitude est proportionnelle à l'intensité du stimulus. Leur sommation spatiale et temporelle au niveau du cône axonique détermine si le seuil (~−55 mV) est atteint et si un PA est déclenché."
  },
  {
    "id": "neu-9",
    "type": "flashcard",
    "theme": "Neurophysiologie",
    "question": "Quelle est la différence entre les racines dorsales et les racines ventrales de la moelle épinière ?",
    "answer": "Les racines dorsales contiennent les axones sensoriels (afférents) : elles transmettent les informations de la périphérie vers le SNC. Les racines ventrales contiennent les axones moteurs (efférents) : elles transmettent les commandes du SNC vers les effecteurs.",
    "explanation": "Ce principe, dit loi de Bell-Magendie, organise la moelle épinière en voies montantes (sensitives, dorsales) et descendantes (motrices, ventrales). Les motoneurones sont situés dans la corne ventrale de la moelle épinière."
  },
  {
    "id": "neu-10",
    "type": "flashcard",
    "theme": "Neurophysiologie",
    "question": "Pourquoi la vitesse de conduction est-elle plus élevée dans les fibres myélinisées que dans les fibres non myélinisées ?",
    "answer": "Dans les fibres myélinisées, la gaine de myéline isole électriquement l'axone entre les nœuds de Ranvier. Le PA « saute » d'un nœud à l'autre (conduction saltatoire) là où les canaux Na⁺ voltage-dépendants sont concentrés. Cela accélère considérablement la conduction (5–120 m/s) par rapport à la propagation de proche en proche des fibres non myélinisées (< 3 m/s).",
    "explanation": "La myélinisation est assurée par les oligodendrocytes dans le SNC et par les cellules de Schwann dans le SNP. Les maladies démyélinisantes (sclérose en plaques, syndrome de Guillain-Barré) ralentissent ou bloquent la conduction nerveuse."
  },
  {
    "id": "neu-11",
    "type": "dragdrop",
    "theme": "Neurophysiologie",
    "question": "Associe chaque cellule gliale à sa localisation et sa fonction principale : place chaque étiquette dans la bonne zone.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Cellule gliale A — localisation et rôle ?",
        "icon": "🧠"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Cellule gliale B — localisation et rôle ?"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Cellule gliale C — localisation et rôle ?"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Microglie (SNC) — défense immunitaire, élimination des débris"
      },
      {
        "id": "l2",
        "text": "Cellules de Schwann (SNP) — formation de la myéline périphérique"
      },
      {
        "id": "l3",
        "text": "Épendymocytes (SNC) — tapissent les cavités, favorisent la circulation du LCR"
      }
    ],
    "explanation": "La microglie est en forme d'araignée et joue un rôle immunitaire dans le SNC. Les cellules de Schwann myélinisent les axones du SNP (équivalent des oligodendrocytes du SNC). Les épendymocytes sont rectangulaires, ciliés, et tapissent les ventricules et le canal de la moelle épinière."
  },
  {
    "id": "neu-12",
    "type": "dragdrop",
    "theme": "Neurophysiologie",
    "question": "Place chaque neurotransmetteur ou molécule dans la bonne catégorie du système nerveux autonome ou de la jonction neuromusculaire.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Neurone postganglionnaire sympathique",
        "icon": "⚡"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Neurone postganglionnaire parasympathique"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Jonction neuromusculaire (muscle squelettique)"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Noradrénaline → récepteurs adrénergiques"
      },
      {
        "id": "l2",
        "text": "Acétylcholine → récepteurs muscariniques"
      },
      {
        "id": "l3",
        "text": "Acétylcholine → récepteurs nicotiniques"
      }
    ],
    "explanation": "Le sympathique (« fight or flight ») libère de la noradrénaline en postganglionnaire. Le parasympathique (« rest and digest ») libère de l'ACh sur des récepteurs muscariniques. La jonction neuromusculaire utilise aussi l'ACh, mais sur des récepteurs nicotiniques ionotropes provoquant une dépolarisation rapide."
  },
  {
    "id": "dig-parietales",
    "type": "qcm",
    "theme": "Digestif",
    "question": "Que sécrètent les cellules pariétales (bordantes) de l’estomac ?",
    "options": [
      "L’acide chlorhydrique (HCl)",
      "Le pepsinogène",
      "La gastrine",
      "Le mucus"
    ],
    "correct": 0,
    "explanation": "Les cellules pariétales sécrètent le HCl via la pompe H⁺/K⁺-ATPase. Le pepsinogène vient des cellules principales."
  },
  {
    "id": "dig-cck",
    "type": "flashcard",
    "theme": "Digestif",
    "question": "Quels sont les rôles de la cholécystokinine (CCK) ?",
    "answer": "Elle stimule la sécrétion d’enzymes par le pancréas et la contraction de la vésicule biliaire (libération de bile).",
    "explanation": "Sécrétée par l’intestin grêle en présence de graisses et de protéines."
  },
  {
    "id": "dig-estomac",
    "type": "dragdrop",
    "theme": "Digestif",
    "question": "Les cellules de la muqueuse gastrique : associe chaque cellule à sa sécrétion.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Sécrète l’acide chlorhydrique (HCl)",
        "icon": "🧪"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Sécrète le pepsinogène",
        "icon": "🍖"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Sécrète la gastrine (hormone)",
        "icon": "📨"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Cellule pariétale"
      },
      {
        "id": "l2",
        "text": "Cellule principale"
      },
      {
        "id": "l3",
        "text": "Cellule G"
      }
    ],
    "explanation": "Pariétale → HCl ; principale → pepsinogène (+ lipase) ; cellule G → gastrine (qui stimule la sécrétion d’HCl)."
  },
  {
    "id": "dig-secretine",
    "type": "qcm",
    "theme": "Digestif",
    "question": "La sécrétine stimule principalement la sécrétion de…",
    "options": [
      "Bicarbonate (HCO₃⁻) par le pancréas",
      "Acide chlorhydrique par l’estomac",
      "Enzymes pancréatiques",
      "Bile par la vésicule"
    ],
    "correct": 0,
    "explanation": "La sécrétine (libérée par l’acidité duodénale) déclenche une sécrétion pancréatique alcaline qui neutralise le chyme acide."
  },
  {
    "id": "dig-bile",
    "type": "flashcard",
    "theme": "Digestif",
    "question": "Quel est le rôle de la bile dans la digestion des graisses ?",
    "answer": "Elle émulsifie les graisses et forme des micelles (avec les acides biliaires), permettant l’absorption des lipides et des vitamines liposolubles (A, D, E, K).",
    "explanation": "Produite par le foie, stockée et concentrée dans la vésicule biliaire. Les acides biliaires sont recyclés (cycle entéro-hépatique)."
  },
  {
    "id": "dig-proenzymes",
    "type": "qcm",
    "theme": "Digestif",
    "question": "Sous quelle forme les protéases pancréatiques (trypsine…) sont-elles sécrétées ?",
    "options": [
      "Sous forme inactive (pro-enzymes / zymogènes), activées dans l’intestin",
      "Sous forme active dès le pancréas",
      "Activées dans l’estomac par le HCl",
      "Liées au bicarbonate"
    ],
    "correct": 0,
    "explanation": "Sécrétées inactives pour éviter l’autodigestion du pancréas ; activées dans le duodénum (cascade démarrée par l’entéropeptidase)."
  },
  {
    "id": "dig-colon",
    "type": "flashcard",
    "theme": "Digestif",
    "question": "Quelle est la fonction principale du côlon (gros intestin) ?",
    "answer": "La réabsorption d’eau et d’électrolytes (concentration des selles). Les fibres y sont fermentées par le microbiote en acides gras à chaîne courte.",
    "explanation": "Sur ~6,5 L de liquide arrivant à l’intestin, seuls ~0,1 L sont excrétés dans les selles."
  },
  {
    "id": "dig-enteropeptidase",
    "type": "qcm",
    "theme": "Digestif",
    "question": "Quelle enzyme intestinale active le trypsinogène en trypsine ?",
    "options": [
      "L’entéropeptidase (entérokinase)",
      "La pepsine",
      "L’amylase salivaire",
      "La gastrine"
    ],
    "correct": 0,
    "explanation": "L’entéropeptidase de la bordure en brosse active la trypsine, qui active ensuite les autres zymogènes (cascade)."
  },
  {
    "id": "dig-1",
    "type": "qcm",
    "theme": "Digestif",
    "question": "Quelle phase de la digestion est déclenchée par la vue, l'odeur ou le goût des aliments, avant même que la nourriture n'atteigne l'estomac ?",
    "options": [
      "Phase intestinale",
      "Phase gastrique tardive",
      "Phase céphalique",
      "Phase interdigestive"
    ],
    "correct": 2,
    "explanation": "La phase céphalique est initiée par des stimuli sensoriels (vue, odorat, goût) via le système nerveux central. Elle peut stimuler jusqu'à 40 % de la sécrétion gastrique maximale via le parasympathique — c'est le principe du conditionnement de Pavlov."
  },
  {
    "id": "dig-2",
    "type": "qcm",
    "theme": "Digestif",
    "question": "Les cellules G de l'estomac sécrètent la gastrine en réponse à plusieurs stimuli. Lequel des éléments suivants stimule directement les cellules G durant la phase gastrique tardive ?",
    "options": [
      "Un pH gastrique très bas (< 2)",
      "Des produits de dégradation des protéines",
      "La somatostatine",
      "Le péristaltisme de l'œsophage"
    ],
    "correct": 1,
    "explanation": "Durant la phase gastrique tardive, les produits de dégradation des protéines (peptides) dans l'antre stimulent les cellules G, qui libèrent de la gastrine, augmentant la production d'acide chlorhydrique. À l'inverse, un pH très bas déclenche la libération de somatostatine, qui inhibe les cellules G."
  },
  {
    "id": "dig-3",
    "type": "qcm",
    "theme": "Digestif",
    "question": "Quel est le rôle principal de la somatostatine (cellules D) dans la régulation de la sécrétion gastrique ?",
    "options": [
      "Elle stimule directement les cellules pariétales via les récepteurs H2",
      "Elle inhibe simultanément les cellules G, pariétales et ECL",
      "Elle active la libération d'histamine par les cellules ECL",
      "Elle déclenche la phase intestinale de la digestion"
    ],
    "correct": 1,
    "explanation": "La somatostatine exerce un rôle inhibiteur global : elle inhibe simultanément les cellules G (moins de gastrine), les cellules pariétales (moins d'acide) et les cellules ECL (moins d'histamine). C'est le principal frein de la sécrétion acide gastrique."
  },
  {
    "id": "dig-4",
    "type": "qcm",
    "theme": "Digestif",
    "question": "L'histamine agit sur les cellules pariétales pour stimuler la sécrétion d'HCl. Via quel type de récepteur cet effet est-il médié ?",
    "options": [
      "Récepteur H1",
      "Récepteur H2",
      "Récepteur H3",
      "Récepteur muscarinique M3"
    ],
    "correct": 1,
    "explanation": "L'histamine libérée par les cellules ECL (entérochromaffines-like) se lie aux récepteurs H2 des cellules pariétales, activant l'adénylyl cyclase et la protéine kinase A, ce qui stimule la pompe H⁺/K⁺-ATPase. Les inhibiteurs des récepteurs H2 (ex. ranitidine) réduisent ainsi la sécrétion acide."
  },
  {
    "id": "dig-5",
    "type": "qcm",
    "theme": "Digestif",
    "question": "Parmi les affirmations suivantes sur la pepsine, laquelle est correcte d'après le cours ?",
    "options": [
      "La pepsine est active à pH neutre (pH 7) et inactive en milieu acide",
      "Un pH supérieur à 3,5 inhibe la pepsine de façon irréversible",
      "La pepsine est sécrétée sous forme active directement par les cellules principales",
      "Un pH supérieur à 7 inactive irréversiblement la pepsine"
    ],
    "correct": 3,
    "explanation": "La pepsine est produite sous forme inactive (pepsinogène) par les cellules principales. L'acide gastrique clive le peptide N-terminal pour l'activer. Un pH > 3,5 provoque une inhibition réversible, tandis qu'un pH > 7,0 entraîne une inactivation irréversible de la pepsine."
  },
  {
    "id": "dig-6",
    "type": "qcm",
    "theme": "Digestif",
    "question": "Concernant l'absorption intestinale des glucides, quel mécanisme de transport est utilisé pour faire entrer le glucose dans les entérocytes depuis la lumière intestinale ?",
    "options": [
      "Diffusion simple à travers la membrane lipidique",
      "Cotransport Na⁺/glucose via le transporteur SGLT",
      "Transport actif primaire via une ATPase spécifique au glucose",
      "Endocytose médiée par un récepteur"
    ],
    "correct": 1,
    "explanation": "L'absorption du glucose s'effectue par cotransport secondairement actif via le transporteur SGLT (Sodium-Glucose Linked Transporter) : le Na⁺ entre selon son gradient électrochimique (maintenu par la Na⁺/K⁺-ATPase basolatérale) et entraîne le glucose dans la cellule contre son propre gradient de concentration."
  },
  {
    "id": "dig-7",
    "type": "flashcard",
    "theme": "Digestif",
    "question": "Qu'est-ce que le cycle entéro-hépatique des acides biliaires, et pourquoi est-il important ?",
    "answer": "Les sels biliaires sécrétés dans l'intestin sont réabsorbés dans l'iléon terminal, retournent au foie via la veine porte, puis sont à nouveau sécrétés dans la bile. Ce recyclage est essentiel car la synthèse hépatique de novo ne couvre qu'environ 0,6 g/jour, alors que la sécrétion quotidienne peut atteindre 12 à 36 g.",
    "explanation": "Sans ce cycle, le foie ne pourrait pas produire suffisamment de sels biliaires pour assurer l'émulsification des graisses. Le cycle entéro-hépatique permet de réutiliser les sels biliaires plusieurs fois par repas, rendant la digestion des lipides efficace sans coût énergétique excessif."
  },
  {
    "id": "dig-8",
    "type": "flashcard",
    "theme": "Digestif",
    "question": "Quel est le rôle du butyrate produit dans le côlon, et d'où provient-il ?",
    "answer": "Le butyrate est un acide gras à chaîne courte (AGCC) produit par la fermentation bactérienne des fibres alimentaires insolubles dans le côlon. Il constitue la principale source d'énergie des colonocytes (cellules épithéliales du côlon) et possède également des effets immunomodulateurs.",
    "explanation": "Le microbiome colique fermente les glucides non digestibles (pectines, cellulose, etc.) en acides gras à chaîne courte : butyrate (énergie pour l'épithélium), propionate (gluconéogenèse hépatique) et acétate (substrat de biosynthèse). Le butyrate est donc crucial pour l'intégrité de la muqueuse colique."
  },
  {
    "id": "dig-9",
    "type": "flashcard",
    "theme": "Digestif",
    "question": "Pourquoi la surface d'absorption du petit intestin est-elle agrandie d'un facteur 600, et quelles structures en sont responsables ?",
    "answer": "L'intestin grêle doit absorber une quantité considérable de nutriments en un temps limité. Pour maximiser la surface de contact, trois niveaux de repliement se superposent : les plis circulaires (valvules conniventes), les villosités intestinales et les microvillosités (bordure en brosse) sur chaque entérocyte. L'ensemble multiplie la surface par environ 600 par rapport à un simple tube lisse.",
    "explanation": "Ces adaptations structurelles augmentent la densité des transporteurs membranaires disponibles et raccourcissent la distance de diffusion entre la lumière intestinale et les capillaires sanguins ou lymphatiques, rendant l'absorption efficace sur toute la longueur de l'intestin grêle."
  },
  {
    "id": "dig-10",
    "type": "flashcard",
    "theme": "Digestif",
    "question": "Décris le trajet des lipides à longue chaîne depuis la lumière intestinale jusqu'à la circulation générale.",
    "answer": "Les acides gras à longue chaîne, insolubles dans l'eau, sont d'abord incorporés dans des micelles grâce aux sels biliaires. Ces micelles diffusent vers la bordure en brosse et libèrent les lipides, qui traversent la membrane par diffusion. À l'intérieur de l'entérocyte, les lipides sont ré-estérifiés, puis emballés avec des protéines pour former des chylomicrons. Les chylomicrons sont ensuite exocytés vers la lymphe (vaisseaux chylifères) et rejoignent la circulation sanguine via le canal thoracique.",
    "explanation": "Contrairement aux acides gras à chaîne courte (comme le butyrate), qui passent directement dans le sang portal, les acides gras à longue chaîne empruntent la voie lymphatique. Cette différence a des implications métaboliques importantes : les chylomicrons contournent le foie lors de leur premier passage."
  },
  {
    "id": "dig-11",
    "type": "dragdrop",
    "theme": "Digestif",
    "question": "Associe chaque cellule gastrique endocrine à sa sécrétion principale.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Cellule G",
        "icon": "🔵"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Cellule D",
        "icon": "🟡"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Cellule ECL",
        "icon": "🔴"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Gastrine"
      },
      {
        "id": "l2",
        "text": "Somatostatine"
      },
      {
        "id": "l3",
        "text": "Histamine"
      }
    ],
    "explanation": "Les cellules G (antre gastrique et duodénum) produisent la gastrine, qui stimule la sécrétion acide. Les cellules D sécrètent la somatostatine, un inhibiteur global de la sécrétion acide agissant sur les cellules G, pariétales et ECL. Les cellules ECL (entérochromaffines-like) libèrent l'histamine, qui amplifie la réponse des cellules pariétales via les récepteurs H2."
  },
  {
    "id": "dig-12",
    "type": "dragdrop",
    "theme": "Digestif",
    "question": "Associe chaque phase de la déglutition à sa caractéristique principale.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Première phase",
        "icon": "👅"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Deuxième phase",
        "icon": "🗣️"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Troisième phase",
        "icon": "🫁"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Phase orale : consciente, la langue pousse le bol vers le pharynx"
      },
      {
        "id": "l2",
        "text": "Phase pharyngée : inconsciente, le voile du palais ferme la cavité nasale"
      },
      {
        "id": "l3",
        "text": "Phase œsophagienne : le bol traverse l'œsophage en 7 à 10 secondes"
      }
    ],
    "explanation": "La déglutition se divise en trois phases : la phase orale (volontaire) où la langue propulse le bol alimentaire vers le pharynx, déclenchant le réflexe de déglutition ; la phase pharyngée (involontaire) où le palais mou ferme le nasopharynx et la musculature propulse le bol vers l'œsophage ; la phase œsophagienne où le péristaltisme conduit le bol vers l'estomac en 7 à 10 secondes."
  },
  {
    "id": "respi-pio2",
    "type": "qcm",
    "theme": "Sang & gaz",
    "question": "Quelle est la PO₂ de l’air inspiré humidifié (trachée) ? [Patm 760, PH₂O 47, FiO₂ 0,21]",
    "options": [
      "≈ 150 mmHg",
      "≈ 160 mmHg",
      "≈ 100 mmHg",
      "≈ 40 mmHg"
    ],
    "correct": 0,
    "explanation": "PIO₂ = (760 − 47) × 0,21 ≈ 150 mmHg. L’air sec donnerait 760 × 0,21 ≈ 160 mmHg."
  },
  {
    "id": "sang-transport-o2",
    "type": "flashcard",
    "theme": "Sang & gaz",
    "question": "Sous quelle forme l’oxygène est-il majoritairement transporté dans le sang ?",
    "answer": "Fixé sur l’hémoglobine des globules rouges (~98 %). Une faible part (~2 %) est dissoute dans le plasma.",
    "explanation": "1 g d’Hb fixe 1,34 mL d’O₂. [O₂]artériel = [Hb] × 1,34 × SaO₂."
  },
  {
    "id": "sang-cascade",
    "type": "dragdrop",
    "theme": "Sang & gaz",
    "question": "La cascade de l’O₂ : associe chaque compartiment à sa PO₂ approximative.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Air inspiré humidifié (trachée)",
        "icon": "👃"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Air alvéolaire",
        "icon": "🫁"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Sang artériel",
        "icon": "🩸"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "≈ 150 mmHg"
      },
      {
        "id": "l2",
        "text": "≈ 100 mmHg"
      },
      {
        "id": "l3",
        "text": "≈ 95 mmHg"
      }
    ],
    "explanation": "La PO₂ chute le long du trajet : 150 (trachée) → 100 (alvéole) → 95 (artériel) → 40 mmHg (veineux)."
  },
  {
    "id": "sang-co2",
    "type": "qcm",
    "theme": "Sang & gaz",
    "question": "Sous quelle forme le CO₂ est-il majoritairement transporté dans le sang ?",
    "options": [
      "Sous forme de bicarbonate (HCO₃⁻)",
      "Dissous dans le plasma",
      "Fixé sur l’hémoglobine (carbamino-Hb)",
      "Lié à l’albumine"
    ],
    "correct": 0,
    "explanation": "~85-90 % sous forme de HCO₃⁻ (via l’anhydrase carbonique), ~5-10 % en carbamino-Hb, ~5 % dissous."
  },
  {
    "id": "sang-bohr",
    "type": "flashcard",
    "theme": "Sang & gaz",
    "question": "Qu’est-ce que l’effet Bohr ?",
    "answer": "Une ↑ de CO₂, une ↓ de pH, une ↑ de température (ou de 2,3-BPG) déplacent la courbe de dissociation de l’hémoglobine vers la DROITE : l’affinité Hb-O₂ diminue, ce qui favorise la libération d’O₂ aux tissus.",
    "explanation": "Aux poumons (CO₂↓, pH↑) la courbe revient à gauche → l’Hb recapte l’O₂."
  },
  {
    "id": "sang-hematocrite",
    "type": "qcm",
    "theme": "Sang & gaz",
    "question": "Quelle est la valeur approximative de l’hématocrite chez l’homme ?",
    "options": [
      "≈ 45 %",
      "≈ 7 %",
      "≈ 70 %",
      "≈ 25 %"
    ],
    "correct": 0,
    "explanation": "Hématocrite = volume des globules rouges / volume sanguin total ≈ 45 % (homme), ~40 % (femme)."
  },
  {
    "id": "sang-anhydrase",
    "type": "flashcard",
    "theme": "Sang & gaz",
    "question": "Quel est le rôle de l’anhydrase carbonique dans le globule rouge ?",
    "answer": "Elle catalyse la réaction CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. C’est l’étape clé du transport du CO₂ sous forme de bicarbonate.",
    "explanation": "Le HCO₃⁻ sort ensuite du GR en échange de Cl⁻ (« chloride shift » / effet Hamburger)."
  },
  {
    "id": "sang-epo",
    "type": "qcm",
    "theme": "Sang & gaz",
    "question": "Quelle hormone, sécrétée par le rein, stimule la production de globules rouges ?",
    "options": [
      "L’érythropoïétine (EPO)",
      "L’insuline",
      "L’hormone antidiurétique (ADH)",
      "L’aldostérone"
    ],
    "correct": 0,
    "explanation": "Le rein détecte l’hypoxie et sécrète l’EPO → stimule l’érythropoïèse. L’insuffisance rénale cause une anémie."
  },
  {
    "id": "sng-1",
    "type": "qcm",
    "theme": "Sang & gaz",
    "question": "Quelle est la répartition approximative des composants du sang après centrifugation ?",
    "options": [
      "Plasma ~55 % / éléments figurés ~45 %",
      "Plasma ~45 % / éléments figurés ~55 %",
      "Plasma ~70 % / éléments figurés ~30 %",
      "Plasma ~30 % / éléments figurés ~70 %"
    ],
    "correct": 0,
    "explanation": "Après centrifugation, le plasma représente environ 55 % du volume sanguin total et les éléments figurés (dont >99 % de globules rouges) environ 45 % : c'est l'hématocrite."
  },
  {
    "id": "sng-2",
    "type": "qcm",
    "theme": "Sang & gaz",
    "question": "Quelle est la durée de vie moyenne d'un globule rouge en circulation ?",
    "options": [
      "30 jours",
      "90 jours",
      "120 jours",
      "200 jours"
    ],
    "correct": 2,
    "explanation": "Les érythrocytes ont une durée de vie limitée à 120 jours. Chaque seconde, environ 3 millions de globules rouges sont détruits et remplacés par la moelle osseuse."
  },
  {
    "id": "sng-3",
    "type": "qcm",
    "theme": "Sang & gaz",
    "question": "Quelle est la valeur normale de la pression oncotique exercée par l'albumine plasmatique ?",
    "options": [
      "5 mmHg",
      "10 mmHg",
      "25 mmHg",
      "50 mmHg"
    ],
    "correct": 2,
    "explanation": "La pression oncotique (colloidosmotique) du plasma est d'environ 25 mmHg. Un déficit en albumine réduit cette pression et favorise la formation d'œdèmes."
  },
  {
    "id": "sng-4",
    "type": "qcm",
    "theme": "Sang & gaz",
    "question": "Quelle est la valeur du P50 de l'hémoglobine adulte (HbA) dans des conditions standard ?",
    "options": [
      "10 mmHg",
      "27 mmHg",
      "40 mmHg",
      "60 mmHg"
    ],
    "correct": 1,
    "explanation": "Le P50 est la pression partielle d'O₂ à laquelle la saturation de l'hémoglobine est de 50 %. Pour HbA dans des conditions standard, il est d'environ 27 mmHg."
  },
  {
    "id": "sng-5",
    "type": "qcm",
    "theme": "Sang & gaz",
    "question": "Quel est le rôle principal du 2,3-BPG sur la liaison de l'hémoglobine à l'oxygène ?",
    "options": [
      "Il augmente l'affinité de l'Hb pour l'O₂ en stabilisant la forme R",
      "Il diminue l'affinité de l'Hb pour l'O₂ en favorisant la forme T",
      "Il augmente le P50 de la myoglobine",
      "Il n'a aucun effet sur la forme T ou R de l'Hb"
    ],
    "correct": 1,
    "explanation": "Le 2,3-BPG est un métabolite de la glycolyse qui se lie à l'hémoglobine et provoque une diminution de son affinité pour l'O₂ en favorisant la forme T (désoxygénée). Cela facilite la libération d'O₂ aux tissus."
  },
  {
    "id": "sng-6",
    "type": "qcm",
    "theme": "Sang & gaz",
    "question": "Pourquoi la méthémoglobine (MetHb) ne peut-elle pas transporter l'oxygène ?",
    "options": [
      "Parce qu'elle contient du Fe²⁺ oxydé en Fe³⁺, incapable de lier l'O₂",
      "Parce qu'elle manque de chaînes β",
      "Parce qu'elle est présente uniquement chez le fœtus",
      "Parce que son P50 est trop élevé"
    ],
    "correct": 0,
    "explanation": "Dans la méthémoglobine, le fer de l'hème est oxydé de Fe²⁺ en Fe³⁺. Cette forme ferrique est non fonctionnelle car elle ne peut pas lier l'O₂. L'hémoglobine normale (Hb réduite) porte du Fe²⁺."
  },
  {
    "id": "sng-7",
    "type": "flashcard",
    "theme": "Sang & gaz",
    "question": "Quelles sont les deux lignées issues de la cellule souche hématopoïétique ?",
    "answer": "La lignée myéloïde (donnant les érythrocytes, granulocytes, monocytes, plaquettes) et la lignée lymphoïde (donnant les lymphocytes B et T).",
    "explanation": "L'hématopoïèse part d'une cellule souche pluripotente qui se différencie en deux grandes lignées : myéloïde et lymphoïde. La lignée myéloïde produit notamment les GR sous stimulation de l'EPO."
  },
  {
    "id": "sng-8",
    "type": "flashcard",
    "theme": "Sang & gaz",
    "question": "Quelle est la différence structurale entre HbF et HbA, et quelle en est la conséquence fonctionnelle ?",
    "answer": "HbA est composée de 2 chaînes α et 2 chaînes β (α₂β₂) ; HbF possède 2 chaînes α et 2 chaînes γ (α₂γ₂). HbF a une affinité plus élevée pour l'O₂ car les chaînes γ lient moins bien le 2,3-BPG, ce qui déplace le P50 vers des valeurs plus basses.",
    "explanation": "Le 2,3-BPG se fixe entre les chaînes β de HbA et diminue son affinité pour l'O₂. Les chaînes γ de HbF interagissent moins avec le 2,3-BPG → HbF reste plus saturée à une PO₂ donnée, facilitant le transfert d'O₂ de la mère vers le fœtus."
  },
  {
    "id": "sng-9",
    "type": "flashcard",
    "theme": "Sang & gaz",
    "question": "Que signifient SaO₂ et SvO₂, et quelles sont leurs valeurs de référence au repos ?",
    "answer": "SaO₂ est la saturation du sang artériel en O₂ : environ 97 %. SvO₂ est la saturation du sang veineux mêlé en O₂ : environ 75 % (PvO₂ ≈ 40 mmHg).",
    "explanation": "La différence SaO₂ − SvO₂ (environ 22 %) traduit l'extraction d'O₂ par les tissus. La PvO₂ de 40 mmHg correspond au point de la courbe sigmoïde dans la zone à pente raide, ce qui garantit une libération efficace d'O₂."
  },
  {
    "id": "sng-10",
    "type": "flashcard",
    "theme": "Sang & gaz",
    "question": "Quel est le rôle biologique du plateau de la courbe de dissociation sigmoïde de l'Hb ?",
    "answer": "Le plateau (zone de PaO₂ élevée) maintient une saturation artérielle élevée même si la PaO₂ baisse modérément. Cela protège contre la désaturation lors d'une hypoxémie modérée (haute altitude, maladie pulmonaire) : si la PaO₂ chute à 60 mmHg, la SaO₂ reste encore d'environ 90 %.",
    "explanation": "C'est le « plateau de sécurité » de la courbe Hb-O₂. Il découle de la coopérativité allostérique : la fixation des premiers O₂ augmente l'affinité pour les suivants, formant une courbe sigmoïde plutôt qu'hyperbolique."
  },
  {
    "id": "sng-11",
    "type": "dragdrop",
    "theme": "Sang & gaz",
    "question": "Associe chaque valeur de plaquettes ou leucocytes à la bonne catégorie cellulaire (valeurs normales au repos).",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Catégorie A",
        "icon": "🩸"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Catégorie B"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Catégorie C"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Leucocytes : 4 000 – 9 000 / µl"
      },
      {
        "id": "l2",
        "text": "Plaquettes : 200 000 – 400 000 / µl"
      },
      {
        "id": "l3",
        "text": "Érythrocytes : ~5 × 10⁶ / µl (homme)"
      }
    ],
    "explanation": "Les valeurs normales au repos : leucocytes 4 000-9 000/µl (globules blancs, défense immunitaire) ; plaquettes 200 000-400 000/µl (thrombocytes, hémostase) ; érythrocytes ~5 × 10⁶/µl chez l'homme (transport de l'O₂)."
  },
  {
    "id": "sng-12",
    "type": "dragdrop",
    "theme": "Sang & gaz",
    "question": "Place chaque étiquette dans la zone correspondant à l'état de l'hémoglobine ou du fer qu'elle décrit.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Hb fonctionnelle, fixe O₂",
        "icon": "🩸"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Hb non fonctionnelle"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Hb fœtale"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Hb oxygénée : Fe²⁺ dans l'hème, forme R"
      },
      {
        "id": "l2",
        "text": "Méthémoglobine : Fe³⁺ dans l'hème, incapable de lier l'O₂"
      },
      {
        "id": "l3",
        "text": "HbF (α₂γ₂) : affinité plus élevée pour l'O₂ que HbA"
      }
    ],
    "explanation": "L'hémoglobine fonctionnelle (HbO₂) possède du Fe²⁺ et adopte la forme R lors de l'oxygénation. La méthémoglobine (MetHb) porte du Fe³⁺ non fonctionnel. HbF (α₂γ₂) a une affinité supérieure pour l'O₂ grâce à sa moindre interaction avec le 2,3-BPG."
  },
  {
    "id": "resp-vc",
    "type": "qcm",
    "theme": "Respiration",
    "question": "Quelle est la valeur approximative du volume courant (VC) au repos ?",
    "options": [
      "≈ 500 mL",
      "≈ 150 mL",
      "≈ 1 500 mL",
      "≈ 5 000 mL"
    ],
    "correct": 0,
    "explanation": "VC ≈ 500 mL ; sur ces 500 mL, ~150 mL restent dans l’espace mort (~350 mL participent aux échanges)."
  },
  {
    "id": "resp-surfactant",
    "type": "flashcard",
    "theme": "Respiration",
    "question": "Quel est le rôle du surfactant pulmonaire ?",
    "answer": "Sécrété par les pneumocytes de type II, il réduit la tension de surface dans les alvéoles, ce qui empêche leur collapsus et diminue le travail respiratoire.",
    "explanation": "Son absence (ex. prématuré) augmente fortement l’effort pour ouvrir les alvéoles."
  },
  {
    "id": "resp-tiffeneau",
    "type": "qcm",
    "theme": "Respiration",
    "question": "Quelle est la valeur normale minimale du coefficient de Tiffeneau (VEMS/CVF) ?",
    "options": [
      "> 70 %",
      "> 50 %",
      "> 90 %",
      "> 30 %"
    ],
    "correct": 0,
    "explanation": "Tiffeneau normal > 70 %. Abaissé → syndrome obstructif (asthme, BPCO)."
  },
  {
    "id": "resp-capacites",
    "type": "dragdrop",
    "theme": "Respiration",
    "question": "Capacités pulmonaires : associe chaque capacité à sa définition (à partir des volumes).",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "VC + VRI + VRE (mobilisable au maximum)",
        "icon": "🌬️"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "VRE + VR (reste après expiration calme)",
        "icon": "🫧"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "CV + VR (volume total des poumons)",
        "icon": "🎈"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Capacité vitale (CV)"
      },
      {
        "id": "l2",
        "text": "Capacité résiduelle fonctionnelle (CRF)"
      },
      {
        "id": "l3",
        "text": "Capacité pulmonaire totale (CPT)"
      }
    ],
    "explanation": "Une capacité = somme de plusieurs volumes. CV ≈ 4,5-5 L ; CRF ≈ 2,5 L ; CPT ≈ 6 L. Le VR n’est pas mesurable à la spirométrie simple."
  },
  {
    "id": "resp-espace-mort",
    "type": "flashcard",
    "theme": "Respiration",
    "question": "Qu’est-ce que l’espace mort anatomique ?",
    "answer": "Le volume des voies aériennes de conduction (~150 mL) où l’air ne participe PAS aux échanges gazeux (trachée → bronchioles terminales).",
    "explanation": "C’est pourquoi sur 500 mL inspirés, seuls ~350 mL atteignent les alvéoles."
  },
  {
    "id": "resp-diaphragme",
    "type": "qcm",
    "theme": "Respiration",
    "question": "Quel est le principal muscle de l’inspiration ?",
    "options": [
      "Le diaphragme",
      "Les muscles abdominaux",
      "Les intercostaux internes",
      "Le muscle cardiaque"
    ],
    "correct": 0,
    "explanation": "La contraction du diaphragme (+ intercostaux externes) augmente le volume thoracique → inspiration. L’expiration de repos est passive."
  },
  {
    "id": "resp-obstructif",
    "type": "flashcard",
    "theme": "Respiration",
    "question": "Comment distingue-t-on un syndrome obstructif d’un syndrome restrictif ?",
    "answer": "Obstructif : Tiffeneau (VEMS/CVF) < 70 %, le VEMS est abaissé (ex. asthme, BPCO). Restrictif : la CV est diminuée mais le Tiffeneau est conservé (> 70 %) (ex. fibrose).",
    "explanation": "Obstructif = difficulté à expulser l’air ; restrictif = poumons « petits » / peu distensibles."
  },
  {
    "id": "resp-intrapleurale",
    "type": "qcm",
    "theme": "Respiration",
    "question": "Au repos, la pression intrapleurale est…",
    "options": [
      "Négative (inférieure à la pression atmosphérique)",
      "Positive",
      "Nulle (= atmosphérique)",
      "Toujours égale à la pression alvéolaire"
    ],
    "correct": 0,
    "explanation": "La pression intrapleurale négative maintient les poumons collés à la paroi. Un pneumothorax l’annule → collapsus."
  },
  {
    "id": "res-1",
    "type": "qcm",
    "theme": "Respiration",
    "question": "Selon la loi de Boyle-Mariotte, que se passe-t-il à la pression alvéolaire lors d'une inspiration (augmentation du volume thoracique) ?",
    "options": [
      "La pression alvéolaire augmente au-dessus de la pression atmosphérique",
      "La pression alvéolaire reste égale à la pression atmosphérique",
      "La pression alvéolaire diminue en dessous de la pression atmosphérique",
      "La pression alvéolaire devient nulle"
    ],
    "correct": 2,
    "explanation": "La loi de Boyle-Mariotte stipule que P × V = constante (à température constante). Lorsque le volume thoracique augmente à l'inspiration, la pression alvéolaire chute en dessous de la pression atmosphérique, créant le gradient qui permet l'entrée d'air."
  },
  {
    "id": "res-2",
    "type": "qcm",
    "theme": "Respiration",
    "question": "Quelle est la surface totale d'échange de la membrane alvéolo-capillaire chez un adulte sain ?",
    "options": [
      "5 à 10 m²",
      "20 à 40 m²",
      "70 à 100 m²",
      "150 à 200 m²"
    ],
    "correct": 2,
    "explanation": "La surface d'échange alvéolo-capillaire est estimée entre 70 et 100 m², et l'épaisseur de la membrane est inférieure à 1 µm, ce qui optimise la diffusion passive des gaz selon la loi de Fick."
  },
  {
    "id": "res-3",
    "type": "qcm",
    "theme": "Respiration",
    "question": "Dans l'équation des gaz alvéolaires PAO₂ = PIO₂ − PACO₂/QR, qu'arrive-t-il à la PAO₂ en cas d'hypoventilation (PACO₂ qui double, passant de 40 à 80 mmHg) ?",
    "options": [
      "PAO₂ augmente d'environ 50 mmHg",
      "PAO₂ reste inchangée car PIO₂ compense",
      "PAO₂ diminue d'environ 50 mmHg",
      "PAO₂ devient négative dans tous les cas"
    ],
    "correct": 2,
    "explanation": "Avec PIO₂ = 150 mmHg et QR = 0,8 : en normocapnie PAO₂ = 150 − 40/0,8 = 100 mmHg ; en cas de doublement de PACO₂, PAO₂ = 150 − 80/0,8 = 50 mmHg, soit une diminution d'environ 50 mmHg."
  },
  {
    "id": "res-4",
    "type": "qcm",
    "theme": "Respiration",
    "question": "Quelle est la ventilation minute approximative au repos (fréquence respiratoire × volume courant) ?",
    "options": [
      "2 à 3 L/min",
      "7 à 8 L/min",
      "15 à 20 L/min",
      "25 à 30 L/min"
    ],
    "correct": 1,
    "explanation": "La ventilation minute = fréquence respiratoire (~15 cycles/min) × volume courant (~500 mL) ≈ 7,5 L/min au repos. C'est le débit total d'air entrant dans les poumons par minute."
  },
  {
    "id": "res-5",
    "type": "qcm",
    "theme": "Respiration",
    "question": "Lors d'un pneumothorax, quelle est la conséquence directe sur le poumon ipsilatéral ?",
    "options": [
      "Le poumon se dilate car il n'est plus contraint par la cage thoracique",
      "Le poumon se collabe car la pression intrapleurale négative est abolie",
      "La pression intrapleurale devient encore plus négative",
      "Le poumon reste en position fonctionnelle grâce au surfactant"
    ],
    "correct": 1,
    "explanation": "La pression intrapleurale négative maintient le poumon en expansion. Lors d'un pneumothorax, l'air pénètre dans l'espace pleural et abolit cette pression négative : le poumon se collabe sous l'effet de ses propres forces de rétraction élastique."
  },
  {
    "id": "res-6",
    "type": "qcm",
    "theme": "Respiration",
    "question": "Lequel des volumes ou capacités suivants n'est PAS mesurable par spirométrie simple (sans pléthysmographie) ?",
    "options": [
      "Volume de réserve inspiratoire (VRI)",
      "Volume de réserve expiratoire (VRE)",
      "Capacité résiduelle fonctionnelle (CRF)",
      "Capacité vitale (CV)"
    ],
    "correct": 2,
    "explanation": "Le volume résiduel (VR) et la capacité résiduelle fonctionnelle (CRF) ne peuvent pas être mesurés par spirométrie simple car l'air résiduel ne peut pas être expiré. La pléthysmographie ou les techniques de dilution gazeuse sont nécessaires."
  },
  {
    "id": "res-7",
    "type": "flashcard",
    "theme": "Respiration",
    "question": "Quelle est la différence entre compliance pulmonaire et élastance, et comment ces propriétés sont-elles modifiées dans l'emphysème par rapport à la fibrose ?",
    "answer": "La compliance est la variation de volume par unité de variation de pression (ΔV/ΔP) ; l'élastance est son inverse (ΔP/ΔV). Dans l'emphysème, la destruction des fibres élastiques augmente la compliance (poumon très distensible, peu élastique). Dans la fibrose, le tissu rigide diminue la compliance et augmente l'élastance (poumon difficile à distendre).",
    "explanation": "Ces deux pathologies représentent des extrêmes opposés : l'emphysème produit un poumon trop souple avec une CRF augmentée, tandis que la fibrose produit un poumon trop rigide avec une CRF diminuée."
  },
  {
    "id": "res-8",
    "type": "flashcard",
    "theme": "Respiration",
    "question": "Qu'est-ce que le rapport ventilation/perfusion (V/Q) et quelles sont les conséquences d'un rapport V/Q = 0 versus V/Q = infini ?",
    "answer": "Le rapport V/Q compare la ventilation alvéolaire au débit sanguin capillaire. Un V/Q = 0 correspond à une alvéole perfusée mais non ventilée (effet shunt : sang non oxygéné passe dans la circulation systémique). Un V/Q = infini correspond à une alvéole ventilée mais non perfusée (espace mort alvéolaire : ventilation inefficace pour les échanges gazeux).",
    "explanation": "Dans un poumon sain, V/Q ≈ 1. Les altérations de ce rapport (bronchite chronique, emphysème, embolie) compromettent l'oxygénation et/ou l'élimination du CO₂."
  },
  {
    "id": "res-9",
    "type": "flashcard",
    "theme": "Respiration",
    "question": "Quels sont les deux types de chémorécepteurs impliqués dans la régulation de la ventilation et à quels stimuli répondent-ils respectivement ?",
    "answer": "Les chémorécepteurs centraux (médulla oblongata) détectent les variations de pH du liquide céphalo-rachidien (LCR), lesquelles reflètent la PaCO₂ (le CO₂ diffuse dans le LCR et modifie son pH). Les chémorécepteurs périphériques (corps carotidiens et aortiques) détectent la PaO₂ (hypoxémie), la PaCO₂ et le pH artériel.",
    "explanation": "Les chémorécepteurs centraux constituent la principale commande ventilatoire au repos (sensibles au CO₂/pH du LCR). Les chémorécepteurs périphériques interviennent surtout lors d'hypoxie sévère ou lors de réponses rapides."
  },
  {
    "id": "res-10",
    "type": "flashcard",
    "theme": "Respiration",
    "question": "Où se situe le complexe pré-Bötzinger et quel est son rôle ?",
    "answer": "Le complexe pré-Bötzinger est un groupe de neurones situé dans la médulla oblongata (bulbe rachidien). Il constitue le générateur central de rythme (CPG) de la respiration, produisant les oscillations alternées inspiration/expiration de façon automatique et autonome.",
    "explanation": "Ce complexe coordonne l'activité des neurones respiratoires dorsaux (inspiration) et ventraux (expiration) de la médulla. Il est considéré comme le pacemaker fondamental de la respiration."
  },
  {
    "id": "res-11",
    "type": "dragdrop",
    "theme": "Respiration",
    "question": "Associe chaque situation clinique ou physiologique à la propriété mécanique pulmonaire correspondante.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Situation A",
        "icon": "🫁"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Situation B"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Situation C"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Emphysème : compliance augmentée"
      },
      {
        "id": "l2",
        "text": "Fibrose pulmonaire : compliance diminuée"
      },
      {
        "id": "l3",
        "text": "Respiration normale au repos : expiration passive"
      }
    ],
    "explanation": "L'emphysème détruit les fibres élastiques → compliance augmentée, recul élastique réduit. La fibrose rigidifie le parenchyme → compliance diminuée. Au repos, l'expiration est passive (relâchement élastique) ; l'expiration active (muscles abdominaux, intercostaux internes) n'intervient qu'à l'effort."
  },
  {
    "id": "res-12",
    "type": "dragdrop",
    "theme": "Respiration",
    "question": "Place chaque définition dans la bonne catégorie de volume pulmonaire.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Volume A",
        "icon": "🫁"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Volume B"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Volume C"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "VRI : volume d'air supplémentaire inspiré après une inspiration normale"
      },
      {
        "id": "l2",
        "text": "VRE : volume d'air supplémentaire expiré après une expiration normale"
      },
      {
        "id": "l3",
        "text": "VR : volume d'air restant dans les poumons après une expiration maximale, non mesurable à la spirométrie simple"
      }
    ],
    "explanation": "Le VRI (volume de réserve inspiratoire) et le VRE (volume de réserve expiratoire) sont mesurables par spirométrie. Le VR (volume résiduel) ne peut pas être expiré et nécessite la pléthysmographie ou une technique de dilution pour être mesuré. La CRF = VRE + VR, également non mesurable à la spirométrie simple."
  },
  {
    "id": "renal-dfg",
    "type": "flashcard",
    "theme": "Rénal",
    "question": "Qu’est-ce que le DFG (débit de filtration glomérulaire) et sa valeur normale ?",
    "answer": "La quantité de plasma filtrée par l’ensemble des glomérules par unité de temps : ≈ 125 mL/min, soit ≈ 180 L/jour.",
    "explanation": "C’est le meilleur indicateur global de la fonction rénale ; mesuré par la clairance de l’inuline (ou estimé par la créatinine)."
  },
  {
    "id": "renal-filtration",
    "type": "qcm",
    "theme": "Rénal",
    "question": "Dans quelle structure du néphron a lieu la filtration du plasma ?",
    "options": [
      "Le glomérule",
      "Le tube contourné proximal",
      "L’anse de Henlé",
      "Le tube collecteur"
    ],
    "correct": 0,
    "explanation": "La filtration a lieu dans le glomérule (capsule de Bowman). Les autres segments assurent réabsorption et sécrétion."
  },
  {
    "id": "renal-corpuscule",
    "type": "dragdrop",
    "theme": "Rénal",
    "question": "Trajet du sang dans le corpuscule rénal : glisse chaque étiquette sur la bonne zone.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Le sang artériel arrive ici",
        "icon": "⬅️"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Peloton de capillaires : la filtration",
        "icon": "🌀"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Le sang quitte le corpuscule",
        "icon": "➡️"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Artériole afférente"
      },
      {
        "id": "l2",
        "text": "Glomérule"
      },
      {
        "id": "l3",
        "text": "Artériole efférente"
      }
    ],
    "explanation": "Seule structure dont le sang entre ET ressort par une artériole : afférente → glomérule → efférente."
  },
  {
    "id": "renal-adh",
    "type": "flashcard",
    "theme": "Rénal",
    "question": "Quel est le rôle de l’hormone antidiurétique (ADH / vasopressine) ?",
    "answer": "Elle augmente la réabsorption d’eau dans le tube collecteur (insertion d’aquaporines AQP2) → urines plus concentrées, volume urinaire diminué.",
    "explanation": "Sécrétée par la posthypophyse quand l’osmolalité plasmatique augmente. L’osmolalité urinaire varie de 50 à 1200 mOsm/kg."
  },
  {
    "id": "renal-glucose-schema",
    "type": "dragdrop",
    "theme": "Rénal",
    "question": "Réabsorption du glucose dans le tube proximal : place chaque transporteur à sa place.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Membrane apicale (côté urine) : fait entrer le glucose AVEC le Na⁺",
        "icon": "🚰"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Membrane basolatérale (côté sang) : laisse sortir le glucose seul",
        "icon": "🩸"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Entretient le gradient de Na⁺ (consomme de l’ATP)",
        "icon": "⚡"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "SGLT (Na⁺ + glucose)"
      },
      {
        "id": "l2",
        "text": "GLUT (glucose seul)"
      },
      {
        "id": "l3",
        "text": "Pompe Na⁺/K⁺-ATPase"
      }
    ],
    "explanation": "Le SGLT (apical) co-transporte Na⁺ + glucose grâce au gradient de Na⁺ maintenu par la pompe Na⁺/K⁺-ATPase (basolatérale). Le glucose ressort vers le sang via GLUT (diffusion facilitée). Tout le glucose filtré est réabsorbé… sauf si le Tm est dépassé."
  },
  {
    "id": "renal-glucose-lieu",
    "type": "qcm",
    "theme": "Rénal",
    "question": "Où le glucose filtré est-il (entièrement) réabsorbé dans des conditions normales ?",
    "options": [
      "Le tube contourné proximal",
      "L’anse de Henlé",
      "Le tube collecteur",
      "Le glomérule"
    ],
    "correct": 0,
    "explanation": "Le glucose est réabsorbé à ~100 % dans le tube proximal (SGLT puis GLUT). Normalement, il n’y a pas de glucose dans l’urine."
  },
  {
    "id": "renal-glycosurie",
    "type": "qcm",
    "theme": "Rénal",
    "question": "À partir de quelle glycémie le glucose commence-t-il à apparaître dans l’urine (glycosurie) ?",
    "options": [
      "≈ 10 mmol/L (le transport maximal Tm est dépassé)",
      "≈ 5,5 mmol/L (glycémie normale)",
      "≈ 2 mmol/L",
      "Dès qu’il y a du glucose dans le sang"
    ],
    "correct": 0,
    "explanation": "Tant que la glycémie reste normale, tout le glucose est réabsorbé. Au-delà du seuil (~10-11 mmol/L), le Tm des SGLT est saturé → glycosurie (signe de diabète)."
  },
  {
    "id": "renal-starling",
    "type": "flashcard",
    "theme": "Rénal",
    "question": "Comment calcule-t-on la pression effective de filtration (Peff) au glomérule ?",
    "answer": "Peff = P hydrostatique glomérulaire − P hydrostatique de Bowman − P oncotique du plasma ≈ 55 − 15 − 30 ≈ 10 mmHg.",
    "explanation": "La P hydrostatique glomérulaire est très élevée (~55 mmHg) car l’artériole efférente, plus étroite, oppose une résistance."
  },
  {
    "id": "renal-tal",
    "type": "qcm",
    "theme": "Rénal",
    "question": "Quel segment, imperméable à l’eau, réabsorbe le NaCl et est appelé « segment de dilution » ?",
    "options": [
      "La branche ascendante large de l’anse de Henlé (TAL)",
      "Le tube contourné proximal",
      "La branche descendante fine de l’anse",
      "Le tube collecteur"
    ],
    "correct": 0,
    "explanation": "La TAL réabsorbe ~25 % du Na⁺ (cotransporteur NKCC2, cible du furosémide) sans eau → dilue l’urine et crée le gradient médullaire."
  },
  {
    "id": "renal-aldosterone",
    "type": "flashcard",
    "theme": "Rénal",
    "question": "Quels sont les effets rénaux de l’aldostérone ?",
    "answer": "Elle augmente la réabsorption de Na⁺ (et donc d’eau) et l’excrétion de K⁺ dans le tube collecteur (canal ENaC des cellules principales).",
    "explanation": "Sécrétée par la corticosurrénale ; stimulée par une ↑ de K⁺ plasmatique et par le système rénine-angiotensine (↓ volume)."
  },
  {
    "id": "renal-na-segments",
    "type": "dragdrop",
    "theme": "Rénal",
    "question": "Réabsorption du Na⁺ filtré : associe chaque segment à sa part approximative.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Tube contourné proximal",
        "icon": "1️⃣"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Branche ascendante large (Henlé)",
        "icon": "2️⃣"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Tube distal + collecteur",
        "icon": "3️⃣"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "≈ 67 %"
      },
      {
        "id": "l2",
        "text": "≈ 25 %"
      },
      {
        "id": "l3",
        "text": "≈ 7-8 %"
      }
    ],
    "explanation": "Le proximal réabsorbe l’essentiel (67 %), la TAL ~25 %, et le distal/collecteur le reste (~7-8 %, finement réglé par l’aldostérone). Au total > 99 % du Na⁺ est réabsorbé."
  },
  {
    "id": "ren-1",
    "type": "qcm",
    "theme": "Rénal",
    "question": "Quelle est la formule de la clairance rénale d'une substance X ?",
    "options": [
      "Cx = Px · V / Ux",
      "Cx = Ux · V / Px",
      "Cx = Ux · Px / V",
      "Cx = V / (Ux · Px)"
    ],
    "correct": 1,
    "explanation": "La clairance représente le volume de plasma virtuel épuré par unité de temps : Cx = Ux · V / Px, où Ux est la concentration urinaire, V le débit urinaire et Px la concentration plasmatique."
  },
  {
    "id": "ren-2",
    "type": "qcm",
    "theme": "Rénal",
    "question": "Pourquoi l'inuline est-elle considérée comme la substance idéale pour mesurer le DFG ?",
    "options": [
      "Elle est partiellement réabsorbée et partiellement sécrétée, ce qui permet un calcul précis",
      "Elle est librement filtrée, non réabsorbée, non sécrétée et non métabolisée par le rein",
      "Elle est produite en quantité constante par le métabolisme musculaire",
      "Elle est entièrement sécrétée dans le tubule, ce qui reflète le débit plasmatique rénal"
    ],
    "correct": 1,
    "explanation": "L'inuline est un polysaccharide exogène inerte : librement filtré, non réabsorbé, non sécrété, non synthétisé ni métabolisé par le rein. Sa clairance est donc strictement égale au DFG."
  },
  {
    "id": "ren-3",
    "type": "qcm",
    "theme": "Rénal",
    "question": "Quelle limite importante faut-il connaître lors de l'utilisation de la créatinine pour estimer le DFG ?",
    "options": [
      "La créatinine est entièrement réabsorbée dans le tubule proximal",
      "La créatinine est sécrétée à environ 10 % par le tubule, ce qui surestime légèrement le DFG",
      "La créatinine ne dépend pas de la masse musculaire, ce qui en simplifie l'interprétation",
      "La créatinine est liée aux protéines plasmatiques et ne peut pas être filtrée librement"
    ],
    "correct": 1,
    "explanation": "La créatinine est librement filtrée et non réabsorbée, mais environ 10 % est sécrétée par le tubule. Sa clairance surestime donc légèrement le DFG. De plus, sa production dépend de la masse musculaire (plus faible chez la femme, les personnes âgées ou dénutries)."
  },
  {
    "id": "ren-4",
    "type": "qcm",
    "theme": "Rénal",
    "question": "Dans quelle plage de pression artérielle moyenne l'autorégulation du débit sanguin rénal et du DFG est-elle efficace ?",
    "options": [
      "40 – 80 mmHg",
      "80 – 170 mmHg",
      "120 – 200 mmHg",
      "60 – 130 mmHg"
    ],
    "correct": 1,
    "explanation": "L'autorégulation rénale maintient un débit sanguin rénal et un DFG stables pour des pressions artérielles moyennes comprises entre environ 80 et 170 mmHg, indépendamment de l'innervation."
  },
  {
    "id": "ren-5",
    "type": "qcm",
    "theme": "Rénal",
    "question": "Quel est le rôle de la macula densa dans le feedback tubulo-glomérulaire ?",
    "options": [
      "Elle sécrète de la rénine directement dans la circulation",
      "Elle détecte la concentration en Na⁺ et Cl⁻ dans le TAL et envoie un signal aux cellules juxtaglomérulaires pour réguler le DFG",
      "Elle réabsorbe activement le NaCl pour diluer l'urine",
      "Elle libère de l'aldostérone en réponse à une baisse de pression"
    ],
    "correct": 1,
    "explanation": "La macula densa est une zone spécialisée du TAL qui détecte la livraison de NaCl et d'eau. Une augmentation du NaCl entraîne un signal vers les cellules juxtaglomérulaires → vasoconstriction afférente → baisse du DFG."
  },
  {
    "id": "ren-6",
    "type": "qcm",
    "theme": "Rénal",
    "question": "Quelle fraction de l'eau filtrée est réabsorbée dans le tubule proximal ?",
    "options": [
      "25 %",
      "50 %",
      "67 %",
      "90 %"
    ],
    "correct": 2,
    "explanation": "Le tubule proximal réabsorbe environ les deux tiers (67 %) de l'eau filtrée, soit ~120 L/jour, grâce aux aquaporines AQP1 et aux jonctions peu serrées (épithélium « leaky »)."
  },
  {
    "id": "ren-7",
    "type": "qcm",
    "theme": "Rénal",
    "question": "Quel diurétique agit spécifiquement sur le tubule contourné distal (DCT) en inhibant le cotransporteur NCC ?",
    "options": [
      "Furosémide",
      "Amiloride",
      "Thiazide",
      "Spironolactone"
    ],
    "correct": 2,
    "explanation": "Les thiazides inhibent le cotransporteur Na⁺/Cl⁻ (NCC) situé dans le DCT. Le furosémide agit sur le NKCC2 du TAL, et l'amiloride bloque les canaux ENaC du canal collecteur."
  },
  {
    "id": "ren-8",
    "type": "qcm",
    "theme": "Rénal",
    "question": "Quelle est la principale couche de la barrière de filtration glomérulaire qui repousse les protéines chargées négativement ?",
    "options": [
      "L'endothélium fenestré",
      "La membrane basale glomérulaire",
      "Les pédicelles des podocytes",
      "Le mésangium glomérulaire"
    ],
    "correct": 1,
    "explanation": "La membrane basale glomérulaire (collagène + protéoglycanes chargés négativement) repousse les protéines anioniques. L'endothélium fenestré arrête les cellules sanguines, et les podocytes (fentes de filtration) complètent la barrière ; les macromolécules > 70 kDa sont retenues."
  },
  {
    "id": "ren-9",
    "type": "flashcard",
    "theme": "Rénal",
    "question": "Quelles sont les trois hormones produites par le rein lui-même ?",
    "answer": "Le rein produit la rénine (cellules juxtaglomérulaires), l'érythropoïétine (EPO) et la forme active de la vitamine D (1,25-dihydroxycholécalciférol).",
    "explanation": "Ces trois hormones illustrent la fonction endocrine du rein : la rénine régule la pression artérielle via le système rénine-angiotensine-aldostérone, l'EPO stimule l'érythropoïèse, et la vitamine D active régule le métabolisme phospho-calcique."
  },
  {
    "id": "ren-10",
    "type": "flashcard",
    "theme": "Rénal",
    "question": "Quel pourcentage du potassium corporel total est intracellulaire, et quelle est sa concentration plasmatique normale ?",
    "answer": "Plus de 95 % (voire 98 %) du potassium corporel est intracellulaire (145–150 mM). La concentration plasmatique normale est de 3,5 à 5 mM.",
    "explanation": "Ce gradient massif entre compartiments est maintenu par la Na⁺-K⁺-ATPase basolatérale. La faible fraction extracellulaire rend le K⁺ plasmatique très sensible aux transferts transcellulaires."
  },
  {
    "id": "ren-11",
    "type": "flashcard",
    "theme": "Rénal",
    "question": "Quel est le rôle de l'urée dans la multiplication à contre-courant médullaire ?",
    "answer": "L'urée contribue à environ 40–50 % de l'osmolarité de l'interstitium médullaire. Elle recircule via les transporteurs UT-A1/3 du canal collecteur médullaire interne et UT-A2 de la branche descendante fine, permettant d'atteindre une osmolalité urinaire maximale de 1 200 mOsm/kg.",
    "explanation": "Sans la recirculation de l'urée, la réabsorption de NaCl par le TAL (gradient de 200 mOsm/kg) ne permettrait d'atteindre qu'environ 600 mOsm/kg. L'urée double la capacité de concentration urinaire."
  },
  {
    "id": "ren-12",
    "type": "flashcard",
    "theme": "Rénal",
    "question": "Quelle aquaporine est exprimée constitutivement dans le tubule proximal et la branche descendante fine de l'anse de Henle ?",
    "answer": "L'aquaporine 1 (AQP1) est exprimée de façon constitutive (indépendamment de l'ADH) dans le tubule proximal et la branche descendante fine, assurant la réabsorption de 67 % puis de 15 % de l'eau filtrée respectivement.",
    "explanation": "Contrairement à AQP2 du canal collecteur (régulée par l'ADH/AVP), AQP1 est toujours présente. Elle confère à ces segments une grande conductivité hydraulique, en parallèle avec les jonctions peu serrées du tubule proximal."
  },
  {
    "id": "ren-13",
    "type": "flashcard",
    "theme": "Rénal",
    "question": "Quelles sont les deux types de cellules épithéliales du canal collecteur et leurs fonctions respectives ?",
    "answer": "Les cellules principales transportent l'eau (AQP2), le Na⁺ (via ENaC) et le K⁺ (via ROMK). Les cellules intercalaires assurent l'acidification ou l'alcalinisation urinaire (pompe H⁺-ATPase et échangeur HCO₃⁻/Cl⁻).",
    "explanation": "Les cellules intercalaires de type α sécrètent des H⁺ (acidification, prédominantes en régime carné) et les cellules de type β sécrètent des HCO₃⁻ (alcalinisation, en régime végétarien). Leur proportion varie selon l'équilibre acido-basique."
  },
  {
    "id": "ren-14",
    "type": "dragdrop",
    "theme": "Rénal",
    "question": "Associe chaque diurétique à son site d'action dans le néphron.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Site d'action — diurétique 1",
        "icon": "💊"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Site d'action — diurétique 2",
        "icon": "💊"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Site d'action — diurétique 3",
        "icon": "💊"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Furosémide → TAL (branche ascendante large de l'anse de Henle)"
      },
      {
        "id": "l2",
        "text": "Thiazide → DCT (tubule contourné distal)"
      },
      {
        "id": "l3",
        "text": "Amiloride → Canal collecteur (ENaC)"
      }
    ],
    "explanation": "Le furosémide inhibe NKCC2 dans le TAL, les thiazides inhibent NCC dans le DCT, et l'amiloride bloque ENaC dans le canal collecteur. Ces sites correspondent aux zones d'action représentées sur les schémas de réabsorption du Na⁺."
  },
  {
    "id": "ren-15",
    "type": "dragdrop",
    "theme": "Rénal",
    "question": "Associe chaque caractéristique à la couche correspondante de la barrière de filtration glomérulaire.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Couche côté sang — pores larges",
        "icon": "🔬"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Couche intermédiaire — charges négatives",
        "icon": "🔬"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Couche côté urine — fentes étroites",
        "icon": "🔬"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Endothélium fenestré : pores de 50–100 nm, retient les cellules sanguines"
      },
      {
        "id": "l2",
        "text": "Membrane basale glomérulaire : collagène et protéoglycanes chargés négativement, seuil ~70 kDa"
      },
      {
        "id": "l3",
        "text": "Podocytes : pédicelles et fentes de filtration (25–60 nm) avec diaphragme de fente"
      }
    ],
    "explanation": "La barrière de filtration comporte trois couches : l'endothélium fenestré (côté sang), la membrane basale (charge négative, barrière de taille et de charge), et les podocytes avec leurs fentes de filtration (côté chambre urinaire). Ensemble elles limitent le passage aux molécules de moins de ~70 kDa."
  },
  {
    "id": "endo-glycemie",
    "type": "qcm",
    "theme": "Endocrinologie",
    "question": "Quelle est la glycémie normale (à jeun) ?",
    "options": [
      "≈ 4 – 6 mmol/L",
      "≈ 10 – 12 mmol/L",
      "≈ 0,5 – 1 mmol/L",
      "≈ 15 – 20 mmol/L"
    ],
    "correct": 0,
    "explanation": "≈ 4-6 mmol/L (≈ 1 g/L). Un diagnostic de diabète est posé au-delà de 7 mmol/L à jeun (ou 11,1 mmol/L après charge)."
  },
  {
    "id": "endo-insuline-glucagon",
    "type": "flashcard",
    "theme": "Endocrinologie",
    "question": "Quel est le rôle antagoniste de l’insuline et du glucagon sur la glycémie ?",
    "answer": "L’insuline est hypoglycémiante (fait entrer le glucose dans les cellules, stocke sous forme de glycogène/lipides). Le glucagon est hyperglycémiant (glycogénolyse et néoglucogenèse hépatiques).",
    "explanation": "Insuline = cellules β des îlots de Langerhans ; glucagon = cellules α. La somatostatine (cellules δ) inhibe les deux."
  },
  {
    "id": "endo-ilots",
    "type": "dragdrop",
    "theme": "Endocrinologie",
    "question": "Îlots de Langerhans : associe chaque cellule à son hormone et son effet.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Hormone qui FAIT MONTER la glycémie",
        "icon": "📈"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Hormone qui FAIT BAISSER la glycémie",
        "icon": "📉"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Inhibe localement les cellules α et β",
        "icon": "🛑"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Glucagon (cellule α)"
      },
      {
        "id": "l2",
        "text": "Insuline (cellule β)"
      },
      {
        "id": "l3",
        "text": "Somatostatine (cellule δ)"
      }
    ],
    "explanation": "Cellule α → glucagon (↑ glycémie) ; cellule β → insuline (↓ glycémie) ; cellule δ → somatostatine (inhibe α et β)."
  },
  {
    "id": "endo-adh",
    "type": "qcm",
    "theme": "Endocrinologie",
    "question": "Quelle hormone de l’hypophyse postérieure agit sur le rein pour réabsorber l’eau ?",
    "options": [
      "L’ADH (vasopressine)",
      "L’aldostérone",
      "La TSH",
      "L’insuline"
    ],
    "correct": 0,
    "explanation": "L’ADH (= vasopressine) est libérée par la posthypophyse et agit sur le tube collecteur (aquaporines AQP2)."
  },
  {
    "id": "endo-feedback",
    "type": "flashcard",
    "theme": "Endocrinologie",
    "question": "Qu’est-ce qu’un rétrocontrôle (feedback) négatif ? Donne un exemple.",
    "answer": "Le produit final d’un axe hormonal inhibe les étapes en amont. Ex. : T3/T4 (thyroïde) inhibent la TRH (hypothalamus) et la TSH (hypophyse) → stabilise les taux hormonaux.",
    "explanation": "C’est le mécanisme de régulation dominant en endocrinologie. Le feedback positif (ex. pic de LH → ovulation) est rare."
  },
  {
    "id": "endo-glut4",
    "type": "qcm",
    "theme": "Endocrinologie",
    "question": "Quel transporteur du glucose est recruté à la membrane par l’insuline (muscle, tissu adipeux) ?",
    "options": [
      "GLUT4",
      "GLUT2",
      "SGLT",
      "GLUT1"
    ],
    "correct": 0,
    "explanation": "L’insuline déclenche la translocation de GLUT4 → entrée du glucose dans le muscle et l’adipocyte. Son défaut est au cœur de l’insulinorésistance (diabète type 2)."
  },
  {
    "id": "endo-hypophyse",
    "type": "flashcard",
    "theme": "Endocrinologie",
    "question": "Quelle différence entre hypophyse antérieure et postérieure ?",
    "answer": "L’antérieure (adénohypophyse) SYNTHÉTISE ses propres hormones (GH, TSH, ACTH, FSH, LH, prolactine). La postérieure (neurohypophyse) ne synthétise rien : elle ne fait que LIBÉRER l’ADH et l’ocytocine fabriquées par des neurones hypothalamiques.",
    "explanation": "La posthypophyse est en réalité un prolongement axonal de l’hypothalamus."
  },
  {
    "id": "endo-axe-thyroide",
    "type": "dragdrop",
    "theme": "Endocrinologie",
    "question": "Axe hypothalamo-hypophyso-thyroïdien : place chaque hormone à son niveau.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Hypothalamus (1er étage)",
        "icon": "🧠"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Hypophyse antérieure (2e étage)",
        "icon": "🟠"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Glande thyroïde (effecteur)",
        "icon": "🦋"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "TRH"
      },
      {
        "id": "l2",
        "text": "TSH"
      },
      {
        "id": "l3",
        "text": "T3 / T4"
      }
    ],
    "explanation": "TRH (hypothalamus) → TSH (hypophyse) → T3/T4 (thyroïde). Les T3/T4 exercent un rétrocontrôle négatif sur TRH et TSH."
  },
  {
    "id": "end-1",
    "type": "qcm",
    "theme": "Endocrinologie",
    "question": "Quel type de récepteur est utilisé par les hormones peptidiques comme l'insuline et la GH ?",
    "options": [
      "Récepteur nucléaire intracellulaire",
      "Récepteur membranaire de surface",
      "Récepteur cytoplasmique liant l'ADN",
      "Récepteur mitochondrial"
    ],
    "correct": 1,
    "explanation": "Les hormones peptidiques (insuline, GH, glucagon, ADH…) sont hydrophiles et ne traversent pas la membrane plasmique ; elles se lient à des récepteurs membranaires de surface. Les hormones stéroïdes, lipophiles, utilisent des récepteurs nucléaires."
  },
  {
    "id": "end-2",
    "type": "qcm",
    "theme": "Endocrinologie",
    "question": "La GH stimule la production d'IGF-1 dans quel organe principalement ?",
    "options": [
      "Le pancréas",
      "Le rein",
      "La rate",
      "Le foie"
    ],
    "correct": 3,
    "explanation": "La GH (hormone de croissance, polypeptide de 191 acides aminés) agit indirectement en stimulant la synthèse d'IGF-1 (Insulin-like growth factor 1) dans le foie. L'IGF-1 médie ensuite les effets anabolisants sur l'os et le cartilage."
  },
  {
    "id": "end-3",
    "type": "qcm",
    "theme": "Endocrinologie",
    "question": "Parmi les effets DIRECTS de la GH sur le métabolisme, lequel est correct ?",
    "options": [
      "Augmentation de la synthèse de glycogène musculaire",
      "Stimulation de la croissance du cartilage",
      "Activation de la lipase du tissu adipeux (lipolyse)",
      "Stimulation de la synthèse protéique via IGF-1"
    ],
    "correct": 2,
    "explanation": "Parmi les effets directs de la GH figurent l'activation de la lipase du tissu adipeux (libération d'acides gras libres) et l'induction d'une résistance à l'insuline. Les effets sur la croissance osseuse et la synthèse protéique sont des effets indirects, médiés par l'IGF-1."
  },
  {
    "id": "end-4",
    "type": "qcm",
    "theme": "Endocrinologie",
    "question": "Le cortisol est sécrété par quelle région de la glande surrénale ?",
    "options": [
      "La médullosurrénale",
      "La zone glomérulée",
      "La zone fasciculée de la corticosurrénale",
      "La neurohypophyse"
    ],
    "correct": 2,
    "explanation": "Le cortisol (glucocorticoïde) est produit par la zone fasciculée de la corticosurrénale (cortex surrénal), sous la stimulation de l'ACTH hypophysaire. La zone glomérulée produit l'aldostérone, et la médullosurrénale sécrète les catécholamines."
  },
  {
    "id": "end-5",
    "type": "qcm",
    "theme": "Endocrinologie",
    "question": "Concernant l'aldostérone, quelle affirmation est exacte ?",
    "options": [
      "Elle est sécrétée par la zone fasciculée",
      "C'est un glucocorticoïde qui élève la glycémie",
      "C'est un minéralocorticoïde produit par la zone glomérulée",
      "Elle agit via un récepteur membranaire couplé aux protéines G"
    ],
    "correct": 2,
    "explanation": "L'aldostérone est le principal minéralocorticoïde ; elle est produite par la zone glomérulée du cortex surrénal. Comme toutes les hormones stéroïdes, elle agit via un récepteur nucléaire intracellulaire pour réguler la réabsorption sodique et l'excrétion potassique."
  },
  {
    "id": "end-6",
    "type": "qcm",
    "theme": "Endocrinologie",
    "question": "Quelle valeur d'HbA1c est retenue comme seuil diagnostique du diabète ?",
    "options": [
      "HbA1c > 5,0 %",
      "HbA1c > 6,5 %",
      "HbA1c > 7,5 %",
      "HbA1c > 8,0 %"
    ],
    "correct": 1,
    "explanation": "Un HbA1c > 6,5 % (correspondant à une glycémie moyenne > 7,8 mmol/l sur les 2–3 derniers mois) est l'un des critères diagnostiques du diabète. L'HbA1c reflète la proportion d'hémoglobine glyquée, reflet de l'exposition chronique au glucose."
  },
  {
    "id": "end-7",
    "type": "qcm",
    "theme": "Endocrinologie",
    "question": "Dans l'axe gonadique, quel événement déclenche l'ovulation au milieu du cycle ?",
    "options": [
      "Une chute brutale de la progestérone",
      "Un feedback positif de l'œstradiol déclenchant un pic de LH",
      "Un feedback négatif de l'œstradiol inhibant la FSH",
      "Une augmentation de la somatostatine hypothalamique"
    ],
    "correct": 1,
    "explanation": "En milieu de cycle, le pic d'œstradiol produit par le follicule dominant inverse le rétrocontrôle négatif et exerce un feedback positif sur l'hypophyse, déclenchant un pic de LH qui provoque l'ovulation. C'est l'un des rares exemples de rétrocontrôle positif dans l'axe endocrinien."
  },
  {
    "id": "end-8",
    "type": "flashcard",
    "theme": "Endocrinologie",
    "question": "Quel est le rôle du C-peptide et pourquoi est-il utilisé comme marqueur clinique ?",
    "answer": "Le C-peptide est libéré en quantité équimolaire avec l'insuline lors du clivage de la pro-insuline. Contrairement à l'insuline, il n'est pas capté en première passe hépatique, ce qui en fait un marqueur fiable de la sécrétion endogène d'insuline. Il est dosé notamment pour distinguer un diabète de type 1 (C-peptide effondré) d'un diabète de type 2, ou pour détecter un dopage à l'insuline.",
    "explanation": "Pro-insuline → insuline + C-peptide (chaîne C de 31 acides aminés). Ratio insuline/C-peptide dans le sang ≈ 1:3 car la demi-vie du C-peptide est plus longue (non dégradé par le foie)."
  },
  {
    "id": "end-9",
    "type": "flashcard",
    "theme": "Endocrinologie",
    "question": "Par quel mécanisme moléculaire l'insuline transmet-elle son signal à la cellule musculaire ?",
    "answer": "Le récepteur de l'insuline est un récepteur à activité tyrosine kinase intrinsèque. La liaison de l'insuline induit l'autophosphorylation du récepteur sur des résidus tyrosine, ce qui recrute les substrats IRS, active PI3K, puis Akt/PKB. Akt phosphoryle AS160, permettant la translocation de GLUT4 à la membrane et l'entrée de glucose.",
    "explanation": "La cascade insulinique (récepteur TK → IRS → PI3K → PIP3 → PDK1 → Akt → AS160 → GLUT4) est un exemple classique de signalisation via récepteur membranaire enzymatique, distinct des voies GPCR ou des récepteurs nucléaires des stéroïdes."
  },
  {
    "id": "end-10",
    "type": "flashcard",
    "theme": "Endocrinologie",
    "question": "Qu'est-ce que l'effet incrétine et quelle hormone en est le principal médiateur ?",
    "answer": "L'effet incrétine désigne l'amplification de la sécrétion d'insuline observée après ingestion orale de glucose par rapport à une perfusion intraveineuse iso-glycémique. Le GLP-1 (Glucagon-like Peptide-1), sécrété par les cellules L de l'intestin en réponse à la prise alimentaire, en est le principal médiateur : il stimule la sécrétion d'insuline de façon glucose-dépendante et inhibe celle du glucagon.",
    "explanation": "Le GLP-1 dérive du même précurseur que le glucagon (proglucagon), mais le clivage par PC1/3 dans les cellules L intestinales produit le GLP-1 plutôt que le glucagon. Les agonistes du récepteur GLP-1 sont utilisés dans le traitement du diabète de type 2 et de l'obésité."
  },
  {
    "id": "end-11",
    "type": "flashcard",
    "theme": "Endocrinologie",
    "question": "Quelle est la différence physiopathologique fondamentale entre le diabète de type 1 et le diabète de type 2 ?",
    "answer": "Le diabète de type 1 est une maladie auto-immune : les lymphocytes T et les auto-anticorps détruisent sélectivement les cellules β du pancréas, entraînant un déficit absolu en insuline. Il touche souvent des sujets jeunes et nécessite une insulinothérapie à vie. Le diabète de type 2 résulte d'une insulinorésistance périphérique (muscle, foie, tissu adipeux) combinée à une défaillance progressive des cellules β incapables de compenser ; le déficit est relatif. Il est fortement associé à l'obésité (surtout viscérale) et à un mode de vie sédentaire.",
    "explanation": "Dans le T2D, l'épuisement des cellules β survient après une phase de compensation (hyperplasie), puis d'apoptose progressive. Le T1D représente ≈ 10 % des cas de diabète en Suisse, le T2D ≈ 90 %."
  },
  {
    "id": "end-12",
    "type": "flashcard",
    "theme": "Endocrinologie",
    "question": "Quel est le rôle de la somatostatine sur la sécrétion de GH ?",
    "answer": "La somatostatine (aussi appelée GHRIH, Growth Hormone Release-Inhibiting Hormone), produite par l'hypothalamus ainsi que par les cellules δ des îlots de Langerhans, inhibe la sécrétion de GH par les cellules somatotropes de l'hypophyse antérieure. Elle inhibe également la sécrétion d'insuline et de glucagon au niveau pancréatique.",
    "explanation": "La régulation de la GH est double : GHRH (somatolibérine) stimule, somatostatine inhibe. La GH est sécrétée de façon pulsatile, avec un pic nocturne (sommeil à ondes lentes). L'hypoglycémie, le jeûne et l'exercice stimulent la GH ; l'hyperglycémie l'inhibe."
  },
  {
    "id": "end-13",
    "type": "dragdrop",
    "theme": "Endocrinologie",
    "question": "Associe chaque glande ou structure à l'hormone qu'elle sécrète en priorité.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Glande — cortex surrénal interne",
        "icon": "⚗️"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Glande — partie centrale de la surrénale"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Glande — hypothalamus"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Aldostérone (zone glomérulée)"
      },
      {
        "id": "l2",
        "text": "Adrénaline / noradrénaline"
      },
      {
        "id": "l3",
        "text": "GnRH"
      }
    ],
    "explanation": "La zone glomérulée du cortex surrénal sécrète l'aldostérone (minéralocorticoïde). La médullosurrénale (tissu chromaffine) sécrète les catécholamines (adrénaline, noradrénaline). L'hypothalamus sécrète la GnRH (Gonadotropin-Releasing Hormone), qui stimule la libération de LH et FSH par l'hypophyse antérieure."
  },
  {
    "id": "end-14",
    "type": "dragdrop",
    "theme": "Endocrinologie",
    "question": "Associe chaque hormone à son effet principal sur le métabolisme hépatique.",
    "zones": [
      {
        "id": "z1",
        "accepts": "l1",
        "placeholder": "Action sur la glycogène hépatique (jeûne)",
        "icon": "⚗️"
      },
      {
        "id": "z2",
        "accepts": "l2",
        "placeholder": "Action sur la néoglucogenèse hépatique"
      },
      {
        "id": "z3",
        "accepts": "l3",
        "placeholder": "Action sur la synthèse lipidique hépatique"
      }
    ],
    "labels": [
      {
        "id": "l1",
        "text": "Glucagon → glycogénolyse"
      },
      {
        "id": "l2",
        "text": "Glucagon → néoglucogenèse"
      },
      {
        "id": "l3",
        "text": "Insuline → lipogenèse"
      }
    ],
    "explanation": "Le glucagon (sécrété lors du jeûne par les cellules α) stimule la glycogénolyse hépatique (dégradation du glycogène) ET la néoglucogenèse (synthèse de glucose à partir de lactate, glycérol, acides aminés). L'insuline (état postprandial) favorise à l'inverse la synthèse de glycogène, la glycolyse et la lipogenèse dans le foie. Ces effets passent par des récepteurs membranaires couplés à des seconds messagers (glucagon → GPCR/AMPc ; insuline → récepteur tyrosine kinase)."
  }
];

window.QUESTIONS = QUESTIONS;
