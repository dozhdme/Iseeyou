// updated: 2026-12-18
const QUESTIONS = [
  {
    "id": 1,
    "domain": "OSINT",
    "level": "Débutant",
    "question": "Que signifie OSINT ?",
    "choices": [
      "Online System Internal Network Tracking",
      "Open Signal Internet Network Test",
      "Operational Security Intelligence Network Tool",
      "Open Source Intelligence"
    ],
    "answer": 3,
    "explanation": "OSINT = Open Source Intelligence : collecte/analyse d'informations issues de sources publiques accessibles légalement.",
    "lesson": "Bases de l'OSINT"
  },
  {
    "id": 2,
    "domain": "OSINT",
    "level": "Débutant",
    "question": "Laquelle est une source OSINT valide ?",
    "choices": [
      "Une base interne volée",
      "Un site web public d'entreprise",
      "Un compte email piraté",
      "Un serveur accédé sans autorisation"
    ],
    "answer": 1,
    "explanation": "L'OSINT s'appuie sur des sources publiques et légalement accessibles.",
    "lesson": "Bases de l'OSINT"
  },
  {
    "id": 3,
    "domain": "OSINT",
    "level": "Débutant",
    "question": "Quel est le premier réflexe avant une recherche OSINT ?",
    "choices": [
      "Lancer 20 outils au hasard",
      "Supprimer les traces de navigation",
      "Définir clairement l'objectif/la question",
      "Publier ses conclusions immédiatement"
    ],
    "answer": 2,
    "explanation": "Définir le besoin (quoi chercher, pourquoi) évite de se disperser et oriente la collecte.",
    "lesson": "Bases de l'OSINT"
  },
  {
    "id": 4,
    "domain": "OSINT",
    "level": "Débutant",
    "question": "Pourquoi documenter ses recherches OSINT ?",
    "choices": [
      "Pour pouvoir reproduire/vérifier les résultats",
      "Pour rendre la recherche plus lente",
      "Pour cacher la source",
      "Pour éviter d'analyser"
    ],
    "answer": 0,
    "explanation": "La documentation (URL, date, capture, requête) permet la traçabilité et la vérification.",
    "lesson": "Bases de l'OSINT"
  },
  {
    "id": 5,
    "domain": "OSINT",
    "level": "Débutant",
    "question": "À quoi sert la Wayback Machine ?",
    "choices": [
      "Voir des versions archivées de pages web",
      "Scanner un réseau Wi-Fi",
      "Chiffrer un disque",
      "Générer des mots de passe"
    ],
    "answer": 0,
    "explanation": "Wayback Machine (Internet Archive) conserve des captures historiques de pages web.",
    "lesson": "Réseaux sociaux, profils et graphes sociaux"
  },
  {
    "id": 6,
    "domain": "OSINT",
    "level": "Débutant",
    "question": "Quel type d'information un WHOIS peut-il fournir ?",
    "choices": [
      "Le contenu d'une base SQL",
      "Le mot de passe du propriétaire",
      "Les messages privés du site",
      "Des informations d'enregistrement d'un domaine"
    ],
    "answer": 3,
    "explanation": "WHOIS donne souvent le registrar, dates, serveurs DNS et parfois des contacts (selon protection/privacy).",
    "lesson": "Noms de domaine, DNS et infrastructure web"
  },
  {
    "id": 7,
    "domain": "OSINT",
    "level": "Débutant",
    "question": "Google Dorking consiste à :",
    "choices": [
      "Supprimer des résultats Google",
      "Pirater Google",
      "Utiliser des opérateurs de recherche avancés",
      "Créer un site web"
    ],
    "answer": 2,
    "explanation": "Le Google Dorking utilise des opérateurs (site:, filetype:, inurl:) pour cibler des informations publiques indexées.",
    "lesson": "Méthode et pivot"
  },
  {
    "id": 8,
    "domain": "OSINT",
    "level": "Débutant",
    "question": "Quel outil est spécialisé dans la recherche de pseudo sur plusieurs plateformes ?",
    "choices": [
      "VeraCrypt",
      "Nmap",
      "WhatsMyName",
      "Wireshark"
    ],
    "answer": 2,
    "explanation": "WhatsMyName permet de vérifier la présence d'un pseudo sur de nombreux sites.",
    "lesson": "Bases de l'OSINT"
  },
  {
    "id": 9,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Que signifie 'pivoter' en OSINT ?",
    "choices": [
      "Changer de VPN",
      "Effacer ses données",
      "Utiliser un indice trouvé pour en découvrir d'autres",
      "Crypter un fichier"
    ],
    "answer": 2,
    "explanation": "Le pivot consiste à repartir d'un élément (email, pseudo, domaine, IP) pour élargir l'enquête.",
    "lesson": "Méthode et pivot"
  },
  {
    "id": 10,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "L'opérateur site:exemple.com permet de :",
    "choices": [
      "Bloquer un site",
      "Vérifier un certificat SSL",
      "Scanner les ports d'un serveur",
      "Limiter la recherche à un domaine"
    ],
    "answer": 3,
    "explanation": "site: restreint les résultats au domaine indiqué.",
    "lesson": "Noms de domaine, DNS et infrastructure web"
  },
  {
    "id": 11,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Pourquoi croiser plusieurs sources ?",
    "choices": [
      "Éviter toute prise de note",
      "Remplacer l'analyse",
      "Réduire les faux positifs et confirmer une info",
      "Accélérer sans vérifier"
    ],
    "answer": 2,
    "explanation": "La corroboration augmente la fiabilité de la conclusion.",
    "lesson": "Sources temps réel : transports et blockchain"
  },
  {
    "id": 12,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Quel outil aide à découvrir des sous-domaines via certificats ?",
    "choices": [
      "KeePassXC",
      "VLC",
      "crt.sh",
      "GIMP"
    ],
    "answer": 2,
    "explanation": "crt.sh exploite les journaux de transparence des certificats pour trouver des sous-domaines.",
    "lesson": "Noms de domaine, DNS et infrastructure web"
  },
  {
    "id": 13,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Hunter.io est principalement utilisé pour :",
    "choices": [
      "Scanner des ports ouverts",
      "Analyser une image satellite",
      "Gérer des mots de passe",
      "Trouver/vérifier des emails liés à un domaine"
    ],
    "answer": 3,
    "explanation": "Hunter.io aide à identifier des formats/adresses email associées à un domaine.",
    "lesson": "Adresses e-mail et numéros de téléphone"
  },
  {
    "id": 14,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Have I Been Pwned sert à :",
    "choices": [
      "Créer une fuite de données",
      "Vérifier si un email apparaît dans des fuites connues",
      "Chiffrer une messagerie",
      "Tester un antivirus"
    ],
    "answer": 1,
    "explanation": "HIBP indique si un compte/email a été exposé dans des breaches connues.",
    "lesson": "Adresses e-mail et numéros de téléphone"
  },
  {
    "id": 15,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Quel est le risque principal d'une donnée OSINT ancienne ?",
    "choices": [
      "Elle peut être obsolète ou hors contexte",
      "Elle devient automatiquement vraie",
      "Elle remplace les sources récentes",
      "Elle est toujours falsifiée"
    ],
    "answer": 0,
    "explanation": "Une donnée peut avoir été vraie à une date donnée mais ne plus l'être ; il faut vérifier la temporalité.",
    "lesson": "Bases de l'OSINT"
  },
  {
    "id": 16,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "TheHarvester est surtout utilisé pour :",
    "choices": [
      "Protéger un Wi-Fi",
      "Faire du tableur",
      "Collecter emails/sous-domaines/noms depuis des sources publiques",
      "Éditer des vidéos"
    ],
    "answer": 2,
    "explanation": "theHarvester est un outil de collecte OSINT (emails, hôtes, sous-domaines, noms) depuis diverses sources.",
    "lesson": "Bases de l'OSINT"
  },
  {
    "id": 17,
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Dans le cycle du renseignement, après la collecte vient :",
    "choices": [
      "La suppression des preuves",
      "La publication sans revue",
      "Le traitement et l'analyse",
      "La définition du besoin"
    ],
    "answer": 2,
    "explanation": "Les données collectées doivent être traitées puis analysées avant diffusion.",
    "lesson": "Analyse et validation"
  },
  {
    "id": 18,
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Qu'apporte Shodan dans une démarche OSINT ?",
    "choices": [
      "Gestion de projet",
      "Retouche photo",
      "Recherche de services/appareils exposés sur Internet",
      "Traduction automatique"
    ],
    "answer": 2,
    "explanation": "Shodan indexe des bannières/services exposés (ports, produits, métadonnées réseau).",
    "lesson": "Adresses IP, réseaux et services exposés"
  },
  {
    "id": 19,
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Un faux positif en OSINT, c'est :",
    "choices": [
      "Une correspondance qui semble pertinente mais est incorrecte",
      "Une source officielle",
      "Une preuve chiffrée",
      "Un rapport final validé"
    ],
    "answer": 0,
    "explanation": "Un faux positif est une attribution/association erronée (ex : mauvais homonyme).",
    "lesson": "Bases de l'OSINT"
  },
  {
    "id": 20,
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Pourquoi VirusTotal peut être utile en OSINT ?",
    "choices": [
      "Pour récupérer un mot de passe",
      "Pour analyser URL/domaines/fichiers via plusieurs moteurs",
      "Pour remplacer un pare-feu",
      "Pour créer un malware"
    ],
    "answer": 1,
    "explanation": "VirusTotal agrège des détections et métadonnées utiles pour évaluer un indicateur (IOC).",
    "lesson": "Bases de l'OSINT"
  },
  {
    "id": 21,
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Quel est l'intérêt de Maltego ?",
    "choices": [
      "Compiler du code",
      "Sauvegarder des photos",
      "Monter une vidéo",
      "Visualiser des relations entre entités (personnes, domaines, emails...)"
    ],
    "answer": 3,
    "explanation": "Maltego permet des pivots et la visualisation de graphes de liens entre entités.",
    "lesson": "Réseaux sociaux, profils et graphes sociaux"
  },
  {
    "id": 22,
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Le biais de confirmation en OSINT, c'est :",
    "choices": [
      "Utiliser plusieurs outils",
      "Chercher surtout ce qui confirme son hypothèse",
      "Documenter chaque étape",
      "Vérifier avec des sources contradictoires"
    ],
    "answer": 1,
    "explanation": "Le biais de confirmation déforme l'analyse en ignorant les éléments qui contredisent l'hypothèse.",
    "lesson": "Analyse et validation"
  },
  {
    "id": 23,
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Que permet urlscan.io ?",
    "choices": [
      "Créer un faux compte",
      "Analyser le comportement et les ressources chargées par une URL",
      "Crypter un email",
      "Géolocaliser un téléphone par GSM"
    ],
    "answer": 1,
    "explanation": "urlscan.io analyse une page web (requêtes, domaines contactés, captures, indicateurs).",
    "lesson": "Noms de domaine, DNS et infrastructure web"
  },
  {
    "id": 24,
    "domain": "OSINT",
    "level": "Expert",
    "question": "Quelle pratique renforce la traçabilité d'une enquête ?",
    "choices": [
      "S'appuyer sur sa mémoire",
      "Ne garder que la conclusion",
      "Horodater sources, requêtes, captures et observations",
      "Modifier les captures sans note"
    ],
    "answer": 2,
    "explanation": "Une enquête défendable repose sur des preuves horodatées et reproductibles.",
    "lesson": "OPSEC d'enquête & traçabilité"
  },
  {
    "id": 25,
    "domain": "OSINT",
    "level": "Expert",
    "question": "Dans une investigation sensible, la meilleure posture est :",
    "choices": [
      "Contacter la cible depuis son compte perso",
      "Utiliser le même pseudo pour tout",
      "Approche passive + identités dédiées + compartimentation",
      "S'abonner partout pour observer"
    ],
    "answer": 2,
    "explanation": "Réduire l'empreinte et séparer les identités limite l'attribution et le risque d'alerte.",
    "lesson": "OPSEC d'enquête & traçabilité"
  },
  {
    "id": 26,
    "domain": "OSINT",
    "level": "Expert",
    "question": "Quel élément doit figurer dans un rapport OSINT de qualité ?",
    "choices": [
      "Aucune date",
      "Faits, sources, niveau de confiance et limites",
      "Des suppositions présentées comme certitudes",
      "Uniquement des captures sans contexte"
    ],
    "answer": 1,
    "explanation": "Un bon rapport distingue faits/hypothèses, cite les sources et indique le niveau de confiance.",
    "lesson": "Analyse et validation"
  },
  {
    "id": 27,
    "domain": "OSINT",
    "level": "Expert",
    "question": "Pourquoi SpiderFoot est utile en investigation avancée ?",
    "choices": [
      "Il supprime les faux positifs automatiquement",
      "Il sert de messagerie sécurisée",
      "Il remplace l'analyse humaine",
      "Il automatise la collecte/corrélation sur de nombreuses sources"
    ],
    "answer": 3,
    "explanation": "SpiderFoot automatise l'énumération et la corrélation, mais les résultats doivent être vérifiés.",
    "lesson": "Analyse et validation"
  },
  {
    "id": 28,
    "domain": "OSINT",
    "level": "Expert",
    "question": "Quand on trouve un homonyme possible, que faire ?",
    "choices": [
      "Ignorer les contradictions",
      "Chercher des recoupements forts (lieu, âge, liens, activité) avant d'attribuer",
      "Conclure immédiatement",
      "Publier le nom trouvé"
    ],
    "answer": 1,
    "explanation": "L'attribution doit reposer sur plusieurs recoupements concordants pour éviter les erreurs d'identité.",
    "lesson": "Méthode et pivot"
  },
  {
    "id": 29,
    "domain": "OSINT",
    "level": "Expert",
    "question": "Quel risque pose l'interaction directe avec une cible pendant une collecte OSINT ?",
    "choices": [
      "Améliorer la preuve automatiquement",
      "Garantir l'anonymat",
      "Alerter la cible et modifier son comportement",
      "Rendre la source publique"
    ],
    "answer": 2,
    "explanation": "L'interaction peut provoquer une alerte, une suppression de contenu ou une exposition de l'enquêteur.",
    "lesson": "Bases de l'OSINT"
  },
  {
    "id": 30,
    "domain": "OSINT",
    "level": "Expert",
    "question": "Amass est principalement utilisé pour :",
    "choices": [
      "Cartographier la surface d'attaque et les assets DNS d'un domaine",
      "Analyser des métadonnées photo",
      "Retrouver un pseudo sur un forum",
      "Lire des archives web"
    ],
    "answer": 0,
    "explanation": "OWASP Amass aide à l'énumération d'assets (sous-domaines, infra) en reconnaissance passive/active selon config.",
    "lesson": "Noms de domaine, DNS et infrastructure web"
  },
  {
    "id": 31,
    "domain": "GEOINT",
    "level": "Débutant",
    "question": "Que signifie GEOINT ?",
    "choices": [
      "General Online Intelligence",
      "Geo Encrypted Internet Network",
      "Geospatial Intelligence",
      "Global Open Information Node"
    ],
    "answer": 2,
    "explanation": "GEOINT = Geospatial Intelligence : exploitation d'informations géographiques et d'imagerie.",
    "lesson": "Imagerie satellite et sources gratuites"
  },
  {
    "id": 32,
    "domain": "GEOINT",
    "level": "Débutant",
    "question": "Quel outil est adapté pour une vue satellite grand public ?",
    "choices": [
      "John the Ripper",
      "Google Earth",
      "Metasploit",
      "Burp Suite"
    ],
    "answer": 1,
    "explanation": "Google Earth permet d'explorer des images satellite et du relief en 3D.",
    "lesson": "Imagerie satellite et sources gratuites"
  },
  {
    "id": 33,
    "domain": "GEOINT",
    "level": "Débutant",
    "question": "Que représentent des coordonnées latitude/longitude ?",
    "choices": [
      "Une adresse IP",
      "Un mot de passe",
      "Une date de capture",
      "Une position sur la surface terrestre"
    ],
    "answer": 3,
    "explanation": "La latitude/longitude permettent de localiser un point sur Terre.",
    "lesson": "Coordonnées, géocodage et systèmes de référence"
  },
  {
    "id": 34,
    "domain": "GEOINT",
    "level": "Débutant",
    "question": "Quel indice visuel peut aider à localiser une photo ?",
    "choices": [
      "Le nom du dossier local",
      "Panneaux routiers et langue",
      "Le nombre de pixels",
      "La taille du fichier uniquement"
    ],
    "answer": 1,
    "explanation": "Les panneaux, la langue, l'architecture, la végétation et le relief sont des indices utiles.",
    "lesson": "Recoupement d'indices visuels"
  },
  {
    "id": 35,
    "domain": "GEOINT",
    "level": "Débutant",
    "question": "À quoi sert SunCalc ?",
    "choices": [
      "Trouver des emails",
      "Visualiser la position du soleil/ombres selon l'heure et le lieu",
      "Scanner des ports",
      "Analyser un malware"
    ],
    "answer": 1,
    "explanation": "SunCalc aide à estimer l'ensoleillement et la direction des ombres à un moment donné.",
    "lesson": "Chronolocalisation par le soleil et les ombres"
  },
  {
    "id": 36,
    "domain": "GEOINT",
    "level": "Débutant",
    "question": "Pourquoi ne faut-il pas conclure sur un seul indice ?",
    "choices": [
      "Les autres indices sont inutiles",
      "Cela prend trop de temps",
      "Un seul indice suffit toujours",
      "Un indice peut être ambigu ou trompeur"
    ],
    "answer": 3,
    "explanation": "Le recoupement de plusieurs indices réduit les erreurs de localisation.",
    "lesson": "Recoupement d'indices visuels"
  },
  {
    "id": 37,
    "domain": "GEOINT",
    "level": "Débutant",
    "question": "Wikimapia/OSM sont utiles pour :",
    "choices": [
      "Consulter des informations cartographiques collaboratives",
      "Tester un mot de passe",
      "Compiler un programme",
      "Chiffrer des messages"
    ],
    "answer": 0,
    "explanation": "Les cartes collaboratives fournissent toponymes, bâtiments, routes et détails locaux.",
    "lesson": "Analyser bâtiments, routes et infrastructures"
  },
  {
    "id": 38,
    "domain": "GEOINT",
    "level": "Débutant",
    "question": "Qu'est-ce qu'une vue Street View apporte ?",
    "choices": [
      "Les mots de passe Wi-Fi",
      "L'historique DNS",
      "Une vue terrain utile pour confirmer des détails visuels",
      "La liste des habitants"
    ],
    "answer": 2,
    "explanation": "La vue au niveau du sol permet de comparer façades, panneaux, mobilier urbain, etc.",
    "lesson": "Vues au sol, panoramas et cartographie collaborative"
  },
  {
    "id": 39,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "Le reverse image search sert à :",
    "choices": [
      "Retrouver d'autres occurrences/contextes d'une image",
      "Chiffrer l'image",
      "Supprimer les métadonnées",
      "Modifier l'image"
    ],
    "answer": 0,
    "explanation": "La recherche inversée peut révéler l'origine, des lieux similaires ou des publications liées.",
    "lesson": "Recoupement d'indices visuels"
  },
  {
    "id": 40,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "Pourquoi les EXIF sont utiles mais insuffisants ?",
    "choices": [
      "Ils contiennent toujours le nom de la rue",
      "Ils prouvent l'authenticité",
      "Ils peuvent contenir du GPS/date mais être absents ou falsifiés",
      "Ils sont toujours exacts"
    ],
    "answer": 2,
    "explanation": "Les métadonnées sont une piste à vérifier, pas une preuve absolue.",
    "lesson": "Fiabiliser une géolocalisation : biais, IA et rapport"
  },
  {
    "id": 41,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "Quel outil permet d'extraire les métadonnées d'une image ?",
    "choices": [
      "Shodan",
      "EXIF.tools",
      "Hashcat",
      "Hydra"
    ],
    "answer": 1,
    "explanation": "EXIF.tools extrait les métadonnées embarquées dans une image (si présentes).",
    "lesson": "Recoupement d'indices visuels"
  },
  {
    "id": 42,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "Quel indice est le plus fiable pour une langue/pays sur une photo ?",
    "choices": [
      "La combinaison langue des panneaux + format routier + contexte",
      "Le format du fichier",
      "La couleur du ciel uniquement",
      "Un seul arbre"
    ],
    "answer": 0,
    "explanation": "Les indices contextuels combinés (langue, signalisation, infrastructure) sont plus robustes.",
    "lesson": "Recoupement d'indices visuels"
  },
  {
    "id": 43,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "Overpass Turbo permet de :",
    "choices": [
      "Scanner des malwares",
      "Faire du phishing",
      "Interroger les données OpenStreetMap avec des filtres",
      "Écouter un réseau radio"
    ],
    "answer": 2,
    "explanation": "Overpass Turbo sert à rechercher des objets OSM (pylônes, routes, bancs, types de commerces, etc.).",
    "lesson": "Méthode de l'entonnoir et Overpass Turbo"
  },
  {
    "id": 44,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "Google Lens / Yandex Images / TinEye sont utiles pour :",
    "choices": [
      "La recherche inversée d'images",
      "Le bruteforce de mots de passe",
      "Le scan de ports",
      "L'analyse mémoire"
    ],
    "answer": 0,
    "explanation": "Ces outils aident à retrouver des correspondances visuelles ou la source d'une image.",
    "lesson": "Recoupement d'indices visuels"
  },
  {
    "id": 45,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "Que peut indiquer la végétation sur une photo ?",
    "choices": [
      "Le modèle de caméra",
      "Le nom du photographe",
      "L'adresse exacte",
      "Un indice de climat/région possible"
    ],
    "answer": 3,
    "explanation": "La végétation aide à restreindre la zone probable, mais ne suffit pas pour une localisation précise.",
    "lesson": "Rapport GEOINT robuste"
  },
  {
    "id": 46,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "Mapillary est utile en GEOINT car :",
    "choices": [
      "Il chiffre les photos",
      "Il donne des mots de passe",
      "Il fournit des images de terrain contributives",
      "Il remplace les cartes satellites"
    ],
    "answer": 2,
    "explanation": "Mapillary propose des vues au niveau de la rue qui complètent satellite/Street View.",
    "lesson": "Vues au sol, panoramas et cartographie collaborative"
  },
  {
    "id": 47,
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "Comment les ombres aident-elles en chronolocalisation ?",
    "choices": [
      "Elles prouvent la date sans erreur",
      "Elles donnent une indication sur l'orientation et l'heure selon le soleil",
      "Elles indiquent le nom de la ville",
      "Elles donnent la latitude exacte automatiquement"
    ],
    "answer": 1,
    "explanation": "L'angle des ombres, combiné à la date/lieu supposé, aide à estimer heure/orientation.",
    "lesson": "Chronolocalisation par le soleil et les ombres"
  },
  {
    "id": 48,
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "Pourquoi comparer plusieurs dates d'imagerie satellite ?",
    "choices": [
      "Pour améliorer le GPS du téléphone",
      "Pour dater un changement (construction, destruction, végétation)",
      "Pour masquer un lieu",
      "Pour trouver un mot de passe"
    ],
    "answer": 1,
    "explanation": "L'imagerie multi-date permet d'observer l'évolution d'un lieu dans le temps.",
    "lesson": "Imagerie satellite et sources gratuites"
  },
  {
    "id": 49,
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "Quel est un biais fréquent en imagerie satellite ?",
    "choices": [
      "L'image est toujours en temps réel",
      "La météo n'a aucun impact",
      "Angle, résolution, saison et date de capture différents",
      "Toutes les images ont la même résolution"
    ],
    "answer": 2,
    "explanation": "Les conditions de capture influencent l'interprétation ; il faut les prendre en compte.",
    "lesson": "Imagerie satellite et sources gratuites"
  },
  {
    "id": 50,
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "EO Browser / NASA Worldview sont surtout utiles pour :",
    "choices": [
      "Consulter de l'imagerie satellite et des couches d'observation",
      "Analyser des logs Windows",
      "Faire de l'ingénierie sociale",
      "Scanner un Wi-Fi"
    ],
    "answer": 0,
    "explanation": "Ces plateformes donnent accès à des images satellites/couches environnementales selon les dates.",
    "lesson": "Imagerie satellite et sources gratuites"
  },
  {
    "id": 51,
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "Que signifie 'chronolocalisation' ?",
    "choices": [
      "Estimer le moment (et parfois le lieu) d'une prise de vue",
      "Convertir des coordonnées",
      "Supprimer l'heure d'une photo",
      "Chiffrer une position GPS"
    ],
    "answer": 0,
    "explanation": "La chronolocalisation cherche à déterminer quand une image/vidéo a été prise à partir d'indices.",
    "lesson": "Recoupement d'indices visuels"
  },
  {
    "id": 52,
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "Pour valider une géolocalisation, la meilleure pratique est :",
    "choices": [
      "Produire des indices concordants et une confirmation indépendante",
      "Cacher les sources",
      "Donner un seul avis subjectif",
      "Ignorer les contradictions"
    ],
    "answer": 0,
    "explanation": "Une validation robuste repose sur des preuves recoupées et vérifiables.",
    "lesson": "Rapport GEOINT robuste"
  },
  {
    "id": 53,
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "FotoForensics / Forensically servent plutôt à :",
    "choices": [
      "Aider à détecter des manipulations d'image",
      "Mesurer une distance routière",
      "Trouver un sous-domaine",
      "Calculer un fuseau horaire"
    ],
    "answer": 0,
    "explanation": "Ces outils aident à analyser une image (ELA, clones, bruit) pour détecter d'éventuelles altérations.",
    "lesson": "Analyser bâtiments, routes et infrastructures"
  },
  {
    "id": 54,
    "domain": "GEOINT",
    "level": "Expert",
    "question": "Dans un rapport GEOINT, le 'niveau de confiance' sert à :",
    "choices": [
      "Masquer l'incertitude",
      "Remplacer les preuves",
      "Exprimer la solidité de la conclusion selon les preuves",
      "Décorer le rapport"
    ],
    "answer": 2,
    "explanation": "Le niveau de confiance indique à quel point les indices soutiennent la conclusion.",
    "lesson": "Rapport GEOINT robuste"
  },
  {
    "id": 55,
    "domain": "GEOINT",
    "level": "Expert",
    "question": "Que faire si la localisation exacte est incertaine ?",
    "choices": [
      "Inventer un point précis",
      "Publier sans mention de doute",
      "Donner une zone probable et expliquer l'incertitude",
      "Supprimer les autres hypothèses"
    ],
    "answer": 2,
    "explanation": "Mieux vaut une zone probable documentée qu'une fausse précision.",
    "lesson": "Rapport GEOINT robuste"
  },
  {
    "id": 56,
    "domain": "GEOINT",
    "level": "Expert",
    "question": "Quel ensemble de preuves est le plus solide ?",
    "choices": [
      "Un seul tweet",
      "Un commentaire anonyme",
      "Coordonnées + captures annotées + indices + source/date + cohérence temporelle",
      "Une capture floue sans contexte"
    ],
    "answer": 2,
    "explanation": "La solidité vient de la convergence d'indices vérifiables et bien documentés.",
    "lesson": "Recoupement d'indices visuels"
  },
  {
    "id": 57,
    "domain": "GEOINT",
    "level": "Expert",
    "question": "Overpass Turbo est particulièrement utile pour :",
    "choices": [
      "Récupérer des mots de passe",
      "Scanner un téléphone",
      "Décompiler un binaire",
      "Chercher des objets OSM spécifiques pouvant correspondre à un indice visuel"
    ],
    "answer": 3,
    "explanation": "On peut requêter OSM pour trouver des objets rares (tours, panneaux, types d'infrastructures) dans une zone.",
    "lesson": "Méthode de l'entonnoir et Overpass Turbo"
  },
  {
    "id": 58,
    "domain": "GEOINT",
    "level": "Expert",
    "question": "Pourquoi annoter les captures dans une analyse GEOINT ?",
    "choices": [
      "Pour montrer clairement quels éléments soutiennent la conclusion",
      "Pour cacher les doutes",
      "Pour éviter de citer les sources",
      "Pour rendre l'image plus lourde"
    ],
    "answer": 0,
    "explanation": "Les annotations rendent l'analyse lisible, vérifiable et reproductible.",
    "lesson": "Rapport GEOINT robuste"
  },
  {
    "id": 59,
    "domain": "GEOINT",
    "level": "Expert",
    "question": "Une image peut sembler authentique mais être trompeuse car :",
    "choices": [
      "Elle peut être ancienne, recadrée, sortie de contexte ou géographiquement ambiguë",
      "Les images ne mentent jamais",
      "Les métadonnées suffisent toujours",
      "Le contexte n'a pas d'importance"
    ],
    "answer": 0,
    "explanation": "L'authenticité apparente ne garantit ni la date, ni le lieu, ni le contexte réel.",
    "lesson": "Imagerie satellite et sources gratuites"
  },
  {
    "id": 60,
    "domain": "GEOINT",
    "level": "Expert",
    "question": "Face à deux emplacements plausibles, la bonne approche est :",
    "choices": [
      "Tirer au sort",
      "Choisir le plus connu",
      "Lister les indices pour/contre chaque hypothèse et chercher une preuve discriminante",
      "Garder les deux sans analyse"
    ],
    "answer": 2,
    "explanation": "Comparer les hypothèses avec des critères discriminants est une démarche analytique saine.",
    "lesson": "Lire une carte et une image"
  },
  {
    "id": 61,
    "domain": "OPSEC",
    "level": "Débutant",
    "question": "Que signifie OPSEC ?",
    "choices": [
      "Operational System Check",
      "Operations Security",
      "Online Password Security",
      "Open Source Encryption"
    ],
    "answer": 1,
    "explanation": "OPSEC = Operations Security : protéger les informations critiques.",
    "lesson": "Modèle de menace"
  },
  {
    "id": 62,
    "domain": "OPSEC",
    "level": "Débutant",
    "question": "Quelle pratique est la plus sûre pour les mots de passe ?",
    "choices": [
      "Un mot court facile à retenir",
      "Un mot de passe unique et fort par service",
      "Le même mot de passe partout",
      "Partager son mot de passe par message"
    ],
    "answer": 1,
    "explanation": "L'unicité limite l'effet domino en cas de fuite d'un service.",
    "lesson": "Mots de passe, passkeys et authentification à deux facteurs"
  },
  {
    "id": 63,
    "domain": "OPSEC",
    "level": "Débutant",
    "question": "À quoi sert la 2FA ?",
    "choices": [
      "Remplacer totalement le mot de passe",
      "Rendre le compte public",
      "Ajouter une seconde preuve d'identité",
      "Accélérer la connexion sans sécurité"
    ],
    "answer": 2,
    "explanation": "La 2FA ajoute une couche (TOTP, clé, etc.) au-delà du simple mot de passe.",
    "lesson": "Mots de passe, passkeys et authentification à deux facteurs"
  },
  {
    "id": 64,
    "domain": "OPSEC",
    "level": "Débutant",
    "question": "Quel comportement réduit le risque de phishing ?",
    "choices": [
      "Ouvrir les pièces jointes inconnues",
      "Cliquer vite sur tous les liens",
      "Vérifier l'expéditeur/lien avant de cliquer",
      "Réutiliser le même mot de passe"
    ],
    "answer": 2,
    "explanation": "La vérification du domaine, du contexte et du lien est un réflexe clé anti-phishing.",
    "lesson": "Ingénierie sociale, phishing et deepfakes"
  },
  {
    "id": 65,
    "domain": "OPSEC",
    "level": "Débutant",
    "question": "Pourquoi faire les mises à jour ?",
    "choices": [
      "Supprimer les sauvegardes",
      "Ralentir l'appareil volontairement",
      "Corriger des failles de sécurité connues",
      "Changer la couleur du système"
    ],
    "answer": 2,
    "explanation": "Les mises à jour corrigent souvent des vulnérabilités exploitées.",
    "lesson": "Hygiène de base"
  },
  {
    "id": 66,
    "domain": "OPSEC",
    "level": "Débutant",
    "question": "Que peut révéler une photo publiée en ligne ?",
    "choices": [
      "Seulement le nom du réseau Wi-Fi",
      "Uniquement la taille en pixels",
      "Rien du tout dans tous les cas",
      "Des métadonnées et indices sur le lieu/la vie privée"
    ],
    "answer": 3,
    "explanation": "Une image peut contenir EXIF, éléments visuels identifiables et contexte personnel.",
    "lesson": "Surface d'exposition & compartimentation"
  },
  {
    "id": 67,
    "domain": "OPSEC",
    "level": "Débutant",
    "question": "Un gestionnaire de mots de passe permet de :",
    "choices": [
      "Rendre les mots de passe publics",
      "Stocker/générer des mots de passe uniques",
      "Partager ses comptes automatiquement",
      "Désactiver la 2FA"
    ],
    "answer": 1,
    "explanation": "Il aide à créer et conserver des mots de passe forts et différents.",
    "lesson": "Mots de passe, passkeys et authentification à deux facteurs"
  },
  {
    "id": 68,
    "domain": "OPSEC",
    "level": "Débutant",
    "question": "Bonne pratique sur Wi-Fi public :",
    "choices": [
      "Éviter les actions sensibles sans protection adaptée",
      "Désactiver le pare-feu",
      "Se connecter à tout hotspot inconnu sans prudence",
      "Partager ses fichiers en accès libre"
    ],
    "answer": 0,
    "explanation": "Les réseaux publics peuvent être observés ; il faut limiter les actions sensibles et sécuriser les connexions.",
    "lesson": "Communications chiffrées et métadonnées"
  },
  {
    "id": 69,
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Qu'est-ce que la compartimentation ?",
    "choices": [
      "Séparer identités/comptes/appareils pour limiter la corrélation",
      "Tout centraliser au même endroit",
      "Utiliser un seul pseudo partout",
      "Partager les mêmes mots de passe"
    ],
    "answer": 0,
    "explanation": "La compartimentation réduit l'impact d'une compromission et la corrélation d'identités.",
    "lesson": "Surface d'exposition & compartimentation"
  },
  {
    "id": 70,
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "La surface d'exposition désigne :",
    "choices": [
      "La taille d'un mot de passe",
      "Le niveau de luminosité",
      "La surface d'un écran",
      "L'ensemble des points exposés à observation/attaque"
    ],
    "answer": 3,
    "explanation": "Plus la surface d'exposition est grande, plus les risques et fuites potentielles augmentent.",
    "lesson": "Surface d'exposition & compartimentation"
  },
  {
    "id": 71,
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Pourquoi supprimer les métadonnées avant partage peut être utile ?",
    "choices": [
      "Pour accélérer Internet",
      "Pour améliorer la qualité photo",
      "Pour chiffrer le fichier",
      "Pour éviter de divulguer lieu, appareil, date, auteur"
    ],
    "answer": 3,
    "explanation": "Les métadonnées peuvent contenir des informations sensibles non visibles à l'œil nu.",
    "lesson": "Communications chiffrées et métadonnées"
  },
  {
    "id": 72,
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Un alias email est utile pour :",
    "choices": [
      "Pirater une boîte mail",
      "Casser le chiffrement",
      "Remplacer un antivirus",
      "Séparer les usages et limiter le spam/corrélation"
    ],
    "answer": 3,
    "explanation": "Les alias permettent de compartimenter les inscriptions et tracer les fuites.",
    "lesson": "Surface d'exposition & compartimentation"
  },
  {
    "id": 73,
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Pourquoi utiliser des profils navigateurs séparés ?",
    "choices": [
      "Augmenter le pistage",
      "Désactiver HTTPS",
      "Réduire le mélange de cookies/sessions/identités",
      "Rendre les mots de passe publics"
    ],
    "answer": 2,
    "explanation": "La séparation des profils limite la corrélation entre activités personnelles/pro.",
    "lesson": "Navigateur, cookies et empreinte numérique"
  },
  {
    "id": 74,
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Quel signe peut indiquer un message de phishing ?",
    "choices": [
      "Urgence artificielle + lien/domaine suspect + demande inhabituelle",
      "Signature connue vérifiée",
      "Aucune demande d'action",
      "Adresse et contexte cohérents"
    ],
    "answer": 0,
    "explanation": "Les attaquants exploitent l'urgence, la peur ou la curiosité pour pousser au clic.",
    "lesson": "Ingénierie sociale, phishing et deepfakes"
  },
  {
    "id": 75,
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Le principe du moindre privilège signifie :",
    "choices": [
      "Donner tous les droits par défaut",
      "Partager les comptes admin",
      "Donner uniquement les accès nécessaires",
      "Désactiver les journaux"
    ],
    "answer": 2,
    "explanation": "Limiter les privilèges réduit l'impact d'un compte compromis.",
    "lesson": "Communications chiffrées et métadonnées"
  },
  {
    "id": 76,
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Pourquoi les sauvegardes font partie de l'OPSEC ?",
    "choices": [
      "Elles empêchent tout piratage",
      "Elles rendent les données publiques",
      "Elles réduisent l'impact d'incident (panne, ransomware, perte)",
      "Elles remplacent les mises à jour"
    ],
    "answer": 2,
    "explanation": "La sauvegarde est une mesure de résilience essentielle.",
    "lesson": "Sécuriser ses appareils et ses sauvegardes"
  },
  {
    "id": 77,
    "domain": "OPSEC",
    "level": "Avancé",
    "question": "Première étape d'un processus OPSEC :",
    "choices": [
      "Supprimer tous les comptes",
      "Acheter un outil",
      "Publier un communiqué",
      "Identifier les informations critiques à protéger"
    ],
    "answer": 3,
    "explanation": "On commence par définir ce qui doit être protégé (actifs/informations critiques).",
    "lesson": "Modèle de menace"
  },
  {
    "id": 78,
    "domain": "OPSEC",
    "level": "Avancé",
    "question": "Un modèle de menace (threat model) sert à :",
    "choices": [
      "Choisir un mot de passe",
      "Garantir une sécurité absolue",
      "Lister tous les virus du monde",
      "Identifier adversaires, actifs, vecteurs et risques plausibles"
    ],
    "answer": 3,
    "explanation": "Le threat model aide à prioriser des contre-mesures réalistes et adaptées.",
    "lesson": "Modèle de menace"
  },
  {
    "id": 79,
    "domain": "OPSEC",
    "level": "Avancé",
    "question": "Quel exemple est une fuite de métadonnées ?",
    "choices": [
      "Un PDF contenant nom d'auteur et logiciel utilisé",
      "Une sauvegarde hors ligne",
      "Un mot de passe long",
      "Un disque chiffré"
    ],
    "answer": 0,
    "explanation": "Les fichiers portent souvent des métadonnées (auteur, date, outil, GPS) révélatrices.",
    "lesson": "Communications chiffrées et métadonnées"
  },
  {
    "id": 80,
    "domain": "OPSEC",
    "level": "Avancé",
    "question": "Pourquoi le chiffrement du disque est important ?",
    "choices": [
      "Il remplace la 2FA",
      "Il empêche le phishing",
      "Il accélère le CPU",
      "Il protège les données si l'appareil est perdu/volé"
    ],
    "answer": 3,
    "explanation": "Le chiffrement au repos limite l'accès aux données sans la clé/mot de passe.",
    "lesson": "Sécuriser ses appareils et ses sauvegardes"
  },
  {
    "id": 81,
    "domain": "OPSEC",
    "level": "Avancé",
    "question": "Quelle affirmation est correcte sur VPN/Tor ?",
    "choices": [
      "Ils suppriment le besoin d'OPSEC",
      "Ils sont illégaux par nature partout",
      "Ce sont des outils utiles selon le contexte, pas des garanties d'anonymat total",
      "Ils rendent invisible et invulnérable en toutes circonstances"
    ],
    "answer": 2,
    "explanation": "Ils modifient certains risques (IP, réseau) mais ne remplacent pas l'hygiène OPSEC globale.",
    "lesson": "Modèle de menace"
  },
  {
    "id": 82,
    "domain": "OPSEC",
    "level": "Avancé",
    "question": "Le risque de corrélation d'identité vient souvent de :",
    "choices": [
      "L'utilisation d'un gestionnaire de mots de passe",
      "Les mises à jour automatiques",
      "Le chiffrement du disque",
      "Réutilisation de pseudos, emails, photos, habitudes"
    ],
    "answer": 3,
    "explanation": "Les recoupements entre traces techniques et comportementales permettent de relier des identités.",
    "lesson": "Surface d'exposition & compartimentation"
  },
  {
    "id": 83,
    "domain": "OPSEC",
    "level": "Avancé",
    "question": "Pourquoi une checklist OPSEC avant action sensible est utile ?",
    "choices": [
      "Elle sert à publier ses méthodes",
      "Elle réduit les oublis sous stress",
      "Elle remplace la réflexion",
      "Elle garantit le succès"
    ],
    "answer": 1,
    "explanation": "Les checklists standardisent les vérifications et limitent les erreurs humaines.",
    "lesson": "Anonymat opérationnel & discipline"
  },
  {
    "id": 84,
    "domain": "OPSEC",
    "level": "Expert",
    "question": "Quelle stratégie réduit le mieux le risque de contamination croisée ?",
    "choices": [
      "Connecter tous les comptes entre eux",
      "Tout faire depuis un seul profil navigateur",
      "Séparer environnements, identités, navigateurs et données par contexte",
      "Réutiliser la même photo de profil partout"
    ],
    "answer": 2,
    "explanation": "L'isolation par contexte limite les liens techniques et comportementaux entre identités.",
    "lesson": "Anonymat opérationnel & discipline"
  },
  {
    "id": 85,
    "domain": "OPSEC",
    "level": "Expert",
    "question": "En OPSEC, 'sécurité absolue' signifie :",
    "choices": [
      "L'absence totale de menace",
      "Un état permanent facile à atteindre",
      "Un objectif irréaliste : on gère des risques",
      "Une garantie fournie par un outil"
    ],
    "answer": 2,
    "explanation": "L'OPSEC est une gestion du risque basée sur des compromis adaptés au contexte.",
    "lesson": "Modèle de menace"
  },
  {
    "id": 86,
    "domain": "OPSEC",
    "level": "Expert",
    "question": "Le maillon faible le plus fréquent en OPSEC est :",
    "choices": [
      "Le câble Ethernet",
      "La taille de l'écran",
      "Le comportement humain",
      "La marque du clavier"
    ],
    "answer": 2,
    "explanation": "Les erreurs humaines (réutilisation, précipitation, exposition) causent souvent les fuites.",
    "lesson": "Anonymat opérationnel & discipline"
  },
  {
    "id": 87,
    "domain": "OPSEC",
    "level": "Expert",
    "question": "Quelle pratique est la plus adaptée pour une enquête à risque élevé ?",
    "choices": [
      "Improviser au fur et à mesure",
      "Utiliser ses comptes personnels",
      "Partager les trouvailles en temps réel en public",
      "Préparer un threat model, compartimenter, minimiser les interactions et tracer ses actions"
    ],
    "answer": 3,
    "explanation": "Les contextes sensibles exigent préparation, isolation et discipline documentaire.",
    "lesson": "Anonymat opérationnel & discipline"
  },
  {
    "id": 88,
    "domain": "OPSEC",
    "level": "Expert",
    "question": "Pourquoi faut-il contrôler aussi les traces comportementales (horaires, style) ?",
    "choices": [
      "Elles remplacent les métadonnées",
      "Elles n'ont aucune valeur",
      "Elles peuvent permettre une corrélation d'identité même sans fuite technique",
      "Elles sont toujours anonymes"
    ],
    "answer": 2,
    "explanation": "Le style d'écriture, les horaires et habitudes peuvent relier des personas distincts.",
    "lesson": "Anonymat opérationnel & discipline"
  },
  {
    "id": 89,
    "domain": "OPSEC",
    "level": "Expert",
    "question": "Après un incident (compte compromis), la priorité OPSEC est :",
    "choices": [
      "Supprimer les logs uniquement",
      "Réutiliser le même mot de passe",
      "Contenir, reprendre le contrôle, révoquer sessions/tokens, puis analyser la cause",
      "Ignorer et continuer"
    ],
    "answer": 2,
    "explanation": "La réponse incident vise d'abord la containment/reprise de contrôle puis la remédiation.",
    "lesson": "Anonymat opérationnel & discipline"
  },
  {
    "id": 90,
    "domain": "OPSEC",
    "level": "Expert",
    "question": "Une bonne règle de partage d'information sensible est :",
    "choices": [
      "Partager par défaut à tout le monde",
      "Envoyer via des canaux inconnus sans vérification",
      "Besoin d'en connaître (need-to-know) et canal adapté",
      "Publier pour archive publique"
    ],
    "answer": 2,
    "explanation": "Limiter l'accès aux personnes qui en ont besoin réduit la surface de fuite.",
    "lesson": "Surface d'exposition & compartimentation"
  },
  {
    "id": 91,
    "domain": "OSINT",
    "level": "Débutant",
    "question": "Quel outil permet de vérifier si un email a fuité dans une breach ?",
    "choices": [
      "Overpass Turbo",
      "Have I Been Pwned",
      "TinEye",
      "SunCalc"
    ],
    "answer": 1,
    "explanation": "Have I Been Pwned indique si une adresse email apparaît dans des fuites de données connues.",
    "lesson": "Fuites de données et identifiants exposés"
  },
  {
    "id": 92,
    "domain": "OSINT",
    "level": "Débutant",
    "question": "À quoi sert WhatsMyName ?",
    "choices": [
      "Mesurer l'altitude d'un lieu",
      "Vérifier un pseudo sur de nombreux sites",
      "Scanner un QR code",
      "Chiffrer un disque"
    ],
    "answer": 1,
    "explanation": "WhatsMyName permet de tester la présence d'un nom d'utilisateur sur différentes plateformes.",
    "lesson": "Bases de l'OSINT"
  },
  {
    "id": 93,
    "domain": "OSINT",
    "level": "Débutant",
    "question": "Quel outil sert à rechercher des informations WHOIS sur un domaine ?",
    "choices": [
      "ExifTool",
      "who.is / WHOIS",
      "VeraCrypt",
      "Flightradar24"
    ],
    "answer": 1,
    "explanation": "Un service WHOIS fournit des informations d'enregistrement d'un nom de domaine.",
    "lesson": "Noms de domaine, DNS et infrastructure web"
  },
  {
    "id": 94,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Epieos est principalement utile pour :",
    "choices": [
      "Géocoder une photo satellite",
      "Obtenir des indices OSINT à partir d'un email ou téléphone",
      "Créer un mot de passe",
      "Scanner un port UDP"
    ],
    "answer": 1,
    "explanation": "Epieos permet d'enrichir une enquête à partir d'identifiants comme email/téléphone (selon disponibilité).",
    "lesson": "Fuites de données et identifiants exposés"
  },
  {
    "id": 95,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "dnsdumpster.com est utilisé pour :",
    "choices": [
      "Cartographier des enregistrements DNS et l'infrastructure d'un domaine",
      "Vérifier un hash de fichier",
      "Analyser des métadonnées EXIF",
      "Suivre un avion en direct"
    ],
    "answer": 0,
    "explanation": "DNSDumpster aide à visualiser les hôtes, sous-domaines et relations DNS d'un domaine.",
    "lesson": "Noms de domaine, DNS et infrastructure web"
  },
  {
    "id": 96,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Quel outil permet d'explorer les appareils/services exposés sur Internet ?",
    "choices": [
      "Namechk",
      "Mapillary",
      "Wayback Machine",
      "Shodan"
    ],
    "answer": 3,
    "explanation": "Shodan indexe des services exposés (bannières, ports, produits) détectables sur Internet.",
    "lesson": "Adresses IP, réseaux et services exposés"
  },
  {
    "id": 97,
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Quel service permet d'analyser le comportement d'une URL visitée (requêtes, domaines, capture) ?",
    "choices": [
      "SunCalc",
      "Wikimapia",
      "urlscan.io",
      "Keybase"
    ],
    "answer": 2,
    "explanation": "urlscan.io soumet une URL à l'analyse et montre les ressources chargées et indicateurs.",
    "lesson": "Noms de domaine, DNS et infrastructure web"
  },
  {
    "id": 98,
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Quel outil est utile pour voir les technologies utilisées par un site web ?",
    "choices": [
      "PimEyes",
      "BuiltWith",
      "Zoom Earth",
      "Blockchair"
    ],
    "answer": 1,
    "explanation": "BuiltWith identifie les technologies côté client/serveur détectables sur un site.",
    "lesson": "Bases de l'OSINT"
  },
  {
    "id": 99,
    "domain": "OSINT",
    "level": "Expert",
    "question": "Quel outil/plateforme aide à consulter des indices de menace (IOCs) et réputation ?",
    "choices": [
      "FotoForensics",
      "BoardReader",
      "OpenCellID",
      "AlienVault OTX"
    ],
    "answer": 3,
    "explanation": "AlienVault OTX agrège des indicateurs de compromission et informations de menace.",
    "lesson": "Adresses IP, réseaux et services exposés"
  },
  {
    "id": 100,
    "domain": "GEOINT",
    "level": "Débutant",
    "question": "Quel outil montre le trafic aérien en temps quasi réel ?",
    "choices": [
      "DNSDumpster",
      "Flightradar24",
      "Maigret",
      "Have I Been Pwned"
    ],
    "answer": 1,
    "explanation": "Flightradar24 affiche les vols et trajectoires d'aéronefs sur une carte.",
    "lesson": "Lire une carte et une image"
  },
  {
    "id": 101,
    "domain": "GEOINT",
    "level": "Débutant",
    "question": "Quel outil permet de visualiser le trafic maritime ?",
    "choices": [
      "crt.sh",
      "LeakRadar",
      "MarineTraffic",
      "Sherlock"
    ],
    "answer": 2,
    "explanation": "MarineTraffic suit les positions de navires (AIS) sur une carte.",
    "lesson": "Lire une carte et une image"
  },
  {
    "id": 102,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "À quoi sert OpenCellID / WiGLE dans une démarche GEOINT ?",
    "choices": [
      "Générer des faux EXIF",
      "Compresser des images",
      "Créer un VPN",
      "Fournir des informations sur réseaux/cellules sans fil (selon contexte légal)"
    ],
    "answer": 3,
    "explanation": "Ces bases recensent des points d'accès/cellules ; leur usage doit rester légal et éthique.",
    "lesson": "Rapport GEOINT robuste"
  },
  {
    "id": 103,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "Quel outil aide à comparer une zone avec des cartes/objets OpenStreetMap via requêtes ?",
    "choices": [
      "Overpass Turbo",
      "PhoneInfoga",
      "theHarvester",
      "Etherscan"
    ],
    "answer": 0,
    "explanation": "Overpass Turbo permet d'interroger OSM pour retrouver des objets précis dans une zone.",
    "lesson": "Méthode de l'entonnoir et Overpass Turbo"
  },
  {
    "id": 104,
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "Pic2Map/EXIF.tools peuvent aider à :",
    "choices": [
      "Scanner un domaine",
      "Chiffrer une photo",
      "Extraire des indices de métadonnées (dont GPS) d'une photo",
      "Créer une fausse localisation prouvée"
    ],
    "answer": 2,
    "explanation": "Ils aident à lire les métadonnées ; l'information doit être vérifiée car modifiable.",
    "lesson": "Lire une carte et une image"
  },
  {
    "id": 105,
    "domain": "GEOINT",
    "level": "Expert",
    "question": "Pourquoi croiser Flightradar24/MarineTraffic avec une image peut être utile ?",
    "choices": [
      "Pour corroborer la présence d'un avion/navire à un lieu et moment donnés",
      "Pour modifier les métadonnées",
      "Pour remplacer l'analyse visuelle",
      "Pour obtenir le mot de passe du compte"
    ],
    "answer": 0,
    "explanation": "Le croisement avec des sources indépendantes renforce la chronolocalisation et la validation.",
    "lesson": "Imagerie satellite et sources gratuites"
  },
  {
    "id": 106,
    "domain": "OPSEC",
    "level": "Débutant",
    "question": "Pourquoi utiliser un gestionnaire de mots de passe est recommandé ?",
    "choices": [
      "Pour générer/stocker des mots de passe uniques et forts",
      "Pour éviter les mises à jour",
      "Pour partager ses identifiants publiquement",
      "Pour désactiver la 2FA"
    ],
    "answer": 0,
    "explanation": "Un gestionnaire facilite des mots de passe longs, uniques et différents par service.",
    "lesson": "Mots de passe, passkeys et authentification à deux facteurs"
  },
  {
    "id": 107,
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Avant de partager une photo, quelle vérification OPSEC simple faire ?",
    "choices": [
      "Renommer le fichier en .exe",
      "Vérifier/supprimer les métadonnées sensibles (EXIF/GPS)",
      "Publier l'original sans contrôle",
      "Augmenter la saturation"
    ],
    "answer": 1,
    "explanation": "Les EXIF peuvent contenir des coordonnées GPS, date et infos d'appareil.",
    "lesson": "Surface d'exposition & compartimentation"
  },
  {
    "id": 108,
    "domain": "OPSEC",
    "level": "Avancé",
    "question": "Quel réflexe OPSEC avant d'ouvrir une pièce jointe inattendue ?",
    "choices": [
      "Vérifier l'expéditeur, le contexte et analyser le fichier/lien avec prudence",
      "Désactiver l'antivirus",
      "L'ouvrir immédiatement",
      "Transférer à tous ses contacts"
    ],
    "answer": 0,
    "explanation": "Les pièces jointes sont un vecteur courant de phishing/malware ; vérifier contexte et source est essentiel.",
    "lesson": "Ingénierie sociale, phishing et deepfakes"
  },
  {
    "id": 109,
    "domain": "OPSEC",
    "level": "Expert",
    "question": "Dans une enquête OSINT, pourquoi utiliser des comptes dédiés séparés ?",
    "choices": [
      "Pour réduire la corrélation avec son identité réelle et limiter l'impact d'une compromission",
      "Pour augmenter sa visibilité",
      "Pour éviter de documenter",
      "Pour contourner automatiquement la loi"
    ],
    "answer": 0,
    "explanation": "La séparation des personas/comptes limite l'attribution et la contamination croisée.",
    "lesson": "Anonymat opérationnel & discipline"
  },
  {
    "id": 110,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Quel outil peut aider à vérifier une adresse IP (géoloc/ASN) ?",
    "choices": [
      "Mapillary",
      "FotoForensics",
      "ipinfo.io",
      "SunCalc"
    ],
    "answer": 2,
    "explanation": "ipinfo.io fournit des informations sur une IP (réseau, ASN, localisation approximative, etc.).",
    "lesson": "Adresses IP, réseaux et services exposés"
  },
  {
    "id": 111,
    "domain": "OSINT",
    "level": "Avancé",
    "question": "SecurityTrails est utile pour :",
    "choices": [
      "Mesurer la météo",
      "Retoucher des photos",
      "Suivre des navires",
      "Consulter l'historique DNS/WHOIS et données de domaine"
    ],
    "answer": 3,
    "explanation": "SecurityTrails propose des données historiques sur DNS, domaines et infrastructure.",
    "lesson": "Noms de domaine, DNS et infrastructure web"
  },
  {
    "id": 112,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "Quel outil permet de voir l'évolution d'une zone sur des images satellite à différentes dates ?",
    "choices": [
      "Have I Been Pwned",
      "Hunter.io",
      "Namechk",
      "Google Earth (imagerie historique) / EO Browser"
    ],
    "answer": 3,
    "explanation": "L'imagerie historique permet de comparer l'état d'un lieu à plusieurs dates.",
    "lesson": "Imagerie satellite et sources gratuites"
  },
  {
    "id": 113,
    "domain": "GEOINT",
    "level": "Débutant",
    "question": "Quel service cartographique collaboratif peut aider à identifier des éléments locaux ?",
    "choices": [
      "OpenStreetMap / Wikimapia",
      "Epieos",
      "VirusTotal",
      "GHunt"
    ],
    "answer": 0,
    "explanation": "Les cartes collaboratives contiennent des noms de lieux, routes, bâtiments et détails utiles.",
    "lesson": "Analyser bâtiments, routes et infrastructures"
  },
  {
    "id": 114,
    "domain": "OSINT",
    "level": "Débutant",
    "question": "Quel outil permet de rechercher des fuites/mots de passe exposés (à usage légal et éthique) ?",
    "choices": [
      "SunCalc",
      "Dehashed (selon légalité/usage)",
      "Windy",
      "Pic2Map"
    ],
    "answer": 1,
    "explanation": "Des services de fuite existent, mais leur consultation doit respecter la loi et l'éthique.",
    "lesson": "Fuites de données et identifiants exposés"
  },
  {
    "id": 115,
    "domain": "OPSEC",
    "level": "Avancé",
    "question": "Quel est le bon réflexe si un service annonce une fuite de données vous concernant ?",
    "choices": [
      "Partager le mot de passe pour vérification",
      "Changer le mot de passe, activer 2FA, vérifier réutilisations et surveiller les comptes",
      "Ne rien faire",
      "Réutiliser le même mot de passe"
    ],
    "answer": 1,
    "explanation": "Il faut contenir l'impact : rotation du mot de passe, 2FA, vérification des réutilisations et alertes.",
    "lesson": "Mots de passe, passkeys et authentification à deux facteurs"
  },
  {
    "id": 116,
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "Quel outil météo peut aider à corroborer les conditions visibles sur une photo/vidéo ?",
    "choices": [
      "Whois",
      "crt.sh",
      "Windy",
      "SpiderFoot"
    ],
    "answer": 2,
    "explanation": "Windy permet de consulter vent, pluie, visibilité et autres conditions météo utiles en recoupement.",
    "lesson": "Recoupement d'indices visuels"
  },
  {
    "id": 117,
    "domain": "OSINT",
    "level": "Expert",
    "question": "Pourquoi l'horodatage des captures (screenshots) est important ?",
    "choices": [
      "Il améliore la résolution d'image",
      "Il aide à prouver quand une information publique était visible",
      "Il rend la capture anonyme",
      "Il remplace la source"
    ],
    "answer": 1,
    "explanation": "L'horodatage renforce la valeur probante et la chronologie d'une enquête.",
    "lesson": "OPSEC d'enquête & traçabilité"
  },
  {
    "id": 118,
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Quel est le risque d'utiliser le même pseudo partout ?",
    "choices": [
      "Empêcher le phishing",
      "Faciliter la corrélation d'identité entre services",
      "Chiffrer les messages",
      "Améliorer la sécurité"
    ],
    "answer": 1,
    "explanation": "Un pseudo unique réutilisé facilite le pivot et la corrélation entre plateformes.",
    "lesson": "Surface d'exposition & compartimentation"
  },
  {
    "id": 119,
    "domain": "GEOINT",
    "level": "Expert",
    "question": "Dans un cas réel, quelle combinaison est la plus robuste pour géolocaliser une image ?",
    "choices": [
      "Uniquement les commentaires en ligne",
      "Uniquement les EXIF",
      "Indices visuels + carte/satellite + recoupement temporel + confirmation indépendante",
      "Un seul outil automatique sans vérification"
    ],
    "answer": 2,
    "explanation": "La géolocalisation fiable repose sur la convergence de plusieurs preuves indépendantes.",
    "lesson": "Fiabiliser une géolocalisation : biais, IA et rapport"
  },
  {
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Quel est l'intérêt principal de Holehe lors d'une enquête sur une adresse e-mail ?",
    "choices": [
      "Se connecter au compte email de la cible",
      "Vérifier passivement sur quels services l'adresse est enregistrée via la récupération de compte",
      "Envoyer un message automatique à la cible",
      "Supprimer l'adresse des fuites de données"
    ],
    "answer": 1,
    "explanation": "Holehe interroge des mécanismes publics de récupération de compte pour indiquer si un email est inscrit, sans alerter la cible.",
    "id": 120,
    "lesson": "Adresses e-mail et numéros de téléphone"
  },
  {
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Que signifie le format E.164 pour un numéro de téléphone ?",
    "choices": [
      "Un format réservé aux numéros d'urgence",
      "Un protocole de chiffrement des appels",
      "Un format international avec indicatif pays (ex. +33...) sans le zéro initial",
      "Un identifiant Wi-Fi"
    ],
    "answer": 2,
    "explanation": "E.164 normalise les numéros au format international (+indicatif pays + numéro), ce qui facilite les recherches et l'identification du pays/opérateur.",
    "id": 121,
    "lesson": "Adresses e-mail et numéros de téléphone"
  },
  {
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Pourquoi faut-il tester plusieurs écritures d'un même numéro (espaces, points, +33) dans un moteur de recherche ?",
    "choices": [
      "Pour changer l'opérateur du numéro",
      "Pour géolocaliser le téléphone en temps réel",
      "Parce que Google ne comprend que les chiffres collés",
      "Parce que les numéros apparaissent sous des formats variés sur le web"
    ],
    "answer": 3,
    "explanation": "Les numéros sont publiés dans des formats différents (local, international, séparateurs) ; varier les formes augmente les chances de correspondance.",
    "id": 122,
    "lesson": "Adresses e-mail et numéros de téléphone"
  },
  {
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Que permet crt.sh dans une reconnaissance sur un domaine ?",
    "choices": [
      "Modifier les enregistrements DNS du domaine",
      "Découvrir des sous-domaines via les journaux publics de transparence des certificats",
      "Forcer le mot de passe d'un site web",
      "Bloquer le trafic réseau"
    ],
    "answer": 1,
    "explanation": "crt.sh consulte les Certificate Transparency Logs et révèle des sous-domaines pour lesquels des certificats TLS ont été émis.",
    "id": 123,
    "lesson": "Noms de domaine, DNS et infrastructure web"
  },
  {
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Que signifie un enregistrement DNS de type MX pour un domaine ?",
    "choices": [
      "Il contient le mot de passe administrateur",
      "Il indique les serveurs chargés de recevoir les emails du domaine",
      "Il donne la position GPS du serveur",
      "Il chiffre le trafic HTTPS"
    ],
    "answer": 1,
    "explanation": "L'enregistrement MX (Mail Exchanger) désigne les serveurs de messagerie responsables de la réception des emails pour le domaine.",
    "id": 124,
    "lesson": "Noms de domaine, DNS et infrastructure web"
  },
  {
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Quelle est la différence entre reconnaissance passive et active sur un domaine ?",
    "choices": [
      "La passive modifie les serveurs de la cible",
      "La passive est illégale, l'active est toujours autorisée",
      "La passive utilise des sources publiques sans toucher la cible ; l'active interagit directement avec ses systèmes",
      "Il n'y a aucune différence"
    ],
    "answer": 2,
    "explanation": "La reconnaissance passive s'appuie sur des données publiques existantes ; l'active (scan, brute force) contacte la cible et nécessite une autorisation.",
    "id": 125,
    "lesson": "Noms de domaine, DNS et infrastructure web"
  },
  {
    "domain": "OSINT",
    "level": "Avancé",
    "question": "À quoi sert un ASN (Autonomous System Number) en investigation réseau ?",
    "choices": [
      "Identifier l'organisation qui gère un bloc d'adresses IP",
      "Chiffrer une connexion VPN",
      "Récupérer le mot de passe d'un routeur",
      "Mesurer la vitesse d'un site web"
    ],
    "answer": 0,
    "explanation": "Un ASN identifie un système autonome (opérateur, hébergeur) qui annonce des plages IP via BGP ; cela aide à attribuer une IP à une organisation.",
    "id": 126,
    "lesson": "Adresses IP, réseaux et services exposés"
  },
  {
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Pourquoi une adresse IP ne permet-elle pas d'identifier directement une personne ?",
    "choices": [
      "Parce qu'elle contient uniquement un nom d'utilisateur",
      "Parce que les IP n'existent plus",
      "Parce qu'une IP change de pays toutes les minutes",
      "Elle pointe vers une infrastructure (FAI, VPN, CGNAT) et peut être partagée ou dynamique"
    ],
    "answer": 3,
    "explanation": "Une IP identifie un point réseau (FAI, hébergeur, VPN, relais) ; elle peut être mutualisée (CGNAT), dynamique ou masquée, donc pas une identité physique.",
    "id": 127,
    "lesson": "Adresses IP, réseaux et services exposés"
  },
  {
    "domain": "OSINT",
    "level": "Expert",
    "question": "Quelle est la bonne pratique avant d'analyser les métadonnées d'un fichier sensible ?",
    "choices": [
      "Travailler sur une copie en local avec un outil comme ExifTool, sans l'uploader sur un service tiers",
      "L'envoyer sur plusieurs sites en ligne pour comparer",
      "Supprimer le fichier original immédiatement",
      "Publier le fichier sur un forum pour demander de l'aide"
    ],
    "answer": 0,
    "explanation": "Analyser en local évite de divulguer une pièce d'enquête à un tiers ; on préserve aussi l'original comme preuve.",
    "id": 128,
    "lesson": "Vérification d'images et d'informations (IMINT)"
  },
  {
    "domain": "OSINT",
    "level": "Expert",
    "question": "Que permet l'analyse ELA (Error Level Analysis) sur une image ?",
    "choices": [
      "Chiffrer l'image contre le vol",
      "Connaître l'adresse exacte où la photo a été prise",
      "Identifier le propriétaire du téléphone",
      "Repérer des zones potentiellement retouchées en observant les différences de compression JPEG"
    ],
    "answer": 3,
    "explanation": "L'ELA met en évidence des écarts de niveau d'erreur/compression ; une zone modifiée peut ressortir, mais le résultat doit être interprété avec prudence.",
    "id": 129,
    "lesson": "Vérification d'images et d'informations (IMINT)"
  },
  {
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "En méthode de l'entonnoir, par quoi commence-t-on une géolocalisation ?",
    "choices": [
      "Par l'envoi d'un message à l'auteur de la photo",
      "Par l'analyse du numéro de série de l'appareil photo",
      "Par les indices macroscopiques (pays, langue, climat, sens de circulation) pour réduire la zone",
      "Par deviner la rue exacte au hasard"
    ],
    "answer": 2,
    "explanation": "L'entonnoir part du général (région/pays) puis resserre progressivement vers la rue et le point de vue exact grâce à des indices de plus en plus précis.",
    "id": 130,
    "lesson": "Méthode de l'entonnoir et Overpass Turbo"
  },
  {
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "À quoi sert SunCalc dans une enquête GEOINT ?",
    "choices": [
      "Télécharger des images satellites haute résolution",
      "Mesurer la vitesse du vent sur une photo",
      "Visualiser la position du soleil et la direction des ombres à une date/heure/lieu pour vérifier une scène",
      "Identifier le propriétaire d'un bâtiment"
    ],
    "answer": 2,
    "explanation": "SunCalc affiche l'azimut et la hauteur du soleil ; en comparant avec les ombres visibles, on peut estimer une heure ou valider une orientation.",
    "id": 131,
    "lesson": "Chronolocalisation par le soleil et les ombres"
  },
  {
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "Pourquoi faut-il croiser une chronolocalisation par ombres avec d'autres indices ?",
    "choices": [
      "Car l'heure estimée reste approximative (relief, verticalité, date incertaine) et doit être corroborée",
      "Parce que le soleil ne produit jamais d'ombre",
      "Parce que les ombres indiquent le nom de la ville",
      "Parce que SunCalc donne toujours l'adresse exacte"
    ],
    "answer": 0,
    "explanation": "L'estimation par ombres comporte des incertitudes (pente, hauteur d'objet, date supposée) ; elle ne vaut que recoupée avec d'autres preuves.",
    "id": 132,
    "lesson": "Chronolocalisation par le soleil et les ombres"
  },
  {
    "domain": "OPSEC",
    "level": "Débutant",
    "question": "Laquelle de ces actions dépasse le cadre légal de l'OSINT ?",
    "choices": [
      "Lire un registre d'entreprises officiel",
      "Utiliser un moteur de recherche",
      "Tenter de se connecter à un compte en devinant le mot de passe",
      "Consulter un site web public"
    ],
    "answer": 2,
    "explanation": "L'OSINT se limite aux sources publiques légalement accessibles ; tenter un accès non autorisé relève de l'intrusion.",
    "id": 133,
    "lesson": "Cadre légal, éthique et limites"
  },
  {
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Pourquoi utiliser un compte dédié (persona) pour une enquête OSINT ?",
    "choices": [
      "Pour éviter de lier l'enquête à son identité personnelle et limiter la contamination croisée",
      "Pour rendre l'enquête publique",
      "Pour gagner plus d'abonnés sur son compte personnel",
      "Pour contourner automatiquement toutes les lois"
    ],
    "answer": 0,
    "explanation": "Un persona dédié compartimente l'identité : il réduit le risque d'attribution, de corrélation et d'exposition personnelle.",
    "id": 134,
    "lesson": "Cloisonnement d'une enquête numérique"
  },
  {
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Quel est le risque d'interagir (like, follow, message) avec une cible pendant une enquête ?",
    "choices": [
      "Améliorer l'anonymat automatiquement",
      "Rendre le compte de la cible privé par magie",
      "Alerter la cible et laisser une trace attribuable à l'enquêteur",
      "Effacer les métadonnées de la cible"
    ],
    "answer": 2,
    "explanation": "Toute interaction active crée une notification/trace et peut révéler l'intérêt porté à la cible ; en enquête sensible, on privilégie l'observation passive.",
    "id": 135,
    "lesson": "Cloisonnement d'une enquête numérique"
  },
  {
    "id": 136,
    "domain": "OSINT",
    "level": "Débutant",
    "question": "Que désigne l'acronyme IMINT ?",
    "choices": [
      "Internet Monitoring Intelligence",
      "Internal Message Intelligence",
      "Identity Management Intelligence",
      "Imagery Intelligence"
    ],
    "answer": 3,
    "explanation": "IMINT = Imagery Intelligence : renseignement produit à partir d'images (photos, imagerie satellite, vidéos).",
    "lesson": "Vérification d'images et d'informations (IMINT)"
  },
  {
    "id": 137,
    "domain": "OSINT",
    "level": "Débutant",
    "question": "Quel service permet de vérifier si une adresse e-mail apparaît dans des fuites de données connues ?",
    "choices": [
      "Wayback Machine",
      "Have I Been Pwned",
      "WhatsMyName",
      "crt.sh"
    ],
    "answer": 1,
    "explanation": "Have I Been Pwned indique les services et types de données concernés par des violations de données, sans révéler les mots de passe.",
    "lesson": "Fuites de données et identifiants exposés"
  },
  {
    "id": 138,
    "domain": "OSINT",
    "level": "Débutant",
    "question": "À quoi sert principalement la Wayback Machine ?",
    "choices": [
      "Interroger les données cadastrales",
      "Scanner les ports ouverts d'un serveur",
      "Générer des mots de passe robustes",
      "Consulter d'anciennes versions archivées de pages web"
    ],
    "answer": 3,
    "explanation": "La Wayback Machine archive des pages web au fil du temps : on peut consulter une version antérieure d'un site, même si elle a été modifiée ou supprimée.",
    "lesson": "Réseaux sociaux, profils et graphes sociaux"
  },
  {
    "id": 139,
    "domain": "OSINT",
    "level": "Débutant",
    "question": "Un pseudo identique est trouvé sur deux plateformes. Quelle est la bonne pratique ?",
    "choices": [
      "Conclure immédiatement grâce à l'unicité du pseudo",
      "Contacter le compte pour demander son identité",
      "Recouper plusieurs indices indépendants avant de conclure qu'il s'agit de la même personne",
      "Publier le pseudo et attendre les réactions"
    ],
    "answer": 2,
    "explanation": "Un pseudo identique ne prouve rien : il faut corroborer avec des indices indépendants (liens externes, style, horaires, photos, réseau).",
    "lesson": "Méthode et pivot"
  },
  {
    "id": 140,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Sur Have I Been Pwned, quelles informations sont affichées pour une adresse exposée ?",
    "choices": [
      "L'adresse IP actuelle de l'utilisateur",
      "Les mots de passe en clair des utilisateurs",
      "Le numéro de carte bancaire",
      "Les services concernés et les types de données, sans les mots de passe"
    ],
    "answer": 3,
    "explanation": "HIBP indique les breaches et les catégories de données concernées (e-mails, mots de passe hachés, adresses…) sans exposer les secrets.",
    "lesson": "Fuites de données et identifiants exposés"
  },
  {
    "id": 141,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Pourquoi la réutilisation d'un mot de passe fuité est-elle particulièrement dangereuse ?",
    "choices": [
      "Les attaquants testent le même couple e-mail/mot de passe sur d'autres services (credential stuffing)",
      "Cela modifie les métadonnées EXIF des fichiers",
      "Cela supprime automatiquement la 2FA",
      "Cela ralentit uniquement la connexion au site d'origine"
    ],
    "answer": 0,
    "explanation": "Le credential stuffing consiste à rejouer des identifiants fuités sur de nombreux services : un mot de passe réutilisé expose donc tous les comptes concernés.",
    "lesson": "Fuites de données et identifiants exposés"
  },
  {
    "id": 142,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Lors de l'analyse d'un réseau social, que permet de construire un graphe social ?",
    "choices": [
      "Visualiser les liens entre comptes, les communautés et les comptes pivots",
      "Lire les mots de passe privés des comptes",
      "Chiffrer les messages des utilisateurs",
      "Contourner les réglages de confidentialité"
    ],
    "answer": 0,
    "explanation": "Le graphe relie comptes, interactions, tags et groupes : il fait apparaître les liens forts/faibles, les communautés et les points pivots.",
    "lesson": "Réseaux sociaux, profils et graphes sociaux"
  },
  {
    "id": 143,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Quel ensemble d'indices suggère le plus un compte inauthentique ?",
    "choices": [
      "Bio détaillée et liens externes cohérents",
      "Interactions avec des comptes locaux reconnus",
      "Publications variées et anciennes avec des photos originales",
      "Création récente, photos réutilisées et activité monothématique inhabituelle"
    ],
    "answer": 3,
    "explanation": "Un compte fabriqué combine souvent jeunesse, photos volées (recherche inversée), automatisation et absence de réseau diversifié.",
    "lesson": "Réseaux sociaux, profils et graphes sociaux"
  },
  {
    "id": 144,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Utiliser un identifiant trouvé dans une fuite de données pour se connecter au compte d'un tiers, c'est :",
    "choices": [
      "Une simple vérification sans conséquence",
      "Une atteinte illégale à un système d'information",
      "Une pratique OSINT recommandée si le site est public",
      "Autorisé si le compte appartient à une entreprise"
    ],
    "answer": 1,
    "explanation": "Même si l'identifiant est public ou issu d'une fuite, l'utiliser pour accéder à un compte sans autorisation est illégal.",
    "lesson": "Fuites de données et identifiants exposés"
  },
  {
    "id": 145,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Que fait l'opérateur de recherche « site: » dans une requête Google ?",
    "choices": [
      "Il exclut le domaine indiqué des résultats",
      "Il recherche uniquement dans les images",
      "Il remonte les versions archivées du site",
      "Il restreint les résultats à un domaine ou sous-domaine donné"
    ],
    "answer": 3,
    "explanation": "« site:exemple.com » limite les résultats au domaine indiqué ; « -site:exemple.com » l'exclut.",
    "lesson": "Noms de domaine, DNS et infrastructure web"
  },
  {
    "id": 146,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Que permet de vérifier l'outil Holehe ?",
    "choices": [
      "Si une adresse e-mail est inscrite sur des services, via leurs formulaires publics de récupération",
      "La géolocalisation en temps réel du propriétaire",
      "Le mot de passe exact associé à l'adresse e-mail",
      "Le contenu des messages envoyés"
    ],
    "answer": 0,
    "explanation": "Holehe teste l'inscription d'un e-mail sur de nombreux services en exploitant les mécanismes publics de mot de passe oublié/inscription.",
    "lesson": "Adresses e-mail et numéros de téléphone"
  },
  {
    "id": 147,
    "domain": "OSINT",
    "level": "Intermédiaire",
    "question": "Pour vérifier la santé financière et les dirigeants d'une entreprise française, quelle source est la plus pertinente ?",
    "choices": [
      "Pappers ou l'Annuaire des Entreprises (données officielles)",
      "Un commentaire anonyme sur un forum",
      "Une recherche d'image inversée",
      "Une capture d'écran de son site vitrine"
    ],
    "answer": 0,
    "explanation": "Pappers et l'Annuaire des Entreprises s'appuient sur les registres officiels (INPI/RNE) et donnent dirigeants, comptes déposés et événements.",
    "lesson": "Entreprises, marchés et sanctions : l'OSINT corporate"
  },
  {
    "id": 148,
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Quel est l'intérêt principal de Certificate Transparency (crt.sh) en OSINT ?",
    "choices": [
      "Télécharger les bases de mots de passe",
      "Lire les e-mails internes d'une organisation",
      "Géolocaliser les serveurs par satellite",
      "Découvrir des sous-domaines via les certificats TLS émis"
    ],
    "answer": 3,
    "explanation": "Chaque certificat émis est journalisé publiquement : la recherche par domaine révèle des sous-domaines parfois oubliés (dev, vpn, staging…).",
    "lesson": "Noms de domaine, DNS et infrastructure web"
  },
  {
    "id": 149,
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Que signifie ASN dans le contexte réseau ?",
    "choices": [
      "Address Server Name : nom d'un serveur web",
      "Advanced Security Node : pare-feu nouvelle génération",
      "Autonomous System Number : identifiant d'un réseau annoncé via BGP",
      "Anonymous Subscriber Number : identifiant d'abonné"
    ],
    "answer": 2,
    "explanation": "Un ASN identifie un système autonome (FAI, hébergeur, grande entreprise) qui annonce des blocs d'adresses IP via BGP.",
    "lesson": "Adresses IP, réseaux et services exposés"
  },
  {
    "id": 150,
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Quel type d'enregistrement DNS indique les serveurs qui reçoivent les e-mails d'un domaine ?",
    "choices": [
      "TXT",
      "NS",
      "AAAA",
      "MX"
    ],
    "answer": 3,
    "explanation": "Les enregistrements MX (Mail eXchange) pointent vers les serveurs de messagerie du domaine.",
    "lesson": "Noms de domaine, DNS et infrastructure web"
  },
  {
    "id": 151,
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Que peut-on trouver dans les comptes annuels déposés d'une entreprise ?",
    "choices": [
      "Les conversations internes",
      "Les mots de passe des dirigeants",
      "La liste des clients confidentiels",
      "Chiffre d'affaires, résultat, effectifs et participations"
    ],
    "answer": 3,
    "explanation": "Les comptes annuels publics donnent une vision financière (CA, résultat, effectifs, filiales) précieuse pour l'OSINT corporate.",
    "lesson": "Entreprises, marchés et sanctions : l'OSINT corporate"
  },
  {
    "id": 152,
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Quel est le rôle de urlscan.io ?",
    "choices": [
      "Remplacer un VPN",
      "Héberger anonymement des sites web",
      "Scanner la surface Wi-Fi d'un quartier",
      "Analyser une URL et enregistrer capture, requêtes et redirections dans un environnement isolé"
    ],
    "answer": 3,
    "explanation": "urlscan.io visite une page à la demande et fournit capture, DOM, requêtes réseau et redirections : utile pour analyser un lien suspect sans l'ouvrir soi-même.",
    "lesson": "Réseaux sociaux, profils et graphes sociaux"
  },
  {
    "id": 153,
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Pourquoi les données ADS-B et AIS sont-elles qualifiées de « déclaratives » ?",
    "choices": [
      "Elles sont générées automatiquement par l'ONU",
      "Elles sont émises par l'appareil ou le navire lui-même et peuvent être coupées, erronées ou usurpées",
      "Elles ne sont visibles que par les douanes",
      "Elles sont fournies par un satellite militaire infaillible"
    ],
    "answer": 1,
    "explanation": "ADS-B et AIS reposent sur des émetteurs embarqués : les données peuvent être interrompues, falsifiées ou incomplètes, d'où la nécessité de croiser.",
    "lesson": "Sources temps réel : transports et blockchain"
  },
  {
    "id": 154,
    "domain": "OSINT",
    "level": "Avancé",
    "question": "Pour attribuer une adresse blockchain à une personne, quel élément est indispensable ?",
    "choices": [
      "L'ancienneté de la blockchain",
      "Le solde exact de l'adresse",
      "Le nombre de transactions uniquement",
      "Un point de contact externe indépendant (KYC d'exchange, IP, annonce publique) corroboré"
    ],
    "answer": 3,
    "explanation": "La blockchain est pseudonyme : il faut une donnée externe reliant l'adresse à une identité, puis des preuves convergentes pour l'attribution.",
    "lesson": "Sources temps réel : transports et blockchain"
  },
  {
    "id": 155,
    "domain": "OSINT",
    "level": "Expert",
    "question": "Une IA générative te cite un rapport et un chiffre précis. Que fais-tu ?",
    "choices": [
      "Tu vérifies la source et le chiffre avant toute utilisation",
      "Tu demandes à l'IA de confirmer son propre chiffre",
      "Tu le cites tel quel avec la référence fournie",
      "Tu publies le chiffre comme source primaire"
    ],
    "answer": 0,
    "explanation": "Les modèles de langage peuvent halluciner des références et des chiffres : chaque affirmation factuelle doit être vérifiée à la source.",
    "lesson": "IA générative et OSINT : opportunités et pièges"
  },
  {
    "id": 156,
    "domain": "OSINT",
    "level": "Expert",
    "question": "Face à une vidéo potentiellement truquée par IA, quelle démarche est la plus rigoureuse ?",
    "choices": [
      "Se fier au score d'un détecteur automatique unique",
      "Demander l'avis d'un chatbot et conclure",
      "Télécharger la vidéo et la republier",
      "Chercher la première occurrence publique, analyser les incohérences et recouper les sources"
    ],
    "answer": 3,
    "explanation": "Aucun détecteur n'est fiable à 100 % : l'enquête sur l'origine (première apparition), le contexte et les incohérences physiques reste la méthode de référence.",
    "lesson": "IA générative et OSINT : opportunités et pièges"
  },
  {
    "id": 157,
    "domain": "OSINT",
    "level": "Expert",
    "question": "Que signifie une attribution « avec confiance moyenne » ?",
    "choices": [
      "L'attribution désigne forcément un État",
      "La conclusion est certaine à 100 %",
      "L'analyse n'a aucune valeur et doit être jetée",
      "Plusieurs indices convergent mais il manque une preuve décisive ou une corroboration indépendante"
    ],
    "answer": 3,
    "explanation": "Le niveau de confiance doit refléter la qualité des preuves : confiance moyenne = faisceau d'indices solides sans preuve définitive.",
    "lesson": "Analyse et validation"
  },
  {
    "id": 158,
    "domain": "OSINT",
    "level": "Expert",
    "question": "Quel est le risque principal de coller des données personnelles dans un chatbot public ?",
    "choices": [
      "Rien, un chatbot public est un environnement confidentiel",
      "Le chatbot supprime immédiatement sa base de données",
      "Les données deviennent automatiquement chiffrées de bout en bout",
      "Les données quittent ton contrôle et peuvent être conservées ou traitées par le service"
    ],
    "answer": 3,
    "explanation": "Les services d'IA grand public ne garantissent généralement pas la confidentialité des données saisies : on n'y colle ni données personnelles, ni éléments d'enquête sensibles.",
    "lesson": "Fuites de données et identifiants exposés"
  },
  {
    "id": 159,
    "domain": "OSINT",
    "level": "Expert",
    "question": "Une recherche dans OpenSanctions renvoie une correspondance de nom avec une personne sanctionnée. Que conclus-tu ?",
    "choices": [
      "Une alerte à confirmer par des identifiants supplémentaires (date de naissance, nationalité, fonction)",
      "Il faut immédiatement publier l'information",
      "La base est inutile",
      "La personne est sanctionnée avec certitude"
    ],
    "answer": 0,
    "explanation": "Les homonymes sont fréquents : une correspondance de nom est un signal à confirmer par des identifiants indépendants avant toute conclusion.",
    "lesson": "Fuites de données et identifiants exposés"
  },
  {
    "id": 160,
    "domain": "OSINT",
    "level": "Expert",
    "question": "Quel est l'intérêt de consulter l'historique des modifications d'OpenStreetMap ou les archives du web ?",
    "choices": [
      "Ils remplacent une recherche inversée",
      "Ils permettent de dater et suivre l'évolution d'une information ou d'un lieu",
      "Ils cachent les données personnelles des utilisateurs",
      "Ils garantissent que l'information est vraie"
    ],
    "answer": 1,
    "explanation": "Historique OSM et archives montrent ce qui existait à une date donnée et quand un objet a changé : un outil précieux de datation et de contextualisation.",
    "lesson": "Bases de l'OSINT"
  },
  {
    "id": 161,
    "domain": "GEOINT",
    "level": "Débutant",
    "question": "Quel système de référence géodésique est utilisé par le GPS et la plupart des cartes web ?",
    "choices": [
      "Paris 1900",
      "ED50",
      "WGS84",
      "NAD27"
    ],
    "answer": 2,
    "explanation": "WGS84 (World Geodetic System 1984) est le système mondial de référence utilisé par le GPS et les cartes web.",
    "lesson": "Coordonnées, géocodage et systèmes de référence"
  },
  {
    "id": 162,
    "domain": "GEOINT",
    "level": "Débutant",
    "question": "À combien de degrés décimaux correspond 48°30'00\"N ?",
    "choices": [
      "48,5",
      "48,5° N uniquement si l'on est à l'équateur",
      "48,180",
      "48,30"
    ],
    "answer": 0,
    "explanation": "30 minutes = 30/60 degré = 0,5 degré, donc 48°30' = 48,5°.",
    "lesson": "Coordonnées, géocodage et systèmes de référence"
  },
  {
    "id": 163,
    "domain": "GEOINT",
    "level": "Débutant",
    "question": "Quel outil permet de comparer des vues au niveau de la rue à différentes dates pour un même lieu ?",
    "choices": [
      "SunCalc",
      "crt.sh",
      "Have I Been Pwned",
      "L'historique de Street View (Google Maps)"
    ],
    "answer": 3,
    "explanation": "Street View propose souvent plusieurs millésimes de prises de vue pour un même point, consultables via l'horloge de l'interface.",
    "lesson": "Vues au sol, panoramas et cartographie collaborative"
  },
  {
    "id": 164,
    "domain": "GEOINT",
    "level": "Débutant",
    "question": "Quelle base cartographique collaborative est riche en tags et interrogeable finement via Overpass Turbo ?",
    "choices": [
      "Shodan",
      "OpenStreetMap",
      "Wayback Machine",
      "Epieos"
    ],
    "answer": 1,
    "explanation": "OpenStreetMap est une base de données géographiques ouverte, aux tags détaillés, interrogeable par l'API Overpass (Overpass Turbo).",
    "lesson": "Méthode de l'entonnoir et Overpass Turbo"
  },
  {
    "id": 165,
    "domain": "GEOINT",
    "level": "Débutant",
    "question": "Une image satellite est annoncée à « 10 m de résolution ». Qu'est-ce que cela signifie ?",
    "choices": [
      "L'image a été prise à 10 mètres d'altitude",
      "On peut lire une plaque d'immatriculation",
      "Un pixel représente environ 10 mètres au sol, ce qui limite le niveau de détail visible",
      "L'image couvre au total 10 mètres carrés"
    ],
    "answer": 2,
    "explanation": "La résolution spatiale est la taille au sol couverte par un pixel : à 10 m, on distingue bâtiments et champs, pas les détails fins.",
    "lesson": "Imagerie satellite et sources gratuites"
  },
  {
    "id": 166,
    "domain": "GEOINT",
    "level": "Débutant",
    "question": "Quel élément permet souvent d'estimer l'heure solaire d'une photo de plein air ?",
    "choices": [
      "Le nombre d'arbres visibles",
      "La compression JPEG",
      "La direction et la longueur des ombres",
      "La marque de l'appareil photo"
    ],
    "answer": 2,
    "explanation": "La longueur et l'orientation des ombres dépendent de la hauteur du soleil : combinées à la latitude et à la date, elles aident à estimer l'heure solaire.",
    "lesson": "Chronolocalisation par le soleil et les ombres"
  },
  {
    "id": 167,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "Quelle est la caractéristique principale de Sentinel-2 ?",
    "choices": [
      "Photographies aériennes historiques du XXe siècle",
      "Imagerie optique gratuite à environ 10 m de résolution, revisite fréquente",
      "Cartographie cadastrale mondiale",
      "Imagerie radar à 1 m réservée aux militaires"
    ],
    "answer": 1,
    "explanation": "Sentinel-2 fournit des images optiques multispectrales gratuites (10 à 60 m) avec une revisite d'environ 5 jours.",
    "lesson": "Imagerie satellite et sources gratuites"
  },
  {
    "id": 168,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "Quel avantage principal offre Sentinel-1 par rapport aux images optiques ?",
    "choices": [
      "Il cartographie les noms de rues",
      "Il mesure la qualité de l'air",
      "Il fournit des images en couleur vraie à 1 m",
      "C'est un radar (SAR) qui observe de nuit et à travers les nuages"
    ],
    "answer": 3,
    "explanation": "Sentinel-1 embarque un radar à synthèse d'ouverture (SAR) : il est insensible aux nuages et opère de jour comme de nuit.",
    "lesson": "Fiabiliser une géolocalisation : biais, IA et rapport"
  },
  {
    "id": 169,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "Pourquoi comparer des images satellite de saisons différentes ?",
    "choices": [
      "Pour augmenter la résolution de l'image",
      "Pour supprimer les ombres automatiquement",
      "Parce que les images d'été sont toujours fausses",
      "Pour distinguer les variations saisonnières normales des changements réels du site"
    ],
    "answer": 3,
    "explanation": "Végétation, neige, cultures et ombres varient au fil des saisons : la comparaison multi-saison évite de prendre une variation normale pour un changement.",
    "lesson": "Imagerie satellite et sources gratuites"
  },
  {
    "id": 170,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "Quelle plateforme agrège des images de rue contributives et horodatées ?",
    "choices": [
      "crt.sh",
      "VirusTotal",
      "Mapillary (ou KartaView)",
      "Pappers"
    ],
    "answer": 2,
    "explanation": "Mapillary et KartaView sont des plateformes d'imagerie de rue collaborative, avec date, trace GPS et direction de vue.",
    "lesson": "Vues au sol, panoramas et cartographie collaborative"
  },
  {
    "id": 171,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "À quoi sert Overpass Turbo ?",
    "choices": [
      "Interroger les données OpenStreetMap par zone et par attribut",
      "Analyser les en-têtes d'e-mails",
      "Calculer des empreintes de fichiers",
      "Compresser des images satellite"
    ],
    "answer": 0,
    "explanation": "Overpass Turbo est une interface web pour l'API Overpass : on y interroge OpenStreetMap par type d'objet, attribut et emprise géographique.",
    "lesson": "Méthode de l'entonnoir et Overpass Turbo"
  },
  {
    "id": 172,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "Quels éléments faut-il noter avant d'interpréter une image satellite ?",
    "choices": [
      "Uniquement le nom du fournisseur",
      "La date, l'heure, la météo, l'angle de prise de vue et la résolution",
      "La couleur du logo de la plateforme",
      "Le nombre de likes sur la publication"
    ],
    "answer": 1,
    "explanation": "Une image satellite s'interprète toujours avec ses conditions d'acquisition : date, heure solaire, couverture nuageuse, angle et résolution.",
    "lesson": "Imagerie satellite et sources gratuites"
  },
  {
    "id": 173,
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "Quelle technologie d'imagerie utilise les micro-ondes et fonctionne de nuit comme à travers les nuages ?",
    "choices": [
      "La photogrammétrie par drone de loisir",
      "Le radar à synthèse d'ouverture (SAR)",
      "L'imagerie optique en lumière visible",
      "La photographie infrarouge grand public"
    ],
    "answer": 1,
    "explanation": "Le SAR émet ses propres ondes radar : il image la surface indépendamment de la lumière du soleil et de la couverture nuageuse.",
    "lesson": "Imagerie satellite et sources gratuites"
  },
  {
    "id": 174,
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "Que peut-on estimer à partir de l'ombre portée d'un bâtiment sur une image aérienne ?",
    "choices": [
      "La date exacte de sa construction",
      "Une partie de sa hauteur et des informations sur l'heure solaire de la prise de vue",
      "La couleur exacte de sa façade",
      "Le nombre de personnes à l'intérieur"
    ],
    "answer": 1,
    "explanation": "Comparée à des bâtiments voisins et à la géométrie solaire, l'ombre portée donne une estimation de hauteur et d'heure solaire, avec une marge d'incertitude.",
    "lesson": "Chronolocalisation par le soleil et les ombres"
  },
  {
    "id": 175,
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "Quel faisceau d'indices évoque le plus une plateforme logistique ?",
    "choices": [
      "Grande emprise, nombreux quais de chargement, cour pour poids lourds et bon accès routier/ferroviaire",
      "Des panneaux solaires sur un pavillon résidentiel",
      "Une cour d'école et un gymnase",
      "Une seule porte piétonne et un petit parking"
    ],
    "answer": 0,
    "explanation": "La combinaison quais de chargement + vaste cour bitumée + accès poids lourds + proximité d'axes routiers ou ferrés est typique de la logistique.",
    "lesson": "Analyser bâtiments, routes et infrastructures"
  },
  {
    "id": 176,
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "Quel est l'usage principal de NASA FIRMS ?",
    "choices": [
      "Lire les plaques d'immatriculation",
      "Détecter les feux actifs (anomalies thermiques) quasi quotidiennement à l'échelle mondiale",
      "Cartographier les réseaux sociaux",
      "Mesurer la profondeur des océans"
    ],
    "answer": 1,
    "explanation": "FIRMS diffuse quasi en temps réel les données de capteurs thermiques (MODIS, VIIRS) signalant les foyers d'incendie actifs.",
    "lesson": "Imagerie satellite et sources gratuites"
  },
  {
    "id": 177,
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "Pourquoi une image satellite seule ne permet-elle pas d'affirmer l'usage d'un bâtiment ?",
    "choices": [
      "Parce que l'usage est classé secret dans tous les pays",
      "Elle montre une forme et un contexte, pas la fonction : il faut croiser avec d'autres sources",
      "Parce qu'on ne voit jamais les bâtiments",
      "Parce que les images satellite sont toujours fausses"
    ],
    "answer": 1,
    "explanation": "L'image donne des indices d'usage probable ; la confirmation vient de sources complémentaires (permis, presse, vues au sol, documents publics).",
    "lesson": "Imagerie satellite et sources gratuites"
  },
  {
    "id": 178,
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "Quelle source confirme le mieux la fonction et les dates d'un chantier visible sur une image satellite ?",
    "choices": [
      "Les permis de construire, marchés publics et articles de presse locale",
      "Le nombre de vues de la publication",
      "Les commentaires de la publication",
      "La couleur de la toiture sur l'image"
    ],
    "answer": 0,
    "explanation": "Les documents publics (permis, marchés, presse) donnent l'intention et les dates, à confronter à l'observation visuelle.",
    "lesson": "Imagerie satellite et sources gratuites"
  },
  {
    "id": 179,
    "domain": "GEOINT",
    "level": "Expert",
    "question": "Qu'appelle-t-on biais de confirmation en géolocalisation ?",
    "choices": [
      "Utiliser une image satellite payante",
      "Ne retenir que les détails qui confirment l'hypothèse initiale et ignorer ceux qui la contredisent",
      "Vérifier plusieurs sources indépendantes",
      "Chiffrer ses notes d'enquête"
    ],
    "answer": 1,
    "explanation": "Le biais de confirmation pousse à forcer la correspondance d'un lieu candidat : on le combat par des hypothèses rivales et la recherche active de contradictions.",
    "lesson": "Fiabiliser une géolocalisation : biais, IA et rapport"
  },
  {
    "id": 180,
    "domain": "GEOINT",
    "level": "Expert",
    "question": "Une image publiée sur un réseau social ne contient plus de données EXIF. Que peux-tu en conclure ?",
    "choices": [
      "Qu'elle a été générée par IA",
      "Qu'elle est obligatoirement truquée",
      "Rien sur son authenticité : les plateformes suppriment généralement les métadonnées",
      "Qu'elle a été prise par un photographe professionnel"
    ],
    "answer": 2,
    "explanation": "La suppression des EXIF est une pratique standard des réseaux sociaux : leur absence n'est ni une preuve de falsification ni une preuve d'authenticité.",
    "lesson": "Analyser bâtiments, routes et infrastructures"
  },
  {
    "id": 181,
    "domain": "GEOINT",
    "level": "Expert",
    "question": "Face à une vidéo virale dont tu doutes de la date et du lieu, quelle est la première étape ?",
    "choices": [
      "La télécharger et l'analyser avec un seul détecteur",
      "La partager pour demander l'avis des internautes",
      "Rechercher la première occurrence publique et découper la vidéo en images clés",
      "Conclure immédiatement qu'elle est truquée"
    ],
    "answer": 2,
    "explanation": "Avant toute analyse technique, on cherche l'origine et la première apparition publique, puis on découpe la vidéo pour vérifier les détails et le contexte.",
    "lesson": "Fiabiliser une géolocalisation : biais, IA et rapport"
  },
  {
    "id": 182,
    "domain": "GEOINT",
    "level": "Expert",
    "question": "Que doit toujours contenir une conclusion de géolocalisation professionnelle ?",
    "choices": [
      "La position, la précision estimée, les indices décisifs et les hypothèses écartées",
      "Uniquement les coordonnées à six décimales",
      "Une affirmation sans mention d'incertitude",
      "Le nom du compte qui a diffusé l'image"
    ],
    "answer": 0,
    "explanation": "Une conclusion défendable explicite la position, son incertitude, les preuves avec leurs sources et les hypothèses alternatives écartées.",
    "lesson": "Fiabiliser une géolocalisation : biais, IA et rapport"
  },
  {
    "id": 183,
    "domain": "GEOINT",
    "level": "Expert",
    "question": "Que signifie « géolocalisation probable à 85 % » ?",
    "choices": [
      "La photo a été prise à 85 km du lieu indiqué",
      "Le lieu retenu est le plus vraisemblable, mais une hypothèse rivale ou une incertitude subsiste",
      "Le lieu est certain et vérifié à 100 %",
      "Il y a 15 % de chances que la photo soit authentique"
    ],
    "answer": 1,
    "explanation": "Le pourcentage exprime un niveau de confiance subjectif et argumenté : il reste une part d'incertitude et l'hypothèse alternative n'est pas totalement exclue.",
    "lesson": "Fiabiliser une géolocalisation : biais, IA et rapport"
  },
  {
    "id": 184,
    "domain": "GEOINT",
    "level": "Expert",
    "question": "Pourquoi faut-il éviter de publier la localisation précise d'une infrastructure critique ?",
    "choices": [
      "Parce que cela dégrade la résolution des images",
      "Parce que c'est interdit de consulter une carte",
      "Cela peut exposer des vulnérabilités et faciliter des actes malveillants",
      "Parce que les coordonnées sont toujours fausses"
    ],
    "answer": 2,
    "explanation": "L'éthique de l'analyste impose de ne pas diffuser d'informations qui augmenteraient un risque physique ou de sécurité, même si elles sont visibles publiquement.",
    "lesson": "Fiabiliser une géolocalisation : biais, IA et rapport"
  },
  {
    "id": 185,
    "domain": "OPSEC",
    "level": "Débutant",
    "question": "Quelle est la bonne pratique pour ses mots de passe ?",
    "choices": [
      "Le prénom suivi de l'année de naissance",
      "Un gestionnaire de mots de passe avec un mot de passe long, unique et aléatoire par service",
      "Le même mot de passe solide partout",
      "Un carnet papier conservé à côté de l'ordinateur"
    ],
    "answer": 1,
    "explanation": "Seul un gestionnaire permet de générer et retenir des mots de passe uniques et aléatoires pour chaque service.",
    "lesson": "Mots de passe, passkeys et authentification à deux facteurs"
  },
  {
    "id": 186,
    "domain": "OPSEC",
    "level": "Débutant",
    "question": "Pourquoi le mot de passe de la messagerie principale est-il particulièrement critique ?",
    "choices": [
      "Il est visible par tous les sites web",
      "Il permet généralement de réinitialiser les mots de passe de tous les autres comptes",
      "Il sert uniquement à se connecter au Wi-Fi",
      "Il n'est jamais chiffré"
    ],
    "answer": 1,
    "explanation": "La boîte e-mail reçoit les liens de réinitialisation : sa compromission ouvre la porte à tous les autres services.",
    "lesson": "Mots de passe, passkeys et authentification à deux facteurs"
  },
  {
    "id": 187,
    "domain": "OPSEC",
    "level": "Débutant",
    "question": "Quelle méthode de 2FA est la plus résistante au phishing ?",
    "choices": [
      "Un code envoyé par SMS",
      "Une question secrète",
      "Un code envoyé par e-mail",
      "Une clé matérielle FIDO2 ou une passkey"
    ],
    "answer": 3,
    "explanation": "Les clés FIDO2/passkeys sont liées au domaine : un faux site ne peut pas les exploiter, contrairement aux codes SMS/TOTP qui peuvent être relayés.",
    "lesson": "Mots de passe, passkeys et authentification à deux facteurs"
  },
  {
    "id": 188,
    "domain": "OPSEC",
    "level": "Débutant",
    "question": "Le « service informatique » t'appelle et te demande ton code à 6 chiffres. Que fais-tu ?",
    "choices": [
      "Tu envoies le code par SMS",
      "Tu donnes le code pour confirmer ton identité",
      "Tu lui donnes ton mot de passe pour accélérer",
      "Tu refuses, tu raccroches et tu vérifies par un canal officiel connu"
    ],
    "answer": 3,
    "explanation": "Aucun service légitime ne demande un code 2FA ou un mot de passe : c'est un schéma classique de phishing.",
    "lesson": "Mots de passe, passkeys et authentification à deux facteurs"
  },
  {
    "id": 189,
    "domain": "OPSEC",
    "level": "Débutant",
    "question": "Que protège réellement la navigation privée ?",
    "choices": [
      "L'anonymat complet en ligne",
      "Tes messages contre l'interception",
      "L'historique et les cookies sur ton appareil vis-à-vis des autres utilisateurs de la machine",
      "Ton adresse IP vis-à-vis des sites web"
    ],
    "answer": 2,
    "explanation": "La navigation privée efface les traces locales en fin de session, mais les sites et le fournisseur d'accès voient toujours ta navigation.",
    "lesson": "Navigateur, cookies et empreinte numérique"
  },
  {
    "id": 190,
    "domain": "OPSEC",
    "level": "Débutant",
    "question": "Qu'appelle-t-on empreinte numérique du navigateur (fingerprinting) ?",
    "choices": [
      "Le mot de passe enregistré dans le navigateur",
      "L'identification d'un utilisateur par la combinaison de caractéristiques techniques du navigateur et de l'appareil",
      "L'historique des téléchargements",
      "Le nom du profil utilisateur Windows"
    ],
    "answer": 1,
    "explanation": "Fuseau horaire, polices, taille d'écran, version du navigateur, GPU… forment une combinaison souvent unique qui permet de suivre un utilisateur sans cookie.",
    "lesson": "Navigateur, cookies et empreinte numérique"
  },
  {
    "id": 191,
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Que signifie E2EE ?",
    "choices": [
      "Authentification à deux facteurs",
      "Erreur de connexion temporaire",
      "Exposition externe volontaire",
      "Chiffrement de bout en bout"
    ],
    "answer": 3,
    "explanation": "End-to-End Encryption : seuls l'émetteur et le destinataire peuvent déchiffrer le contenu.",
    "lesson": "Communications chiffrées et métadonnées"
  },
  {
    "id": 192,
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Que protège HTTPS, et que ne protège-t-il pas ?",
    "choices": [
      "Il chiffre le transport jusqu'au site, mais le site peut lire le contenu",
      "Il protège contre les métadonnées",
      "Il garantit l'anonymat",
      "Il chiffre le contenu pour que le site lui-même ne puisse pas le lire"
    ],
    "answer": 0,
    "explanation": "HTTPS protège les données en transit contre l'interception, mais le serveur destination déchiffre le contenu pour le traiter.",
    "lesson": "Communications chiffrées et métadonnées"
  },
  {
    "id": 193,
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Même quand le contenu d'un message est chiffré de bout en bout, que peuvent révéler les métadonnées ?",
    "choices": [
      "Le texte exact des messages",
      "Les mots de passe des comptes",
      "Qui communique avec qui, quand, combien de fois et parfois d'où",
      "Le contenu des pièces jointes"
    ],
    "answer": 2,
    "explanation": "Les métadonnées (horaires, interlocuteurs, fréquence, adresse réseau) peuvent être très révélatrices même sans accès au contenu.",
    "lesson": "Communications chiffrées et métadonnées"
  },
  {
    "id": 194,
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Quel est l'intérêt d'utiliser un alias e-mail par service ?",
    "choices": [
      "Rendre sa vraie adresse publique",
      "Limiter le lien entre les services et identifier la source d'une fuite",
      "Recevoir plus de publicités",
      "Éviter d'avoir besoin d'un mot de passe"
    ],
    "answer": 1,
    "explanation": "Chaque service reçoit une adresse unique qui relaie vers ta boîte : en cas de fuite, tu identifies le service fautif et désactives l'alias.",
    "lesson": "Communications chiffrées et métadonnées"
  },
  {
    "id": 195,
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Quelle est la règle 3-2-1 pour les sauvegardes ?",
    "choices": [
      "3 antivirus, 2 pare-feu, 1 VPN",
      "3 mots de passe, 2 téléphones, 1 ordinateur",
      "3 copies, sur 2 supports différents, dont 1 hors site ou hors ligne",
      "3 sauvegardes cloud, 2 disques, 1 antivirus"
    ],
    "answer": 2,
    "explanation": "La règle 3-2-1 protège contre les pannes, les erreurs et les rançongiciels : plusieurs copies, plusieurs supports, une copie externalisée ou hors ligne.",
    "lesson": "Sécuriser ses appareils et ses sauvegardes"
  },
  {
    "id": 196,
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Pourquoi une synchronisation cloud n'est-elle pas une sauvegarde fiable à elle seule ?",
    "choices": [
      "La synchronisation supprime les mots de passe",
      "Les fichiers cloud sont toujours publics",
      "Le cloud ne stocke jamais les fichiers",
      "Une suppression ou un chiffrement malveillant se propage rapidement aux copies synchronisées"
    ],
    "answer": 3,
    "explanation": "La synchro réplique l'état courant : si un fichier est chiffré par un rançongiciel ou supprimé par erreur, la copie cloud peut être touchée aussi. D'où la copie hors ligne.",
    "lesson": "Sécuriser ses appareils et ses sauvegardes"
  },
  {
    "id": 197,
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "question": "Que faut-il faire avant d'envoyer une photo ou un document à un tiers ?",
    "choices": [
      "Le convertir en plusieurs fois",
      "Vérifier et nettoyer les métadonnées (EXIF, commentaires, modifications suivies) et le nom du fichier",
      "Augmenter la taille du fichier",
      "Le publier d'abord sur un réseau public pour vérifier"
    ],
    "answer": 1,
    "explanation": "Métadonnées EXIF, commentaires Office, modifications suivies et noms de fichiers peuvent révéler des informations sensibles.",
    "lesson": "Communications chiffrées et métadonnées"
  },
  {
    "id": 198,
    "domain": "OPSEC",
    "level": "Avancé",
    "question": "Le chiffrement de bout en bout garantit-il la confidentialité des métadonnées ?",
    "choices": [
      "Non : les métadonnées peuvent rester visibles ou exploitables selon le service",
      "Oui, mais uniquement pour les e-mails",
      "Oui, absolument tout est chiffré",
      "Cela n'a aucun rapport"
    ],
    "answer": 0,
    "explanation": "L'E2EE protège le contenu, pas nécessairement les métadonnées (interlocuteurs, horaires, fréquence), qui dépendent de l'architecture du service.",
    "lesson": "Communications chiffrées et métadonnées"
  },
  {
    "id": 199,
    "domain": "OPSEC",
    "level": "Avancé",
    "question": "À quoi servent Cryptomator ou VeraCrypt ?",
    "choices": [
      "À scanner les ports d'un réseau",
      "À créer des espaces ou conteneurs chiffrés pour protéger des fichiers au repos",
      "À gérer les mises à jour de Windows",
      "À envoyer des SMS chiffrés"
    ],
    "answer": 1,
    "explanation": "Ces outils chiffrent des fichiers ou des volumes : utiles pour des sauvegardes ou des documents sensibles stockés sur disque ou dans le cloud.",
    "lesson": "Sécuriser ses appareils et ses sauvegardes"
  },
  {
    "id": 200,
    "domain": "OPSEC",
    "level": "Avancé",
    "question": "Un appel téléphonique succède immédiatement à un e-mail suspect pour « confirmer la demande ». Que signifie cette combinaison ?",
    "choices": [
      "Une preuve que la demande est authentique",
      "Une procédure normale de sécurité",
      "Un bug de messagerie",
      "Une attaque multi-canal qui tente d'ajouter de la crédibilité par la cohérence apparente"
    ],
    "answer": 3,
    "explanation": "Les attaquants utilisent plusieurs canaux (e-mail + appel + SMS) pour paraître crédibles : la cohérence entre canaux n'est pas une preuve d'authenticité.",
    "lesson": "Ingénierie sociale, phishing et deepfakes"
  },
  {
    "id": 201,
    "domain": "OPSEC",
    "level": "Avancé",
    "question": "Combien de temps d'audio public faut-il environ pour cloner une voix de façon convaincante avec les outils actuels ?",
    "choices": [
      "Impossible sans studio professionnel",
      "Plusieurs années d'enregistrements",
      "Quelques secondes à quelques minutes",
      "Une seule image suffit"
    ],
    "answer": 2,
    "explanation": "Quelques secondes d'audio de qualité suffisent souvent à produire un clone vocal crédible, surtout dans un contexte familier.",
    "lesson": "Ingénierie sociale, phishing et deepfakes"
  },
  {
    "id": 202,
    "domain": "OPSEC",
    "level": "Avancé",
    "question": "Un e-mail demande de changer en urgence les coordonnées bancaires d'un fournisseur. Quelle est la bonne réponse ?",
    "choices": [
      "Transférer l'e-mail à toute l'équipe pour avis",
      "Ne rien changer sans double validation sur un canal indépendant déjà connu (numéro officiel)",
      "Valider immédiatement vu l'urgence",
      "Répondre à l'e-mail pour confirmer"
    ],
    "answer": 1,
    "explanation": "C'est le schéma classique de la fraude au président/fournisseur : toute modification de coordonnées doit être vérifiée par un canal indépendant et validée par deux personnes.",
    "lesson": "Communications chiffrées et métadonnées"
  },
  {
    "id": 203,
    "domain": "OPSEC",
    "level": "Avancé",
    "question": "Pourquoi les VPN gratuits sont-ils risqués ?",
    "choices": [
      "Ils suppriment les mots de passe",
      "Ils rendent l'adresse IP publique",
      "Leur modèle économique repose souvent sur la collecte ou la revente des données, avec un opérateur opaque",
      "Ils sont toujours plus lents car ils chiffrent deux fois"
    ],
    "answer": 2,
    "explanation": "Un service VPN voit tout ton trafic : s'il est gratuit et sans transparence, tu ne sais pas ce qu'il en fait.",
    "lesson": "Navigateur, cookies et empreinte numérique"
  },
  {
    "id": 204,
    "domain": "OPSEC",
    "level": "Expert",
    "question": "En cas de doxxing, quelle est la première priorité ?",
    "choices": [
      "Supprimer toutes les preuves avant capture",
      "Changer de pays immédiatement",
      "Répondre publiquement aux attaquants",
      "La sécurité immédiate des personnes, la preservation des preuves, puis les demandes de retrait et l'action juridique"
    ],
    "answer": 3,
    "explanation": "On protège d'abord les personnes, on archive les preuves de manière probante, puis on active les procédures de retrait et les recours juridiques.",
    "lesson": "Cadre légal, éthique et limites"
  },
  {
    "id": 205,
    "domain": "OPSEC",
    "level": "Expert",
    "question": "Pour un voyage sensible à l'étranger, quelle stratégie de données est recommandée ?",
    "choices": [
      "Synchroniser tous ses secrets dans le cloud avant de partir",
      "Utiliser le même ordinateur personnel sans mot de passe",
      "Emporter tous ses dossiers pour ne rien perdre",
      "Emporter un appareil dédié minimal et chiffré, laisser le reste hors ligne à domicile"
    ],
    "answer": 3,
    "explanation": "On minimise ce qui est transporté : appareil dédié, chiffré, sans identités sensibles, données critiques laissées à domicile ou dans un stockage chiffré.",
    "lesson": "Communications chiffrées et métadonnées"
  },
  {
    "id": 206,
    "domain": "OPSEC",
    "level": "Expert",
    "question": "Que signifie le principe du moindre privilège ?",
    "choices": [
      "Désactiver la 2FA pour gagner du temps",
      "Donner les droits administrateur à tout le monde",
      "N'accorder à chaque compte ou personne que les accès strictement nécessaires à sa mission",
      "Partager ses mots de passe avec son équipe"
    ],
    "answer": 2,
    "explanation": "Le moindre privilège limite la surface d'attaque et l'impact d'une compromission en supprimant les droits inutiles.",
    "lesson": "Surface d'exposition & compartimentation"
  },
  {
    "id": 207,
    "domain": "OPSEC",
    "level": "Expert",
    "question": "Lors d'un incident de sécurité, quelle est la première étape de la réponse ?",
    "choices": [
      "Publier l'incident sur les réseaux sociaux",
      "Ignorer l'alerte jusqu'à la fin de la semaine",
      "Contenir l'incident (isoler les systèmes ou révoquer les accès compromis) avant d'éradiquer",
      "Formater immédiatement tous les disques sans analyse"
    ],
    "answer": 2,
    "explanation": "La réponse à incident suit généralement : préparation, détection, confinement, éradication, récupération, leçons apprises. Contenir vient avant de nettoyer.",
    "lesson": "Anonymat opérationnel & discipline"
  },
  {
    "id": 208,
    "domain": "OPSEC",
    "level": "Expert",
    "question": "Pourquoi faut-il archiver les preuves (captures datées, journaux) avant de nettoyer un poste compromis ?",
    "choices": [
      "Pour conserver les traces nécessaires à l'investigation, à la plainte et aux leçons apprises",
      "Pour rendre le poste plus rapide",
      "Pour éviter d'avoir à changer les mots de passe",
      "Ce n'est pas nécessaire si l'antivirus a détecté la menace"
    ],
    "answer": 0,
    "explanation": "Les journaux et captures permettent de comprendre le vecteur d'intrusion, d'identifier les données touchées et de constituer des preuves en cas de plainte.",
    "lesson": "Anonymat opérationnel & discipline"
  },
  {
    "id": 209,
    "domain": "OPSEC",
    "level": "Expert",
    "question": "Ton « directeur » t'appelle en visio pour t'ordonner d'acheter des cartes prépayées pour un « audit confidentiel ». Que fais-tu ?",
    "choices": [
      "Tu obéis vu l'urgence et le secret",
      "Tu refuses, vérifies par un canal indépendant connu et signales l'incident",
      "Tu achètes seulement la moitié des cartes",
      "Tu envoies les codes par e-mail pour garder une trace"
    ],
    "answer": 1,
    "explanation": "C'est une fraude classique (deepfake ou usurpation) : toute demande urgente de ce type se vérifie par un canal indépendant et se signale à la sécurité.",
    "lesson": "Ingénierie sociale, phishing et deepfakes"
  },
  {
    "id": 210,
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "question": "Sur cette image satellite de zone côtière, repérez l'orientation des ombres portées des grues portuaires. En tenant compte d'une prise de vue à 14h en été dans l'hémisphère nord, vers quelle direction approximative pointe le soleil ?",
    "choices": [
      "Vers le Sud / Sud-Ouest (ombres projetées vers le Nord / Nord-Est)",
      "Vers le Nord / Nord-Est (ombres projetées vers le Sud)",
      "Exactement à l'Est",
      "Exactement à l'Ouest"
    ],
    "answer": 0,
    "hint": "À 14h en été dans l'hémisphère nord, le soleil est dans le secteur Sud/Sud-Ouest, ce qui projette les ombres vers le Nord/Nord-Est.",
    "explanation": "En milieu de journée et en été dans l'hémisphère nord, le soleil culmine au Sud. Les ombres sont donc projetées vers le Nord / Nord-Est.",
    "lesson": "Recoupement d'indices visuels"
  },
  {
    "id": 211,
    "domain": "GEOINT",
    "level": "Avancé",
    "question": "Analysez cette photo de rue urbaine : on observe un panneau de signalisation triangulaire à fond blanc bordé de rouge, une conduite de gaz extérieure apparente sur les façades en briques rouges, et des plaques d'immatriculation européennes avec bande bleue à gauche. Quel pays ou type de région privilégier ?",
    "choices": [
      "Europe du Nord ou de l'Est (ex: Pologne, pays baltes ou Scandinavie avec briques)",
      "Afrique de l'Ouest",
      "Amérique du Sud tropicale",
      "Asie du Sud-Est insulaire"
    ],
    "answer": 0,
    "hint": "La signalisation européenne et les façades en briques rouges orientent vers l'Europe.",
    "explanation": "La combinaison de plaques européennes, de signalisation routière spécifique et d'architecture en briques rouges oriente l'analyse vers l'Europe (notamment centrale, de l'Est ou du Nord).",
    "lesson": "Chronolocalisation et mesures"
  },
  {
    "id": 212,
    "domain": "SOCMINT",
    "level": "Débutant",
    "question": "Que désigne l'acronyme SOCMINT ?",
    "choices": [
      "Social Media Intelligence",
      "Security Operation Center Monitoring",
      "Source Code Management Intelligence",
      "System Operational Control Network"
    ],
    "answer": 0,
    "explanation": "SOCMINT (Social Media Intelligence) désigne la collecte et l'analyse de données issues des réseaux sociaux et plateformes d'échange.",
    "lesson": "Cartographie de présence en ligne"
  },
  {
    "id": 213,
    "domain": "SOCMINT",
    "level": "Intermédiaire",
    "question": "Pourquoi l'User ID numérique (ex: Telegram ID ou Twitter ID) est-il plus fiable qu'un pseudo (handle) lors d'une investigation ?",
    "choices": [
      "Parce qu'il reste immuable même si l'utilisateur change son pseudo ou nom d'affichage",
      "Parce qu'il donne directement le mot de passe",
      "Parce qu'il supprime les messages supprimés",
      "Parce qu'il s'agit d'une adresse IP"
    ],
    "answer": 0,
    "hint": "Le pseudo peut être modifié à tout moment par l'utilisateur, contrairement à l'identifiant unique attribué par la base de données de la plateforme.",
    "explanation": "L'User ID unique est attribué à la création du compte et ne change pas, permettant de suivre un compte même s'il modifie son pseudo ou son handle.",
    "lesson": "Pivots et extraction d'identifiants sociaux"
  },
  {
    "id": 214,
    "domain": "SOCMINT",
    "level": "Avancé",
    "question": "En SOCMINT, en quoi consiste l'analyse stylométrique d'un compte ?",
    "choices": [
      "Analyser le style de rédaction (syntaxe, vocabulaire, émojis, ponctuation) pour relier ou différencier des personas",
      "Compter le nombre de likes sur une photo",
      "Mesurer la vitesse de connexion réseau",
      "Chiffrer les messages d'un compte"
    ],
    "answer": 0,
    "hint": "Chaque individu possède des tics d'écriture et une habitude stylistique propre.",
    "explanation": "La stylométrie analyse les habitudes linguistiques et orthographiques uniques d'un auteur pour comparer plusieurs comptes suspectés d'appartenir à la même personne.",
    "lesson": "Graphes d'influence et réseaux de relations"
  },
  {
    "id": 215,
    "domain": "SOCMINT",
    "level": "Red Team",
    "question": "Quelle est la contrainte OPSEC majeure lors du maintien d'un compte 'Sockpuppet' d'investigation sur un réseau social ?",
    "choices": [
      "Éviter toute contamination croisée (IP d'origine, cookies, numéro de téléphone de récupération ou contacts)",
      "Utiliser la vraie photo du chercheur",
      "Se connecter depuis le Wi-Fi de son entreprise sans VPN",
      "Lier le compte à son adresse email personnelle"
    ],
    "answer": 0,
    "hint": "Pense à ce qui pourrait relier le faux compte à ton identité ou ton organisation.",
    "explanation": "L'isolation totale du sockpuppet (navigateur dédié, proxy/VPN dédié, SIM dédiée) empêche la corrélation ou le bannissement croisé par la plateforme.",
    "lesson": "Sockpuppets & Investigation de réseaux complexes"
  },
  {
    "id": 216,
    "domain": "SOCIAL",
    "level": "Débutant",
    "question": "Qu'est-ce que le 'Pretexting' en ingénierie sociale ?",
    "choices": [
      "Scénariser une situation fictive crédible pour amener la cible à révéler des informations ou exécuter une action",
      "Chiffrer un disque dur avec un mot de passe",
      "Scanner les vulnérabilités d'un serveur web",
      "Envoyer des paquets d'attaque DDoS"
    ],
    "answer": 0,
    "explanation": "Le pretexting consiste à incarner un personnage et créer un scénario sur mesure pour gagner la confiance de la cible.",
    "lesson": "Les bases de la manipulation humaine"
  },
  {
    "id": 217,
    "domain": "SOCIAL",
    "level": "Intermédiaire",
    "question": "Quelle technique de reconnaissance OSINT est particulièrement utile pour préparer une campagne de Spear-Phishing ciblée sur une entreprise ?",
    "choices": [
      "Identifier l'organigramme (LinkedIn) et les formats d'adresses email d'entreprise (Hunter.io / Email Format)",
      "Mesurer la vitesse de téléchargement du site",
      "Effacer l'historique de son propre navigateur",
      "Calculer la position du soleil au-dessus du siège"
    ],
    "answer": 0,
    "hint": "Pour cibler un cadre ou un rôle clé, l'attaquant a besoin des noms, fonctions et conventions de messagerie.",
    "explanation": "La reconnaissance d'organigramme et de convention d'email permet de construire des messages ciblés et personnalisés très crédibles.",
    "lesson": "Reconnaissance pré-attaque & OSINT de ciblage"
  },
  {
    "id": 218,
    "domain": "SOCIAL",
    "level": "Avancé",
    "question": "Dans le modèle d'ingénierie sociale, quel levier psychologique est exploité lors d'une arnaque au président ('CEO Fraud') exigeant un virement immédiat ?",
    "choices": [
      "Le sentiment d'urgence combiné à l'autorité perçue du dirigeant",
      "Le désir de vengeance de l'employé",
      "L'ennui au travail",
      "La curiosité technique"
    ],
    "answer": 0,
    "hint": "L'urgence empêche la victime d'avoir le temps de réfléchir ou de vérifier la procédure.",
    "explanation": "L'autorité combinée à l'urgence crée une pression psychologique qui pousse la victime à contourner les procédures habituelles par peur des répercussions.",
    "lesson": "Scénarios d'approche et Pretexting"
  },
  {
    "id": 219,
    "domain": "SOCIAL",
    "level": "Red Team",
    "question": "Lors d'un audit Red Team d'ingénierie sociale (physique ou téléphonique), quelle est la condition indispensable avant tout test ?",
    "choices": [
      "Un mandat d'audit signé (Autorisation / Rules of Engagement) définissant périmètre et règles strictes",
      "Avoir obtenu le mot de passe admin du réseau",
      "Avertir tous les employés de la date exacte de l'attaque",
      "Pirater le compte bancaire de l'entreprise"
    ],
    "answer": 0,
    "hint": "Sans ce document légal écrit et validé par la direction, l'attaque est considérée comme un délit pénal.",
    "explanation": "Le mandat officiel préalable et les règles d'engagement signées sont obligatoires pour encadrer légalement l'audit et protéger les auditeurs.",
    "lesson": "Audit Red Team & Défense du facteur humain"
  },
  {
    "level": "Débutant",
    "question": "Quelle est la principale différence entre une collecte OSINT passive et active ?",
    "choices": [
      "La collecte passive lit des sources publiques sans interagir avec la cible, la active implique une interaction",
      "La collecte passive utilise uniquement des outils payants",
      "La collecte active est toujours autorisée par la loi",
      "Il n'y a aucune différence"
    ],
    "answer": 0,
    "explanation": "La collecte passive se limite à lire des données publiques sans contact. La collecte active (sockpuppet, message direct) crée une interaction et peut franchir un cadre légal.",
    "lesson": "Éthique, cadre légal et collecte passive",
    "hint": "Pense à l'interaction avec la cible.",
    "id": 220,
    "domain": "SOCMINT"
  },
  {
    "level": "Débutant",
    "question": "Quel principe du RGPD impose de ne collecter que les données nécessaires à l'enquête ?",
    "choices": [
      "La minimisation des données",
      "Le stockage illimité",
      "L'anonymat absolu",
      "La publicité ciblée"
    ],
    "answer": 0,
    "explanation": "La minimisation des données impose de limiter la collecte au strict nécessaire pour la finalité déclarée.",
    "lesson": "Éthique, cadre légal et collecte passive",
    "id": 221,
    "domain": "SOCMINT"
  },
  {
    "level": "Débutant",
    "question": "Quelle information n'est PAS utile pour tracer une source d'enquête ?",
    "choices": [
      "La couleur de la police du site",
      "L'URL exacte",
      "La date de consultation",
      "L'empreinte SHA-256 de la capture"
    ],
    "answer": 0,
    "explanation": "L'URL, la date et le hachage de la capture permettent de prouver et reconstituer l'origine. La police d'affichage est sans intérêt.",
    "lesson": "Éthique, cadre légal et collecte passive",
    "id": 222,
    "domain": "SOCMINT"
  },
  {
    "level": "Débutant",
    "question": "Quel réflexe adopter face à un profil public trouvé par recherche inversée ?",
    "choices": [
      "Vérifier la cohérence avant de l'attribuer à la cible",
      "Le partager immédiatement",
      "Le supprimer",
      "Le modifier"
    ],
    "answer": 0,
    "explanation": "Un profil trouvé doit être corroboré (avatar, bio, date, liens) avant toute attribution.",
    "lesson": "Cartographie de présence en ligne",
    "id": 223,
    "domain": "SOCMINT"
  },
  {
    "level": "Intermédiaire",
    "question": "Quel moteur est souvent le plus efficace pour la recherche inversée de visages ?",
    "choices": [
      "Yandex Images",
      "TinEye",
      "Bing",
      "Google Translate"
    ],
    "answer": 0,
    "explanation": "Yandex Images est réputé pour la reconnaissance faciale et les visages, tandis que TinEye excelle sur les images anciennes.",
    "lesson": "Recherche inversée d'images et analyse multimédia",
    "hint": "Compare les spécialités des moteurs d'image.",
    "id": 224,
    "domain": "SOCMINT"
  },
  {
    "level": "Intermédiaire",
    "question": "Que permet de faire InVID sur une vidéo ?",
    "choices": [
      "Extraire des photogrammes clés pour la recherche inversée",
      "Chiffrer la vidéo",
      "Supprimer les métadonnées",
      "Créer un deepfake"
    ],
    "answer": 0,
    "explanation": "InVID extrait les images clés d'une vidéo afin de les soumettre à une recherche d'image inversée.",
    "lesson": "Recherche inversée d'images et analyse multimédia",
    "id": 225,
    "domain": "SOCMINT"
  },
  {
    "level": "Intermédiaire",
    "question": "Que révèle généralement l'ID numérique d'un canal Telegram ?",
    "choices": [
      "Un identifiant immuable indépendant du nom du canal",
      "Le mot de passe du canal",
      "La localisation du créateur",
      "Le nombre de messages"
    ],
    "answer": 0,
    "explanation": "L'ID numérique d'un canal Telegram reste stable même si le nom change.",
    "lesson": "Plateformes spécialisées : Telegram, Discord et forums publics",
    "id": 226,
    "domain": "SOCMINT"
  },
  {
    "level": "Intermédiaire",
    "question": "Sur un serveur Discord public, que révèle la liste des rôles ?",
    "choices": [
      "La structure hiérarchique et les équipes du serveur",
      "Les mots de passe des membres",
      "L'historique de paiement",
      "La localisation GPS"
    ],
    "answer": 0,
    "explanation": "Les rôles (modérateur, admin, équipe) révèlent l'organisation interne d'une communauté.",
    "lesson": "Plateformes spécialisées : Telegram, Discord et forums publics",
    "id": 227,
    "domain": "SOCMINT"
  },
  {
    "level": "Intermédiaire",
    "question": "Quel outil permet de retrouver des messages de forum supprimés ?",
    "choices": [
      "La Wayback Machine",
      "Google Maps",
      "Shodan",
      "Have I Been Pwned"
    ],
    "answer": 0,
    "explanation": "La Wayback Machine conserve des instantanés de pages web et permet de retrouver des contenus supprimés.",
    "lesson": "Plateformes spécialisées : Telegram, Discord et forums publics",
    "id": 228,
    "domain": "SOCMINT"
  },
  {
    "level": "Intermédiaire",
    "question": "Pourquoi tester plusieurs recadrages d'une image en recherche inversée ?",
    "choices": [
      "Pour détecter les recadrages, filtres et réutilisations partielles",
      "Pour agrandir la taille du fichier",
      "Pour changer les couleurs",
      "Pour supprimer le bruit"
    ],
    "answer": 0,
    "explanation": "Les images recadrées ou filtrées peuvent échapper à la recherche : tester plusieurs zones augmente les chances de retrouver l'origine.",
    "lesson": "Recherche inversée d'images et analyse multimédia",
    "id": 229,
    "domain": "SOCMINT"
  },
  {
    "level": "Avancé",
    "question": "Quel signal indique le plus fortement un comportement de bot ?",
    "choices": [
      "Une publication à intervalles très réguliers 24h/24",
      "Une bio détaillée",
      "Un avatar photographique",
      "Des abonnements variés"
    ],
    "answer": 0,
    "explanation": "Une cadence de publication parfaitement régulière et continue est un signe fort d'automatisation.",
    "lesson": "Détection de bots et de comportements coordonnés",
    "hint": "Pense à la régularité mécanique.",
    "id": 230,
    "domain": "SOCMINT"
  },
  {
    "level": "Avancé",
    "question": "Que désigne le CIB (Coordinated Inauthentic Behavior) ?",
    "choices": [
      "Des comptes qui agissent de manière synchronisée pour amplifier un message",
      "Un type de chiffrement",
      "Une faille réseau",
      "Un protocole de messagerie"
    ],
    "answer": 0,
    "explanation": "Le CIB désigne des comportements inauthentiques coordonnés, souvent pour manipuler une conversation publique.",
    "lesson": "Détection de bots et de comportements coordonnés",
    "id": 231,
    "domain": "SOCMINT"
  },
  {
    "level": "Avancé",
    "question": "Que fournit Botometer lors de l'analyse d'un compte ?",
    "choices": [
      "Une probabilité que le compte soit un bot",
      "Une preuve définitive",
      "Le mot de passe du compte",
      "L'adresse IP du compte"
    ],
    "answer": 0,
    "explanation": "Botometer donne une probabilité et non une certitude ; les résultats doivent être croisés avec d'autres signaux.",
    "lesson": "Détection de bots et de comportements coordonnés",
    "id": 232,
    "domain": "SOCMINT"
  },
  {
    "level": "Avancé",
    "question": "Quel marqueur stylométrique est le plus discriminant entre deux auteurs ?",
    "choices": [
      "Une tournure de phrase rare et répétée",
      "Les mots les plus courants",
      "La taille de l'écran",
      "La couleur du thème"
    ],
    "answer": 0,
    "explanation": "Les tournures rares, la ponctuation et les habitudes d'émojis sont plus discriminants que les mots courants.",
    "lesson": "Stylométrie et analyse de sentiment",
    "id": 233,
    "domain": "SOCMINT"
  },
  {
    "level": "Avancé",
    "question": "Quelle est la limite principale de l'analyse de sentiment automatique ?",
    "choices": [
      "Elle comprend mal l'ironie et le sarcasme",
      "Elle ne fonctionne qu'en anglais",
      "Elle nécessite un VPN",
      "Elle supprime les métadonnées"
    ],
    "answer": 0,
    "explanation": "Les lexiques de sentiment échouent souvent sur l'ironie, le sarcasme et le langage familier : une relecture humaine est nécessaire.",
    "lesson": "Stylométrie et analyse de sentiment",
    "id": 234,
    "domain": "SOCMINT"
  },
  {
    "level": "Avancé",
    "question": "La stylométrie peut-elle prouver l'identité d'une personne ?",
    "choices": [
      "Non, elle fournit un indice de corrélation à confirmer",
      "Oui, de façon définitive",
      "Uniquement sur Telegram",
      "Uniquement avec un mandat"
    ],
    "answer": 0,
    "explanation": "Le style d'écriture peut être imité ou généré par IA : il s'agit d'un indice, jamais d'une preuve d'identité.",
    "lesson": "Stylométrie et analyse de sentiment",
    "id": 235,
    "domain": "SOCMINT"
  },
  {
    "level": "Expert",
    "question": "Quel niveau de confiance attribuer à un pseudo retrouvé sur 5 plateformes avec des avatars différents ?",
    "choices": [
      "Modéré",
      "Confirmé",
      "Nul",
      "Élevé"
    ],
    "answer": 0,
    "explanation": "Le pseudo est un indice fort mais les avatars divergents empêchent une attribution élevée : la confiance reste modérée.",
    "lesson": "Niveaux de confiance et base de connaissances",
    "hint": "Les avatars divergents affaiblissent le recoupement.",
    "id": 236,
    "domain": "SOCMINT"
  },
  {
    "level": "Expert",
    "question": "À quoi sert de hacher l'avatar d'une cible dans une base d'enquête ?",
    "choices": [
      "À détecter une réutilisation d'image sans stocker le fichier",
      "À chiffrer la base",
      "À accélérer l'analyse de sentiment",
      "À générer un faux profil"
    ],
    "answer": 0,
    "explanation": "Le hachage SHA-256 d'une image permet de comparer des avatars et de détecter leur réutilisation tout en restant léger.",
    "lesson": "Niveaux de confiance et base de connaissances",
    "id": 237,
    "domain": "SOCMINT"
  },
  {
    "level": "Expert",
    "question": "Quel ordre suit le cycle de validation d'une enquête SOCMINT ?",
    "choices": [
      "Collecter → Normaliser → Corréler → Coter → Réévaluer",
      "Coter → Collecter → Supprimer → Publier",
      "Publier → Corréler → Collecter",
      "Normaliser → Coter → Collecter"
    ],
    "answer": 0,
    "explanation": "Le cycle itératif est collecter, normaliser, corréler, coter puis réévaluer à chaque nouveau élément.",
    "lesson": "Niveaux de confiance et base de connaissances",
    "id": 238,
    "domain": "SOCMINT"
  },
  {
    "level": "Expert",
    "question": "Comment éviter de mélanger faits et hypothèses dans une base d'enquête ?",
    "choices": [
      "En séparant explicitement les deux dans des champs distincts",
      "En écrivant tout dans un seul champ",
      "En supprimant les sources",
      "En ne cotant rien"
    ],
    "answer": 0,
    "explanation": "Séparer faits observés et hypothèses permet de maintenir la fiabilité et de réévaluer sans confusion.",
    "lesson": "Niveaux de confiance et base de connaissances",
    "id": 239,
    "domain": "SOCMINT"
  },
  {
    "level": "Expert",
    "question": "Que faire lorsqu'une contre-preuve contredit une conclusion précédente ?",
    "choices": [
      "Réévaluer la conclusion et ajuster son niveau de confiance",
      "Ignorer la contre-preuve",
      "Supprimer la fiche",
      "La conserver telle quelle"
    ],
    "answer": 0,
    "explanation": "Une contre-preuve doit déclencher une réévaluation : la conclusion doit rester réversible jusqu'aux sources.",
    "lesson": "Niveaux de confiance et base de connaissances",
    "id": 240,
    "domain": "SOCMINT"
  },
  {
    "level": "Red Team",
    "question": "Quelle est la première étape d'un auto-audit de son empreinte sociale ?",
    "choices": [
      "Se rechercher soi-même avec les mêmes outils qu'un adversaire",
      "Changer de mot de passe",
      "Supprimer son compte",
      "Acheter un VPN"
    ],
    "answer": 0,
    "explanation": "L'auto-audit commence par se rechercher avec les outils OSINT pour voir ce qu'un adversaire verrait.",
    "lesson": "Contre-OSINT : protéger sa propre empreinte sociale",
    "id": 241,
    "domain": "SOCMINT"
  },
  {
    "level": "Red Team",
    "question": "Pourquoi utiliser un email unique par service ?",
    "choices": [
      "Pour identifier la source d'une fuite",
      "Pour augmenter ses abonnés",
      "Pour éviter les deepfakes",
      "Pour chiffrer ses messages"
    ],
    "answer": 0,
    "explanation": "Un email distinct par service permet d'identifier précisément le site à l'origine d'une fuite.",
    "lesson": "Contre-OSINT : protéger sa propre empreinte sociale",
    "hint": "Pense à la traçabilité des fuites.",
    "id": 242,
    "domain": "SOCMINT"
  },
  {
    "level": "Red Team",
    "question": "Quelle mesure empêche la corrélation entre identité pro et identité perso ?",
    "choices": [
      "Utiliser des pseudonymes et avatars différents",
      "Utiliser le même pseudo partout",
      "Publier plus souvent",
      "Accepter toutes les demandes d'ami"
    ],
    "answer": 0,
    "explanation": "Séparer pseudonymes et avatars empêche de relier les deux identités.",
    "lesson": "Contre-OSINT : protéger sa propre empreinte sociale",
    "id": 243,
    "domain": "SOCMINT"
  },
  {
    "level": "Red Team",
    "question": "Supprimer un compte suffit-il à effacer son empreinte numérique ?",
    "choices": [
      "Non, des archives et captures peuvent subsister",
      "Oui, toujours",
      "Oui sous 24h",
      "Uniquement sur mobile"
    ],
    "answer": 0,
    "explanation": "La suppression d'un compte n'efface pas les archives web, les captures d'écran ou les données déjà collectées.",
    "lesson": "Contre-OSINT : protéger sa propre empreinte sociale",
    "id": 244,
    "domain": "SOCMINT"
  },
  {
    "level": "Débutant",
    "question": "Quel levier psychologique combine autorité et manque de temps pour forcer une décision ?",
    "choices": [
      "L'urgence",
      "La curiosité",
      "La générosité",
      "La lassitude"
    ],
    "answer": 0,
    "explanation": "L'urgence, souvent associée à l'autorité, pousse la victime à agir sans vérifier.",
    "lesson": "Les leviers psychologiques de l'influence",
    "id": 245,
    "domain": "SOCIAL"
  },
  {
    "level": "Débutant",
    "question": "Quel est le meilleur réflexe face à une demande inhabituelle et pressante ?",
    "choices": [
      "Ralentir et vérifier sur un autre canal",
      "Obéir immédiatement",
      "Répondre par email",
      "Transférer à un collègue"
    ],
    "answer": 0,
    "explanation": "Ralentir permet de rétablir l'esprit critique ; la vérification sur un canal connu déjoue l'attaque.",
    "lesson": "Les leviers psychologiques de l'influence",
    "id": 246,
    "domain": "SOCIAL"
  },
  {
    "level": "Débutant",
    "question": "Parmi ces leviers, lequel fait partie des six principes de Cialdini ?",
    "choices": [
      "La réciprocité",
      "La vitesse",
      "Le hasard",
      "La couleur"
    ],
    "answer": 0,
    "explanation": "Réciprocité, engagement, preuve sociale, sympathie, autorité et rareté sont les six principes de Cialdini.",
    "lesson": "Les leviers psychologiques de l'influence",
    "id": 247,
    "domain": "SOCIAL"
  },
  {
    "level": "Débutant",
    "question": "Une personne 'sympathique' qui demande une faveur utilise quel levier ?",
    "choices": [
      "La sympathie",
      "L'autorité",
      "La rareté",
      "La peur"
    ],
    "answer": 0,
    "explanation": "La sympathie est un levier positif tout aussi efficace que la peur ou l'autorité.",
    "lesson": "Les leviers psychologiques de l'influence",
    "id": 248,
    "domain": "SOCIAL"
  },
  {
    "level": "Intermédiaire",
    "question": "Dans un email de phishing, que faut-il vérifier en premier ?",
    "choices": [
      "L'adresse d'expéditeur réelle, pas seulement le nom affiché",
      "La couleur du logo",
      "Le nombre de mots",
      "L'heure d'envoi"
    ],
    "answer": 0,
    "explanation": "Le nom affiché peut être falsifié : seule l'adresse réelle et le domaine sont fiables.",
    "lesson": "Phishing, Smishing et Vishing : mécaniques et détection",
    "hint": "Le nom d'affichage peut être falsifié.",
    "id": 249,
    "domain": "SOCIAL"
  },
  {
    "level": "Intermédiaire",
    "question": "Qu'est-ce que le smishing ?",
    "choices": [
      "Une attaque de phishing par SMS",
      "Une attaque par email",
      "Un appel vocal",
      "Un QR code"
    ],
    "answer": 0,
    "explanation": "Le smishing désigne l'hameçonnage par messages SMS.",
    "lesson": "Phishing, Smishing et Vishing : mécaniques et détection",
    "id": 250,
    "domain": "SOCIAL"
  },
  {
    "level": "Intermédiaire",
    "question": "Qu'est-ce que le quishing ?",
    "choices": [
      "Une attaque utilisant un QR code pour masquer une URL",
      "Une attaque par téléphone",
      "Un virus de clé USB",
      "Une faille Wi-Fi"
    ],
    "answer": 0,
    "explanation": "Le quishing utilise un QR code pour dissimuler une destination malveillante.",
    "lesson": "Phishing, Smishing et Vishing : mécaniques et détection",
    "id": 251,
    "domain": "SOCIAL"
  },
  {
    "level": "Intermédiaire",
    "question": "Quel service légitime demande un code 2FA par téléphone ?",
    "choices": [
      "Aucun",
      "La banque",
      "Le support informatique",
      "La poste"
    ],
    "answer": 0,
    "explanation": "Aucun service légitime ne demande de code 2FA par téléphone : c'est toujours une tentative de fraude.",
    "lesson": "Phishing, Smishing et Vishing : mécaniques et détection",
    "id": 252,
    "domain": "SOCIAL"
  },
  {
    "level": "Intermédiaire",
    "question": "Quelle défense empêche le tailgating ?",
    "choices": [
      "Le badge individuel obligatoire pour chacun",
      "Une porte plus large",
      "Un tapis de bienvenue",
      "Une réception ouverte"
    ],
    "answer": 0,
    "explanation": "Le tailgating exploite la politesse : obliger chaque personne à badger neutralise l'attaque.",
    "lesson": "Baiting, Tailgating et ingénierie physique",
    "id": 253,
    "domain": "SOCIAL"
  },
  {
    "level": "Intermédiaire",
    "question": "Que faut-il faire d'une clé USB trouvée dans un hall d'entreprise ?",
    "choices": [
      "Ne pas la brancher et la remettre à la sécurité",
      "La brancher pour voir son contenu",
      "La donner à un collègue",
      "La formatter"
    ],
    "answer": 0,
    "explanation": "Une clé USB trouvée est une amorce de baiting : ne jamais la brancher sur un poste.",
    "lesson": "Baiting, Tailgating et ingénierie physique",
    "id": 254,
    "domain": "SOCIAL"
  },
  {
    "level": "Avancé",
    "question": "Combien de secondes de voix suffisent approximativement pour cloner une voix avec l'IA actuelle ?",
    "choices": [
      "Quelques secondes",
      "Plusieurs heures",
      "Une journée",
      "Une semaine"
    ],
    "answer": 0,
    "explanation": "Quelques secondes d'audio de bonne qualité peuvent suffire à un clonage vocal convaincant.",
    "lesson": "Deepfakes et impersonation par IA",
    "id": 255,
    "domain": "SOCIAL"
  },
  {
    "level": "Avancé",
    "question": "Quelle question déjoue une vidéo deepfake en visioconférence ?",
    "choices": [
      "Demander un geste imprévisible ou de tourner la tête",
      "Demander son adresse email",
      "Demander l'heure",
      "Demander son nom"
    ],
    "answer": 0,
    "explanation": "Les deepfakes temps réel peinent à reproduire des mouvements et réponses imprévisibles.",
    "lesson": "Deepfakes et impersonation par IA",
    "id": 256,
    "domain": "SOCIAL"
  },
  {
    "level": "Avancé",
    "question": "Dans une fraude au président (BEC), quel élément est souvent trompeur ?",
    "choices": [
      "Un domaine email très proche du domaine réel",
      "Le logo officiel",
      "La signature",
      "Le numéro de téléphone"
    ],
    "answer": 0,
    "explanation": "Le typosquatting crée un domaine quasi identique au domaine légitime pour tromper l'expéditeur.",
    "lesson": "Fraude BEC et fraude au fournisseur",
    "id": 257,
    "domain": "SOCIAL"
  },
  {
    "level": "Avancé",
    "question": "Quelle vérification est obligatoire avant de modifier un IBAN de fournisseur ?",
    "choices": [
      "Un appel au contact habituel au numéro déjà connu",
      "Un email de confirmation",
      "Un SMS",
      "Une recherche Google"
    ],
    "answer": 0,
    "explanation": "La fraude au fournisseur modifie l'IBAN par email : seul un appel au numéro connu permet de vérifier.",
    "lesson": "Fraude BEC et fraude au fournisseur",
    "id": 258,
    "domain": "SOCIAL"
  },
  {
    "level": "Avancé",
    "question": "Quel levier est exploité par un faux dirigeant exigeant un virement 'confidentiel et immédiat' ?",
    "choices": [
      "L'autorité et l'urgence",
      "La curiosité",
      "La réciprocité",
      "L'ennui"
    ],
    "answer": 0,
    "explanation": "L'autorité perçue du dirigeant combinée à l'urgence pousse à contourner les procédures.",
    "lesson": "Fraude BEC et fraude au fournisseur",
    "id": 259,
    "domain": "SOCIAL"
  },
  {
    "level": "Avancé",
    "question": "Quelle contre-mesure neutralise le clonage vocal ?",
    "choices": [
      "Un mot de passe de validation connu des seuls participants",
      "Un logo officiel",
      "Une signature email",
      "Un filtre anti-spam"
    ],
    "answer": 0,
    "explanation": "Un code ou mot de passe de validation personnel permet de vérifier l'identité réelle malgré une voix clonée.",
    "lesson": "Deepfakes et impersonation par IA",
    "id": 260,
    "domain": "SOCIAL"
  },
  {
    "level": "Expert",
    "question": "Quel indicateur est le plus utile pour mesurer la résilience aux phishing ?",
    "choices": [
      "Le taux de signalement",
      "Le nombre d'emails reçus",
      "La taille de l'entreprise",
      "Le nombre de réunions"
    ],
    "answer": 0,
    "explanation": "Le taux de signalement mesure la vigilance active, contrairement au taux de clic qui mesure l'erreur.",
    "lesson": "Programme de sensibilisation et tests de phishing",
    "id": 261,
    "domain": "SOCIAL"
  },
  {
    "level": "Expert",
    "question": "Quelle est la meilleure fréquence pour un programme de sensibilisation efficace ?",
    "choices": [
      "Des micro-formations régulières toute l'année",
      "Un unique email annuel",
      "Une formation tous les 5 ans",
      "Aucune formation"
    ],
    "answer": 0,
    "explanation": "La sensibilisation doit être continue et régulière, avec des contenus courts et adaptés.",
    "lesson": "Programme de sensibilisation et tests de phishing",
    "id": 262,
    "domain": "SOCIAL"
  },
  {
    "level": "Expert",
    "question": "Comment réagir après un test où 30 % des employés ont cliqué ?",
    "choices": [
      "Former les services concernés sans blâmer les individus",
      "Blâmer publiquement les coupables",
      "Arrêter les tests",
      "Renvoyer les employés"
    ],
    "answer": 0,
    "explanation": "Une approche bienveillante et ciblée améliore la résilience bien plus que la sanction.",
    "lesson": "Programme de sensibilisation et tests de phishing",
    "id": 263,
    "domain": "SOCIAL"
  },
  {
    "level": "Expert",
    "question": "Quel élément doit impérativement encadrer une simulation de phishing ?",
    "choices": [
      "Une validation de la direction et un cadre légal clair",
      "Un anonymat total",
      "Une publicité nationale",
      "Aucune règle"
    ],
    "answer": 0,
    "explanation": "Toute simulation doit être autorisée et encadrée pour rester légale et éthique.",
    "lesson": "Programme de sensibilisation et tests de phishing",
    "id": 264,
    "domain": "SOCIAL"
  },
  {
    "level": "Expert",
    "question": "Qu'est-ce qui rend une recommandation d'audit réellement utile ?",
    "choices": [
      "Elle est mesurable et associée à un responsable",
      "Elle est longue",
      "Elle est confidentielle",
      "Elle est générale"
    ],
    "answer": 0,
    "explanation": "Une recommandation mesurable et attribuée permet un suivi concret.",
    "lesson": "Rapport d'audit et remédiation du facteur humain",
    "id": 265,
    "domain": "SOCIAL"
  },
  {
    "level": "Red Team",
    "question": "Quel contenu ne doit PAS apparaître dans un rapport d'audit large diffusion ?",
    "choices": [
      "Les noms d'employés piégés",
      "Les vecteurs testés",
      "Les recommandations",
      "La matrice de risque"
    ],
    "answer": 0,
    "explanation": "Un rapport doit rester factuel et non accusatoire : les noms d'employés n'ont pas leur place dans une large diffusion.",
    "lesson": "Rapport d'audit et remédiation du facteur humain",
    "id": 266,
    "domain": "SOCIAL"
  },
  {
    "level": "Red Team",
    "question": "Comment classer les correctifs d'un audit d'ingénierie sociale ?",
    "choices": [
      "En immédiats, moyens et longs selon l'impact",
      "Par ordre alphabétique",
      "Par couleur",
      "Au hasard"
    ],
    "answer": 0,
    "explanation": "Prioriser par immédiateté et impact permet une remédiation efficace et progressive.",
    "lesson": "Rapport d'audit et remédiation du facteur humain",
    "hint": "Pense à la priorisation temporelle.",
    "id": 267,
    "domain": "SOCIAL"
  },
  {
    "level": "Red Team",
    "question": "Quand faut-il effectuer le suivi d'un audit ?",
    "choices": [
      "À 3 et 6 mois après la remise du rapport",
      "Jamais",
      "Avant le rapport",
      "10 ans plus tard"
    ],
    "answer": 0,
    "explanation": "Un suivi à 3 et 6 mois vérifie la mise en œuvre effective des recommandations.",
    "lesson": "Rapport d'audit et remédiation du facteur humain",
    "id": 268,
    "domain": "SOCIAL"
  },
  {
    "level": "Red Team",
    "question": "Quel est l'objectif principal d'un test d'ingénierie sociale autorisé ?",
    "choices": [
      "Améliorer la défense, pas blâmer les employés",
      "Renvoyer les employés fautifs",
      "Gagner de l'argent",
      "Test la vitesse du réseau"
    ],
    "answer": 0,
    "explanation": "Le test vise à identifier les failles de procédure pour renforcer la défense, dans un cadre légal et bienveillant.",
    "lesson": "Rapport d'audit et remédiation du facteur humain",
    "id": 269,
    "domain": "SOCIAL"
  }
];
