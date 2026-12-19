// updated: 2026-12-17
const GLOSSARY = [
  {
    "term": "OSINT",
    "domain": "OSINT",
    "definition": "Open Source Intelligence : renseignement produit à partir de sources publiques légalement accessibles."
  },
  {
    "term": "Pivot",
    "domain": "OSINT",
    "definition": "Utiliser un indice (pseudo, e-mail, domaine, IP, image) pour en découvrir d'autres et élargir l'enquête."
  },
  {
    "term": "Corroboration",
    "domain": "OSINT",
    "definition": "Confirmer une information par plusieurs sources indépendantes pour réduire les faux positifs."
  },
  {
    "term": "Faux positif",
    "domain": "OSINT",
    "definition": "Correspondance qui semble pertinente mais qui est erronée (homonyme, compte différent)."
  },
  {
    "term": "Google Dorking",
    "domain": "OSINT",
    "definition": "Usage d'opérateurs de recherche (site:, filetype:, inurl:, guillemets) pour cibler des informations indexées."
  },
  {
    "term": "WHOIS / RDAP",
    "domain": "OSINT",
    "definition": "Protocoles donnant les informations d'enregistrement d'un domaine (registrar, dates, serveurs, contacts selon privacy)."
  },
  {
    "term": "MX",
    "domain": "OSINT",
    "definition": "Enregistrement DNS indiquant les serveurs de messagerie qui reçoivent les e-mails d'un domaine."
  },
  {
    "term": "SPF / DMARC",
    "domain": "OSINT",
    "definition": "Mécanismes anti-usurpation d'e-mail, souvent visibles dans les enregistrements TXT d'un domaine."
  },
  {
    "term": "Certificate Transparency",
    "domain": "OSINT",
    "definition": "Journaux publics de tous les certificats HTTPS émis ; crt.sh permet d'en extraire des sous-domaines."
  },
  {
    "term": "Sous-domaine",
    "domain": "OSINT",
    "definition": "Extension d'un domaine (mail.exemple.com, vpn.exemple.com) révélant souvent des services distincts."
  },
  {
    "term": "ASN",
    "domain": "OSINT",
    "definition": "Autonomous System Number : identifiant d'un réseau (FAI, hébergeur, entreprise) qui annonce des blocs d'IP via BGP."
  },
  {
    "term": "BGP",
    "domain": "OSINT",
    "definition": "Border Gateway Protocol : protocole de routage qui échange les routes entre systèmes autonomes."
  },
  {
    "term": "CIDR",
    "domain": "OSINT",
    "definition": "Notation d'un bloc d'adresses IP (ex. 192.0.2.0/24)."
  },
  {
    "term": "CGNAT",
    "domain": "OSINT",
    "definition": "Partage d'une même IP publique entre de nombreux abonnés ; une IP ne désigne alors pas un individu."
  },
  {
    "term": "Shodan",
    "domain": "OSINT",
    "definition": "Moteur qui indexe les services et appareils exposés sur Internet (ports, bannières, certificats)."
  },
  {
    "term": "Censys",
    "domain": "OSINT",
    "definition": "Plateforme de cartographie des hôtes et services exposés sur Internet."
  },
  {
    "term": "urlscan.io",
    "domain": "OSINT",
    "definition": "Service qui analyse une URL (requêtes, ressources, domaines tiers, capture) sans interaction de ta part."
  },
  {
    "term": "Wayback Machine",
    "domain": "OSINT",
    "definition": "Archive publique de versions historiques de pages web (Internet Archive)."
  },
  {
    "term": "Holehe",
    "domain": "OSINT",
    "definition": "Outil qui teste si un e-mail est inscrit sur des services via les formulaires publics de récupération de compte."
  },
  {
    "term": "E.164",
    "domain": "OSINT",
    "definition": "Format international des numéros de téléphone (+indicatif pays + numéro, sans zéro initial)."
  },
  {
    "term": "EXIF",
    "domain": "IMINT",
    "definition": "Métadonnées intégrées à une image (appareil, date, paramètres, parfois GPS)."
  },
  {
    "term": "ELA",
    "domain": "IMINT",
    "definition": "Error Level Analysis : technique qui met en évidence des différences de compression, indice possible de retouche."
  },
  {
    "term": "IMINT",
    "domain": "IMINT",
    "definition": "Imagery Intelligence : analyse d'images et de vidéos pour produire du renseignement."
  },
  {
    "term": "Recherche inversée",
    "domain": "IMINT",
    "definition": "Retrouver les occurrences ou la source d'une image à partir de l'image elle-même."
  },
  {
    "term": "GEOINT",
    "domain": "GEOINT",
    "definition": "Geospatial Intelligence : exploitation d'images, cartes et données géographiques pour localiser et comprendre."
  },
  {
    "term": "Géolocalisation",
    "domain": "GEOINT",
    "definition": "Déterminer le lieu où une image ou une scène a été capturée à partir d'indices."
  },
  {
    "term": "Chronolocalisation",
    "domain": "GEOINT",
    "definition": "Estimer le moment (et parfois le lieu) d'une prise de vue à partir d'indices temporels."
  },
  {
    "term": "Overpass Turbo",
    "domain": "GEOINT",
    "definition": "Interface de requêtes sur OpenStreetMap pour trouver des objets (commerces, ponts, gares) dans une zone."
  },
  {
    "term": "OpenStreetMap",
    "domain": "GEOINT",
    "definition": "Base cartographique collaborative mondiale, très détaillée et interrogeable."
  },
  {
    "term": "Street View",
    "domain": "GEOINT",
    "definition": "Vue au niveau du sol permettant de comparer façades, panneaux et mobilier urbain."
  },
  {
    "term": "SunCalc",
    "domain": "GEOINT",
    "definition": "Outil de simulation de la position du soleil (azimut, hauteur) selon lieu, date et heure."
  },
  {
    "term": "Méthode de l'entonnoir",
    "domain": "GEOINT",
    "definition": "Réduire progressivement la zone : du pays/région à la rue et à l'angle de vue exact."
  },
  {
    "term": "Repère immuable",
    "domain": "GEOINT",
    "definition": "Élément durable d'une scène (bâtiment, poteau, intersection) utilisé pour valider une localisation."
  },
  {
    "term": "OPSEC",
    "domain": "OPSEC",
    "definition": "Operations Security : démarche de protection des informations critiques contre leur exploitation."
  },
  {
    "term": "Surface d'exposition",
    "domain": "OPSEC",
    "definition": "Ensemble des points observables ou attaquables : comptes, appareils, métadonnées, habitudes."
  },
  {
    "term": "Compartimentation",
    "domain": "OPSEC",
    "definition": "Séparer identités, comptes et environnements pour limiter la corrélation et la propagation d'une compromission."
  },
  {
    "term": "Persona",
    "domain": "OPSEC",
    "definition": "Identité dédiée à un usage (enquête, test), sans lien avec l'identité réelle."
  },
  {
    "term": "Modèle de menace",
    "domain": "OPSEC",
    "definition": "Analyse de ce qu'on protège, contre qui, avec quelles conséquences et quelle probabilité."
  },
  {
    "term": "2FA / MFA",
    "domain": "OPSEC",
    "definition": "Authentification à plusieurs facteurs : mot de passe + second facteur (TOTP, clé, code)."
  },
  {
    "term": "Phishing",
    "domain": "OPSEC",
    "definition": "Hameçonnage : message trompeur poussant à cliquer, télécharger ou divulguer des identifiants."
  },
  {
    "term": "Contamination croisée",
    "domain": "OPSEC",
    "definition": "Corrélation entre identités à cause d'éléments réutilisés (pseudo, photo, e-mail, style, horaires)."
  },
  {
    "term": "Need-to-know",
    "domain": "OPSEC",
    "definition": "Principe de partage limité aux personnes qui ont réellement besoin de l'information."
  },
  {
    "term": "Chaîne de preuve",
    "domain": "OPSEC",
    "definition": "Traçabilité des preuves : origine, date, intégrité, manipulations, conservation."
  },
  {
    "term": "Chiffrement au repos",
    "domain": "OPSEC",
    "definition": "Chiffrement des données stockées (disque) pour les protéger en cas de vol ou de perte."
  },
  {
    "term": "RGPD",
    "domain": "OPSEC",
    "definition": "Règlement européen sur la protection des données personnelles, applicable aux traitements d'informations personnelles."
  },
  {
    "term": "SOCMINT",
    "domain": "OSINT",
    "definition": "Social Media Intelligence : renseignement produit à partir des réseaux sociaux et plateformes communautaires."
  },
  {
    "term": "Sock puppet",
    "domain": "OSINT",
    "definition": "Faux compte ou pseudonyme créé pour observer ou intervenir en ligne ; à manier avec un cadre légal et éthique strict."
  },
  {
    "term": "Data broker",
    "domain": "OSINT",
    "definition": "Courtier en données : entreprise qui agrège et revend des données personnelles issues de sources publiques ou commerciales."
  },
  {
    "term": "Fuite de données",
    "domain": "OSINT",
    "definition": "Divulgation non autorisée de données (identifiants, e-mails, données clients) par un service ou une organisation."
  },
  {
    "term": "Credential stuffing",
    "domain": "OSINT",
    "definition": "Technique consistant à tester des identifiants fuités sur d'autres services en espérant une réutilisation de mot de passe."
  },
  {
    "term": "SIM swapping",
    "domain": "OPSEC",
    "definition": "Détournement d'un numéro de téléphone via le transfert de la carte SIM, utilisé pour contourner les 2FA par SMS."
  },
  {
    "term": "Passive DNS",
    "domain": "OSINT",
    "definition": "Historique des résolutions DNS permettant de relier un domaine à des adresses IP passées et de découvrir des infrastructures."
  },
  {
    "term": "Favicon hash",
    "domain": "OSINT",
    "definition": "Empreinte du favicon d'un site utilisée pour regrouper des services partageant la même infrastructure."
  },
  {
    "term": "CVE",
    "domain": "OSINT",
    "definition": "Common Vulnerabilities and Exposures : identifiant public d'une vulnérabilité logicielle connue."
  },
  {
    "term": "IOC",
    "domain": "OSINT",
    "definition": "Indicator of Compromise : élément observable (IP, hash, domaine, URL) signalant une compromission."
  },
  {
    "term": "TTP",
    "domain": "OSINT",
    "definition": "Tactics, Techniques and Procedures : modes d'action récurrents d'un attaquant ou d'un acteur."
  },
  {
    "term": "MITRE ATT&CK",
    "domain": "OSINT",
    "definition": "Base de référence publique des tactiques et techniques d'attaquants, utilisée pour qualifier les modes d'action."
  },
  {
    "term": "Attribution",
    "domain": "OSINT",
    "definition": "Détermination de l'auteur probable d'une action ou d'un contenu ; toujours associée à un niveau de confiance."
  },
  {
    "term": "Niveau de confiance",
    "domain": "OSINT",
    "definition": "Évaluation explicite de la solidité d'une conclusion (faible, moyen, élevé) selon la qualité et le nombre de sources."
  },
  {
    "term": "Biais de confirmation",
    "domain": "OSINT",
    "definition": "Tendance à privilégier les informations qui confirment l'hypothèse initiale et à ignorer les contradictions."
  },
  {
    "term": "Source primaire / secondaire",
    "domain": "OSINT",
    "definition": "La source primaire est le document ou l'observable d'origine ; la secondaire le reprend, le résume ou le commente."
  },
  {
    "term": "Deepfake",
    "domain": "IMINT",
    "definition": "Contenu média (image, audio, vidéo) créé ou modifié par IA pour faire croire à une scène ou une déclaration réelle."
  },
  {
    "term": "Image générative",
    "domain": "IMINT",
    "definition": "Image produite par un modèle d'IA à partir d'une description ou d'exemples ; ne correspond pas à une scène réelle."
  },
  {
    "term": "Forensique multimédia",
    "domain": "IMINT",
    "definition": "Analyse technique de traces (métadonnées, compression, bruit, erreurs d'éclairage) pour détecter une manipulation."
  },
  {
    "term": "WGS84",
    "domain": "GEOINT",
    "definition": "Système géodésique mondial de référence utilisé par le GPS et les cartes web (latitude/longitude)."
  },
  {
    "term": "Géocodage",
    "domain": "GEOINT",
    "definition": "Transformation d'une adresse ou d'un lieu en coordonnées géographiques, avec une précision variable."
  },
  {
    "term": "UTM / MGRS",
    "domain": "GEOINT",
    "definition": "Systèmes de coordonnées projetées et militaires découpant la surface terrestre en zones et carrés."
  },
  {
    "term": "Résolution spatiale",
    "domain": "GEOINT",
    "definition": "Taille au sol représentée par un pixel d'une image : plus elle est petite, plus le détail est fin."
  },
  {
    "term": "Orthophoto",
    "domain": "GEOINT",
    "definition": "Photographie aérienne ou satellite corrigée des déformations de perspective, utilisable comme carte."
  },
  {
    "term": "Phénologie",
    "domain": "GEOINT",
    "definition": "Étude des cycles saisonniers de la végétation (feuillaison, floraison, récolte) utile pour dater une image."
  },
  {
    "term": "Élévation solaire",
    "domain": "GEOINT",
    "definition": "Angle du soleil au-dessus de l'horizon pour un lieu, une date et une heure ; détermine la longueur des ombres."
  },
  {
    "term": "Azimut",
    "domain": "GEOINT",
    "definition": "Angle horizontal mesuré depuis le nord permettant d'orienter une vue, un bâtiment ou une ombre."
  },
  {
    "term": "SAR",
    "domain": "GEOINT",
    "definition": "Synthetic Aperture Radar : imagerie radar active, insensible aux nuages et à l'absence de lumière."
  },
  {
    "term": "Imagerie multispectrale",
    "domain": "GEOINT",
    "definition": "Capture de plusieurs bandes de longueurs d'onde (visible, proche infrarouge…) pour analyser végétation, eau et sols."
  },
  {
    "term": "NDVI",
    "domain": "GEOINT",
    "definition": "Indice de végétation calculé à partir du rouge et du proche infrarouge pour cartographier la santé des cultures."
  },
  {
    "term": "Météo historique",
    "domain": "GEOINT",
    "definition": "Données météorologiques passées (vent, nuages, pluie) utilisées pour vérifier la cohérence d'une photo ou vidéo."
  },
  {
    "term": "Passkey",
    "domain": "OPSEC",
    "definition": "Clé d'accès liée à l'appareil et au site (FIDO2/WebAuthn), résistante au phishing et sans mot de passe à retenir."
  },
  {
    "term": "TOTP",
    "domain": "OPSEC",
    "definition": "Time-based One-Time Password : code à usage unique renouvelé toutes les 30 secondes, généré par une application d'authentification."
  },
  {
    "term": "Empreinte navigateur",
    "domain": "OPSEC",
    "definition": "Fingerprinting : ensemble de caractéristiques techniques permettant de reconnaître un navigateur ou un appareil."
  },
  {
    "term": "Chiffrement de bout en bout",
    "domain": "OPSEC",
    "definition": "Chiffrement tel que seuls l'expéditeur et le destinataire peuvent lire le contenu ; le service intermédiaire ne le peut pas."
  },
  {
    "term": "Ingénierie sociale",
    "domain": "OPSEC",
    "definition": "Manipulation psychologique visant à obtenir des informations ou un accès en exploitant la confiance."
  },
  {
    "term": "Prétextage",
    "domain": "OPSEC",
    "definition": "Création d'un scénario crédible (faux support, faux fournisseur) pour justifier une demande frauduleuse."
  },
  {
    "term": "Double validation",
    "domain": "OPSEC",
    "definition": "Procédure exigeant deux vérifications indépendantes avant une action sensible (paiement, changement de coordonnées)."
  },
  {
    "term": "Plan de réponse à incident",
    "domain": "OPSEC",
    "definition": "Procédure organisée pour détecter, contenir, éradiquer et corriger un incident de sécurité."
  },
  {
    "term": "Moindre privilège",
    "domain": "OPSEC",
    "definition": "Principe consistant à n'accorder que les accès strictement nécessaires à chaque compte ou personne."
  },
  {
    "term": "User ID numérique",
    "domain": "SOCMINT",
    "definition": "Identifiant numérique unique immuable attribué à chaque compte par la base de données d'une plateforme, indépendant des changements de pseudonyme."
  },
  {
    "term": "Stylométrie",
    "domain": "SOCMINT",
    "definition": "Analyse linguistique du style d'écriture d'un auteur (syntaxe, vocabulaire, ponctuation, émojis) pour identifier ou comparer des personas."
  },
  {
    "term": "Sockpuppet",
    "domain": "SOCMINT",
    "definition": "Faux profil numérique contrôlé par un analyste pour enquêter sous couverture sur des espaces ou groupes fermés sans exposer son identité réelle."
  },
  {
    "term": "Pretexting",
    "domain": "SOCIAL",
    "definition": "Action de concevoir et d'incarner un scénario fictif crédible pour mettre la victime en confiance et obtenir des accès ou des données."
  },
  {
    "term": "Spear-Phishing",
    "domain": "SOCIAL",
    "definition": "Campagne de phishing hautement ciblée et personnalisée visant un individu ou un groupe restreint au sein d'une organisation."
  },
  {
    "term": "CEO Fraud (Arnaque au président)",
    "domain": "SOCIAL",
    "definition": "Type d'escroquerie par usurpation d'identité de la direction générale incitant la comptabilité à effectuer un virement bancaire urgent et frauduleux."
  }
];
