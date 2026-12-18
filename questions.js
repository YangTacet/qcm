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
  "derniere_maj": "2026-12-18",
  "semaine": "2026-12-18",
  "taille_banque": 50,
  "matieres": {
    "Séminaire Page 42": "📖",
    "DA graphique": "🎨",
    "Narration": "✍️",
    "PAO": "🖌️",
    "Audiovisuel": "🎬",
    "Scénario et storyboard": "🎞️",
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
    "Le Cri",
    "L'analyse filmique – Luc Reynaldo (diapo)",
    "Introduction Scénarisation et storyboard – cours 1"
  ]
};

window.QCM_QUESTIONS = [
  {"id":"p42-02","matiere":"Séminaire Page 42","semaine":"2026-11-27","q":"Quel archétype de marque est associé à : fascination, transformation, espoir, émerveillement ?","choix":["Le Créateur","Le Magicien","L'Explorateur","Le Sage"],"bonne":1,"explication":"Le Magicien ✨. Le Créateur = inspiration, curiosité ; l'Explorateur = liberté, indépendance ; le Sage = clarté, sérénité.","source":"BRANDING - SUP DE PUB"},
  {"id":"p42-13","matiere":"Séminaire Page 42","semaine":"2026-12-13","q":"Quel objectif de communication vise à faire AGIR la cible (adhérer au contenu de l'artiste, augmenter les écoutes) ?","choix":["Cognitif","Affectif","Conatif","Normatif"],"bonne":2,"explication":"Cognitif = faire connaître (visibilité), affectif = faire aimer (créer un lien), conatif = faire agir (écouter, suivre).","source":"SÉMINAIRE DE RENTRÉE_PAGE42"},
  {"id":"p42-14","matiere":"Séminaire Page 42","semaine":"2026-12-13","q":"Avec la mécanique du « son réutilisable », quel devient l'objectif ?","choix":["1 vidéo = 1 million de vues","1 extrait = des milliers de vidéos créées par d'autres","1 abonné = 1 écoute","1 post par jour sur chaque réseau"],"bonne":1,"explication":"Phrase forte + mélodie identifiable + contexte facile à détourner : ce sont les autres qui font circuler le morceau.","source":"SÉMINAIRE DE RENTRÉE_PAGE42"},
  {"id":"p42-16","matiere":"Séminaire Page 42","semaine":"2026-12-13","q":"Selon Axel Partouche, quelle est la PREMIÈRE étape de la stratégie de Page 42 ?","choix":["Construire la transition","Faire évoluer le concept","Développer une audience","Sortir un album"],"bonne":2,"explication":"Développer une audience → construire la transition → faire évoluer le concept. « L'audience rend possible l'ambition artistique. »","source":"page42_seminaire_sup_de_pub"},
  {"id":"p42-17","matiere":"Séminaire Page 42","semaine":"2026-12-18","q":"Selon Julie Tomás, un moodboard correspond à…","choix":["Une seule direction artistique","Toutes les pistes possibles","Le logo final","La charte complète"],"bonne":0,"explication":"« 1 moodboard = 1 direction artistique » : typos, palette, images et éléments graphiques d'une même piste.","source":"BRANDING - SUP DE PUB"},
  {"id":"p42-18","matiere":"Séminaire Page 42","semaine":"2026-12-18","q":"Quel archétype de marque est associé à : respect, admiration, confiance, stabilité, statut ?","choix":["Le Héros","Le Sage","Le Souverain","Le Gardien"],"bonne":2,"explication":"Le Souverain 👑. Le Héros = motivation, fierté ; le Sage = clarté, sérénité ; le Gardien = sécurité, réconfort.","source":"BRANDING - SUP DE PUB"},
  {"id":"da-02","matiere":"DA graphique","semaine":"2026-11-27","q":"Le CMJN est une synthèse…","choix":["additive, pour les écrans","soustractive, pour l'impression","additive, pour l'impression","soustractive, pour les écrans"],"bonne":1,"explication":"CMJN = soustractif : on part d'une feuille blanche et on retire de la lumière avec les encres. RVB = additif, pour les écrans.","source":"Discussion sur les formats d'image, l'impression et la typographie"},
  {"id":"da-16","matiere":"DA graphique","semaine":"2026-12-13","q":"Dans quel cas change-t-on la baseline d'une marque ?","choix":["À chaque nouvelle campagne","Tous les ans, pour rester moderne","Seulement en cas de changement de stratégie ou de positionnement","Quand le directeur de création change"],"bonne":2,"explication":"La baseline est la signature durable de la marque (ex. Total → TotalEnergies). Le slogan, lui, change à chaque campagne.","source":"Introduction DA et publicitée"},
  {"id":"da-17","matiere":"DA graphique","semaine":"2026-12-13","q":"Qu'est-ce que le gaufrage ?","choix":["Un vernis appliqué sur une zone précise","Une déformation du papier qui crée du relief","Une impression en cinq couleurs","Un papier à surface traitée"],"bonne":1,"explication":"Le gaufrage est une finition qui met le papier en relief. Le vernis sélectif = vernis sur une zone ; le papier couché = surface traitée.","source":"Discussion sur les formats d'image, l'impression et la typographie"},
  {"id":"da-18","matiere":"DA graphique","semaine":"2026-12-13","q":"Qu'est-ce qu'un chromalin ?","choix":["Une encre déjà mélangée, pour les couleurs hors CMJN","Une épreuve papier, plus fiable qu'un BAT envoyé par mail","Un logiciel de prépresse","Le nom de la trame d'impression"],"bonne":1,"explication":"Le BAT numérique se vérifie à l'écran, avec un risque d'écart de couleurs. Le chromalin, épreuve sur papier, est plus fiable mais plus rare.","source":"Discussion sur les formats d'image, l'impression et la typographie"},
  {"id":"da-19","matiere":"DA graphique","semaine":"2026-12-18","q":"En agence, quel est le rôle du concepteur-rédacteur (CR) ?","choix":["Mettre en forme les visuels","Trouver les bons mots","Valider toutes les créations","Gérer le budget client"],"bonne":1,"explication":"Le CR trouve les mots, le DA met en forme ; ils travaillent en binôme, et le DC valide.","source":"Introduction DA et publicitée"},
  {"id":"da-20","matiere":"DA graphique","semaine":"2026-12-18","q":"Pour le travail d'application de Noël, combien d'images compte le storyboard demandé ?","choix":["4","6","8","12"],"bonne":2,"explication":"Livrables : une présentation PDF, une affiche (annonce presse) et un storyboard de 8 images.","source":"Introduction DA et publicitée"},
  {"id":"nar-01","matiere":"Narration","semaine":"2026-11-27","q":"Qui a proposé le schéma quinaire (5 étapes universelles d'un récit) ?","choix":["Vladimir Propp","Algirdas Greimas","Paul Larivaille","Aristote"],"bonne":2,"explication":"Paul Larivaille : situation initiale → élément perturbateur → péripéties → dénouement → situation finale.","source":"Analyse du storytelling et de la narration"},
  {"id":"nar-06","matiere":"Narration","semaine":"2026-11-27","q":"Qui a popularisé le terme « storytelling » en France, en 2007 ?","choix":["Christian Salmon","Roland Barthes","Claude Bremond","Gérard Genette"],"bonne":0,"explication":"Christian Salmon, avec « Storytelling, la machine à fabriquer des histoires et à formater les esprits » (2007).","source":"Introduction   strucutre du récit"},
  {"id":"nar-10","matiere":"Narration","semaine":"2026-12-13","q":"Combien de types de contes folkloriques européens Antti Aarne a-t-il classés ?","choix":["31","120","550","1 001"],"bonne":2,"explication":"Aarne en classe 550 ; Vladimir Propp réduit ensuite cette classification à 31 fonctions narratives.","source":"Analyse du storytelling et de la narration"},
  {"id":"nar-11","matiere":"Narration","semaine":"2026-12-13","q":"Chez Aristote, en combien de temps se structure un récit ?","choix":["2 : avant / après","3 : situation initiale → transformation → situation finale","5, comme le schéma quinaire","7 actes"],"bonne":1,"explication":"Aristote propose 3 temps. Le schéma quinaire de Larivaille en détaille 5.","source":"Analyse du storytelling et de la narration"},
  {"id":"nar-12","matiere":"Narration","semaine":"2026-12-13","q":"Dans le schéma actanciel de Greimas, qui est le destinataire (récepteur) ?","choix":["Celui qui pousse le héros à partir","Celui qui bénéficie de la quête","Celui qui bloque la quête","L'objet recherché"],"bonne":1,"explication":"Le destinataire profite de la quête : le héros lui-même ou un autre. Celui qui pousse à partir, c'est le destinateur.","source":"Analyse des personnages et de la structure narrative"},
  {"id":"pao-15","matiere":"PAO","semaine":"2026-12-13","q":"Qui a créé Motion Theater (2013), l'identité d'un théâtre de danse fictif où les lettres rencontrent le corps des danseurs ?","choix":["Paula Scher","Caroline Grohs","Joan Fontcuberta","Stefan Sagmeister"],"bonne":1,"explication":"La graphiste allemande Caroline Grohs : les lettres passent devant, derrière ou à travers le corps. C'est la référence du projet « Corps et signes ».","source":"Sujet_Corps_et_signes_identite_lieu_culturel"},
  {"id":"pao-16","matiere":"PAO","semaine":"2026-12-13","q":"Dans le projet « Corps et signes », quelle est la limite de typographies et de couleurs ?","choix":["1 typo, 2 couleurs","2 typos, 3 couleurs","3 typos, 5 couleurs","Aucune limite"],"bonne":1,"explication":"2 typographies et 3 couleurs au maximum, les mêmes sur les quatre supports (affiche, billet, post Instagram, support du lieu).","source":"Sujet_Corps_et_signes_identite_lieu_culturel"},
  {"id":"pao-17","matiere":"PAO","semaine":"2026-12-13","q":"Pour agrandir une image et recréer la matière manquante autour, on utilise…","choix":["L'outil Tampon de duplication","L'outil Recadrage puis le Développement génératif","Le filtre Dispersion","La déformation de la marionnette"],"bonne":1,"explication":"On agrandit la zone de travail avec le Recadrage, puis « Générer » : Photoshop propose 3 versions.","source":"PAO – notes du 30-09"},
  {"id":"pao-18","matiere":"PAO","semaine":"2026-12-18","q":"Quel est le format de la planche finale du projet Chimères ?","choix":["A4 portrait, 150 ppi","A3 paysage (420 × 297 mm), 300 ppi","Carré 1080 × 1080 px","A2 portrait, 72 ppi"],"bonne":1,"explication":"Exportée en PDF et en JPEG, avec le fichier Photoshop rangé en groupes et le fichier Illustrator des éléments vectoriels.","source":"Chimères – cours complet"},
  {"id":"pao-19","matiere":"PAO","semaine":"2026-12-18","q":"Combien d'annotations numérotées doit contenir la planche d'étude de la chimère ?","choix":["2 ou 3","4 à 6","8 à 12","Au moins 20"],"bonne":2,"explication":"8 à 12 points numérotés reliés par des lignes de rappel, plus 2 ou 3 gros plans de détails.","source":"Chimères – cours complet"},
  {"id":"pao-20","matiere":"PAO","semaine":"2026-12-18","q":"Sur la planche Chimères, comment indique-t-on la taille de la créature ?","choix":["Avec une règle en centimètres seulement","Avec une barre d'échelle et une silhouette humaine pour comparer","En l'écrivant dans le titre","On ne l'indique pas"],"bonne":1,"explication":"La barre d'échelle et la silhouette humaine rendent la créature crédible, comme une vraie planche naturaliste.","source":"Chimères – cours complet"},
  {"id":"av-10","matiere":"Audiovisuel","semaine":"2026-12-13","q":"Quel était le thème imposé pour le court-métrage vertical ?","choix":["L'écologie","Les réseaux sociaux, l'amitié, l'amour","La ville la nuit","Le sport"],"bonne":1,"explication":"Thème : réseaux sociaux, amitié, amour. Parmi les pistes (arnaques, reflet…), le groupe a retenu l'érotomanie.","source":"Prise de vue"},
  {"id":"av-11","matiere":"Audiovisuel","semaine":"2026-12-13","q":"À la fin d'Éro, qu'est-ce que le spectateur découvre ?","choix":["Que Lucas a quitté Lola","Les vraies photos de l'Instagram de Lucas : leur histoire n'existe que dans la tête de Lola","Que Lola filmait Lucas en cachette","Qu'Anna est la sœur de Lola"],"bonne":1,"explication":"Le générique révèle le vrai compte de Lucas et la définition de l'érotomanie : on comprend que Lola en souffre.","source":"Erotomanie   Tournage"},
  {"id":"av-12","matiere":"Audiovisuel","semaine":"2026-12-13","q":"Dans Éro, quel dessert Lola et Lucas essaient-ils de faire un 1er Mai ?","choix":["Une tarte au citron","Une bûche","Des crêpes","Un tiramisu"],"bonne":0,"explication":"« Il n'y a que ça qui me réconforte », mais tout était fermé à cause du 1er Mai.","source":"Erotomanie   Tournage"},
  {"id":"av-13","matiere":"Audiovisuel","semaine":"2026-12-18","q":"Selon le cours, quel est le métier le mieux payé d'un tournage ?","choix":["Le réalisateur","Le chef opérateur","Le chef machino","Le régisseur"],"bonne":1,"explication":"Le chef opérateur gère la lumière et le cadre, avec une forte valeur artistique. Il est parfois spécialisé (ex. les voitures).","source":"Introduction Scénarisation et storyboard – cours 1"},
  {"id":"av-14","matiere":"Audiovisuel","semaine":"2026-12-18","q":"En publicité, quel document engage contractuellement l'agence ?","choix":["Le moodboard","Le storyboard","La note d'intention","Le devis de location"],"bonne":1,"explication":"La note d'intention présente et justifie les choix du réalisateur ; le storyboard, lui, engage contractuellement.","source":"Introduction Scénarisation et storyboard – cours 1"},
  {"id":"av-15","matiere":"Audiovisuel","semaine":"2026-12-18","q":"Quelles sont les contraintes du court-métrage du concours « Sœurs jumelles » ?","choix":["1 minute, format vertical","2 min 30 maximum générique inclus, 16:9, 90 % de tournage réel","5 minutes, noir et blanc","3 minutes, 100 % IA autorisée"],"bonne":1,"explication":"Thème libre, sur deux semaines. À rendre : le film, la note d'intention et la stratégie de diffusion.","source":"Introduction Scénarisation et storyboard – cours 1"},
  {"id":"sn-01","matiere":"Scénario et storyboard","semaine":"2026-12-18","q":"Qu'est-ce qui distingue l'analyse filmique de la critique ?","choix":["L'analyse donne une note au film","L'analyse cherche à comprendre comment le film fonctionne, sans jugement de valeur","L'analyse résume l'histoire du film","L'analyse ne parle que de la technique"],"bonne":1,"explication":"La critique porte un jugement de valeur ; l'analyse cherche à comprendre comment et par quels moyens le film raconte, à partir d'éléments concrets et argumentés.","source":"L'analyse filmique – Luc Reynaldo (diapo)"},
  {"id":"sn-02","matiere":"Scénario et storyboard","semaine":"2026-12-18","q":"Que crée le genre d'un film chez le spectateur ?","choix":["Un horizon d'attente","Un raccord de regard","Une ellipse","Un hors-champ"],"bonne":0,"explication":"Le spectateur anticipe des émotions et des situations. Le réalisateur peut satisfaire, frustrer ou contredire ces attentes.","source":"L'analyse filmique – Luc Reynaldo (diapo)"},
  {"id":"sn-03","matiere":"Scénario et storyboard","semaine":"2026-12-18","q":"Si on change d'axe de caméra entre deux plans, quel écart minimum faut-il respecter ?","choix":["10°","30°","90°","180°"],"bonne":1,"explication":"C'est la règle des 30° : en dessous, le changement de plan ressemble à une erreur de montage.","source":"L'analyse filmique – Luc Reynaldo (diapo)"},
  {"id":"sn-04","matiere":"Scénario et storyboard","semaine":"2026-12-18","q":"Pour un raccord dans l'axe (on change de valeur de plan), que recommande la règle ?","choix":["Garder exactement la même valeur","Sauter au moins une valeur intermédiaire","Toujours passer au très gros plan","Faire un fondu enchaîné"],"bonne":1,"explication":"Par exemple du gros plan au plan taille, ou du plan poitrine au plan américain : un écart trop faible donne une impression de saute.","source":"L'analyse filmique – Luc Reynaldo (diapo)"},
  {"id":"sn-05","matiere":"Scénario et storyboard","semaine":"2026-12-18","q":"Un personnage sort du cadre par la gauche. Par où doit-il entrer dans le plan suivant ?","choix":["Par la gauche","Par la droite","Par le haut","Peu importe"],"bonne":1,"explication":"C'est le raccord de direction : il garde la cohérence du déplacement et autorise des ellipses de temps et d'espace.","source":"L'analyse filmique – Luc Reynaldo (diapo)"},
  {"id":"sn-06","matiere":"Scénario et storyboard","semaine":"2026-12-18","q":"Quel genre a popularisé le plan américain (cadré à mi-cuisse) ?","choix":["Le film noir","Le western","La comédie musicale","La science-fiction"],"bonne":1,"explication":"Il permet de montrer le ceinturon et l'arme des protagonistes d'un duel, dans les moments de forte tension.","source":"L'analyse filmique – Luc Reynaldo (diapo)"},
  {"id":"sn-07","matiere":"Scénario et storyboard","semaine":"2026-12-18","q":"Dans l'éclairage, à quoi sert le décrochage ?","choix":["À adoucir les ombres du visage","À éclairer le sujet par derrière pour le détacher du fond","À donner la direction principale de la lumière","À éclairer le décor seulement"],"bonne":1,"explication":"Lumière principale = attaque (la plus forte), lumière d'appoint = adoucit les ombres, décrochage = contre-jour qui sépare le sujet du fond.","source":"L'analyse filmique – Luc Reynaldo (diapo)"},
  {"id":"sn-08","matiere":"Scénario et storyboard","semaine":"2026-12-18","q":"Dans Taxi Driver, que représente le taxi pour Travis selon le cours ?","choix":["Un simple outil de travail","À la fois un refuge, un poste d'observation et une prison","Le symbole de sa réussite","Un lien avec Betsy"],"bonne":1,"explication":"Il côtoie la ville sans y participer. Comme le spectateur, il regarde le monde à travers une surface qui l'en sépare.","source":"L'analyse filmique – Luc Reynaldo (diapo)"},
  {"id":"sn-09","matiere":"Scénario et storyboard","semaine":"2026-12-18","q":"Quelle est la différence entre un plan-séquence et un plan fixe ?","choix":["Il n'y en a pas","Le plan-séquence est une séquence entière en un seul plan, avec des mouvements possibles","Le plan fixe dure toujours plus longtemps","Le plan-séquence est forcément tourné en extérieur"],"bonne":1,"explication":"Un plan-séquence restitue toute une séquence sans coupe ; la caméra peut bouger. Un plan fixe, lui, n'a aucun mouvement.","source":"L'analyse filmique – Luc Reynaldo (diapo)"},
  {"id":"cp-03","matiere":"Culture pub","semaine":"2026-11-27","q":"Qui a fondé Alpine, et quand ?","choix":["René Lacoste en 1933","Jean Rédélé en 1955, à Dieppe","Louis Renault en 1898","André Gillier en 1955"],"bonne":1,"explication":"Jean Rédélé, concessionnaire Renault à Dieppe. Le nom rend hommage aux Alpes, où il gagnait des rallyes.","source":"Presentation Alpine X lacoste"},
  {"id":"cp-14","matiere":"Culture pub","semaine":"2026-12-13","q":"Qui a dessiné le logo crocodile de Lacoste, en 1927 ?","choix":["René Lacoste lui-même","André Gillier","Robert George, un ami de René Lacoste","Jean Rédélé"],"bonne":2,"explication":"Robert George l'a dessiné en 1927. André Gillier est l'industriel cofondateur de la marque en 1933.","source":"Presentation Alpine X lacoste"},
  {"id":"cp-15","matiere":"Culture pub","semaine":"2026-12-13","q":"D'où vient le nom « Alpine » ?","choix":["D'un col des Pyrénées","Des Alpes, où Jean Rédélé gagnait des rallyes en Renault 4CV","D'un modèle de Renault","Du nom de la femme du fondateur"],"bonne":1,"explication":"Concessionnaire Renault à Dieppe, Rédélé courait les rallyes alpins. Le nom leur rend hommage.","source":"Presentation Alpine X lacoste"},
  {"id":"cp-16","matiere":"Culture pub","semaine":"2026-12-13","q":"Quelle ressource le prof recommande-t-il pour dénicher les campagnes non originales (copiées) ?","choix":["Packshot Mag","Joelapompe","Behance","Cafeyn"],"bonne":1,"explication":"Joelapompe (LinkedIn et site) repère les pubs qui en copient d'autres. Packshot Mag recense les crédits des films pub.","source":"Introduction au cours"},
  {"id":"cp-17","matiere":"Culture pub","semaine":"2026-12-18","q":"Aujourd'hui, vers quoi la pub automobile cherche-t-elle à nous emmener ?","choix":["Vers la vitesse pure","Vers d'autres territoires, de façon sûre et responsable (ex. Volvo)","Vers le luxe ostentatoire","Vers la nostalgie des années 60"],"bonne":1,"explication":"Électrique, impact écologique, technologie : la voiture devient un moyen d'aller ailleurs de façon responsable.","source":"Introduction au cours"},
  {"id":"cp-18","matiere":"Culture pub","semaine":"2026-12-18","q":"Pour « se différencier », que faut-il chercher selon le cours ?","choix":["Copier la campagne la plus efficace du secteur","Un territoire, un ton, un angle que les autres marques du secteur n'occupent pas","Le plus gros budget possible","Une célébrité"],"bonne":1,"explication":"C'est le 4ᵉ usage de la culture pub, après comprendre les mécanismes, se nourrir et se repérer.","source":"Introduction au cours"},
  {"id":"ia-23","matiere":"Création et IA","semaine":"2026-12-13","q":"À quoi le cours compare-t-il la généralisation de l'IA ?","choix":["À l'invention de l'imprimerie","À l'arrivée des calculatrices il y a 70 ans","À la conquête spatiale","À la mode des NFT"],"bonne":1,"explication":"C'est inévitable : comme pour la calculatrice, il faut apprendre à l'intégrer plutôt que l'éviter.","source":"Révolution numérique et intelligence artificielle"},
  {"id":"ia-24","matiere":"Création et IA","semaine":"2026-12-13","q":"Quel risque pose l'usage de ChatGPT ou de l'IA de Photoshop dans une entreprise ?","choix":["L'ordinateur devient plus lent","Les données quittent l'ordinateur : on perd le contrôle, avec un risque de violation de contrat","Les images sont forcément en basse définition","Les fichiers ne s'ouvrent plus sans abonnement"],"bonne":1,"explication":"C'est la question de la souveraineté des données. L'open source en local permet de garder les infos confidentielles chez soi.","source":"Révolution numérique et intelligence artificielle"},
  {"id":"ia-25","matiere":"Création et IA","semaine":"2026-12-18","q":"Outre la confidentialité, quel avantage le cours prête-t-il aux IA open source ?","choix":["Elles sont toujours plus rapides","L'originalité : on personnalise les rendus et on évite l'uniformisation des images","Elles ne demandent aucun ordinateur","Elles sont fournies par Adobe"],"bonne":1,"explication":"Travailler en local garde les données sous contrôle, et personnaliser les modèles évite le « style IA » que tout le monde partage.","source":"Révolution numérique et intelligence artificielle"},
  {"id":"ia-26","matiere":"Création et IA","semaine":"2026-12-18","q":"Selon le cours, quel média est aujourd'hui « en déclin », remplacé par les plateformes vidéo ?","choix":["La radio","La télévision","La presse magazine","L'affichage"],"bonne":1,"explication":"Le câble et le satellite avaient multiplié les chaînes (gros besoin d'habillage graphique), mais la télé recule face aux plateformes.","source":"Révolution numérique et intelligence artificielle"},
  {"id":"ia-27","matiere":"Création et IA","semaine":"2026-12-18","q":"Dans les années 80, quel appareil permettait déjà d'envoyer des messages et d'acheter des billets ?","choix":["Le fax","Le Minitel","Le Macintosh","Le Tamagotchi"],"bonne":1,"explication":"Un petit ordinateur avec modem, avant le web 1.0.","source":"Révolution numérique et intelligence artificielle"},
  {"id":"ia-28","matiere":"Création et IA","semaine":"2026-12-18","q":"En combien de temps l'intervenant a-t-il aidé des étudiants à installer Obsidian + Claude Code ?","choix":["Moins de 30 minutes","Une journée","Une semaine","Un mois"],"bonne":0,"explication":"Sans savoir coder, en laissant l'IA débloquer les problèmes.","source":"Gestion du contexte et de l'intelligence artificielle locale"}
];
