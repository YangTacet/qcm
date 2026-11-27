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
  "derniere_maj": "2026-11-27",
  "semaine": "2026-11-27",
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
    "Création et IA – outils (Document sans titre)"
  ]
};

window.QCM_QUESTIONS = [
  /* ---------- 📖 SÉMINAIRE PAGE 42 ---------- */
  {"id":"p42-01","matiere":"Séminaire Page 42","semaine":"2026-11-27","q":"Selon Julie Tomás, quelles sont les trois étapes du branding, dans l'ordre ?","choix":["Stratégie de marque → identité visuelle → communication","Logo → typographie → couleurs","Brief → script → storyboard","Audit → benchmark → cible"],"bonne":0,"explication":"La stratégie pose les fondations, l'identité visuelle les traduit en images, la communication les diffuse. Le tout est compilé dans la charte graphique.","source":"BRANDING - SUP DE PUB"},
  {"id":"p42-02","matiere":"Séminaire Page 42","semaine":"2026-11-27","q":"Quel archétype de marque est associé à : fascination, transformation, espoir, émerveillement ?","choix":["Le Créateur","Le Magicien","L'Explorateur","Le Sage"],"bonne":1,"explication":"Le Magicien ✨. Le Créateur = inspiration, curiosité ; l'Explorateur = liberté, indépendance ; le Sage = clarté, sérénité.","source":"BRANDING - SUP DE PUB"},
  {"id":"p42-04","matiere":"Séminaire Page 42","semaine":"2026-11-27","q":"Dans notre DA Page 42, quelle couleur sert de « passerelle » entre le prof et l'artiste ?","choix":["Le bleu nuit","L'orange vif","Le rose pastel","Le vert pastel"],"bonne":1,"explication":"L'orange vif (#FE7E17) : la tasse, le stylo, le médiator orange sur le bureau du prof sont des indices de sa vie d'artiste.","source":"SÉMINAIRE DE RENTRÉE_PAGE42"},
  {"id":"p42-05","matiere":"Séminaire Page 42","semaine":"2026-11-27","q":"Quels étaient les trois livrables du séminaire Page 42 ?","choix":["Une DA, un script à potentiel viral, un storyboard en IA","Une affiche, un logo, un site web","Un moodboard, un clip, un communiqué de presse","Un benchmark, un SWOT, un plan média"],"bonne":0,"explication":"1. Direction artistique · 2. Script détaillé à potentiel viral · 3. Storyboard illustré avec l'IA.","source":"page42_seminaire_sup_de_pub"},
  {"id":"p42-08","matiere":"Séminaire Page 42","semaine":"2026-11-27","q":"Dans notre charte Page 42, quelle est la règle d'utilisation de l'orange vif ?","choix":["Couleur de fond sur tous les supports","Sur un seul élément à la fois, à 100 % d'opacité","Uniquement pour les titres et le texte","Jamais sur le digital"],"bonne":1,"explication":"Couleur d'accent : un seul élément affiché à la fois, jamais en fond ni en forme géométrique, opacité 100 %.","source":"SÉMINAIRE DE RENTRÉE_PAGE42"},
  {"id":"p42-09","matiere":"Séminaire Page 42","semaine":"2026-11-27","q":"Quelle mécanique virale consiste à créer « une idée drôle qui ne fonctionne QUE grâce à la musique » ?","choix":["Le gimmick","La musique comme payoff","La musique comme concept","Le son réutilisable"],"bonne":2,"explication":"La musique comme concept : la musique devient indispensable au contenu. Le gimmick = une phrase du morceau devient le hook ; le payoff = la musique arrive comme révélation.","source":"SÉMINAIRE DE RENTRÉE_PAGE42"},
  {"id":"p42-10","matiere":"Séminaire Page 42","semaine":"2026-11-27","q":"Quel est le titre du morceau de Page 42 mis en avant dans le brief ?","choix":["Les parfums du ciel","Sweet Exode","Onirisme","Page blanche"],"bonne":0,"explication":"« Les parfums du ciel » : le scénario se termine par « Les parfums du ciel – by Page 42 ». Sweet Exode était un ancien projet de l'artiste.","source":"brief 23 09 2026"},

  /* ---------- 🎨 DA GRAPHIQUE ---------- */
  {"id":"da-01","matiere":"DA graphique","semaine":"2026-11-27","q":"Quel format d'image est limité à 256 couleurs ?","choix":["JPEG","PNG","GIF","TIFF"],"bonne":2,"explication":"Le GIF : léger, idéal pour les animations, mais ses 256 couleurs peuvent abîmer les dégradés.","source":"Discussion sur les formats d'image, l'impression et la typographie"},
  {"id":"da-02","matiere":"DA graphique","semaine":"2026-11-27","q":"Le CMJN est une synthèse…","choix":["additive, pour les écrans","soustractive, pour l'impression","additive, pour l'impression","soustractive, pour les écrans"],"bonne":1,"explication":"CMJN = soustractif : on part d'une feuille blanche et on retire de la lumière avec les encres. RVB = additif, pour les écrans.","source":"Discussion sur les formats d'image, l'impression et la typographie"},
  {"id":"da-03","matiere":"DA graphique","semaine":"2026-11-27","q":"Une erreur est découverte APRÈS la signature du BAT. Qui en est responsable ?","choix":["L'imprimeur","Le client","Le graphiste","Personne"],"bonne":1,"explication":"Le BAT (bon à tirer) valide l'épreuve : une fois signé, la responsabilité passe au client. D'où l'importance de bien relire !","source":"Discussion sur les formats d'image, l'impression et la typographie"},
  {"id":"da-06","matiere":"DA graphique","semaine":"2026-11-27","q":"Que se passe-t-il si on passe une image de 72 à 300 DPI sans changer ses dimensions ?","choix":["Elle devient plus nette","Elle devient floue","Elle devient plus légère","Rien ne change"],"bonne":1,"explication":"Le logiciel invente des pixels intermédiaires : l'image devient floue. La qualité ne se rajoute pas !","source":"Discussion sur les formats d'image, l'impression et la typographie"},
  {"id":"da-07","matiere":"DA graphique","semaine":"2026-11-27","q":"« Venez comme vous êtes » de McDonald's, utilisé depuis près de 20 ans, est…","choix":["une baseline","un slogan de campagne","un concept publicitaire","une accroche"],"bonne":0,"explication":"La baseline est la signature de marque, durable, liée au positionnement. Le slogan ne vit que le temps d'une campagne.","source":"Introduction DA et publicitée"},
  {"id":"da-08","matiere":"DA graphique","semaine":"2026-11-27","q":"Quel rôle en agence est garant de toutes les créations qui en sortent ?","choix":["Le concepteur-rédacteur (CR)","Le directeur artistique (DA)","Le directeur de création (DC)","Le chef de pub"],"bonne":2,"explication":"Le DC chapeaute les binômes DA + CR, valide les créations et présente le projet final.","source":"Introduction DA et publicitée"},
  {"id":"da-10","matiere":"DA graphique","semaine":"2026-11-27","q":"Quel est le concept de notre campagne Lipton de Noël ?","choix":["Le Père Noël boit un Lipton au pôle Nord","Lipton apporte tellement de soleil que même Noël se transforme en été","Un calendrier de l'Avent Lipton","Lipton remplace le champagne du réveillon"],"bonne":1,"explication":"Un repas de famille de Noël… sur une plage, en maillot. End frame : « Faites rayonner vos fêtes de fin d'année ».","source":"Brief Lipton"},
  {"id":"da-11","matiere":"DA graphique","semaine":"2026-11-27","q":"Comment s'appelle notre exposition imaginaire au MADD en 2050 ?","choix":["Vestiges","Poussière d'heures","Latence","Le temps retrouvé"],"bonne":1,"explication":"« Poussière d'heures – 2026, l'époque du temps perdu ».","source":"Le musée du futur"},

  /* ---------- ✍️ NARRATION ---------- */
  {"id":"nar-01","matiere":"Narration","semaine":"2026-11-27","q":"Qui a proposé le schéma quinaire (5 étapes universelles d'un récit) ?","choix":["Vladimir Propp","Algirdas Greimas","Paul Larivaille","Aristote"],"bonne":2,"explication":"Paul Larivaille : situation initiale → élément perturbateur → péripéties → dénouement → situation finale.","source":"Analyse du storytelling et de la narration"},
  {"id":"nar-02","matiere":"Narration","semaine":"2026-11-27","q":"À combien de fonctions narratives Vladimir Propp a-t-il réduit les contes ?","choix":["7","31","42","550"],"bonne":1,"explication":"31 fonctions. Les 550 types de contes, c'est la classification d'Antti Aarne.","source":"Analyse du storytelling et de la narration"},
  {"id":"nar-03","matiere":"Narration","semaine":"2026-11-27","q":"Que désigne la « diégèse » ?","choix":["La manière de raconter l'histoire","L'histoire elle-même : les événements, l'intrigue","Le point de vue du narrateur","Le schéma des personnages"],"bonne":1,"explication":"Récit = histoire (diégèse) + narration (les choix pour la raconter : ordre, informations cachées, point de vue…).","source":"Analyse du storytelling et de la narration"},
  {"id":"nar-04","matiere":"Narration","semaine":"2026-11-27","q":"Dans le schéma actanciel de Greimas, qui POUSSE le héros à se lancer dans sa quête ?","choix":["L'adjuvant","Le destinataire","L'opposant","Le destinateur (émetteur)"],"bonne":3,"explication":"Le destinateur déclenche la quête (une personne ou une force, comme la jalousie). L'adjuvant, lui, aide le héros pendant la quête.","source":"Analyse des personnages et de la structure narrative"},
  {"id":"nar-06","matiere":"Narration","semaine":"2026-11-27","q":"Qui a popularisé le terme « storytelling » en France, en 2007 ?","choix":["Christian Salmon","Roland Barthes","Claude Bremond","Gérard Genette"],"bonne":0,"explication":"Christian Salmon, avec « Storytelling, la machine à fabriquer des histoires et à formater les esprits » (2007).","source":"Introduction   strucutre du récit"},
  {"id":"nar-07","matiere":"Narration","semaine":"2026-11-27","q":"Selon Claude Bremond, quels sont les 3 ingrédients d'un récit ?","choix":["Un héros, un méchant, une quête","Un sujet, une temporalité, des transformations","Un début, un milieu, une fin","Un lieu, une époque, un narrateur"],"bonne":1,"explication":"Un sujet placé dans un temps t, puis t + n, et qui se transforme entre les deux.","source":"Introduction   strucutre du récit"},
  {"id":"nar-08","matiere":"Narration","semaine":"2026-11-27","q":"Selon le cours, qu'est-ce que le storytelling ?","choix":["Une forme de manipulation","Une technique de discours neutre qui vise certains effets","Un genre littéraire","Un synonyme de publicité"],"bonne":1,"explication":"Le mot souffre d'une « dilution sémantique » : on le confond avec la manipulation ou la propagande, alors que c'est une technique neutre.","source":"Analyse du storytelling et de la narration"},

  /* ---------- 🖌️ PAO ---------- */
  {"id":"pao-01","matiere":"PAO","semaine":"2026-11-27","q":"Effet de dispersion : quelles zones de la matière de dispersion NE déplacent PAS l'image ?","choix":["Les zones noires","Les zones grises","Les zones blanches","Aucune"],"bonne":1,"explication":"Les zones noires et blanches déplacent les pixels, les grises sont neutres. Il faut donc une matière bien contrastée.","source":"PAO – notes du 30-09"},
  {"id":"pao-02","matiere":"PAO","semaine":"2026-11-27","q":"Sur un masque de fusion, que fait le pinceau noir ?","choix":["Il révèle","Il masque","Il supprime définitivement les pixels","Il change la couleur"],"bonne":1,"explication":"Le noir masque, le blanc révèle. Et rien n'est supprimé : c'est non destructif.","source":"PAO – notes du 30-09"},
  {"id":"pao-03","matiere":"PAO","semaine":"2026-11-27","q":"Quel outil Photoshop permet de plier ou courber un élément (ex. une branche) avec des points de contrôle ?","choix":["La déformation de la marionnette","L'outil Plume","Le tampon de duplication","La baguette magique"],"bonne":0,"explication":"La déformation de la marionnette : on ajoute des points de contrôle pour plier l'élément et l'intégrer naturellement.","source":"PAO – notes du 30-09"},
  {"id":"pao-04","matiere":"PAO","semaine":"2026-11-27","q":"À quoi sert « Décontaminer les couleurs » dans « Sélectionner et masquer » ?","choix":["À convertir l'image en noir et blanc","À nettoyer les bords des couleurs du fond d'origine","À augmenter la saturation","À supprimer le bruit numérique"],"bonne":1,"explication":"Elle évite que le fond (surtout un fond vert) « déteigne » sur les bords du personnage détouré.","source":"PAO – notes du 30-09"},
  {"id":"pao-05","matiere":"PAO","semaine":"2026-11-27","q":"Pour retoucher un masque en douceur au pinceau, quel réglage faut-il ?","choix":["Opacité faible et flux fort","Opacité 100 % et flux faible","Opacité 50 % et flux 50 %","Opacité 100 % et flux 100 %"],"bonne":1,"explication":"Opacité à 100 % mais flux faible : on ajoute la matière progressivement, idéal pour les cheveux et la barbe.","source":"PAO – notes du 30-09"},
  {"id":"pao-07","matiere":"PAO","semaine":"2026-11-27","q":"Dans Illustrator, quel outil permet de découper ou fusionner des formes ?","choix":["Le concepteur de forme","La plume","Le pathfinder de texte","L'outil Largeur"],"bonne":0,"explication":"Le concepteur de forme (Shape Builder). La plume sert à dessiner le tracé sur lequel on pose le texte.","source":"PAO – notes du 30-09"},
  {"id":"pao-09","matiere":"PAO","semaine":"2026-11-27","q":"Dans Illustrator, pour faire suivre une courbe à un texte, que dessine-t-on d'abord ?","choix":["Un tracé avec l'outil Plume","Un rectangle avec l'outil Forme","Un masque d'écrêtage","Un dégradé de forme"],"bonne":0,"explication":"On dessine un chemin à la Plume, puis on pose le texte dessus. On peut ensuite le vectoriser (clic droit) pour le transformer.","source":"PAO – notes du 30-09"},

  /* ---------- 🎬 AUDIOVISUEL ---------- */
  {"id":"av-01","matiere":"Audiovisuel","semaine":"2026-11-27","q":"Quelle était la contrainte de durée et de format du court-métrage ?","choix":["3 minutes, format horizontal","1 minute max, format vertical","30 secondes, format carré","5 minutes, format libre"],"bonne":1,"explication":"1 minute maximum, en vertical, sur le thème réseaux sociaux / amitié / amour.","source":"Prise de vue"},
  {"id":"av-02","matiere":"Audiovisuel","semaine":"2026-11-27","q":"Qu'est-ce que l'érotomanie ?","choix":["Une addiction aux réseaux sociaux","La conviction délirante et inébranlable d'être aimé par une autre personne","Une peur de l'engagement","Une jalousie excessive"],"bonne":1,"explication":"C'est le trouble de Lola dans notre court-métrage Éro : elle « revit » une histoire d'amour avec Lucas qui n'a jamais existé.","source":"Erotomanie   Tournage"},
  {"id":"av-03","matiere":"Audiovisuel","semaine":"2026-11-27","q":"À quoi sert le site Packshot Mag ?","choix":["À acheter du matériel vidéo","À retrouver les films publicitaires produits, avec tous les crédits","À trouver des acteurs","À héberger ses vidéos"],"bonne":1,"explication":"Une base des films pub avec les noms de toute l'équipe (ex. Vertigo 16).","source":"Prise de vue"},
  {"id":"av-04","matiere":"Audiovisuel","semaine":"2026-11-27","q":"Quel organisme peut aider à diffuser un film de cinéma ?","choix":["UniFrance","Packshot Mag","Kinou","Adequat"],"bonne":0,"explication":"UniFrance, pour le cinéma et l'aide à la diffusion. Kinou et Api Corp sont des agences de chefs opérateurs.","source":"Prise de vue"},
  {"id":"av-05","matiere":"Audiovisuel","semaine":"2026-11-27","q":"Dans Éro, comment Lola revit-elle ses « souvenirs » avec Lucas ?","choix":["Avec des lettres","Via les photos du compte Instagram de Lucas","Avec un journal intime","Avec des vidéos de vacances"],"bonne":1,"explication":"On entre dans les souvenirs par l'interface Instagram… et le générique révèle les vraies images de l'Instagram de Lucas.","source":"Erotomanie   Tournage"},
  {"id":"av-06","matiere":"Audiovisuel","semaine":"2026-11-27","q":"Quelles typographies ont été choisies pour le générique d'Éro ?","choix":["Charbroiled (titre) et Bebas Neue (texte)","Helvetica et Garamond","Retros et Gabriel Sans","Bebas Neue (titre) et Arial (texte)"],"bonne":0,"explication":"Titre en Charbroiled, corps de texte en Bebas Neue. Retros et Gabriel Sans, c'était la DA de Page 42.","source":"Erotomanie   Tournage"},

  /* ---------- 📺 CULTURE PUB ---------- */
  {"id":"cp-01","matiere":"Culture pub","semaine":"2026-11-27","q":"Qu'a fait la campagne Volkswagen « Think Small » ?","choix":["Vanter la vitesse de la Coccinelle","Montrer une voiture qui s'assume petite, à contre-courant des grosses américaines","Lancer la première voiture électrique","Mettre en scène des célébrités"],"bonne":1,"explication":"Elle a cassé les codes de la pub auto américaine de l'époque.","source":"Introduction au cours"},
  {"id":"cp-02","matiere":"Culture pub","semaine":"2026-11-27","q":"Pourquoi le crocodile Lacoste regarde-t-il vers la droite ?","choix":["Pour symboliser l'avenir","Parce que René Lacoste était droitier","Par hasard","Pour se distinguer d'une autre marque"],"bonne":1,"explication":"Il frappait son coup droit dans cette direction. C'est le premier logo visible sur un vêtement de sport (dessiné par Robert George en 1927).","source":"Presentation Alpine X lacoste"},
  {"id":"cp-03","matiere":"Culture pub","semaine":"2026-11-27","q":"Qui a fondé Alpine, et quand ?","choix":["René Lacoste en 1933","Jean Rédélé en 1955, à Dieppe","Louis Renault en 1898","André Gillier en 1955"],"bonne":1,"explication":"Jean Rédélé, concessionnaire Renault à Dieppe. Le nom rend hommage aux Alpes, où il gagnait des rallyes.","source":"Presentation Alpine X lacoste"},
  {"id":"cp-05","matiere":"Culture pub","semaine":"2026-11-27","q":"Quelle société a produit le film « Le Test » d'Alpine x Lacoste ?","choix":["Ninety Films, la société de Pierre Niney","Buzzman","DDB","Gaumont"],"bonne":0,"explication":"Avec Pierre Niney et Pierre Gasly, autour de l'A290 Rallye « Beware of the Crocodile ».","source":"Presentation Alpine X lacoste"},
  {"id":"cp-06","matiere":"Culture pub","semaine":"2026-11-27","q":"Selon le prof de culture pub, une référence doit être…","choix":["Un modèle à reproduire","Une graine qui fait pousser une autre idée","Toujours citée explicitement","Évitée pour rester original"],"bonne":1,"explication":"« La référence est une graine qui fait pousser une autre idée, surtout pas un modèle. »","source":"Introduction au cours"},
  {"id":"cp-08","matiere":"Culture pub","semaine":"2026-11-27","q":"Qu'est-ce qui caractérise la pub automobile des années 2010 ?","choix":["Le discours rationnel et technique","La preuve par l'image et des pubs pensées pour être partagées","L'arrivée de l'humour","Le rêve américain"],"bonne":1,"explication":"Années 90 : l'humour ; années 2000 : de grosses productions ; années 2010 : des phénomènes partageables ; aujourd'hui : électrique et responsable.","source":"Introduction au cours"},
  {"id":"cp-09","matiere":"Culture pub","semaine":"2026-11-27","q":"Qu'est-ce qui marque la pub automobile des années 90 ?","choix":["L'humour et l'arrivée du storytelling","Le discours purement technique","Les vidéos pensées pour être partagées","L'électrique et la responsabilité"],"bonne":0,"explication":"Débuts : discours rationnel · années 90 : humour et storytelling · années 2000 : grosses productions · années 2010 : phénomènes partageables · aujourd'hui : électrique et responsable.","source":"Introduction au cours"},

  /* ---------- 🤖 CRÉATION ET IA ---------- */
  {"id":"ia-01","matiere":"Création et IA","semaine":"2026-11-27","q":"Pourquoi l'intervenant propose-t-il de dire « renseignement artificiel » ?","choix":["C'est le terme officiel depuis 2025","En anglais, « intelligence » veut aussi dire « renseignement » : l'IA agrège des infos, elle ne pense pas","L'IA est surtout utilisée par les services secrets","« Intelligence artificielle » est une marque déposée"],"bonne":1,"explication":"Comme dans Central Intelligence Agency (CIA). L'IA ne réfléchit pas et ne décide pas par elle-même.","source":"Révolution numérique et intelligence artificielle"},
  {"id":"ia-02","matiere":"Création et IA","semaine":"2026-11-27","q":"Quelle part des solutions logicielles professionnelles repose sur l'open source ?","choix":["15 %","40 %","60 %","85 %"],"bonne":3,"explication":"85 %, y compris des systèmes critiques comme le contrôle aérien.","source":"Discussion sur les solutions logicielles open source et l'IA"},
  {"id":"ia-03","matiere":"Création et IA","semaine":"2026-11-27","q":"Quel est le gros avantage de ComfyUI pour la génération d'images ?","choix":["Il est gratuit uniquement pour les étudiants","Il est open source et fonctionne hors ligne, en local","Il génère des vidéos","Il est intégré à Photoshop"],"bonne":1,"explication":"On garde le contrôle de ses données : rien ne part sur un serveur externe.","source":"Discussion sur les solutions logicielles open source et l'IA"},
  {"id":"ia-04","matiere":"Création et IA","semaine":"2026-11-27","q":"Quelles sont les 4 « boîtes » de la génération d'image par IA ?","choix":["Modèle, prompt, encodeur, décodeur","Texte, image, son, vidéo","Brief, moodboard, rendu, export","Pixel, vecteur, calque, masque"],"bonne":0,"explication":"Le modèle (entraîné sur des milliards d'images), le prompt, l'encodeur (« dictionnaire mots ↔ images »), le décodeur.","source":"Discussion sur les solutions logicielles open source et l'IA"},
  {"id":"ia-07","matiere":"Création et IA","semaine":"2026-11-27","q":"D'où part une IA pour générer une image ?","choix":["D'une photo réelle","D'une image grise qu'elle affine étape par étape","D'un croquis de l'utilisateur","D'une image au hasard sur Internet"],"bonne":1,"explication":"Elle affine une image grise à travers des filtres successifs jusqu'à correspondre au prompt. Ce n'est pas de la magie, ce sont des maths.","source":"Discussion sur les solutions logicielles open source et l'IA"},
  {"id":"ia-08","matiere":"Création et IA","semaine":"2026-11-27","q":"Quelle marque a raté une campagne réalisée entièrement par IA (images de mauvaise qualité, stéréotypes) ?","choix":["Carrefour","Coca-Cola","Lipton","IKEA"],"bonne":0,"explication":"La leçon : l'IA est un outil d'esquisse, l'humain reste indispensable pour la typo, les logos et la cohérence de marque.","source":"Discussion sur les solutions logicielles open source et l'IA"},
  {"id":"ia-09","matiere":"Création et IA","semaine":"2026-11-27","q":"Comment le cours présente-t-il Obsidian ?","choix":["Un logiciel de retouche photo","Un outil qui fait ce que fait Notion, mais en local","Une IA générative","Un service de stockage en ligne"],"bonne":1,"explication":"Tes fiches restent sur ton ordinateur, sous forme de simples fichiers texte, transportables et lisibles par n'importe quel logiciel.","source":"Gestion du contexte et de l'intelligence artificielle locale"},
  {"id":"ia-12","matiere":"Création et IA","semaine":"2026-11-27","q":"Quel danger des modèles par abonnement (Netflix, Adobe Creative Cloud) est souligné en cours ?","choix":["On ne possède rien : si on résilie, on perd l'accès","Ils sont illégaux en Europe","Ils ne fonctionnent pas hors de France","Ils interdisent l'usage commercial"],"bonne":0,"explication":"Avec la location, on n'est propriétaire ni du contenu ni du logiciel. L'open source et le stockage local évitent cette dépendance.","source":"Discussion sur les solutions logicielles open source et l'IA"}
];
