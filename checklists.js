// updated: 2026-12-18
const CHECKLISTS = [
  {
    "id": "enquete-osint",
    "domain": "OSINT",
    "title": "Enquête OSINT complète",
    "intro": "Le déroulé professionnel d'une enquête, de la question de départ à la conclusion prudente.",
    "items": [
      "Formuler une question précise et une hypothèse de travail (qui, quoi, où, quand, pourquoi)",
      "Définir le périmètre : sources publiques uniquement, cadre légal vérifié, pas de données privées ni d'intrusion",
      "Inventorier les identifiants de départ (pseudo, e-mail, nom, domaine, téléphone public)",
      "Rechercher chaque identifiant sur au moins deux sources indépendantes",
      "Comparer avec des archives datées (Wayback Machine, registres officiels) plutôt que des pages actuelles",
      "Chercher activement une contre-hypothèse qui invaliderait la piste principale",
      "Tenir un journal horodaté : requête, URL, date, résultat, capture si utile",
      "San maximiser la diffusion : ne jamais publier d'informations personnelles sensibles",
      "Rédiger une conclusion prudente en distinguant faits vérifiés, indices et incertitudes",
      "Archiver proprement le dossier d'enquête (sources, méthode, limites)"
    ]
  },
  {
    "id": "geolocalisation-image",
    "domain": "GEOINT",
    "title": "Géolocaliser une image ou une vidéo",
    "intro": "De l'analyse du contenu visuel à la confirmation par imagerie, sans conclure trop vite.",
    "items": [
      "Extraire les métadonnées (EXIF) : GPS éventuel, appareil, date — sans leur accorder une confiance aveugle",
      "Décrire le sujet principal : bâtiments, panneaux, enseignes, plaques, végétation, mobilier urbain",
      "Relever les indices de langue, de signalisation routière et de style architectural du pays",
      "Estimer l'heure grâce à la position du soleil et aux ombres (SunCalc), puis recouper avec la météo d'archive",
      "Chercher le même lieu dans l'imagerie satellite (Google Earth, Copernicus, NASA Worldview) à des dates proches",
      "Reproduire le même angle de vue avec Street View, Mapillary ou des photos panoramiques",
      "Confirmer par un deuxième indice indépendant (relief, ligne d'horizon, progression de chantier)",
      "Chiffrer l'incertitude : rayon de confiance, ce qui est confirmé et ce qui reste une hypothèse",
      "Documenter chaque étape avec les sources et les dates d'imagerie utilisées"
    ]
  },
  {
    "id": "opsec-quotidien",
    "domain": "OPSEC",
    "title": "Hygiène OPSEC au quotidien",
    "intro": "Les réflexes de base qui réduisent durablement ta surface d'exposition numérique.",
    "items": [
      "Un gestionnaire de mots de passe avec un mot de passe unique et long par compte",
      "Double authentification activée partout où c'est possible (application ou passkey, pas seulement SMS)",
      "Système, navigateur et applications à jour automatiquement",
      "Profils navigateur séparés pour les usages sensibles (enquête) et personnels",
      "Alias e-mail pour les inscriptions non essentielles, jamais l'adresse principale",
      "Présence publique limitée : ce qui est posté aujourd'hui peut être archivé pour toujours",
      "Vérificar également tes adresses dans les fuites connues (Have I Been Pwned) et changer les mots de passe exposés",
      "Sauvegardes 3-2-1 testées régulièrement (3 copies, 2 supports, 1 hors site)",
      "Chiffrement de disque et de messagerie pour les documents sensibles",
      "Revue trimestrielle : comptes dormants supprimés, autorisations et extensions passées en revue"
    ]
  },
  {
    "id": "opsec-voyage",
    "domain": "OPSEC",
    "title": "OPSEC en voyage sensible",
    "intro": "Préparer ses appareils et ses habitudes avant un déplacement à risque, et sécuriser le retour.",
    "items": [
      "Partir avec le minimum d'appareils et de données nécessaires à la mission",
      "Chiffrer tous les appareils et sauvegarder les données importantes hors site, avant le départ",
      "Préparer les codes de secours 2FA hors ligne, séparés des appareils",
      "Ne publier ni itinéraire ni localisation en temps réel ; différer les publications",
      "Utiliser des comptes dédiés au voyage, sans lien avec l'identité publique habituelle",
      "Prévoir un plan sans connexion : cartes et documents critiques disponibles hors ligne",
      "En cas de contrôle ou d'incident : ne jamais accéder aux données de tiers, appliquer le mandat écrit",
      "Au retour : changer les mots de passe utilisés en déplacement, révoquer les sessions inconnues",
      "Nettoyer les appareils de voyage et vérifier qu'aucune donnée sensible n'y subsiste"
    ]
  },
  {
    "id": "socmint-investigation",
    "domain": "SOCMINT",
    "title": "Investigation Réseaux Sociaux (SOCMINT)",
    "description": "Procédure pas-à-pas pour mener une recherche méthodique sur des profils de médias sociaux.",
    "items": [
      "Vérification du pseudo principal et de ses variantes syntaxiques sur WhatsMyName / Namechk",
      "Extraction et documentation des User IDs numériques (immuables)",
      "Recherche d'image inversée sur l'avatar et les photos d'arrière-plan (Google Lens, Yandex)",
      "Recherche de messages supprimés ou modifiés via Reveddit et archives web (Wayback Machine)",
      "Analyse des canaux Telegram publics associés et statistiques via TGStat",
      "Vérification passive d'emails/numéros masqués sur les formulaires de récupération de mot de passe",
      "Établissement du graphe d'abonnements croisés et d'abonnés communs",
      "Analyse de la carte thermique d'activité (heures de publication) pour estimer le fuseau horaire",
      "Horodatage et capture intégrale des preuves avec sources et métadonnées"
    ]
  },
  {
    "id": "social-engineering-audit",
    "domain": "SOCIAL",
    "title": "Audit de Sensibilisation à l'Ingénierie Sociale",
    "description": "Checklist de contrôle pour évaluer l'exposition d'une organisation à la manipulation humaine.",
    "items": [
      "Vérification de l'organigramme public et des détails de postes exposés sur LinkedIn",
      "Recherche de conventions d'emails professionnels d'entreprise (Hunter.io, Email Format)",
      "Contrôle des offres d'emploi publiques révélant la pile technologique (antivirus, pare-feu, ERP)",
      "Audit des photos d'employés exposant des badges, des écrans ou du matériel physique",
      "Vérification des procédures de double validation hors ligne pour les mouvements de fonds",
      "Application stricte de la politique Clean Desk (verrouillage de session, documents rangés)",
      "Existence d'un bouton direct de signalement de phishing dans le client de messagerie",
      "Validation d'un mandat légal écrit d'autorisation d'audit (Rules of Engagement)"
    ]
  },
  {
    "id": "geoint-verification-express",
    "domain": "GEOINT",
    "title": "Validation Express de Géolocalisation",
    "description": "Checklist de contrôle pour valider l'authenticité et la localisation d'une image.",
    "items": [
      "Extraction des métadonnées EXIF (coordonnées GPS, date, modèle d'appareil photo)",
      "Recherche d'image inversée (Google Lens, Yandex, TinEye) pour identifier la source d'origine",
      "Repérage des indices de paysage : relief, cours d'eau, côtes, végétation",
      "Repérage des indices d'infrastructure : panneaux, langue, plaques d'immatriculation, feux de circulation",
      "Vérification de la cohérence des ombres et du soleil avec la date/heure supposée (SunCalc)",
      "Croisement des données avec des vues terrain (Street View, Mapillary) et satellite (Google Earth)",
      "Attribution d'un niveau de confiance explicite et documentation des doutes"
    ]
  },
  {
    "id": "socmint-profil-avance",
    "domain": "SOCMINT",
    "title": "Vérification avancée d'un profil social",
    "description": "Procédure de corroboration d'un profil avant de l'attribuer à une cible réelle.",
    "items": [
      "Relever l'URL exacte, le pseudo, l'ID numérique et la date de création du compte.",
      "Tester le pseudo et ses variantes sur WhatsMyName / Namechk.",
      "Comparer l'avatar par recherche inversée et par hachage SHA-256.",
      "Vérifier la cohérence de la bio, des liens externes et de la langue utilisée.",
      "Analyser la carte thermique d'activité pour estimer le fuseau horaire.",
      "Contrôler les abonnements croisés avec les comptes déjà identifiés.",
      "Rechercher les anciennes versions du profil via la Wayback Machine.",
      "Vérifier les publications supprimées ou modifiées via les archives communautaires.",
      "Coter le niveau de confiance (faible, modéré, élevé, confirmé).",
      "Consigner chaque source avec sa date et son empreinte de capture."
    ]
  },
  {
    "id": "social-verification-identite",
    "domain": "SOCIAL",
    "title": "Procédure de vérification d'identité",
    "description": "Checklist de vérification face à une demande sensible par email, téléphone ou visioconférence.",
    "items": [
      "Ne jamais exécuter une demande urgente ou confidentielle sans vérification.",
      "Lire l'adresse d'expéditeur réelle et détecter le typosquatting.",
      "Ne jamais communiquer de code 2FA ou de mot de passe, y compris par téléphone.",
      "Vérifier l'identité par un canal secondaire prédéfini (numéro interne connu).",
      "Utiliser un mot de passe de validation connu des seuls participants pour les appels sensibles.",
      "Pour un changement d'IBAN, appeler le contact habituel au numéro déjà connu.",
      "Demander un geste imprévisible en visioconférence en cas de doute sur un deepfake.",
      "Ne jamais brancher un support trouvé et signaler tout intervenant inconnu.",
      "Signaler immédiatement l'incident via le bouton dédié de la messagerie."
    ]
  }
];
