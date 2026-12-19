// updated: 2026-12-18
const CASE_STUDIES = [
  {
    "id": "pseudo-pivot",
    "domain": "OSINT",
    "level": "Débutant",
    "title": "Pivot sur un pseudonyme",
    "brief": "Un compte kestrel_ops indique « Passionné de photo argentique à Lyon ». Un profil kestrel.ops.photo apparaît sur une autre plateforme avec un avatar différent, mais le même lien vers un portfolio.",
    "goal": "Déterminer s'il s'agit de la même personne, sans contacter la cible.",
    "steps": [
      "Lancer le pseudo exact dans Maigret/WhatsMyName et entre guillemets sur les moteurs.",
      "Tester les variantes (points, tirets bas, chiffres, suffixes).",
      "Vérifier manuellement chaque URL pour éliminer les faux positifs.",
      "Comparer avatar, bio, liens externes, style, langue, horaires.",
      "Chercher un pivot indépendant (e-mail, portfolio, nom de domaine du portfolio)."
    ],
    "hints": [
      "Un même pseudo ne prouve rien : c'est le recoupement qui compte.",
      "Le portfolio commun est un pivot fort : analyse son WHOIS/DNS et ses mentions publiques."
    ],
    "solution": [
      "Le lien de portfolio commun + la cohérence thématique (photo argentique, Lyon) constituent des indices concordants.",
      "On confirme en analysant le portfolio : WHOIS, mentions publiques, éventuel e-mail de contact, comptes liés.",
      "Conclusion : attribution probable, avec niveau de confiance moyen à élevé selon le nombre de pivots indépendants. On documente chaque URL et la date."
    ]
  },
  {
    "id": "email-pro",
    "domain": "OSINT",
    "level": "Intermédiaire",
    "title": "Pivot sur une adresse professionnelle",
    "brief": "Tu analyses j.moreau@novatech-solutions.fr. Holehe indique une inscription sur GitHub et Trello ; Have I Been Pwned ne retourne aucune fuite.",
    "goal": "Identifier d'autres collaborateurs ou services liés à l'organisation.",
    "steps": [
      "Vérifier le domaine : MX, SPF/DMARC, hébergeur mail.",
      "Cartographier les sous-domaines via crt.sh et DNSDumpster.",
      "Analyser le site public et les offres d'emploi pour les formats d'e-mail.",
      "Utiliser Hunter.io pour les formats professionnels du domaine.",
      "Recouper avec LinkedIn (profils publics) sans interaction."
    ],
    "hints": [
      "L'absence de fuite ne veut pas dire absence de traces.",
      "Les offres d'emploi et pages contact révèlent souvent les formats internes."
    ],
    "solution": [
      "Les enregistrements MX et TXT révèlent les services mail et cloud utilisés.",
      "crt.sh expose des sous-domaines (mail, vpn, intranet) utiles pour comprendre l'infrastructure.",
      "Hunter.io + pages carrières donnent le format prénom.nom@ et d'autres collaborateurs probables.",
      "On documente sans contacter les personnes, et sans tenter d'accéder aux comptes."
    ]
  },
  {
    "id": "domaine-infra",
    "domain": "OSINT",
    "level": "Avancé",
    "title": "Cartographie d'un domaine",
    "brief": "On te donne le domaine laurent-conseil-nord.fr. Tu dois décrire son infrastructure sans la scanner.",
    "goal": "Produire une cartographie passive : DNS, sous-domaines, hébergement, services.",
    "steps": [
      "WHOIS/ICANN Lookup : dates, registrar, serveurs.",
      "DNS : A/AAAA, MX, NS, TXT (SPF, DMARC, vérifications).",
      "crt.sh : sous-domaines via les certificats.",
      "Subfinder/Amass en mode passif pour compléter.",
      "urlscan.io et Wayback pour observer sans contact."
    ],
    "hints": [
      "Les TXT trahissent souvent Google, Microsoft ou un outil SaaS.",
      "Un sous-domaine dans crt.sh peut être un ancien service : vérifier son état."
    ],
    "solution": [
      "Exemple de lecture : MX chez Microsoft 365 + TXT SPF include outlook → messagerie Microsoft ; sous-domaines cloud. et www. ; IP chez un hébergeur identifié via IPinfo.",
      "On note chaque source et la date. On ne réalise aucun scan actif sans autorisation écrite."
    ]
  },
  {
    "id": "ip-logs",
    "domain": "OSINT",
    "level": "Avancé",
    "title": "Qualifier une IP suspecte",
    "brief": "Une IP apparaît dans les logs d'un serveur web. IPinfo indique AS14061 (DigitalOcean) et GreyNoise la classe « benign / mass scanner ».",
    "goal": "Interpréter l'activité sans conclure trop vite.",
    "steps": [
      "IPinfo/RIPEstat : ASN, opérateur, type d'hébergement.",
      "VirusTotal/AbuseIPDB/GreyNoise : réputation et historique.",
      "Shodan/Censys : services exposés déjà indexés.",
      "Reverse DNS et domaines co-hébergés.",
      "Corréler avec les autres logs (fréquence, cibles, user-agent)."
    ],
    "hints": [
      "Un serveur cloud + mass scanner = bruit automatisé probable.",
      "Cela n'identifie pas une personne : c'est une infrastructure."
    ],
    "solution": [
      "Il s'agit probablement d'un scan automatisé depuis un serveur cloud, pas d'une attaque ciblée.",
      "On recommande de vérifier s'il y a eu exploitation réelle et de bloquer/limiter si nécessaire.",
      "Conclusion prudente : activité de fond, pas d'attribution personnelle."
    ]
  },
  {
    "id": "image-origine",
    "domain": "OSINT",
    "level": "Expert",
    "title": "Retrouver l'origine d'une image",
    "brief": "Une photo montre une façade d'immeuble en Europe de l'Est, prise vers 2016, republiée récemment avec un logo ajouté en bas à droite.",
    "goal": "Retrouver la photo brute originale et sa première publication.",
    "steps": [
      "Sauvegarder l'original et noter l'URL/date.",
      "ExifTool en local pour les métadonnées.",
      "Yandex Images pour le lieu, TinEye pour les occurrences datées.",
      "Recadrer sur des zones non modifiées (hors logo).",
      "Comparer les dates de publication pour trouver la plus ancienne."
    ],
    "hints": [
      "Le logo ajouté fausse la recherche : recadre hors logo.",
      "TinEye permet de trier par date pour remonter à l'origine."
    ],
    "solution": [
      "On retrouve l'occurrence la plus ancienne, souvent antérieure au logo.",
      "On confirme avec un recadrage identique et la cohérence architecturale.",
      "Si les métadonnées sont absentes, on s'appuie sur les occurrences datées et le contexte."
    ]
  },
  {
    "id": "geoloc-entonnoir",
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "title": "Géolocaliser une rue par entonnoir",
    "brief": "Une photo montre une station de métro face à une boulangerie, avec un lampadaire dont l'ombre pointe plein nord. Ville supposée : Marseille.",
    "goal": "Trouver la station et estimer l'heure de prise de vue.",
    "steps": [
      "Inventorier les indices : langue, architecture, mobilier, métro.",
      "Requête Overpass : boulangerie proche d'une station de métro à Marseille.",
      "Vérifier les candidats sur Street View/Mapillary.",
      "SunCalc : ombre plein nord → soleil au sud → autour de midi solaire.",
      "Confirmer avec au moins trois repères immuables."
    ],
    "hints": [
      "Une combinaison rare (métro + boulangerie) réduit fortement les candidats.",
      "Une ombre plein nord place le soleil au sud."
    ],
    "solution": [
      "Overpass isole quelques stations candidates ; la vue au sol confirme l'agencement exact (façade, poteaux, angle).",
      "SunCalc indique une prise de vue proche de midi solaire (heure exacte selon la date).",
      "On donne une localisation précise mais une heure approximative, avec niveau de confiance."
    ]
  },
  {
    "id": "etude-de-cas",
    "domain": "OSINT",
    "level": "Expert",
    "title": "Étude de cas intégrale",
    "brief": "Une photo est publiée sur un forum par nordic_watcher88. La photo montre une façade industrielle bordée d'un canal et d'un pont métallique.",
    "goal": "Enchaîner pseudo → e-mail → entreprise → infrastructure → image → géolocalisation.",
    "steps": [
      "Maigret/WhatsMyName sur le pseudo : forum, GitHub, ancien site photo.",
      "Historique GitHub → e-mail m.laurent.pro88@exemple.fr.",
      "Holehe/HIBP sur l'e-mail : services et fuites datées.",
      "Annuaire des entreprises/Pappers → société de conseil → domaine laurent-conseil-nord.fr.",
      "WHOIS + crt.sh + IPinfo/Shodan → infrastructure.",
      "ExifTool sur la photo → appareil et date (GPS absent).",
      "Yandex sur le pont → région ; Overpass (canal + pont + zone industrielle) → candidats.",
      "Street View + SunCalc → validation du lieu et de l'heure."
    ],
    "hints": [
      "Chaque étape doit être documentée avant de passer à la suivante.",
      "La géolocalisation finale se valide par des repères immuables et les ombres."
    ],
    "solution": [
      "On aboutit à une entreprise, son infrastructure et un lieu précis, avec date cohérente.",
      "Le rapport final distingue faits, hypothèses, niveau de confiance et limites, et cite chaque source avec sa date.",
      "C'est le modèle du rapport professionnel : reproductible, factuel, honnête sur l'incertitude."
    ]
  },
  {
    "id": "opsec-incident",
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "title": "Réagir à une compromission de compte",
    "brief": "Tu découvres des connexions inhabituelles sur ton compte mail : nouvelle session, mot de passe peut-être exposé.",
    "goal": "Contenir, reprendre le contrôle, puis analyser la cause.",
    "steps": [
      "Changer le mot de passe depuis un appareil sain.",
      "Révoquer toutes les sessions et jetons actifs.",
      "Vérifier les règles de transfert et les adresses de récupération.",
      "Activer/renforcer la 2FA.",
      "Identifier la cause (fuite, phishing, réutilisation) et corriger."
    ],
    "hints": [
      "Contenir d'abord, analyser ensuite.",
      "Les règles de transfert cachées sont un classique des compromissions mail."
    ],
    "solution": [
      "Priorité : containment (mot de passe, sessions, 2FA), puis vérification des accès persistants (règles, applications, tokens).",
      "Ensuite seulement, analyse de la cause et durcissement.",
      "On documente l'incident et on vérifie les autres comptes où le même mot de passe était utilisé."
    ]
  },
  {
    "id": "numero-inconnu",
    "domain": "OSINT",
    "level": "Débutant",
    "title": "Analyser un numéro de téléphone inconnu",
    "brief": "Un message vocal laisse un numéro au format « +33 (0)6 12 34 56 78 » en promettant un remboursement d'impôts. Tu veux savoir d'où vient ce numéro et évaluer le risque, sans jamais rappeler ni répondre.",
    "goal": "Qualifier le numéro (pays, opérateur, type de ligne) et réunir des indices sur son utilisation, en restant strictement passif.",
    "steps": [
      "Normaliser le numéro au format international E.164 : +33612345678 (retirer le 0 initial entre parenthèses).",
      "Identifier le pays via l'indicatif (+33 = France) et la plage mobile 06/07 via un outil comme PhoneInfoga ou une base publique d'attribution.",
      "Vérifier si le numéro appartient à une plage de numéros virtuels, VoIP ou de renvoi, souvent utilisée pour l'arnaque.",
      "Rechercher le numéro exact entre guillemets sur les moteurs et dans les signalements publics (forums, annuaires anti-spam).",
      "Archiver les résultats (captures, URL, date) et corréler avec le contenu du message (numéro d'impôts, urgence, lien).",
      "Rédiger une conclusion prudente et une recommandation : ne pas rappeler, signaler le message."
    ],
    "hints": [
      "Le pays de l'indicatif ne prouve pas la localisation de l'appelant : un numéro français peut être utilisé depuis n'importe où via VoIP.",
      "Un numéro signalé de nombreuses fois pour démarchage ou fraude est un indice fort, pas une preuve d'identité."
    ],
    "solution": [
      "Le numéro est un mobile français. L'outil d'analyse et les recherches montrent souvent une plage VoIP ou de renvoi et de nombreux signalements pour fraude au faux remboursement.",
      "Le message combine les marqueurs classiques : urgence, autorité (impôts), demande de rappeler ou de cliquer. L'attribution à une personne précise n'est pas possible ni nécessaire.",
      "Conclusion opérationnelle : risque élevé de smishing/vishing. Recommandation : ne pas rappeler, ne pas cliquer, bloquer le numéro et signaler au 33700 côté français. Documenter sans diffuser de données personnelles."
    ]
  },
  {
    "id": "lien-suspect",
    "domain": "OSINT",
    "level": "Intermédiaire",
    "title": "Analyser une URL courte sans cliquer",
    "brief": "Un e-mail professionnel contient un lien raccourci « bit.ly/… » vers un prétendu document partagé. L'expéditeur se dit être un fournisseur habituel, mais l'adresse e-mail ne correspond pas tout à fait.",
    "goal": "Déterminer où mène réellement le lien et évaluer s'il s'agit d'une tentative de phishing, sans visiter la page depuis ton poste de travail.",
    "steps": [
      "Développer le lien court via un service d'expansion ou l'API du raccourcisseur, sans l'ouvrir dans le navigateur.",
      "Soumettre l'URL finale à urlscan.io ou VirusTotal pour obtenir une capture, les redirections et les détections.",
      "Examiner le domaine (WHOIS/ RDAP, date de création, registrar) : un domaine créé il y a trois jours est un signal fort.",
      "Comparer avec le vrai domaine du fournisseur et analyser les en-têtes du mail (SPF, DKIM, DMARC, Return-Path).",
      "Vérifier l'infrastructure (même IP, favicon, certificat TLS, archives) pour relier la campagne à d'autres échantillons.",
      "Documenter les preuves (URL, capture, date) et rédiger une alerte pour l'équipe."
    ],
    "hints": [
      "Ne clique jamais sur le lien depuis ton poste : les services en ligne comme urlscan.io le visitent à ta place dans un environnement isolé.",
      "Un lien « bit.ly » ne cache pas seulement une destination : il peut rediriger plusieurs fois selon l'appareil."
    ],
    "solution": [
      "L'expansion révèle un domaine imitant le fournisseur (par exemple fournisseur-secure-login.top), créé récemment, hébergé sur un VPS, avec une page de connexion factice.",
      "Le service d'analyse montre une redirection vers une page de collecte d'identifiants et un formulaire imitant l'interface Microsoft/Google. Les en-têtes du mail échouent ou sont incohérents.",
      "Conclusion : campagne de phishing ciblée (spear phishing). Actions : ne pas cliquer, bloquer l'expéditeur et le domaine, signaler au service informatique, vérifier si d'autres collègues ont reçu le message, et alerter le fournisseur légitime si nécessaire."
    ]
  },
  {
    "id": "entreprise-exposee",
    "domain": "OSINT",
    "level": "Avancé",
    "title": "Audit passif de la surface d'exposition d'une PME",
    "brief": "Une PME cliente te demande un état des lieux de ce qui est visible publiquement sur elle avant un audit de sécurité complet. Tu ne dois réaliser aucune requête intrusive ni scan actif.",
    "goal": "Cartographier uniquement à partir de sources publiques : domaines, sous-domaines, services visibles, e-mails, offres d'emploi et signaux de fuite.",
    "steps": [
      "Recenser les domaines officiels via Pappers/Annuaire des Entreprises, le site, les mentions légales et les communiqués.",
      "Énumérer les sous-domaines via Certificate Transparency (crt.sh) et des sources DNS passives, puis confirmer sans scanner (résolution DNS, en-têtes publics).",
      "Examiner les enregistrements MX, SPF, DMARC et DKIM publiés pour évaluer la configuration e-mail.",
      "Lister les technologies visibles (BuiltWith/Wappalyzer), les offres d'emploi et les profils publics pour repérer les outils et la stack.",
      "Vérifier l'exposition des e-mails connus sur Have I Been Pwned, sans télécharger ni tester aucune base de mots de passe.",
      "Prioriser les constats (critique / moyen / faible), proposer des correctifs et un périmètre pour l'audit actif autorisé."
    ],
    "hints": [
      "Un sous-domaine « dev » ou « staging » oublié est souvent plus exposé que le site principal.",
      "Reste passif : la charte d'audit doit autoriser par écrit toute requête active (scan, fuzzing) avant de la lancer."
    ],
    "solution": [
      "L'audit passif révèle un domaine principal correctement configuré (SPF et DMARC en refus), mais des sous-domaines oubliés (staging, vpn, ancien intranet) visibles dans crt.sh, dont un panneau d'administration protégé par mot de passe simple et un certificat expiré.",
      "Les offres d'emploi mentionnent un prestataire cloud et des technologies exposées ; plusieurs adresses e-mails apparaissent dans des fuites anciennes, ce qui justifie une campagne de réinitialisation.",
      "Rapport : risques classés, captures et dates, recommandations (recenser les sous-domaines, supprimer ou cloisonner staging, appliquer DMARC strict, rotation des secrets, sensibilisation). Aucun test intrusif n'a été réalisé : la phase active fera l'objet d'une autorisation écrite."
    ]
  },
  {
    "id": "reseaux-coordonnes",
    "domain": "OSINT",
    "level": "Expert",
    "title": "Détecter un réseau de comptes coordonnés",
    "brief": "Sur un réseau social, une dizaine de comptes récents relayent le même contenu local en faveur d'un candidat. Leurs profils semblent différents, mais leurs publications sont étrangement synchronisées.",
    "goal": "Déterminer si ces comptes présentent des signes d'inauthenticité coordonnée et produire une note d'analyse prudente et sourcée.",
    "steps": [
      "Constituer un échantillon de comptes et de publications avec date, heure, contenu, médias et liens, en archivant chaque page.",
      "Analyser les profils : date de création, photo (recherche inversée), bio, abonnements, historique de publication, fuseaux horaires apparents.",
      "Comparer les contenus : textes identiques ou quasi identiques, mêmes médias, hashtags et comptes ciblés ; mesurer les délais entre publications.",
      "Cartographier les interactions (qui suit qui, qui cite qui) et repérer des grappes ou des comptes pivots.",
      "Comparer avec des comptes locaux authentiques et avec la couverture médiatique pour évaluer la coordinence et l'impact réel.",
      "Rédiger une note : signes observés, éléments manquants, attribution (inconnue, probable, etc.), limites de l'analyse et preuves archivées."
    ],
    "hints": [
      "La synchronisation seule ne prouve pas une coordination : des comptes authentiques peuvent relayer un même mot-d'ordre.",
      "L'attribution à un acteur précis (état, parti, entreprise) exige des preuves techniques solides, rarement disponibles publiquement."
    ],
    "solution": [
      "L'analyse montre des créations de comptes regroupées sur une même semaine, des photos de profil réutilisées d'autres sites, des textes dupliqués et des publications survenues dans la même fenêtre horaire, avec un réseau d'interactions qui se renforce mutuellement.",
      "Ces éléments sont des signes d'inauthenticité coordonnée, cohérents avec une campagne d'amplification automatisée ou semi-automatisée. L'attribution à un commanditaire précis reste non démontrée.",
      "Note finale : ne pas accuser nommément sans preuves ; présenter la méthode, les captures, quantifier l'amplification (part des relais dans le volume total), signaler le réseau à la plateforme et proposer un suivi dans le temps."
    ]
  },
  {
    "id": "rue-ville",
    "domain": "GEOINT",
    "level": "Débutant",
    "title": "Retrouver la ville à partir d'une photo de rue",
    "brief": "Une photo montre une rue commerçante avec des enseignes en alphabet latin, des plaques d'immatriculation blanches, des trottoirs pavés et une église au clocher carré en arrière-plan. Aucune légende n'accompagne l'image.",
    "goal": "Déterminer un pays puis une ville avec un niveau de confiance raisonnable, sans te limiter au premier ressenti.",
    "steps": [
      "Lister les indices généraux : langue des enseignes, format des plaques, sens de circulation, mobilier urbain, style architectural, végétation.",
      "Utiliser les enseignes et noms de rues visibles pour rechercher la ville ou la région (moteur de recherche, OpenStreetMap).",
      "Comparer la ligne de toits et le clocher avec des lieux candidats via Street View, Mapillary et photos publiques.",
      "Vérifier la cohérence géographique : relief, orientation de la rue par rapport au soleil, matériaux de voirie.",
      "Déposer au moins deux hypothèses et chercher activement un détail qui élimine la mauvaise.",
      "Conclure avec la position, les indices décisifs et le niveau de confiance."
    ],
    "hints": [
      "Les plaques et la langue donnent souvent le pays ; les enseignes locales et les noms de rue donnent la ville.",
      "Une église au clocher carré et des trottoirs pavés sont courants dans de nombreuses villes : croise avec une enseigne unique."
    ],
    "solution": [
      "La plaque blanche, la langue et les enseignes orientent vers un pays européen, puis une enseigne rare et un nom de rue lisible resserrent sur une ville précise.",
      "La consultation de Street View permet de retrouver l'intersection : le clocher carré, l'enseigne et la façade confirment le lieu. L'orientation de la rue et l'ombre au sol sont cohérentes avec l'heure supposée de la prise de vue.",
      "Conclusion : ville et rue identifiées avec une confiance élevée, tout en notant l'absence d'autres confirmations (date exacte). On documente les coordonnées, l'itinéraire de raisonnement et les captures."
    ]
  },
  {
    "id": "image-reseau",
    "domain": "GEOINT",
    "level": "Intermédiaire",
    "title": "Localiser et dater une image partagée sur un réseau social",
    "brief": "Un compte diffuse la photo d'un bâtiment rouge à toit blanc annoncé comme « nouveau centre communautaire ». Le post a été supprimé depuis, mais tu en as reçu une capture d'écran.",
    "goal": "Retrouver l'origine de l'image, sa date probable et son lieu, ou démontrer que c'est une image réutilisée hors contexte.",
    "steps": [
      "Passer la capture dans Google Lens, Yandex Images et TinEye pour retrouver des occurrences antérieures.",
      "Analyser la capture : interface, nom du compte, URL, date de publication visible, langue, indices de marque.",
      "Si l'image existe ailleurs, noter la première date d'apparition, le contexte d'origine et le lieu associé.",
      "Vérifier le lieu candidat avec Street View/Mapillary, OpenStreetMap et l'imagerie satellite ; comparer l'architecture et les alentours.",
      "Évaluer la cohérence de la date avec les images satellite (saison, ombres) et l'actualité locale.",
      "Rédiger une conclusion sur l'authenticité, le lieu et la date, en signalant les incertitudes."
    ],
    "hints": [
      "Une image réutilisée peut être authentique mais sortie de son contexte et de sa date.",
      "L'absence de métadonnées EXIF sur une capture ne prouve rien : les réseaux sociaux les suppriment presque toujours."
    ],
    "solution": [
      "La recherche inversée retrouve la photo dans un article de presse local datant de plusieurs années, associée à une autre ville. Le « nouveau centre communautaire » est donc une réutilisation trompeuse.",
      "La façade et le parvis confirment le lieu d'origine, différent de celui annoncé. La date de la photo d'origine est établie par la première publication publique, avant le post supprimé.",
      "Conclusion : image authentique mais détournée (contexte et date modifiés). On archive les captures et les URL sources. Le compte diffuseur est un signal faible à confirmer par d'autres indices."
    ]
  },
  {
    "id": "entrepot-satellite",
    "domain": "GEOINT",
    "level": "Avancé",
    "title": "Localiser un entrepôt à partir d'une image satellite",
    "brief": "Une image satellite partagée sans géolocalisation montre un grand entrepôt à toiture claire, un parking de poids lourds, une voie ferrée à l'arrière et un échangeur autoroutier à 2 km. Le soleil projette des ombres courtes.",
    "goal": "Identifier le site probable et estimer la précision de la localisation, en explicitant les indices et les hypothèses.",
    "steps": [
      "Décrire les éléments discriminants : forme du bâtiment, quais, voie ferrée, échangeur, relief et type de végétation.",
      "Formuler deux ou trois régions ou zones logistiques candidates à partir des indices.",
      "Utiliser SunCalc (ombre, saison, heure) pour estimer l'orientation de la prise de vue et l'azimut des ombres.",
      "Chercher dans OpenStreetMap/Overpass les entrepôts à proximité de voies ferrées et d'échangeurs dans les zones candidates.",
      "Comparer les candidats avec l'imagerie historique de Google Earth ou Copernicus (dates, évolution, même disposition).",
      "Conclure avec coordonnées, précision estimée en mètres, indices décisifs et hypothèses écartées."
    ],
    "hints": [
      "La combinaison voie ferrée + échangeur + grand entrepôt est très sélective : utilise les données OSM pour filtrer les candidats.",
      "Les ombres donnent une orientation, pas directement une position : coupe toujours avec la géographie réelle."
    ],
    "solution": [
      "La recherche OSM (landuse=industrial, building=warehouse, accès rail et autoroute) réduit les candidats à quelques sites. La comparaison visuelle avec l'imagerie datée élimine les entrepôts dont le bâtiment ou le parking diffèrent.",
      "Le site retenu correspond à un pôle logistique près d'une voie ferrée et d'un échangeur. L'orientation des ombres est compatible avec l'heure de la scène, et le relief environnant correspond.",
      "Conclusion : lieu identifié avec une confiance élevée et une précision d'environ 30 à 100 m (limite de l'image satellite). On liste les indices et les captures datées, et on rappelle que l'usage du bâtiment ne peut être confirmé sans source complémentaire."
    ]
  },
  {
    "id": "video-chrono",
    "domain": "GEOINT",
    "level": "Expert",
    "title": "Chronolocaliser une vidéo de manifestation",
    "brief": "Une vidéo de 40 secondes montre une place urbaine ensoleillée avec une bannière et des arbres en feuilles. Elle est publiée sans date ni lieu, présentée comme « en direct aujourd'hui ». Des internautes doutent.",
    "goal": "Déterminer le lieu, une estimation de la date et de l'heure, et dire si la vidéo est cohérente avec l'annonce « en direct ».",
    "steps": [
      "Extraire des images clés (InVID-WeVerify) et vérifier les métadonnées du fichier.",
      "Localiser la place via les indices architecturaux (monument, statue, façade, panneaux) et confirmer sur Street View/Mapillary.",
      "Établir l'orientation réelle de la caméra et l'azimut du monument par rapport à la vue.",
      "Mesurer la longueur des ombres d'un lampadaire ou d'une personne de taille connue et comparer avec SunCalc à la latitude et à la date supposée.",
      "Vérifier la saison (feuilles aux arbres, vêtements, météo) et rechercher si la scène correspond à un événement antérieur (images d'archive).",
      "Rédiger une chronolocalisation : lieu, heure solaire probable, date possible, niveau de confiance et limites."
    ],
    "hints": [
      "Une ombre permet d'estimer la hauteur d'un objet ou l'heure solaire, mais l'incertitude sur la taille et la mesure au pixel reste importante.",
      "La « météo » et les feuilles aux arbres sont des indices saisonniers, pas des preuves de date exacte."
    ],
    "solution": [
      "La place est identifiée par la statue et la façade. L'orientation de la caméra est déterminée par la disposition des bâtiments et l'azimut du soleil visible.",
      "La mesure de l'ombre d'un lampadaire et le calcul SunCalc donnent une heure solaire compatible avec le milieu d'après-midi. La végétation et la lumière indiquent une saison précise.",
      "En recoupant avec des archives ou des événements connus, la séquence s'avère antérieure de plusieurs mois à la publication « en direct ». Conclusion : la vidéo est authentique mais ressortie hors contexte. On présente les hypothèses et les marges d'erreur, sans surévaluer la précision."
    ]
  },
  {
    "id": "compte-compromis",
    "domain": "OPSEC",
    "level": "Débutant",
    "title": "Réagir à un compte de messagerie compromis",
    "brief": "Tu constates des connexions nocturnes inconnues, des mails de récupération supprimés et des messages partis depuis ta boîte à des contacts avec des liens suspects.",
    "goal": "Contenir la compromission, reprendre le contrôle du compte et prévenir la propagation.",
    "steps": [
      "Depuis un appareil propre, changer immédiatement le mot de passe de la messagerie principale et vérifier les sessions actives pour les révoquer.",
      "Vérifier et refaire la 2FA (application ou clé), noter les nouveaux codes de secours hors ligne.",
      "Contrôler les règles de transfert automatique, les alias, les délégués et les applications tierces autorisées.",
      "Prévenir les contacts que des messages frauduleux ont pu partir et recommander de ne pas cliquer.",
      "Analyser les e-mails d'alerte et l'historique de connexion pour documenter l'incident.",
      "Signaler l'intrusion au service concerné et mettre à jour les mots de passe réutilisés sur d'autres services."
    ],
    "hints": [
      "Un attaquant installe souvent une règle de transfert ou un alias pour conserver l'accès après le changement de mot de passe.",
      "Si la messagerie principale est compromise, considère que tous les services qui y sont rattachés le sont potentiellement."
    ],
    "solution": [
      "La compromission est confirmée par les connexions et les règles inconnues. Après changement du mot de passe maître, révocation des sessions et suppression des règles de transfert, les accès parasites cessent.",
      "L'origine probable est un oubli de 2FA ou un identifiant réutilisé dans une fuite : on vérifie l'adresse sur Have I Been Pwned et on change tous les mots de passe similaires.",
      "Actions de suivi : activer une clé matérielle ou une passkey, sauvegarder les codes de secours, surveiller les comptes bancaires, sensibiliser les contacts. Documenter la chronologie dans une note d'incident."
    ]
  },
  {
    "id": "doxxing",
    "domain": "OPSEC",
    "level": "Expert",
    "title": "Réagir à une divulgation de données personnelles (doxxing)",
    "brief": "À la suite d'un différend en ligne, un anonyme publie ton adresse, ton téléphone, ton employeur et des photos de ton domicile, puis incite ses abonnés à te contacter.",
    "goal": "Faire cesser la diffusion, protéger ta sécurité immédiate, préserver les preuves et organiser la réponse juridique.",
    "steps": [
      "Mettre en sécurité immédiate : prévenir l'employeur et la famille, activer les protections, éviter de répondre aux provocations.",
      "Documenter toutes les publications (captures datées, URL, comptes, nombre de vues), sans modifier ni supprimer les preuves avant archivage.",
      "Demander le retrait aux plateformes via leurs procédures de doxxing/harcèlement et signaler les menaces.",
      "Réduire l'exposition : demander la suppression des données auprès des annuaires et data brokers, verrouiller les réseaux sociaux, demander le déréférencement aux moteurs si applicable.",
      "Consulter un avocat et, selon les menaces, déposer plainte avec les preuves conservées (certification des captures si possible).",
      "Mettre en place un suivi : alertes sur son nom, changements de numéro, sécurité physique, soutien psychologique."
    ],
    "hints": [
      "Ne supprime pas tes publications et captures avant de les avoir archivées de manière probante (date, URL, empreinte).",
      "Le doxxing est réprimé pénalement dans de nombreux pays ; la réponse doit être à la fois technique, sociale et juridique."
    ],
    "solution": [
      "La priorité est la sécurité des personnes. La collecte de preuves datées et l'archivage précèdent le signalement, puis les demandes de retrait sont adressées aux plateformes et aux hébergeurs.",
      "En parallèle, on réduit la surface d'exposition (opt-out des data brokers, suppression des anciens comptes, réglages de confidentialité) et on évite toute interaction publique qui alimenterait la campagne.",
      "Sur le plan juridique, les faits peuvent relever de plusieurs infractions (harcèlement, menace, atteinte à la vie privée). Un avocat aide à rédiger une plainte et à demander le déréférencement. Conclusion : réponse graduée, documentée et coordonnée, sans riposte amateur qui aggraverait la situation."
    ]
  },
  {
    "id": "voyage-frontiere",
    "domain": "OPSEC",
    "level": "Avancé",
    "title": "Préparer un voyage sensible à la frontière",
    "brief": "Tu dois te rendre dans un pays pour un reportage ou une mission professionnelle, avec des sources confidentielles et des données sensibles sur ton ordinateur. Tu traverseras plusieurs frontières.",
    "goal": "Organiser appareils, données et itinéraire pour limiter l'exposition et respecter les règles de sécurité.",
    "steps": [
      "Définir le modèle de menace : qui peut fouiller, saisir ou copier les appareils ? Quelles données sont réellement nécessaires sur place ?",
      "Emporter un appareil « voyage » minimum, à jour, sans identités personnelles superflues, avec chiffrement du disque et verrouillage fort.",
      "Réduire les données : laisser la majorité des archives à domicile ou dans un stockage chiffré distant, n'emporter que le strict nécessaire.",
      "Supprimer les applications et comptes de travail sensibles, déconnecter les sessions, prévoir un moyen de communication alternatif.",
      "Prévoir l'argent, les moyens de paiement et un téléphone de secours ; sauvegarder les données avant et après le voyage.",
      "Préparer un plan si un appareil est saisi ou copié : procédure de révocation des accès et de notification aux contacts concernés."
    ],
    "hints": [
      "La frontière peut légitimement demander le déverrouillage d'un appareil selon le pays : si les données ne doivent pas être lues, elles ne doivent pas être sur l'appareil.",
      "Un voyage à l'étranger n'est pas le moment de tester une nouvelle sauvegarde cloud : prépare et teste avant."
    ],
    "solution": [
      "Le socle : un appareil dédié au voyage, chiffré, avec un profil minimal et des comptes non sensibles. Les données critiques restent hors ligne à domicile ou dans un stockage chiffré, accessible après le voyage.",
      "Les sessions et applications sensibles sont retirées avant le départ, les mots de passe critiques changés au retour, et les accès révoqués au moindre doute. Une sauvegarde chiffrée est testée avant le départ.",
      "En cas de saisie, on suppose que l'appareil est compromis : révocation des accès, changement des secrets, information des contacts. Conclusion : réduire d'abord ce qu'on transporte, plutôt que compter sur la seule sécurité technique."
    ]
  },
  {
    "id": "phishing-cible",
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "title": "Déjouer un faux support avec deepfake vocal",
    "brief": "Un collaborateur reçoit un appel : au bout du fil, la voix de son directeur l'informe d'une fuite de données et lui demande de communiquer un code à 6 chiffres et de valider une connexion à distance. L'indicatif affiché est interne.",
    "goal": "Résister à l'attaque, vérifier sans se mettre en danger, alerter l'organisation et documenter l'incident.",
    "steps": [
      "Refuser toute communication de code, mot de passe ou validation d'accès à distance, même si la voix semble familière.",
      "Ne pas rappeler le numéro affiché : vérifier l'identité en contactant le directeur ou le support via un canal connu et indépendant.",
      "Noter les détails : heure, numéro affiché, durée, contenu demandé, éventuel accent ou incohérence, logiciel de connexion évoqué.",
      "Signaler immédiatement l'incident à l'équipe sécurité et confirmer qu'aucun code n'a été partagé.",
      "Inspecter le compte et la session : connexions récentes, règles, applications de connexion à distance autorisées.",
      "Participer au retour d'expérience : sensibilisation des autres équipes et procédure de double validation des demandes sensibles."
    ],
    "hints": [
      "Un numéro interne peut être usurpé (spoofing) : l'affichage ne prouve pas l'identité de l'appelant.",
      "L'urgence et l'autorité sont les deux leviers classiques : ralentir et vérifier par un autre canal casse l'attaque."
    ],
    "solution": [
      "L'attaque combine spoofing d'appel, urgence et probable clonage vocal. Le collaborateur a correctement refusé et vérifié par un canal indépendant : le directeur n'était pas à l'origine de l'appel.",
      "Le signalement a permis de vérifier qu'aucun accès ni code n'avait fuité et de bloquer le numéro. L'équipe sécurité a diffusé une alerte et renforcé la règle : aucun code 2FA ni validation de connexion à distance ne se communique par téléphone.",
      "Conclusion : l'attaque a échoué grâce au réflexe de vérification. On recommande la double validation des demandes sensibles et une sensibilisation continue aux deepfakes vocaux."
    ]
  },
  {
    "id": "paysage-montagne",
    "domain": "GEOINT",
    "level": "Débutant",
    "title": "Retrouver un lieu de randonnée à partir d'un panorama",
    "brief": "Une photo de vacances montre une vallée, un lac et une crête rocheuse avec un sommet en dents de scie. Un refuge au toit couvert de tôle apparaît au premier plan. Aucun panneau n'est lisible.",
    "goal": "Identifier le massif et un point de vue probable à partir des formes du relief et de quelques détails.",
    "steps": [
      "Décrire la silhouette des sommets, l'orientation de la vallée et la présence du lac : ce sont les indices principaux.",
      "Comparer la silhouette avec des outils de reconnaissance du relief (PeakVisor) et des cartes topographiques (OpenStreetMap, Géoportail).",
      "Utiliser la végétation (essences, limite des arbres) et l'architecture du refuge pour restreindre la région.",
      "Vérifier la position du soleil et des ombres pour confirmer l'orientation de la vue.",
      "Chercher des photos du refuge ou du point de vue sur des sites de randonnée et comparer les angles.",
      "Conclure avec un massif, un sommet probable et un point de vue estimé, en notant les incertitudes."
    ],
    "hints": [
      "La silhouette d'une crête est presque une empreinte digitale : compare-la avec des profils connus plutôt qu'avec des photos au hasard.",
      "Le refuge est un pivot fort : cherche son nom dans les réseaux de randonnée une fois la région restreinte."
    ],
    "solution": [
      "La silhouette des dents rocheuses et la présence du lac orientent vers un massif précis. PeakVisor permet de superposer les profils et confirme la correspondance avec un sommet connu.",
      "Le refuge correspond à un bâtiment référencé sur les cartes de randonnée, ce qui fixe le point de vue et l'orientation de la photo.",
      "Conclusion : massif et approximativement le point de vue identifiés avec une confiance moyenne à élevée. La date et l'heure exactes restent incertaines, mais l'orientation est cohérente avec les ombres."
    ]
  },
  {
    "id": "navire-au-port",
    "domain": "GEOINT",
    "level": "Avancé",
    "title": "Localiser un navire et caractériser son escale",
    "brief": "Une dépêche mentionne un cargo « arrivé dans un port méditerranéen » sans préciser lequel. Tu disposes du nom du navire et de la date approximative, et d'une photo floue du port prise depuis la mer.",
    "goal": "Identifier le port, la date d'escale probable et vérifier la cohérence avec l'image, en croisant AIS, registres et imagerie.",
    "steps": [
      "Retrouver le navire dans les bases AIS publiques (MarineTraffic, VesselFinder) et noter MMSI, IMO, pavillon, historique d'escales.",
      "Filtrer les escales méditerranéennes autour de la date mentionnée et comparer les ports candidats.",
      "Analyser la photo : grues, terminaux, digues, phare, relief en arrière-plan, type de navire à quai.",
      "Confirmer avec l'imagerie satellite (Google Earth, Copernicus) et les photos du port (Mapillary, presse locale).",
      "Vérifier la cohérence temporelle : l'image satellite montre-t-elle le navire ou un aménagement compatible à la date supposée ?",
      "Rédiger une conclusion prudente : port probable, date, indices et incertitudes (AIS incomplet, image floue)."
    ],
    "hints": [
      "L'AIS est déclaratif : un nom ou une destination peuvent être erronés ou modifiés.",
      "Les grues et la forme des digues sont souvent plus discriminantes que le navire lui-même."
    ],
    "solution": [
      "L'historique AIS place le navire dans deux ports méditerranéens autour de la date. L'analyse de la photo (grues, digue, phare) et la comparaison avec les images satellite éliminent l'un des deux.",
      "L'imagerie datée montre un navire de silhouette compatible à quai dans le port retenu, et les infrastructures correspondent à la photo.",
      "Conclusion : port identifié avec une confiance élevée, date d'escale cohérente avec l'AIS. On rappelle que l'AIS peut être incomplet et que la silhouette floue ne permet pas une identification positive du navire par l'image seule ; la conclusion repose sur le croisement des sources."
    ]
  },
  {
    "id": "audit-perso",
    "domain": "OPSEC",
    "level": "Intermédiaire",
    "title": "Auditer sa propre exposition en ligne",
    "brief": "Avant de changer de poste, tu veux savoir ce qu'un recruteur ou un inconnu peut trouver sur toi en quelques clics : anciens comptes, photos, numéro, adresse, fuites.",
    "goal": "Réaliser un audit complet de ton empreinte numérique, prioriser les risques et nettoyer ce qui doit l'être.",
    "steps": [
      "Rechercher son nom exact, ses pseudos et ses adresses e-mail entre guillemets sur plusieurs moteurs, en images et sur les réseaux.",
      "Vérifier chaque adresse e-mail sur Have I Been Pwned et noter les services concernés.",
      "Cartographier les comptes oubliés (forums, anciens réseaux, sites de jeux, commentaires) et demander leur suppression ou anonymisation.",
      "Vérifier les réglages de confidentialité des réseaux actifs et limiter la visibilité des photos, listes d'amis et lieux.",
      "Demander le retrait des données personnelles auprès des annuaires et data brokers, et exercer ses droits RGPD (accès, effacement, déréférencement).",
      "Rejouer l'audit un mois plus tard pour vérifier l'effet des demandes et surveiller les nouvelles occurrences."
    ],
    "hints": [
      "Utilise un moteur de recherche différent de celui que tu utilises d'habitude : les résultats personnalisés masquent une partie de ta réel exposition.",
      "Les captures d'écran et archives peuvent survivre longtemps : demande la suppression à la source et le déréférencement aux moteurs."
    ],
    "solution": [
      "L'audit révèle typiquement un ancien forum exposant une adresse e-mail, des photos géolocalisées et un numéro professionnel. Les fuites concernent surtout des services sans enjeu, mais confirment que l'adresse est connue.",
      "Plan d'action : suppression des comptes inutilisés, passage des profils en privé, retrait des photos géolocalisées, opt-out des annuaires, alias e-mail pour les prochains services et mot de passe unique + 2FA partout.",
      "Conclusion : l'objectif n'est pas de disparaître mais de réduire la surface exploitable. Un audit est un processus récurrent, pas une opération unique."
    ]
  },
  {
    "id": "partage-document",
    "domain": "OPSEC",
    "level": "Avancé",
    "title": "Partager un document sensible en toute sécurité",
    "brief": "Tu dois transmettre un dossier confidentiel à un partenaire externe, avec des pièces jointes volumineuses et des contacts presse. Le partenaire utilise une messagerie grand public et un cloud personnel.",
    "goal": "Organiser un partage confidentiel, maîtrisé et révocable, sans fuite par métadonnées ou mauvaise configuration.",
    "steps": [
      "Définir les destinataires exacts, la durée d'accès et le canal autorisé : que doit voir chacun et jusqu'à quand ?",
      "Nettoyer les documents : métadonnées Office/PDF, commentaires, modifications suivies, noms de fichiers révélateurs.",
      "Chiffrer le dossier (conteneur chiffré ou archive chiffrée) et transmettre le secret par un canal séparé.",
      "Préférer un lien à expiration avec mot de passe et limitation du nombre de téléchargements, ou un dépôt chiffré de bout en bout (OnionShare, partage local).",
      "Vérifier que le partenaire utilise une boîte sécurisée et un mot de passe solide ; proposer un alias e-mail si nécessaire.",
      "Tenir une trace des accès, révoquer le partage à l'échéance et confirmer la destruction des copies si le contrat le prévoit."
    ],
    "hints": [
      "Chiffrer le fichier ne suffit pas si le mot de passe passe dans le même e-mail que le fichier.",
      "Les modifications suivies et les commentaires sont une source classique de fuite d'information."
    ],
    "solution": [
      "Le dossier est nettoyé, comprimé dans une archive chiffrée, déposé sur un espace à durée limitée avec un mot de passe transmis par Signal ou appel. Le lien est révoqué après l'échéance.",
      "Le partenaire est invité à stocker l'archive dans un espace chiffré et à supprimer les copies de travail. Les échanges ultérieurs passent par un canal dédié avec alias e-mail.",
      "Conclusion : la maîtrise repose sur la chaîne complète (support, accès, secret, durée, suppression) et sur une procédure convenue avec le partenaire, pas sur un seul outil."
    ]
  },
  {
    "id": "socmint-username-pivot",
    "domain": "SOCMINT",
    "level": "Intermédiaire",
    "title": "L'enquête du pseudo oublié : du forum obscur aux réseaux sociaux",
    "context": "Un analyste OSINT repère un pseudonyme unique ('ghost_watcher_404') sur un forum spécialisé inactif depuis 2021. L'objectif est de retrouver les comptes sociaux actuels de cette même personne.",
    "steps": [
      {
        "step": 1,
        "title": "Reconnaissance initiale des alias",
        "action": "L'analyste utilise WhatsMyName et Namechk pour tester le pseudo sur 300 plateformes. 4 correspondances exactes apparaissent (GitHub, Reddit, Twitter/X, Instagram)."
      },
      {
        "step": 2,
        "title": "Récupération des User IDs immuables",
        "action": "Sur Telegram et Twitter, l'analyste extrait les ID numériques pour se prémunir d'un futur changement de pseudo."
      },
      {
        "step": 3,
        "title": "Recoupement des avatars et style",
        "action": "L'avatar GitHub de l'utilisateur contient un détail graphique unique. Une recherche inversée (Google Lens) montre que la même illustration a été commentée sur un compte DeviantArt lié à un prénom réel."
      },
      {
        "step": 4,
        "title": "Conclusion de l'enquête",
        "action": "L'association du pseudo, de l'avatar et du prénom extrait du site secondaire permet d'identifier formellement la cible avec un niveau de confiance élevé."
      }
    ],
    "keyTakeaway": "Le recoupement croisé entre des pseudos anciens et des détails graphiques secondaires permet souvent de faire le pont vers des identités plus récentes."
  },
  {
    "id": "social-ceo-fraud-defense",
    "domain": "SOCIAL",
    "level": "Avancé",
    "title": "Déjouer une arnaque au président (BEC / CEO Fraud)",
    "context": "Un service comptable d'une PME reçoit un e-mail prétendument de son PDG en déplacement, ordonnant un virement bancaire urgent de 75 000 € pour une acquisition confidentielle.",
    "steps": [
      {
        "step": 1,
        "title": "Analyse de l'en-tête et de l'adresse",
        "action": "Le comptable remarque que l'adresse email utilise un domaine très proche (ex: `@entreprise-sec.com` au lieu de `@entreprise.com`), une technique de typosquatting."
      },
      {
        "step": 2,
        "title": "Détection du levier d'urgence",
        "action": "Le message insiste lourdement sur la confidentialité absolue et l'urgence immédiate pour éviter de perturber le marché."
      },
      {
        "step": 3,
        "title": "Application de la procédure de validation",
        "action": "Conformément aux consignes de sécurité, le comptable refuse d'exécuter l'ordre par mail et contacte directement le secrétariat du PDG par téléphone au numéro interne habituel."
      },
      {
        "step": 4,
        "title": "Signalement et résolution",
        "action": "Le secrétariat confirme qu'il s'agit d'une tentative d'usurpation. L'alerte est immédiatement remontée à l'équipe sécurité via le bouton de signalement."
      }
    ],
    "keyTakeaway": "La stricte application d'une règle de double validation hors ligne neutralise instantanément la pression psychologique de l'ingénierie sociale."
  },
  {
    "id": "socmint-bot-network",
    "domain": "SOCMINT",
    "level": "Avancé",
    "title": "Démantèlement d'un réseau de comptes coordonnés",
    "context": "Lors d'une élection locale, un analyste observe des centaines de comptes relayant exactement le même message en quelques minutes.",
    "steps": [
      {
        "step": 1,
        "title": "Cartographie des publications",
        "action": "L'analyste exporte les horodatages et identifie trois pics de publication parfaitement synchronisés sur 48 heures."
      },
      {
        "step": 2,
        "title": "Analyse des profils",
        "action": "Les comptes partagent des avatars générés, des bios vides et des dates de création regroupées sur la même semaine."
      },
      {
        "step": 3,
        "title": "Graphe d'interactions",
        "action": "Le graphe fait apparaître un nœud central et des grappes denses de comptes qui se suivent mutuellement."
      },
      {
        "step": 4,
        "title": "Conclusion",
        "action": "Le comportement coordonné inauthentique est documenté avec un niveau de confiance élevé, sans conclure à l'identité des opérateurs."
      }
    ],
    "keyTakeaway": "La synchronisation des publications et la structure du graphe sont plus fiables que l'analyse isolée de chaque compte."
  },
  {
    "id": "social-deepfake-cfo",
    "domain": "SOCIAL",
    "level": "Avancé",
    "title": "Le faux appel du directeur financier",
    "context": "Un comptable reçoit un appel en visioconférence d'une personne qui ressemble et parle exactement comme son directeur financier, exigeant un virement de 200 000 €.",
    "steps": [
      {
        "step": 1,
        "title": "Détection des anomalies",
        "action": "Le comptable remarque une respiration absente et un retard entre les lèvres et la voix."
      },
      {
        "step": 2,
        "title": "Application du protocole",
        "action": "Il coupe la communication et rappelle le numéro interne officiel du directeur."
      },
      {
        "step": 3,
        "title": "Validation",
        "action": "Le vrai directeur confirme n'avoir jamais fait cet appel et valide la procédure de signalement."
      },
      {
        "step": 4,
        "title": "Leçon organisationnelle",
        "action": "L'entreprise instaure un mot de passe de validation pour toute demande financière en visioconférence."
      }
    ],
    "keyTakeaway": "Une voix et un visage connus ne sont plus des preuves : la contre-vérification sur un canal secondaire est indispensable."
  }
];
