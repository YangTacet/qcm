/* =====================================================================
   BANQUE DE QUESTIONS – QCM Sup de pub (générée par Claudian)
   Sources : notes de « 10 Études/Cours Sup de pub ».

   RÈGLE DE ROTATION HEBDOMADAIRE (pour Claudian) :
   - La banque contient TOUJOURS 50 questions.
   - Matière « Administratif » EXCLUE : ne jamais créer de questions administratives
     (les notes du dossier « administratif » sont ignorées).
   - Chaque semaine : on GARDE 25 questions et on en REMPLACE 25.
   - Questions à garder, par ordre de priorité :
       1. celles que Raphaël rate (fichier « qcm-resultats*.json » exporté
          par le jeu dans son dossier Téléchargements : ko >= ok) ;
       2. les plus récentes (champ « semaine ») ;
       3. compléter en gardant l'équilibre entre matières.
   - Les 25 retirées vont dans questions-archive.js (avec date_retrait).
     Une question archivée ne revient pas avant 8 semaines.
   - Les 25 nouvelles : d'abord les nouveaux cours de la semaine
     (notes « type: cours » plus récentes que QCM_META.derniere_maj),
     puis d'autres notions des cours existants (jamais une copie d'une
     question archivée récemment). Viser ~6 questions par matière.
   - Écrire uniquement à partir du contenu des notes. Nouvel id unique
     (jamais réutilisé), semaine = date de la mise à jour.
   - Mettre à jour QCM_META.derniere_maj et QCM_META.semaine, puis le
     tableau « Contenu actuel » de la note QCM.md.
   - Enfin, publier la version téléphone (https://yangtacet.github.io/qcm/) en lançant :
     « Raphaël - Fichiers\_Outils\publier-qcm.ps1 » (copie + push GitHub).
   Format : { id, matiere, semaine, q, choix: [4 réponses], bonne: index 0-3,
              explication, source }
   (le jeu mélange l'ordre des réponses)
   ===================================================================== */

window.QCM_META = {
  "derniere_maj": "2026-11-29",
  "semaine": "2026-11-29",
  "taille_banque": 50,
  "matieres": {
    "Séminaire Page 42": "📖",
    "DA graphique": "🎨",
    "Narration": "✍️",
    "PAO": "🖌️",
    "Audiovisuel": "🎬",
    "Culture pub": "📺",
    "Création et IA": "🤖"
  },
  "sources": [
    "brief 23 09 2026",
    "communication et creation   Branding",
    "SÉMINAIRE DE RENTRÉE_PAGE42",
    "BRANDING - SUP DE PUB",
    "page42_seminaire_sup_de_pub",
    "Introduction DA et publicitée",
    "Discussion sur les formats d'image, l'impression et la typographie",
    "Brief Lipton",
    "Le musée du futur",
    "textes cibles",
    "Introduction   strucutre du récit",
    "Analyse du storytelling et de la narration",
    "Analyse des personnages et de la structure narrative",
    "PAO – notes du 30-09 (Document sans titre)",
    "Presentation audio",
    "Prise de vue",
    "Erotomanie   Tournage",
    "Introduction au cours",
    "Presentation Alpine X lacoste",
    "Révolution numérique et intelligence artificielle",
    "Discussion sur les solutions logicielles open source et l'IA",
    "Gestion du contexte et de l'intelligence artificielle locale",
    "Création et IA – outils (Document sans titre)",
    "Chimères – cours complet",
    "Le tombeau de Nebamon",
    "Le Départ du Guerrier",
    "La Naissance de Vénus",
    "La Jeune fille à la perle",
    "L'Angélus",
    "Le Dernier Voyage du Téméraire",
    "Un dimanche après-midi à l'île de la Grande Jatte",
    "Le Cri"
  ]
};

window.QCM_QUESTIONS = [
  /* ---------- 📖 SÉMINAIRE PAGE 42 ---------- */
  {"id": "p42-02", "matiere": "Séminaire Page 42", "semaine": "2026-11-27", "q": "Quel archétype de marque est associé à : fascination, transformation, espoir, émerveillement ?", "choix": ["Le Créateur", "Le Magicien", "L'Explorateur", "Le Sage"], "bonne": 1, "explication": "Le Magicien ✨. Le Créateur = inspiration, curiosité ; l'Explorateur = liberté, indépendance ; le Sage = clarté, sérénité.", "source": "BRANDING - SUP DE PUB"},
  {"id": "p42-04", "matiere": "Séminaire Page 42", "semaine": "2026-11-27", "q": "Dans notre DA Page 42, quelle couleur sert de « passerelle » entre le prof et l'artiste ?", "choix": ["Le bleu nuit", "L'orange vif", "Le rose pastel", "Le vert pastel"], "bonne": 1, "explication": "L'orange vif (#FE7E17) : la tasse, le stylo, le médiator orange sur le bureau du prof sont des indices de sa vie d'artiste.", "source": "SÉMINAIRE DE RENTRÉE_PAGE42"},
  {"id": "p42-09", "matiere": "Séminaire Page 42", "semaine": "2026-11-27", "q": "Quelle mécanique virale consiste à créer « une idée drôle qui ne fonctionne QUE grâce à la musique » ?", "choix": ["Le gimmick", "La musique comme payoff", "La musique comme concept", "Le son réutilisable"], "bonne": 2, "explication": "La musique comme concept : la musique devient indispensable au contenu. Le gimmick = une phrase du morceau devient le hook ; le payoff = la musique arrive comme révélation.", "source": "SÉMINAIRE DE RENTRÉE_PAGE42"},
  {"id": "p42-10", "matiere": "Séminaire Page 42", "semaine": "2026-11-27", "q": "Quel est le titre du morceau de Page 42 mis en avant dans le brief ?", "choix": ["Les parfums du ciel", "Sweet Exode", "Onirisme", "Page blanche"], "bonne": 0, "explication": "« Les parfums du ciel » : le scénario se termine par « Les parfums du ciel – by Page 42 ». Sweet Exode était un ancien projet de l'artiste.", "source": "brief 23 09 2026"},
  {"id": "p42-05", "matiere": "Séminaire Page 42", "semaine": "2026-11-27", "q": "Quels étaient les trois livrables du séminaire Page 42 ?", "choix": ["Une DA, un script à potentiel viral, un storyboard en IA", "Une affiche, un logo, un site web", "Un moodboard, un clip, un communiqué de presse", "Un benchmark, un SWOT, un plan média"], "bonne": 0, "explication": "1. Direction artistique · 2. Script détaillé à potentiel viral · 3. Storyboard illustré avec l'IA.", "source": "page42_seminaire_sup_de_pub"},
  {"id": "p42-11", "matiere": "Séminaire Page 42", "semaine": "2026-11-29", "q": "Pour la personnalité de marque, combien d'émotions faut-il retenir au maximum ?", "choix": ["Une seule", "3 maximum : une prédominante + 2 secondaires", "5, une par valeur de marque", "Autant que nécessaire"], "bonne": 1, "explication": "3 émotions maximum : une prédominante et deux secondaires possibles. Au-delà, la marque devient floue.", "source": "communication et creation   Branding"},
  {"id": "p42-12", "matiere": "Séminaire Page 42", "semaine": "2026-11-29", "q": "Quel archétype de marque est associé à : liberté, excitation, indépendance, curiosité, fraîcheur ?", "choix": ["Le Rebelle", "Le Créateur", "L'Explorateur", "L'Innocent"], "bonne": 2, "explication": "L'Explorateur 🧭. Le Rebelle = audace, envie de changement ; le Créateur = inspiration, liberté d'expression ; l'Innocent = paix, optimisme.", "source": "BRANDING - SUP DE PUB"},

  /* ---------- 🎨 DA GRAPHIQUE ---------- */
  {"id": "da-02", "matiere": "DA graphique", "semaine": "2026-11-27", "q": "Le CMJN est une synthèse…", "choix": ["additive, pour les écrans", "soustractive, pour l'impression", "additive, pour l'impression", "soustractive, pour les écrans"], "bonne": 1, "explication": "CMJN = soustractif : on part d'une feuille blanche et on retire de la lumière avec les encres. RVB = additif, pour les écrans.", "source": "Discussion sur les formats d'image, l'impression et la typographie"},
  {"id": "da-03", "matiere": "DA graphique", "semaine": "2026-11-27", "q": "Une erreur est découverte APRÈS la signature du BAT. Qui en est responsable ?", "choix": ["L'imprimeur", "Le client", "Le graphiste", "Personne"], "bonne": 1, "explication": "Le BAT (bon à tirer) valide l'épreuve : une fois signé, la responsabilité passe au client. D'où l'importance de bien relire !", "source": "Discussion sur les formats d'image, l'impression et la typographie"},
  {"id": "da-06", "matiere": "DA graphique", "semaine": "2026-11-27", "q": "Que se passe-t-il si on passe une image de 72 à 300 DPI sans changer ses dimensions ?", "choix": ["Elle devient plus nette", "Elle devient floue", "Elle devient plus légère", "Rien ne change"], "bonne": 1, "explication": "Le logiciel invente des pixels intermédiaires : l'image devient floue. La qualité ne se rajoute pas !", "source": "Discussion sur les formats d'image, l'impression et la typographie"},
  {"id": "da-08", "matiere": "DA graphique", "semaine": "2026-11-27", "q": "Quel rôle en agence est garant de toutes les créations qui en sortent ?", "choix": ["Le concepteur-rédacteur (CR)", "Le directeur artistique (DA)", "Le directeur de création (DC)", "Le chef de pub"], "bonne": 2, "explication": "Le DC chapeaute les binômes DA + CR, valide les créations et présente le projet final.", "source": "Introduction DA et publicitée"},
  {"id": "da-13", "matiere": "DA graphique", "semaine": "2026-11-29", "q": "Que montre la campagne Heineken « Be Fresh » (fraîcheur exprimée par des ventilateurs ou de la glace) ?", "choix": ["Qu'il faut changer de concept à chaque visuel", "Qu'un bon concept reste le même quel que soit le visuel", "Que la baseline change à chaque campagne", "Qu'une pub doit toujours montrer le produit"], "bonne": 1, "explication": "L'idée (la fraîcheur) reste la même, seul le visuel change. Un concept doit pouvoir se décliner sur de nombreux supports et pendant des années.", "source": "Introduction DA et publicitée"},
  {"id": "da-14", "matiere": "DA graphique", "semaine": "2026-11-29", "q": "Qu'est-ce qu'un papier couché ?", "choix": ["Un papier brut qui boit beaucoup l'encre", "Un papier à surface traitée, moins poreuse et plus blanche", "Un papier de très fort grammage", "Un papier recyclé"], "bonne": 1, "explication": "Le papier couché donne un meilleur rendu. Le papier offset, lui, est brut, moins brillant et boit plus l'encre.", "source": "Discussion sur les formats d'image, l'impression et la typographie"},
  {"id": "da-15", "matiere": "DA graphique", "semaine": "2026-11-29", "q": "Quelle technique d'impression est idéale pour de petits tirages pas chers ?", "choix": ["L'offset", "L'impression numérique", "La sérigraphie", "Le gaufrage"], "bonne": 1, "explication": "Le numérique n'a pas besoin de forme d'impression. L'offset est la technique classique en CMJN (avec un Pantone possible en 5ᵉ couleur). Le gaufrage est une finition.", "source": "Discussion sur les formats d'image, l'impression et la typographie"},

  /* ---------- ✍️ NARRATION ---------- */
  {"id": "nar-01", "matiere": "Narration", "semaine": "2026-11-27", "q": "Qui a proposé le schéma quinaire (5 étapes universelles d'un récit) ?", "choix": ["Vladimir Propp", "Algirdas Greimas", "Paul Larivaille", "Aristote"], "bonne": 2, "explication": "Paul Larivaille : situation initiale → élément perturbateur → péripéties → dénouement → situation finale.", "source": "Analyse du storytelling et de la narration"},
  {"id": "nar-02", "matiere": "Narration", "semaine": "2026-11-27", "q": "À combien de fonctions narratives Vladimir Propp a-t-il réduit les contes ?", "choix": ["7", "31", "42", "550"], "bonne": 1, "explication": "31 fonctions. Les 550 types de contes, c'est la classification d'Antti Aarne.", "source": "Analyse du storytelling et de la narration"},
  {"id": "nar-04", "matiere": "Narration", "semaine": "2026-11-27", "q": "Dans le schéma actanciel de Greimas, qui POUSSE le héros à se lancer dans sa quête ?", "choix": ["L'adjuvant", "Le destinataire", "L'opposant", "Le destinateur (émetteur)"], "bonne": 3, "explication": "Le destinateur déclenche la quête (une personne ou une force, comme la jalousie). L'adjuvant, lui, aide le héros pendant la quête.", "source": "Analyse des personnages et de la structure narrative"},
  {"id": "nar-06", "matiere": "Narration", "semaine": "2026-11-27", "q": "Qui a popularisé le terme « storytelling » en France, en 2007 ?", "choix": ["Christian Salmon", "Roland Barthes", "Claude Bremond", "Gérard Genette"], "bonne": 0, "explication": "Christian Salmon, avec « Storytelling, la machine à fabriquer des histoires et à formater les esprits » (2007).", "source": "Introduction   strucutre du récit"},
  {"id": "nar-07", "matiere": "Narration", "semaine": "2026-11-27", "q": "Selon Claude Bremond, quels sont les 3 ingrédients d'un récit ?", "choix": ["Un héros, un méchant, une quête", "Un sujet, une temporalité, des transformations", "Un début, un milieu, une fin", "Un lieu, une époque, un narrateur"], "bonne": 1, "explication": "Un sujet placé dans un temps t, puis t + n, et qui se transforme entre les deux.", "source": "Introduction   strucutre du récit"},
  {"id": "nar-08", "matiere": "Narration", "semaine": "2026-11-27", "q": "Selon le cours, qu'est-ce que le storytelling ?", "choix": ["Une forme de manipulation", "Une technique de discours neutre qui vise certains effets", "Un genre littéraire", "Un synonyme de publicité"], "bonne": 1, "explication": "Le mot souffre d'une « dilution sémantique » : on le confond avec la manipulation ou la propagande, alors que c'est une technique neutre.", "source": "Analyse du storytelling et de la narration"},
  {"id": "nar-09", "matiere": "Narration", "semaine": "2026-11-29", "q": "Quel auteur est cité pour ses personnages à l'identité réduite au minimum (on ne voit que ce qui leur arrive) ?", "choix": ["Balzac", "Zola", "Kafka", "J.K. Rowling"], "bonne": 2, "explication": "Chez Kafka, l'identité est presque effacée. À l'inverse, dans la littérature réaliste (Balzac, Zola), on sait presque tout des personnages.", "source": "Analyse des personnages et de la structure narrative"},

  /* ---------- 🖌️ PAO ---------- */
  {"id": "pao-02", "matiere": "PAO", "semaine": "2026-11-27", "q": "Sur un masque de fusion, que fait le pinceau noir ?", "choix": ["Il révèle", "Il masque", "Il supprime définitivement les pixels", "Il change la couleur"], "bonne": 1, "explication": "Le noir masque, le blanc révèle. Et rien n'est supprimé : c'est non destructif.", "source": "PAO – notes du 30-09"},
  {"id": "pao-07", "matiere": "PAO", "semaine": "2026-11-27", "q": "Dans Illustrator, quel outil permet de découper ou fusionner des formes ?", "choix": ["Le concepteur de forme", "La plume", "Le pathfinder de texte", "L'outil Largeur"], "bonne": 0, "explication": "Le concepteur de forme (Shape Builder). La plume sert à dessiner le tracé sur lequel on pose le texte.", "source": "PAO – notes du 30-09"},
  {"id": "pao-10", "matiere": "PAO", "semaine": "2026-11-29", "q": "Pourquoi placer un fond gris moyen (#808080) sous tous les calques de la chimère ?", "choix": ["Pour économiser l'encre à l'impression", "Parce qu'il révèle les contours mal détourés mieux qu'un fond blanc", "Pour passer l'image en noir et blanc", "Parce que Photoshop l'impose"], "bonne": 1, "explication": "Un fond gris neutre fait ressortir les liserés et les défauts de détourage, qu'un fond blanc cache.", "source": "Chimères – cours complet"},
  {"id": "pao-11", "matiere": "PAO", "semaine": "2026-11-29", "q": "Quel est l'avantage d'importer une photo source en objet dynamique (Fichier > Importer et incorporer) ?", "choix": ["Elle devient vectorielle", "On peut la réduire puis l'agrandir à nouveau sans perte de qualité", "Elle se détoure automatiquement", "Elle est plus légère"], "bonne": 1, "explication": "L'objet dynamique garde l'image d'origine : on peut la redimensionner plusieurs fois sans la dégrader.", "source": "Chimères – cours complet"},
  {"id": "pao-12", "matiere": "PAO", "semaine": "2026-11-29", "q": "Avec le Tampon de duplication, comment prélève-t-on la texture à recopier ?", "choix": ["Clic droit sur la zone", "Alt + clic sur une zone de texture saine", "Ctrl + clic sur le calque", "Double-clic sur la zone"], "bonne": 1, "explication": "Alt + clic pour prélever, puis on peint sur la jonction. Astuce : changer souvent de point de prélèvement pour éviter les motifs répétés.", "source": "Chimères – cours complet"},
  {"id": "pao-13", "matiere": "PAO", "semaine": "2026-11-29", "q": "Pour qu'une texture d'écailles n'apparaisse QUE sur le corps de la créature, on utilise…", "choix": ["Un masque d'écrêtage (Alt + Ctrl + G)", "La gomme", "Le mode de fusion Normal", "Un calque de remplissage"], "bonne": 0, "explication": "Le masque d'écrêtage limite la texture au calque du dessous. On teste ensuite les modes Incrustation, Lumière tamisée ou Produit pour retrouver le volume.", "source": "Chimères – cours complet"},
  {"id": "pao-14", "matiere": "PAO", "semaine": "2026-11-29", "q": "Quelle œuvre, exposée au MoMA en 1988, présente les archives inventées d'un zoologiste fictif ?", "choix": ["Kunstformen der Natur (Ernst Haeckel)", "Fauna (Joan Fontcuberta et Pere Formiguera)", "Codex Seraphinianus (Luigi Serafini)", "La Chimère d'Arezzo"], "bonne": 1, "explication": "Photos de « spécimens », notes de terrain, radiographies : exactement l'esprit du projet. La présentation « scientifique » rend le faux vraisemblable.", "source": "Chimères – cours complet"},

  /* ---------- 🎬 AUDIOVISUEL ---------- */
  {"id": "av-05", "matiere": "Audiovisuel", "semaine": "2026-11-27", "q": "Dans Éro, comment Lola revit-elle ses « souvenirs » avec Lucas ?", "choix": ["Avec des lettres", "Via les photos du compte Instagram de Lucas", "Avec un journal intime", "Avec des vidéos de vacances"], "bonne": 1, "explication": "On entre dans les souvenirs par l'interface Instagram… et le générique révèle les vraies images de l'Instagram de Lucas.", "source": "Erotomanie   Tournage"},
  {"id": "av-02", "matiere": "Audiovisuel", "semaine": "2026-11-27", "q": "Qu'est-ce que l'érotomanie ?", "choix": ["Une addiction aux réseaux sociaux", "La conviction délirante et inébranlable d'être aimé par une autre personne", "Une peur de l'engagement", "Une jalousie excessive"], "bonne": 1, "explication": "C'est le trouble de Lola dans notre court-métrage Éro : elle « revit » une histoire d'amour avec Lucas qui n'a jamais existé.", "source": "Erotomanie   Tournage"},
  {"id": "av-07", "matiere": "Audiovisuel", "semaine": "2026-11-29", "q": "Que sont Kinou et Api Corp, cités dans les ressources du cours ?", "choix": ["Des festivals de courts-métrages", "Des agences de chefs opérateurs", "Des logiciels de montage", "Des sociétés de distribution"], "bonne": 1, "explication": "Des agences de chefs opérateurs. Packshot Mag recense les films pub, UniFrance aide à diffuser le cinéma, Cortège concerne les courts-métrages.", "source": "Prise de vue"},
  {"id": "av-08", "matiere": "Audiovisuel", "semaine": "2026-11-29", "q": "Quel court-métrage du prof sert de référence pour l'exercice ?", "choix": ["Comme un air", "Éro", "Vertigo 16", "Les parfums du ciel"], "bonne": 0, "explication": "« Comme un air ». Vertigo 16 est un exemple cité pour Packshot Mag, Éro est notre court-métrage, Les parfums du ciel le morceau de Page 42.", "source": "Prise de vue"},
  {"id": "av-09", "matiere": "Audiovisuel", "semaine": "2026-11-29", "q": "Quelle société de production apparaît au générique d'Éro ?", "choix": ["Ninety Films", "REC Production", "Gaumont", "Kinou"], "bonne": 1, "explication": "REC Production. Ninety Films, c'est la société de Pierre Niney (Alpine x Lacoste).", "source": "Erotomanie   Tournage"},

  /* ---------- 📺 CULTURE PUB ---------- */
  {"id": "cp-03", "matiere": "Culture pub", "semaine": "2026-11-27", "q": "Qui a fondé Alpine, et quand ?", "choix": ["René Lacoste en 1933", "Jean Rédélé en 1955, à Dieppe", "Louis Renault en 1898", "André Gillier en 1955"], "bonne": 1, "explication": "Jean Rédélé, concessionnaire Renault à Dieppe. Le nom rend hommage aux Alpes, où il gagnait des rallyes.", "source": "Presentation Alpine X lacoste"},
  {"id": "cp-05", "matiere": "Culture pub", "semaine": "2026-11-27", "q": "Quelle société a produit le film « Le Test » d'Alpine x Lacoste ?", "choix": ["Ninety Films, la société de Pierre Niney", "Buzzman", "DDB", "Gaumont"], "bonne": 0, "explication": "Avec Pierre Niney et Pierre Gasly, autour de l'A290 Rallye « Beware of the Crocodile ».", "source": "Presentation Alpine X lacoste"},
  {"id": "cp-02", "matiere": "Culture pub", "semaine": "2026-11-27", "q": "Pourquoi le crocodile Lacoste regarde-t-il vers la droite ?", "choix": ["Pour symboliser l'avenir", "Parce que René Lacoste était droitier", "Par hasard", "Pour se distinguer d'une autre marque"], "bonne": 1, "explication": "Il frappait son coup droit dans cette direction. C'est le premier logo visible sur un vêtement de sport (dessiné par Robert George en 1927).", "source": "Presentation Alpine X lacoste"},
  {"id": "cp-10", "matiere": "Culture pub", "semaine": "2026-11-29", "q": "D'où vient le surnom « The Crocodile » de René Lacoste ?", "choix": ["D'un pari sur une valise en peau de crocodile", "De son coup droit très puissant", "D'un sponsor de l'époque", "D'un voyage en Afrique"], "bonne": 0, "explication": "Un pari dans les années 1920 sur une valise en peau de crocodile. Sa ténacité sur le court a fait le reste dans la presse américaine.", "source": "Presentation Alpine X lacoste"},
  {"id": "cp-11", "matiere": "Culture pub", "semaine": "2026-11-29", "q": "Dans « Beware of the Crocodile – Alpine A290 Rallye », l'habitacle rouge monochrome s'inspire…", "choix": ["du drapeau de Dieppe", "de la langue du crocodile", "des voitures de F1 Alpine", "du court de tennis en terre battue"], "bonne": 1, "explication": "La langue du crocodile. La voiture unique (one-off) sert de support de communication mobile, avec une collection capsule co-brandée.", "source": "Presentation Alpine X lacoste"},
  {"id": "cp-12", "matiere": "Culture pub", "semaine": "2026-11-29", "q": "Selon le cours, quels sont les 4 usages de la culture pub ?", "choix": ["Copier, adapter, publier, vendre", "Comprendre les mécanismes, se nourrir, se repérer, se différencier", "Analyser, critiquer, archiver, enseigner", "Mémoriser, réciter, reproduire, signer"], "bonne": 1, "explication": "Comprendre (et réutiliser) les mécanismes, se nourrir, se repérer dans les codes, se différencier en trouvant un territoire que les autres n'occupent pas.", "source": "Introduction au cours"},
  {"id": "cp-13", "matiere": "Culture pub", "semaine": "2026-11-29", "q": "Quelles valeurs communes unissent Alpine et Lacoste ?", "choix": ["Le luxe et l'exclusivité", "La performance, l'élégance et la recherche de légèreté", "Le prix bas et la robustesse", "La tradition et le folklore"], "bonne": 1, "explication": "Deux marques nées de compétiteurs inventeurs (René Lacoste, Jean Rédélé) qui voulaient allier performance et élégance, toujours plus légères.", "source": "Presentation Alpine X lacoste"},

  /* ---------- 🤖 CRÉATION ET IA ---------- */
  {"id": "ia-08", "matiere": "Création et IA", "semaine": "2026-11-27", "q": "Quelle marque a raté une campagne réalisée entièrement par IA (images de mauvaise qualité, stéréotypes) ?", "choix": ["Carrefour", "Coca-Cola", "Lipton", "IKEA"], "bonne": 0, "explication": "La leçon : l'IA est un outil d'esquisse, l'humain reste indispensable pour la typo, les logos et la cohérence de marque.", "source": "Discussion sur les solutions logicielles open source et l'IA"},
  {"id": "ia-04", "matiere": "Création et IA", "semaine": "2026-11-27", "q": "Quelles sont les 4 « boîtes » de la génération d'image par IA ?", "choix": ["Modèle, prompt, encodeur, décodeur", "Texte, image, son, vidéo", "Brief, moodboard, rendu, export", "Pixel, vecteur, calque, masque"], "bonne": 0, "explication": "Le modèle (entraîné sur des milliards d'images), le prompt, l'encodeur (« dictionnaire mots ↔ images »), le décodeur.", "source": "Discussion sur les solutions logicielles open source et l'IA"},
  {"id": "ia-07", "matiere": "Création et IA", "semaine": "2026-11-27", "q": "D'où part une IA pour générer une image ?", "choix": ["D'une photo réelle", "D'une image grise qu'elle affine étape par étape", "D'un croquis de l'utilisateur", "D'une image au hasard sur Internet"], "bonne": 1, "explication": "Elle affine une image grise à travers des filtres successifs jusqu'à correspondre au prompt. Ce n'est pas de la magie, ce sont des maths.", "source": "Discussion sur les solutions logicielles open source et l'IA"},
  {"id": "ia-13", "matiere": "Création et IA", "semaine": "2026-11-29", "q": "Qu'apporte la technique des figures rouges, inventée vers 530 av. J.-C. ?", "choix": ["Des couleurs vives grâce à de nouveaux pigments", "Des figures tracées au pinceau : la ligne, le modelé et la profondeur", "Des vases plus solides", "L'apparition des premières signatures d'artistes"], "bonne": 1, "explication": "Avec les figures noires, on travaillait en silhouette. Les figures rouges permettent de peindre le corps tel qu'on le voit (perspective, raccourci).", "source": "Le Départ du Guerrier"},
  {"id": "ia-14", "matiere": "Création et IA", "semaine": "2026-11-29", "q": "Quel courant, porté par Marsile Ficin à Florence, voit dans la beauté visible le reflet du divin ?", "choix": ["Le néoplatonisme", "Le calvinisme", "Le réalisme", "Le symbolisme"], "bonne": 0, "explication": "Le néoplatonisme de l'Académie platonicienne des Médicis : contempler la beauté, c'est déjà s'élever vers la vérité.", "source": "La Naissance de Vénus"},
  {"id": "ia-15", "matiere": "Création et IA", "semaine": "2026-11-29", "q": "Quel surnom le critique Thoré-Bürger a-t-il donné à Vermeer en le redécouvrant au XIXᵉ siècle ?", "choix": ["Le maître de la lumière", "Le sphinx de Delft", "Le Mona Lisa du Nord", "Le peintre du silence"], "bonne": 1, "explication": "« Le sphinx de Delft ». C'est le tableau, pas le peintre, qu'on a appelé la « Mona Lisa du Nord » au XXᵉ siècle.", "source": "La Jeune fille à la perle"},
  {"id": "ia-16", "matiere": "Création et IA", "semaine": "2026-11-29", "q": "Selon Salvador Dalí, que cacherait vraiment L'Angélus de Millet ?", "choix": ["Une scène de mariage", "Un rituel funéraire : le couple prierait devant la tombe d'un enfant", "Une critique de l'Église", "Un autoportrait de Millet"], "bonne": 1, "explication": "Dalí, obsédé par le tableau (Le Mythe tragique de L'Angélus de Millet, 1938), voulait le prouver par une radiographie de la toile.", "source": "L'Angélus"},
  {"id": "ia-17", "matiere": "Création et IA", "semaine": "2026-11-29", "q": "Dans le tableau de Turner, que symbolise le vieux voilier remorqué par un petit vapeur noir ?", "choix": ["Une victoire navale anglaise", "Le passage de la tradition à la modernité, et le prix du progrès", "Le départ des colons pour l'Amérique", "La puissance de la marine à vapeur"], "bonne": 1, "explication": "Le Téméraire, héros de Trafalgar, part à la ferraille en 1838. Turner en fait une méditation sur ce que le progrès fait disparaître.", "source": "Le Dernier Voyage du Téméraire"},
  {"id": "ia-18", "matiere": "Création et IA", "semaine": "2026-11-29", "q": "Dans le divisionnisme de Seurat, où se fait le mélange des couleurs ?", "choix": ["Sur la palette", "Directement sur la toile, au couteau", "Dans l'œil du spectateur (fusion optique)", "Dans un vernis final"], "bonne": 2, "explication": "Des touches de couleurs pures séparées, que la rétine mélange. Même principe que les pixels de nos écrans.", "source": "Un dimanche après-midi à l'île de la Grande Jatte"},
  {"id": "ia-19", "matiere": "Création et IA", "semaine": "2026-11-29", "q": "Quelle est la reprise la plus directe du Cri de Munch au cinéma ?", "choix": ["Le masque de Ghostface dans Scream (Wes Craven, 1996)", "Le Cabinet du docteur Caligari", "Nosferatu", "The Wall (Pink Floyd)"], "bonne": 0, "explication": "Le masque de Scream, entre hommage et détournement. Caligari et Nosferatu prolongent plutôt l'expressionnisme ; The Wall reprend une figure qui hurle.", "source": "Le Cri"}
];
