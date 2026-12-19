// updated: 2026-12-18
const COURSES = [
  {
    "domain": "OSINT",
    "title": "OSINT — Open Source Intelligence",
    "intro": "Collecter, vérifier et analyser des informations publiques, de façon légale et méthodique. C'est le socle de toute enquête.",
    "lessons": [
      {
        "level": "Débutant",
        "title": "Bases de l'OSINT",
        "objective": "Comprendre ce qu'est l'OSINT, ce qui est autorisé, et acquérir les réflexes de départ.",
        "tools": [
          "Google Dorking (GHDB)",
          "Wayback Machine",
          "WHOIS / ICANN Lookup",
          "WhatsMyName"
        ],
        "sections": [
          {
            "h": "Qu'est-ce que l'OSINT ?",
            "p": [
              "L'OSINT (Open Source Intelligence) est le renseignement produit à partir de sources ouvertes : sites web, réseaux sociaux publics, registres officiels, archives, images, métadonnées, presse, documents administratifs.",
              "Le mot clé est « ouvert » : l'information est accessible légalement, sans contourner d'authentification ni pénétrer un système. L'OSINT n'est donc pas du hacking : c'est une méthode d'enquête."
            ]
          },
          {
            "h": "Ce qui est autorisé… et ce qui ne l'est pas",
            "p": [
              "Autorisé : consulter un site public, lire un registre d'entreprises, interroger un moteur de recherche, regarder un profil public, analyser une image publiée.",
              "Interdit : deviner ou voler un mot de passe, accéder à un compte privé, acheter des données volées, harceler ou doxer une personne, contourner un paywall ou une authentification."
            ],
            "list": [
              "La légalité ne dépend pas de « c'est trouvable », mais de la façon dont tu l'as obtenu.",
              "Le respect de la vie privée et le RGPD s'appliquent même aux données publiques.",
              "En cas de doute sur une action : ne la fais pas."
            ]
          },
          {
            "h": "La question avant l'outil",
            "p": [
              "Les débutants ouvrent dix outils au hasard. Les professionnels commencent par une question précise : qui, quoi, où, quand, pourquoi. Sans objectif, tu collectes du bruit.",
              "Formule une hypothèse de travail et note ce qui la validerait ou l'invaliderait. C'est ce qui distingue une enquête d'une simple curiosité."
            ]
          },
          {
            "h": "Documenter pour être crédible",
            "p": [
              "Chaque élément collecté doit être traçable : URL, date et heure, requête utilisée, capture d'écran. Une conclusion sans source datée ne vaut rien.",
              "Cette discipline te protège aussi : elle prouve que tu étais sur des sources publiques et te permet de refaire le chemin."
            ]
          }
        ],
        "takeaways": [
          "OSINT = sources publiques, légalement accessibles, sans intrusion.",
          "On définit l'objectif avant de choisir un outil.",
          "On documente chaque preuve : URL, date, requête, capture.",
          "Le doute sur la légalité = on s'abstient."
        ],
        "mistakes": [
          "Confondre OSINT et piratage : l'OSINT ne donne aucun droit d'accès.",
          "Collecter sans objectif puis « voir ce qu'on trouve ».",
          "Oublier de noter la date : une info peut être obsolète."
        ],
        "exercise": {
          "q": "Un site public affiche accidentellement un fichier de contacts. Peux-tu l'exploiter en OSINT ?",
          "a": "Non. Même public, son exploitation peut violer la vie privée et le cadre légal. L'OSINT ne justifie pas l'usage de données personnelles exposées par erreur."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Méthode et pivot",
        "objective": "Savoir enchaîner les indices (pivot) et cibler ses recherches sans se perdre.",
        "tools": [
          "Epieos",
          "Maigret",
          "Hunter.io",
          "DNSDumpster",
          "crt.sh"
        ],
        "sections": [
          {
            "h": "Le pivot, moteur de l'enquête",
            "p": [
              "Pivoter, c'est repartir d'un élément trouvé (pseudo, e-mail, domaine, IP, image, numéro) pour en découvrir d'autres. Chaque pivot élargit la carte, mais doit rester relié au point de départ.",
              "Exemple : un pseudo mène à un profil GitHub, qui expose un e-mail, qui mène à un domaine, qui mène à une IP et à des sous-domaines."
            ]
          },
          {
            "h": "Les opérateurs de recherche",
            "p": [
              "Les moteurs acceptent des opérateurs puissants : « site: » limite à un domaine, « filetype: » cible un format, « inurl: » cherche dans l'URL, les guillemets imposent une expression exacte.",
              "C'est la base du Google Dorking : trouver des documents indexés, des pages de connexion, des annuaires ouverts, des fuites de configuration."
            ],
            "list": [
              "site:exemple.com filetype:pdf",
              "inurl:admin site:exemple.com",
              "« prénom nom » « ville »",
              "« @exemple.com » -site:exemple.com"
            ]
          },
          {
            "h": "Corroborer pour éviter les faux positifs",
            "p": [
              "Un même pseudo sur deux plateformes ne prouve pas qu'il s'agit de la même personne. Il faut recouper : avatar, bio, liens, style d'écriture, horaires, centres d'intérêt.",
              "La corroboration, c'est exiger plusieurs indices indépendants avant d'attribuer. C'est ce qui sépare une intuition d'une conclusion défendable."
            ]
          },
          {
            "h": "Vérifier la fraîcheur",
            "p": [
              "Une information peut avoir été vraie puis être devenue fausse : ancien WHOIS, profil supprimé, page archivée, numéro réattribué.",
              "La date fait partie de la preuve. Compare les versions (Wayback Machine) et privilégie les sources récentes quand la fraîcheur compte."
            ]
          }
        ],
        "takeaways": [
          "Un pivot relie un indice à de nouveaux indices, sans casser la chaîne.",
          "Les opérateurs de recherche ciblent au lieu de noyer.",
          "Aucune attribution sur un seul indice : il faut corroborer.",
          "Toujours dater l'information."
        ],
        "mistakes": [
          "Prendre un homonyme pour la cible.",
          "Conclure à partir d'une seule source.",
          "Utiliser une donnée ancienne comme si elle était actuelle."
        ],
        "exercise": {
          "q": "Tu trouves le pseudo « kestrel_ops » sur deux sites avec le même lien de portfolio. Est-ce suffisant pour affirmer que c'est la même personne ?",
          "a": "Non, mais c'est un indice fort. Il faut confirmer avec d'autres pivots indépendants (e-mail associé, historique, style, avatar, métadonnées) avant toute attribution."
        }
      },
      {
        "level": "Avancé",
        "title": "Analyse et validation",
        "objective": "Transformer des données brutes en renseignement fiable et évaluer son niveau de confiance.",
        "tools": [
          "Maltego",
          "SpiderFoot",
          "Shodan",
          "VirusTotal",
          "urlscan.io"
        ],
        "sections": [
          {
            "h": "Le cycle du renseignement",
            "p": [
              "Tout travail sérieux suit un cycle : besoin → collecte → traitement → analyse → diffusion → retour. Sauter l'analyse, c'est livrer des données, pas du renseignement.",
              "À chaque étape, on peut revenir en arrière : une analyse révèle souvent un besoin d'information manquant."
            ]
          },
          {
            "h": "Fiabilité de la source et niveau de confiance",
            "p": [
              "Toutes les sources ne se valent pas. Une source primaire officielle (registre, document) diffère d'un commentaire anonyme. On évalue la crédibilité et l'intérêt de la source.",
              "On distingue ensuite fait observé, hypothèse et conclusion, avec un niveau de confiance (faible, moyen, élevé). C'est ce qui rend le rapport honnête et utilisable."
            ]
          },
          {
            "h": "Les biais qui trompent",
            "p": [
              "Le biais de confirmation pousse à ne retenir que ce qui valide l'hypothèse. Le biais de disponibilité favorise l'info facile à trouver. Les deux fabriquent des erreurs.",
              "La parade : chercher activement les éléments qui contredisent, et documenter aussi les impasses."
            ]
          },
          {
            "h": "Métadonnées et corrélation",
            "p": [
              "EXIF, horodatage, nom de fichier, auteur d'un PDF sont des indices précieux mais falsifiables. On les recoupe, on ne les sacralise pas.",
              "La corrélation consiste à faire parler plusieurs sources ensemble : une date + un lieu + un événement concordant valent mieux qu'un seul indice spectaculaire."
            ]
          }
        ],
        "takeaways": [
          "Le cycle du renseignement structure le travail de bout en bout.",
          "On sépare faits, hypothèses et conclusions, avec un niveau de confiance.",
          "On combat le biais de confirmation en cherchant le contradictoire.",
          "Les métadonnées sont des indices, pas des preuves."
        ],
        "mistakes": [
          "Présenter une supposition comme une certitude.",
          "Ignorer les indices qui contredisent l'hypothèse.",
          "Confondre corrélation et causalité."
        ],
        "exercise": {
          "q": "Deux sources se contredisent sur la date d'un événement. Que fais-tu ?",
          "a": "Tu ne choisis pas arbitrairement : tu cherches une source primaire, tu dates chaque version, tu indiques la contradiction et ton niveau de confiance dans le rapport."
        }
      },
      {
        "level": "Expert",
        "title": "OPSEC d'enquête & traçabilité",
        "objective": "Mener une investigation sensible sans s'exposer ni contaminer les preuves.",
        "tools": [
          "theHarvester",
          "OWASP Amass",
          "Intelligence X",
          "Hunchly/notes (concept)",
          "Tor Browser"
        ],
        "sections": [
          {
            "h": "Rester passif",
            "p": [
              "La posture par défaut est l'observation passive : pas de like, pas de follow, pas de message, pas de vue de story si elle révèle ton compte. Chaque interaction alerte et laisse une trace.",
              "Si une interaction est indispensable, elle se fait depuis une identité dédiée, jamais depuis ton compte personnel."
            ]
          },
          {
            "h": "Séparer les identités et l'infrastructure",
            "p": [
              "Un persona d'enquête = e-mail dédié, pseudo dédié, navigateur/profil dédié, idéalement machine virtuelle ou appareil séparé. On ne mélange jamais perso et enquête.",
              "La contamination croisée (même photo, même style, même horaire, même IP) est la première cause d'attribution accidentelle."
            ]
          },
          {
            "h": "Préserver la preuve",
            "p": [
              "Capture l'URL complète, la date/heure, la page telle qu'affichée, et si possible un hash du fichier. Ne modifie jamais l'original.",
              "Une chaîne de preuve claire permet de démontrer ce que tu as vu, quand, et comment. C'est la base d'un rapport crédible."
            ]
          },
          {
            "h": "Rédiger un rapport utilisable",
            "p": [
              "Structure : périmètre et mandat, synthèse, faits et sources, analyse, niveau de confiance, limites, annexes (captures numérotées).",
              "Le lecteur doit pouvoir refaire le chemin. Un bon rapport dit aussi ce qu'on ne sait pas."
            ]
          }
        ],
        "takeaways": [
          "Passif par défaut ; toute interaction est une trace.",
          "Identités et environnements strictement séparés.",
          "Preuves horodatées, intactes, reproductibles.",
          "Un rapport sépare faits, hypothèses et limites."
        ],
        "mistakes": [
          "Utiliser son compte perso « juste une fois ».",
          "Modifier ou recompresser une preuve.",
          "Publier des conclusions avant vérification."
        ],
        "exercise": {
          "q": "Tu dois consulter le profil public d'une cible. Quel est le risque si tu le fais depuis ton compte personnel ?",
          "a": "Tu apparais dans ses vues/notifications, tu relies ton identité à l'enquête et tu peux alerter la cible. Il faut un persona et un environnement dédiés, en mode passif."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Adresses e-mail et numéros de téléphone",
        "objective": "Exploiter un e-mail ou un numéro comme pivot, de façon passive et légale.",
        "tools": [
          "Holehe",
          "Epieos",
          "Have I Been Pwned",
          "PhoneInfoga",
          "Google Dorking / GHDB"
        ],
        "sections": [
          {
            "h": "Anatomie d'un e-mail",
            "p": [
              "Une adresse se compose d'une partie locale (avant @) et d'un domaine (après @). Le domaine révèle l'organisation ; les enregistrements MX indiquent quel service héberge la messagerie (Google, Microsoft, Proton, serveur interne).",
              "La partie locale peut réapparaître ailleurs (forums, code, documents) et devenir un pivot."
            ]
          },
          {
            "h": "Vérifier sans contacter",
            "p": [
              "Holehe teste si une adresse est inscrite sur de nombreux services via les formulaires publics de récupération de compte, sans envoyer d'e-mail à la cible.",
              "Epieos agrège des indices publics, Have I Been Pwned signale les fuites connues, Hunter.io aide à comprendre les formats professionnels d'un domaine."
            ]
          },
          {
            "h": "Numéros : normaliser puis varier",
            "p": [
              "On normalise au format international E.164 (+33 6 12 34 56 78, sans le zéro initial). Cela identifie le pays, le type de ligne et l'opérateur d'origine.",
              "Sur le web, un numéro s'écrit de mille façons. On teste les variantes (espaces, points, tirets, format international) dans les moteurs et annuaires."
            ]
          },
          {
            "h": "Limites à connaître",
            "p": [
              "Un indicatif ne donne pas une position en temps réel. Un numéro peut être VoIP, réattribué ou usurpé (caller ID spoofing).",
              "Une présence dans une fuite ne prouve pas que le compte est actif. On reste prudent et on ne tente jamais d'accéder à un compte tiers."
            ]
          }
        ],
        "takeaways": [
          "L'e-mail est un pivot : domaine (MX) + partie locale.",
          "Outils passifs : Holehe, Epieos, HIBP, Hunter.",
          "Numéro : normaliser en E.164 puis tester les variantes.",
          "Fuite ≠ compte actif ; indicatif ≠ position."
        ],
        "mistakes": [
          "Croire qu'un numéro localise une personne en temps réel.",
          "Tenter de se connecter avec une adresse trouvée.",
          "Oublier les variantes d'écriture d'un numéro."
        ],
        "exercise": {
          "q": "Tu as l'adresse j.moreau@novatech-solutions.fr. Quelle piste technique explores-tu sur le domaine ?",
          "a": "Les enregistrements MX et le WHOIS/DNS du domaine (hébergeur mail, services), puis les sous-domaines via crt.sh, pour cartographier l'organisation — sans contacter la cible."
        }
      },
      {
        "level": "Avancé",
        "title": "Noms de domaine, DNS et infrastructure web",
        "objective": "Cartographier passivement la surface technique d'un domaine sans le scanner.",
        "tools": [
          "crt.sh",
          "Subfinder",
          "DNSDumpster",
          "urlscan.io",
          "WHOIS/ICANN Lookup"
        ],
        "sections": [
          {
            "h": "Lire le DNS",
            "p": [
              "Le DNS traduit un nom en ressources. Chaque type d'enregistrement livre un indice : A/AAAA (IP), MX (mail), NS (serveurs de noms), TXT (SPF, DMARC, vérifications de services comme Google ou Microsoft).",
              "Un enregistrement TXT de type « v=spf1 include:_spf.google.com… » révèle par exemple l'usage de Google Workspace pour le mail."
            ]
          },
          {
            "h": "La transparence des certificats",
            "p": [
              "Chaque certificat HTTPS est journalisé publiquement (Certificate Transparency). crt.sh permet de retrouver les sous-domaines pour lesquels un certificat a été émis.",
              "C'est une mine : environnements de préproduction, VPN, portails oubliés, parfois non indexés par les moteurs."
            ]
          },
          {
            "h": "Énumération passive",
            "p": [
              "Subfinder et Amass (en mode passif) agrègent des sources publiques pour lister des sous-domaines. DNSDumpster et SecurityTrails ajoutent une vue historique.",
              "urlscan.io montre les requêtes et ressources chargées par une page ; Wayback Machine montre les versions passées. On observe sans toucher la cible."
            ]
          },
          {
            "h": "Passif vs actif",
            "p": [
              "La reconnaissance passive lit des données déjà publiées. La reconnaissance active (scan de ports, brute force de répertoires) contacte directement la cible et exige une autorisation écrite.",
              "Confondre les deux est une faute méthodologique et souvent légale."
            ]
          }
        ],
        "takeaways": [
          "A/AAAA, MX, NS, TXT racontent l'infrastructure.",
          "crt.sh révèle des sous-domaines via les certificats.",
          "Subfinder/Amass/DNSDumpster pour l'énumération passive.",
          "Le scan actif nécessite une autorisation."
        ],
        "mistakes": [
          "Scanner un domaine sans autorisation.",
          "Prendre un sous-domaine ancien pour un service actif.",
          "Ignorer les enregistrements TXT (services tiers)."
        ],
        "exercise": {
          "q": "Un TXT contient « v=spf1 include:_spf.google.com include:spf.protection.outlook.com -all ». Qu'en déduis-tu ?",
          "a": "L'organisation utilise probablement Google Workspace et Microsoft 365 pour le mail, et « -all » indique une politique SPF stricte (les serveurs non listés sont rejetés)."
        }
      },
      {
        "level": "Avancé",
        "title": "Adresses IP, réseaux et services exposés",
        "objective": "Qualifier une IP (propriétaire, réputation, exposition) sans interaction intrusive.",
        "tools": [
          "IPinfo",
          "Shodan",
          "Censys",
          "VirusTotal",
          "BGP.Tools"
        ],
        "sections": [
          {
            "h": "ASN et BGP",
            "p": [
              "Internet est découpé en Systèmes Autonomes, chacun identifié par un ASN (ex. AS16276 OVH, AS13335 Cloudflare). Un AS annonce des blocs d'IP (CIDR) via BGP.",
              "Identifier l'ASN d'une IP (IPinfo, RIPEstat, BGP.Tools) permet de savoir qui la gère : FAI, hébergeur, entreprise."
            ]
          },
          {
            "h": "Réputation",
            "p": [
              "VirusTotal agrège détections et résolutions DNS passives. AbuseIPDB recense les signalements. GreyNoise distingue le bruit de fond des scanners des attaques ciblées.",
              "Cela aide à interpréter une IP vue dans des logs sans contact direct."
            ]
          },
          {
            "h": "Services exposés",
            "p": [
              "Shodan et Censys indexent en continu les ports ouverts, bannières et certificats exposés sur Internet. Les consulter, c'est lire un index existant — pas scanner la cible.",
              "On peut filtrer par organisation, port, certificat ou empreinte de favicon pour regrouper une infrastructure."
            ]
          },
          {
            "h": "Ne pas surinterpréter",
            "p": [
              "Une IP n'identifie jamais une personne : elle peut être partagée (CGNAT), dynamique, derrière un VPN, un proxy ou Tor.",
              "La géolocalisation IP pointe souvent vers un nœud opérateur ou un datacenter, pas un domicile."
            ]
          }
        ],
        "takeaways": [
          "ASN/BGP situent une IP dans une organisation.",
          "Réputation = VirusTotal, AbuseIPDB, GreyNoise.",
          "Shodan/Censys = index passif de services exposés.",
          "Une IP ≠ une personne."
        ],
        "mistakes": [
          "Confondre géolocalisation IP et adresse réelle.",
          "Scanner directement au lieu de consulter Shodan.",
          "Ignorer VPN, CGNAT et Tor."
        ],
        "exercise": {
          "q": "Une IP de tes logs appartient à DigitalOcean et GreyNoise la classe « mass scanner ». Quelle conclusion ?",
          "a": "Probablement un scan automatisé depuis un serveur cloud, pas une attaque ciblée. Cela reste à confirmer par d'autres logs ; ce n'est pas une attribution à une personne."
        }
      },
      {
        "level": "Expert",
        "title": "Vérification d'images et d'informations (IMINT)",
        "objective": "Vérifier l'origine et l'authenticité d'une image avant de l'exploiter.",
        "tools": [
          "ExifTool",
          "Google Lens",
          "TinEye",
          "Yandex Images",
          "InVID-WeVerify"
        ],
        "sections": [
          {
            "h": "Préserver la preuve",
            "p": [
              "Télécharge le fichier original, note l'URL et la date de collecte, ne le recompresse pas. Chaque manipulation détruit des indices.",
              "Pour un fichier sensible, travaille en local : ne l'envoie pas sur un service tiers."
            ]
          },
          {
            "h": "Métadonnées",
            "p": [
              "EXIF/IPTC/XMP peuvent contenir appareil, date, logiciel et parfois GPS. ExifTool les lit en local.",
              "Attention : les réseaux sociaux retirent souvent les métadonnées ; leur absence n'est pas suspecte, et leur présence peut être falsifiée."
            ]
          },
          {
            "h": "Recherche inversée multi-moteurs",
            "p": [
              "Google Lens excelle sur les objets et le texte, Yandex sur les lieux et paysages, TinEye retrouve les occurrences les plus anciennes, Bing permet de recadrer un détail.",
              "On soumet l'image entière puis des recadrages ciblés (enseigne, plaque, bâtiment)."
            ]
          },
          {
            "h": "Analyse forensique légère",
            "p": [
              "L'ELA (Error Level Analysis) met en évidence des différences de compression, parfois révélatrices de retouche. FotoForensics et Forensically l'implémentent.",
              "C'est un indice, pas une preuve : beaucoup de faux positifs. On replace toujours l'image dans son contexte (source, date, cohérence)."
            ]
          }
        ],
        "takeaways": [
          "Original préservé, analyse en local.",
          "EXIF = indice, pas preuve ; son absence est normale.",
          "Recherche inversée sur plusieurs moteurs + recadrages.",
          "ELA aide mais ne conclut pas."
        ],
        "mistakes": [
          "Uploader une pièce sensible sur un site public.",
          "Conclure sur une seule correspondance visuelle.",
          "Croire qu'une image sans EXIF est fausse."
        ],
        "exercise": {
          "q": "Une photo est republiée avec un logo ajouté. Comment retrouves-tu l'originale ?",
          "a": "Recherche inversée multi-moteurs (Yandex pour le lieu, TinEye pour les occurrences datées), recadrage sur des détails non modifiés, puis vérification des occurrences les plus anciennes."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Réseaux sociaux, profils et graphes sociaux",
        "objective": "Exploiter les profils publics pour reconstituer un réseau de relations et de centres d'intérêt sans franchir la ligne rouge.",
        "tools": [
          "WhatsMyName",
          "Maigret",
          "Wayback Machine",
          "Google Dorking / GHDB"
        ],
        "sections": [
          {
            "h": "Ce que révèle un profil public",
            "p": [
              "Un profil public n'est pas seulement une bio : c'est un ensemble de métadonnées visibles (date de création, fréquence de publication, abonnements, abonnés, photos marquées, liens externes, langue, fuseau horaire probable). Pris isolément, chaque élément est faible ; recoupés, ils deviennent structurants.",
              "Commence par une lecture méthodique : identifiant exact, variantes du pseudo, nom affiché, photo de profil, bannière, lien externe, adresse e-mail de contact éventuelle. Capture tout (URL, date, horodatage) avant que le profil ne change."
            ],
            "list": [
              "Archiver la page avec Wayback Machine ou une capture datée",
              "Noter les identifiants et URL canoniques de chaque compte",
              "Repérer les liens sortants (portfolio, site, boutique, autres réseaux)",
              "Relever les indices de langue, de localisation et de temporalité"
            ]
          },
          {
            "h": "Construire un graphe plutôt qu'une liste",
            "p": [
              "Un graphe social relie des personnes, comptes, contenus et lieux. Trace les comptes, puis les liens : qui commente régulièrement qui, qui est tagué sur les photos, quels groupes ou événements sont partagés. Les liens répétés dans le temps comptent plus que les interactions isolées.",
              "Le graphe permet de séparer les liens forts (famille, collègues, association locale) des liens faibles (un simple abonnement). Pour une enquête, ce sont souvent les liens faibles qui ouvrent de nouvelles pistes : un événement, une école, un club, un employeur."
            ],
            "list": [
              "Liens forts : interactions fréquentes, photos communes, tags mutuels",
              "Liens faibles : abonnements, commentaires ponctuels, partages",
              "Communautés : groupes, pages, événements, serveurs publics",
              "Points pivots : un lieu, une association, un pseudo secondaire"
            ]
          },
          {
            "h": "Repérer les faux profils et l'inauthenticité",
            "p": [
              "Un compte peut être authentique avec peu de contenu, ou fabriqué avec beaucoup d'activité. Cherche les incohérences : date de création très récente, abonnements massifs en peu de temps, photos volées, contenu générique, horaires de publication anormaux, interactions uniquement dirigées vers un sujet ou un camp.",
              "Pour vérifier des photos, compare-les avec une recherche d'image inversée et vérifie leur première date d'apparition publique. Pour les pseudos, teste une variante dans les moteurs de recherche et les archives. Documente chaque hypothèse et le niveau de confiance associé."
            ],
            "list": [
              "Ancienneté et régularité du compte",
              "Cohérence biographique et géographique",
              "Originalité des images (reverse search)",
              "Réseau d'interactions : diversifié ou monothématique"
            ]
          },
          {
            "h": "Limites déontologiques",
            "p": [
              "Les informations publiques restent des données personnelles. Le fait qu'un contenu soit accessible ne justifie ni le harcèlement, ni la collecte massive, ni la diffusion. Dans un cadre professionnel, limite-toi à ce qui est nécessaire à l'objectif et conserve une trace des sources.",
              "Ne crée pas de faux compte pour entrer en contact avec une cible sans cadre légal et sans validation hiérarchique : l'ingénierie sociale est strictement encadrée et peut constituer une infraction."
            ]
          }
        ],
        "takeaways": [
          "Un profil isolé ne prouve rien : privilégie toujours le recoupement de plusieurs indices indépendants.",
          "Archive chaque page avant qu'elle ne soit modifiée ou supprimée.",
          "Les liens entre comptes (tags, commentaires, groupes) valent souvent plus que le contenu du profil lui-même.",
          "Reste dans le strict nécessaire et documente chaque source consultée."
        ],
        "mistakes": [
          "Conclure qu'un pseudo identique désigne forcément la même personne.",
          "Oublier d'archiver une page qui peut disparaître à tout moment.",
          "Collecter en masse des données personnelles sans finalité précise."
        ],
        "exercise": {
          "q": "Un compte photo partage ses clichés sur deux plateformes avec le même pseudo et le même lien de portfolio. Quel élément constitue le pivot le plus solide pour confirmer qu'il s'agit du même auteur ?",
          "a": "Le lien externe commun (portfolio) est un pivot fort : il permet de vérifier l'identité de l'auteur à partir d'une ressource unique et indépendante du pseudo, puis de relier les deux comptes par des indices concordants (thème, style, chronologie)."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Fuites de données et identifiants exposés",
        "objective": "Comprendre ce qu'est une fuite de données, l'utiliser pour la protection (et non l'intrusion) et vérifier l'exposition d'un e-mail ou d'un domaine.",
        "tools": [
          "Have I Been Pwned",
          "Intelligence X",
          "Epieos",
          "Holehe"
        ],
        "sections": [
          {
            "h": "Anatomie d'une fuite de données",
            "p": [
              "Une fuite (data breach) survient lorsqu'un service laisse échapper des données qu'il détenait : identifiants, e-mails, mots de passe hachés ou en clair, numéros de téléphone, adresses, données de facturation. Les données sont parfois revendues, parfois publiées gratuitement, parfois simplement rendues accessibles par erreur.",
              "Toutes les fuites ne se valent pas : une base de pseudonymes n'a pas le même impact qu'une base de cartes bancaires. Pour l'analyse, on s'intéresse au type de données, à la date, au service concerné et aux recoupements possibles."
            ],
            "list": [
              "Données d'identification : e-mail, pseudo, identifiant client",
              "Secrets : mots de passe (hachés ou clairs), jetons d'API, clés privées",
              "Données sensibles : téléphone, adresse, date de naissance, pièces d'identité",
              "Métadonnées : dates, IP, user-agent, journaux de connexion"
            ]
          },
          {
            "h": "Vérifier une exposition sans franchir la ligne",
            "p": [
              "Pour savoir si une adresse e-mail apparaît dans une fuite connue, Have I Been Pwned reste la référence : il indique les services concernés et les types de données, sans révéler les mots de passe. Pour un domaine entier, on peut interroger les services de surveillance d'exposition.",
              "Il est interdit et contraire à l'éthique d'utiliser des identifiants fuités pour se connecter à un compte tiers : c'est une atteinte à un système d'information. Dans un cadre défensif (audit de son organisation), on vérifie l'exposition, on impose la réinitialisation et on cherche les réutilisations de mots de passe."
            ],
            "list": [
              "Vérifier l'adresse sur Have I Been Pwned",
              "Identifier les services où le mot de passe était réutilisé",
              "Réinitialiser et activer une authentification à deux facteurs",
              "Ne jamais tester un identifiant sur un service tiers"
            ]
          },
          {
            "h": "Ce que les fuites révèlent d'une organisation",
            "p": [
              "Sur le plan OSINT, une fuite peut révéler des conventions de nommage d'e-mails, des prestataires, des sous-domaines internes ou des outils utilisés. C'est précieux pour cartographier la surface d'exposition d'une entreprise, et pour préparer une campagne de sensibilisation au phishing.",
              "Attention au mirage : beaucoup de bases circulent avec des données obsolètes, mélangées ou inventées. Corrèle toujours avec une source indépendante (site officiel, WHOIS, LinkedIn public, communiqués) avant de présenter une information comme fiable."
            ]
          }
        ],
        "takeaways": [
          "Have I Been Pwned permet de vérifier une exposition sans exposer les secrets.",
          "Réutiliser un mot de passe fuité sur plusieurs services est le risque principal.",
          "Une fuite est une source à corroborer : les bases qui circulent contiennent beaucoup de bruit.",
          "Tester des identifiants fuités sur un service tiers est illégal."
        ],
        "mistakes": [
          "Utiliser des identifiants trouvés dans une fuite pour accéder à un compte.",
          "Présenter comme certaine une donnée issue d'une base non vérifiée.",
          "Oublier de vérifier si la personne a donné son consentement pour un audit."
        ],
        "exercise": {
          "q": "Un collaborateur apprend que son adresse professionnelle apparaît dans une fuite de données d'un forum il y a trois ans. Quelle est la première action recommandée ?",
          "a": "Vérifier les services et types de données concernés via Have I Been Pwned, réinitialiser immédiatement les comptes où ce mot de passe a pu être réutilisé, activer le 2FA, puis vérifier s'il existe d'autres expositions. On conserve une trace de l'incident pour l'équipe sécurité."
        }
      },
      {
        "level": "Avancé",
        "title": "Entreprises, marchés et sanctions : l'OSINT corporate",
        "objective": "Cartographier une entreprise légitimement : dirigeants, filiales, finances publiques, marchés remportés, sanctions et liens d'affaires.",
        "tools": [
          "Pappers",
          "Annuaire des Entreprises",
          "OpenCorporates",
          "OCCRP Aleph",
          "OpenSanctions"
        ],
        "sections": [
          {
            "h": "Registres et documents officiels",
            "p": [
              "En France, Pappers et l'Annuaire des Entreprises (data.gouv) donnent l'identité, le SIREN, le siège, les dirigeants, les comptes déposés et les événements. À l'international, OpenCorporates agrège des registres nationaux, et les registres locaux (Companies House au Royaume-Uni, Handelsregister en Allemagne) restent la source primaire.",
              "Les comptes annuels déposés sont une mine d'or : chiffre d'affaires, résultat, effectifs, participations, comptes courants d'associés. Compare toujours les dates et privilégie les documents déposés aux résumés de sites tiers."
            ],
            "list": [
              "Identité : dénomination, SIREN/SIRET, forme juridique",
              "Dirigeants et bénéficiaires effectifs (quand ils sont publiés)",
              "Comptes annuels et événements (augmentation de capital, procédure)",
              "Participations et filiales via les comptes et les annonces légales"
            ]
          },
          {
            "h": "Marchés publics, brevets et offres d'emploi",
            "p": [
              "Les marchés publics (BOAMP, TED pour l'Europe, portails de marchés) révèlent les clients, les montants, les périodes et parfois les sous-traitants. Les brevets publiés (Google Patents, OEB, USPTO) montrent les axes de R&D et les inventeurs. Les offres d'emploi trahissent la stack technique, les projets et les implantations.",
              "Recoupe ces trois sources avec les communiqués et la presse spécialisée : une entreprise qui recrute massivement des profils cloud et qui gagne des marchés publics de vidéosurveillance raconte une stratégie que ne dit pas son site vitrine."
            ],
            "list": [
              "Marchés publics : attributaires, montants, durée, sous-traitance",
              "Brevets : technologies, inventeurs, déposants, dates",
              "Offres d'emploi : outils, langages, localisations, croissance",
              "Presse et communiqués : annonces, partenariats, crises"
            ]
          },
          {
            "h": "Sanctions, réputation et limites",
            "p": [
              "Les listes de sanctions (UE, ONU, OFAC, Trésor britannique) et des bases comme OpenSanctions permettent de vérifier si une personne ou une entité est sanctionnée ou politiquement exposée. OCCRP Aleph donne accès à des dizaines de milliers de documents d'enquête.",
              "Attention aux homonymes : une correspondance de nom n'est jamais une preuve. Vérifie date de naissance, nationalité, fonction, adresse, liens de parenté. Distingue clairement les faits sourcés, les déductions et les simples allégations de presse."
            ]
          }
        ],
        "takeaways": [
          "Les registres officiels et les comptes déposés priment sur les résumés commerciaux.",
          "Croiser marchés publics, brevets et recrutements révèle la stratégie réelle d'une entreprise.",
          "Une correspondance de nom dans une liste de sanctions exige une vérification d'identité complète.",
          "Sépare toujours faits, inférences et allégations dans tes notes."
        ],
        "mistakes": [
          "Confondre deux entreprises homonymes ou deux dirigeants ayant le même nom.",
          "Se contenter d'un site vitrine ou d'un agrégateur payant sans remonter à la source.",
          "Attribuer une sanction à une personne sans vérifier date de naissance et nationalité."
        ],
        "exercise": {
          "q": "Une PME française veut vérifier si son futur partenaire étranger est lié à une entité sanctionnée. Quelle démarche est la plus rigoureuse ?",
          "a": "Identifier précisément l'entité (dénomination, pays, dirigeants, identifiants), interroger les listes officielles et OpenSanctions, puis recouper avec les registres locaux et les bénéficiaires effectifs. Toute correspondance de nom est traitée comme une alerte à confirmer par des identifiants supplémentaires, pas comme une preuve."
        }
      },
      {
        "level": "Expert",
        "title": "Sources temps réel : transports et blockchain",
        "objective": "Exploiter les données publiques de suivi (avions, navires) et de registres blockchain en comprenant leurs forces, leurs angles morts et leurs implications éthiques.",
        "tools": [
          "Flightradar24",
          "MarineTraffic",
          "ADS-B Exchange",
          "Etherscan"
        ],
        "sections": [
          {
            "h": "Suivi aérien : ADS-B et opportunités",
            "p": [
              "Les avions diffusent leur position, altitude et vitesse via ADS-B ; des réseaux de récepteurs bénévoles alimentent des plateformes comme Flightradar24 ou ADS-B Exchange. On peut suivre un vol, vérifier un aéroport de départ ou d'arrivée, détecter des routes inhabituelles ou des appareils appartenant à un opérateur.",
              "Angles morts : tous les avions ne sont pas couverts en temps réel, certains coupent leur transpondeur, les zones de conflit sont mal couvertes et les données peuvent être retardées. Un hexadémarqueur (ICAO24) identifie l'appareil, mais un changement d'immatriculation ou de propriétaire brouille les pistes."
            ],
            "list": [
              "ICAO24 : adresse unique de l'appareil",
              "Callsign : indicatif du vol, pas toujours identique à l'appareil",
              "Historique : routes passées, aéroports fréquentés",
              "Limites : couverture, délais, transpondeur coupé, données militaires"
            ]
          },
          {
            "h": "Suivi maritime : AIS et zones d'ombre",
            "p": [
              "Les navires émettent des messages AIS (identité, position, cap, vitesse, destination) relayés par des satellites et des stations côtières. MarineTraffic et ses concurrents les agrègent. On peut suivre un navire, identifier son propriétaire ou son affréteur, et repérer des comportements anormaux (extinction AIS, transbordements, routes aberrantes).",
              "L'AIS est déclaratif : un pavillon peut être de complaisance, un nom peut changer, et la couverture est inégale selon les zones. Croise toujours avec les registres maritimes, les douanes, les images satellites et les communiqués de l'armateur."
            ],
            "list": [
              "MMSI / IMO : identifiants du navire",
              "Type de navire, pavillon, destination déclarée",
              "Signaux faibles : AIS éteint, vitesse anormale, détour",
              "Sources complémentaires : images satellite, ports, douanes"
            ]
          },
          {
            "h": "Blockchain : registres ouverts, acteurs opaques",
            "p": [
              "Une blockchain publique est un registre infalsifiable et lisible par tous. Etherscan (Ethereum) ou les explorateurs Bitcoin permettent de suivre des flux entre adresses, identifier des contrats et des jetons, et repérer des adresses liées à des services connus (exchange, mixeur).",
              "Le grand malentendu : la blockchain est pseudonyme, pas anonyme. Relier une adresse à une personne exige des points de contact externes (KYC d'un exchange, Adresse IP, fuite, annonce publique). Les mixeurs et les bridges compliquent le suivi et soulèvent des questions juridiques. On ne publie jamais une attribution sans preuves solides."
            ],
            "list": [
              "Adresse : identifiant public, pas une identité",
              "Transaction : montant, horodatage, frais, entrées/sorties",
              "Heuristiques : réutilisation d'adresse, regroupement de sorties, services connus",
              "Limites : mixeurs, bridges, exchanges, erreurs d'attribution"
            ]
          }
        ],
        "takeaways": [
          "ADS-B et AIS sont des sources déclaratives et incomplètes : croise-les avec d'autres sources.",
          "Les identifiants techniques (ICAO24, MMSI, IMO, adresse blockchain) sont des clés de pivot, pas des preuves d'identité.",
          "La blockchain est pseudonyme : l'attribution à une personne exige des données externes.",
          "Ne conclus jamais à une attribution sensible sans preuves convergentes et vérifiées."
        ],
        "mistakes": [
          "Croire que l'absence d'un avion sur une carte signifie qu'il n'a jamais volé.",
          "Attribuer une adresse blockchain à une personne sur la seule base d'un montant ou d'un échange.",
          "Confondre un indicatif de vol (callsign) avec l'identité de l'appareil."
        ],
        "exercise": {
          "q": "Un navire disparaît d'AIS pendant 12 heures puis réapparaît avec une destination différente. Quelles vérifications fais-tu avant de conclure à une manœuvre suspecte ?",
          "a": "On vérifie la couverture satellite et les zones d'ombre, les messages AIS des navires voisins, l'historique de l'IMO/MMSI, les images satellite et les ports d'escale, ainsi que les éventuels transbordements ou changements de pavillon. On distingue une panne ou une zone sans réception d'un comportement intentionnel, et on ne conclut qu'avec plusieurs sources indépendantes."
        }
      },
      {
        "level": "Expert",
        "title": "IA générative et OSINT : opportunités et pièges",
        "objective": "Utiliser l'IA comme accélérateur d'enquête tout en détectant les contenus synthétiques et en gardant une exigence de preuve intacte.",
        "tools": [
          "Google Lens",
          "InVID-WeVerify",
          "Forensically",
          "Wayback Machine"
        ],
        "sections": [
          {
            "h": "Ce que l'IA fait bien — et mal",
            "p": [
              "Un modèle de langage résume, traduit, reformule, propose des angles d'enquête et aide à écrire un rapport. Il ne « sait » pas ce qui est vrai : il produit un texte plausible. Toute information factuelle qu'il fournit (nom, date, chiffre, DOI) doit être vérifiée à la source.",
              "Utilise l'IA pour structurer ta réflexion : générer des hypothèses, lister des sources possibles, préparer un plan d'enquête, relire un brouillon. Ne lui fais pas confiance pour trancher un fait ou attribuer une identité."
            ],
            "list": [
              "Bon usage : synthèse, traduction, brainstorming d'hypothèses, mise en forme",
              "Risque : hallucinations, sources inventées, biais culturels",
              "Règle : chaque affirmation factuelle cite une source vérifiable consultée par toi",
              "Confidentialité : ne colle jamais de données personnelles ou sensibles dans un service public"
            ]
          },
          {
            "h": "Détecter les images et vidéos de synthèse",
            "p": [
              "Les deepfakes et images générées progressent vite. Aucun détecteur automatique n'est fiable à 100 %. Le meilleur réflexe reste l'enquête sur l'origine : première apparition en ligne, auteur, cohérence des détails (mains, textes, reflets, ombres, arrière-plans, uniformes), métadonnées (souvent absentes ou falsifiables), et contexte de diffusion.",
              "Pour une vidéo, utilise InVID-WeVerify pour découper en images clés, vérifier l'image inverse et analyser les incohérences temporelles. Pour les images, Forensically (ELA, bruit, copier-déplacer) donne des indices, jamais une preuve."
            ],
            "list": [
              "Trouver la première occurrence publique (Wayback, recherche inversée)",
              "Analyser les incohérences physiques : ombres, reflets, texte, mains, oreilles",
              "Comparer avec des images de référence du même lieu ou de la même personne",
              "Signer ou archiver les preuves avant analyse"
            ]
          },
          {
            "h": "Résister à la manipulation informationnelle",
            "p": [
              "Les campagnes d'influence utilisent des comptes automatisés, des faux médias locaux, des vidéos synthétiques et des narrations émotionnelles. Repère les schémas : publication simultanée, réseaux d'amplification, nouveaux comptes, contenus identiques copiés-collés, incohérences temporelles.",
              "Ton rapport doit rendre visibles le niveau de confiance et l'incertitude. Une conclusion honnête est souvent : « attribué avec confiance moyenne, à confirmer par X ». C'est aussi ce qui protège l'analyste et le client."
            ]
          }
        ],
        "takeaways": [
          "L'IA est un assistant de méthode, jamais une source de vérité.",
          "Aucun détecteur de deepfake n'est infaillible : l'origine et le contexte priment.",
          "Ne livre jamais de données sensibles à un service d'IA public.",
          "Exprime toujours ton niveau de confiance et ce qui reste à vérifier."
        ],
        "mistakes": [
          "Citer une référence inventée par un modèle de langage sans l'avoir ouverte.",
          "Considérer un score de détecteur comme une preuve d'authenticité.",
          "Partager des données personnelles ou des éléments d'enquête dans un chatbot public."
        ],
        "exercise": {
          "q": "Une vidéo virale montre un responsable politique annonçant une mesure spectaculaire. Comment procèdes-tu avant de conclure qu'elle est authentique ou truquée ?",
          "a": "On recherche la première occurrence publique et les sources officielles, on vérifie si le discours est reproduit par des médias fiables, on découpe la vidéo (InVID-WeVerify), on cherche des incohérences visuelles et sonores, et on compare avec des images de référence. On rend compte avec un niveau de confiance et sans conclure à partir d'un unique détecteur."
        }
      }
    ]
  },
  {
    "domain": "GEOINT",
    "title": "GEOINT — Geospatial Intelligence",
    "intro": "Localiser et comprendre un lieu à partir d'images, de cartes et d'indices visuels, avec une démarche reproductible.",
    "lessons": [
      {
        "level": "Débutant",
        "title": "Lire une carte et une image",
        "objective": "S'orienter avec les outils cartographiques de base et lire une scène.",
        "tools": [
          "Google Earth",
          "Google Maps / Street View",
          "OpenStreetMap",
          "Zoom Earth"
        ],
        "sections": [
          {
            "h": "Les bases",
            "p": [
              "GEOINT = Geospatial Intelligence : exploiter des images, cartes et données géographiques pour produire du renseignement.",
              "Il faut savoir lire des coordonnées (latitude/longitude), une échelle, une orientation (nord) et un relief."
            ]
          },
          {
            "h": "Comparer les vues",
            "p": [
              "On confronte une photo à une vue satellite puis à une vue au sol (Street View). On cherche des correspondances stables : routes, bâtiments, relief, lignes de côte.",
              "Les éléments éphémères (voitures, affiches, travaux) sont de mauvais repères ; les éléments durables sont de bons repères."
            ]
          },
          {
            "h": "Les indices simples",
            "p": [
              "Sens de circulation, langue des panneaux, type de plaques, mobilier urbain, végétation, forme des toitures : autant d'indices qui réduisent la zone.",
              "Un seul indice ne suffit jamais : on accumule et on recoupe."
            ]
          }
        ],
        "takeaways": [
          "Lire coordonnées, échelle, orientation, relief.",
          "Comparer satellite + vue au sol.",
          "Privilégier les repères durables.",
          "Jamais une conclusion sur un seul indice."
        ],
        "mistakes": [
          "Confondre latitude et longitude.",
          "Se fier à un détail éphémère.",
          "Ignorer l'échelle et le relief."
        ],
        "exercise": {
          "q": "Sur une photo, un panneau indique « Rue de la Gare » en français et une plaque d'immatriculation européenne. Que peux-tu en déduire ?",
          "a": "Une zone francophone d'Europe probable (France, Belgique, Suisse…), pas une localisation précise. Il faut d'autres indices (architecture, relief, signalisation) pour resserrer."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Recoupement d'indices visuels",
        "objective": "Géolocaliser une image à partir d'observations concrètes et vérifiables.",
        "tools": [
          "ExifTool",
          "Google Lens",
          "TinEye",
          "Yandex Images",
          "SunCalc"
        ],
        "sections": [
          {
            "h": "Transformer l'image en indices",
            "p": [
              "On liste ce qu'on voit : panneaux, langue, marquage au sol, architecture, relief, climat, commerces, véhicules.",
              "On cherche le détail rare et discriminant (un type de pylône, une enseigne, un pont) plutôt que le détail banal."
            ]
          },
          {
            "h": "Recherche inversée",
            "p": [
              "Google Lens, Yandex et TinEye peuvent retrouver le contexte d'origine, un lieu similaire ou des occurrences antérieures.",
              "Recadrer un détail permet parfois de trouver la source exacte."
            ]
          },
          {
            "h": "Métadonnées",
            "p": [
              "Les EXIF peuvent contenir du GPS et une date, mais ils sont souvent absents ou modifiables. C'est une piste, pas une preuve.",
              "On confirme toujours par une source indépendante."
            ]
          },
          {
            "h": "Confirmer",
            "p": [
              "On valide avec un second angle, une vue Street View, une photo locale ou une carte OSM. Le but est de réduire l'ambiguïté jusqu'à un lieu défendable."
            ]
          }
        ],
        "takeaways": [
          "Lister les indices, chercher le détail rare.",
          "Recherche inversée + recadrages.",
          "EXIF = piste, pas preuve.",
          "Confirmer par une source indépendante."
        ],
        "mistakes": [
          "Sauter l'inventaire des indices.",
          "Prendre une ressemblance pour une preuve.",
          "Négliger les contradictions."
        ],
        "exercise": {
          "q": "Une photo montre une pharmacie en face d'une gare. Quel type de recherche cartographique lances-tu ?",
          "a": "Une requête Overpass Turbo croisant « amenity=pharmacy » et « railway=station » dans la zone supposée, pour obtenir des candidats à vérifier ensuite en vue au sol."
        }
      },
      {
        "level": "Avancé",
        "title": "Chronolocalisation et mesures",
        "objective": "Estimer quand et où une scène a été capturée, avec des mesures cohérentes.",
        "tools": [
          "SunCalc",
          "EO Browser",
          "NASA Worldview",
          "Overpass Turbo",
          "FotoForensics"
        ],
        "sections": [
          {
            "h": "Indices temporels",
            "p": [
              "Ombres, météo, neige, végétation, éclairage, état d'un chantier : autant d'éléments qui datent une scène.",
              "On croise plusieurs indices temporels ; un seul est trompeur."
            ]
          },
          {
            "h": "Soleil et ombres",
            "p": [
              "La position du soleil dépend de la date, de l'heure et du lieu. SunCalc permet de relier ombres et position solaire pour estimer une heure ou vérifier une orientation.",
              "C'est une approximation : relief, hauteur des objets et date supposée introduisent de l'incertitude."
            ]
          },
          {
            "h": "Imagerie multi-dates",
            "p": [
              "Google Earth, Sentinel/Copernicus et NASA Worldview permettent de comparer un lieu à plusieurs dates et de dater un changement (construction, destruction, coupe d'arbres).",
              "Attention aux conditions de capture : résolution, angle, saison, météo."
            ]
          }
        ],
        "takeaways": [
          "Croiser plusieurs indices temporels.",
          "SunCalc = estimation, pas certitude.",
          "Imagerie multi-dates pour dater un changement.",
          "Tenir compte des conditions de capture."
        ],
        "mistakes": [
          "Conclure sur une seule ombre.",
          "Ignorer la saison et la météo.",
          "Confondre date de capture et date de publication."
        ],
        "exercise": {
          "q": "Une ombre de lampadaire pointe plein nord. Que peux-tu en déduire sur l'heure ?",
          "a": "Le soleil est au sud, donc on est probablement autour de midi solaire (hémisphère nord). L'heure exacte dépend de la date et de la longitude : à vérifier avec SunCalc."
        }
      },
      {
        "level": "Expert",
        "title": "Rapport GEOINT robuste",
        "objective": "Produire une géolocalisation défendable, reproductible et honnête sur son incertitude.",
        "tools": [
          "Overpass Turbo",
          "Mapillary",
          "Google Earth",
          "QGIS (concept)",
          "Picarta/GeoSpy AI (aide)"
        ],
        "sections": [
          {
            "h": "Séparer les niveaux",
            "p": [
              "On distingue clairement les faits observés, les hypothèses et la conclusion. Chaque affirmation renvoie à un repère numéroté.",
              "Le niveau de confiance (faible/moyen/élevé) dépend du nombre et de la qualité des recoupements indépendants."
            ]
          },
          {
            "h": "Annoter les preuves",
            "p": [
              "Captures annotées, coordonnées, description des repères, date de collecte. Le lecteur doit pouvoir suivre le raisonnement.",
              "On indique aussi ce qu'on n'a pas pu confirmer : c'est une force, pas une faiblesse."
            ]
          },
          {
            "h": "Zone probable plutôt que faux point",
            "p": [
              "Quand la localisation exacte est incertaine, on donne une zone probable et on explique l'incertitude.",
              "Une fausse précision est pire qu'une honnête approximation."
            ]
          }
        ],
        "takeaways": [
          "Faits / hypothèses / conclusion, avec niveau de confiance.",
          "Preuves annotées et numérotées.",
          "Documenter l'incertitude.",
          "Zone probable > point inventé."
        ],
        "mistakes": [
          "Inventer une précision.",
          "Oublier les sources et la date.",
          "Masquer les hypothèses alternatives."
        ],
        "exercise": {
          "q": "Tu hésites entre deux emplacements plausibles. Comment tranches-tu ?",
          "a": "Tu listes les indices pour/contre chaque hypothèse et tu cherches une preuve discriminante (un élément présent dans l'un et absent dans l'autre). Tu documentes le raisonnement."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Méthode de l'entonnoir et Overpass Turbo",
        "objective": "Réduire une zone de recherche en combinant indices visuels et requêtes cartographiques.",
        "tools": [
          "Overpass Turbo",
          "OpenStreetMap",
          "Google Maps / Street View",
          "Mapillary",
          "KartaView"
        ],
        "sections": [
          {
            "h": "L'entonnoir",
            "p": [
              "On part du macro (continent/pays) pour aller au micro (rue, angle de vue) : langue, conduite, climat, relief, architecture, puis mobilier et agencement exact.",
              "Chaque étape élimine des possibilités ; on ne saute pas directement à la rue."
            ]
          },
          {
            "h": "Overpass Turbo",
            "p": [
              "Overpass interroge OpenStreetMap. On peut chercher des combinaisons rares : une pharmacie à moins de 50 m d'une gare, un pont + un canal + une zone industrielle.",
              "Plus la combinaison est rare, plus la liste de candidats est courte."
            ]
          },
          {
            "h": "Valider au sol",
            "p": [
              "Street View, Mapillary et KartaView permettent de comparer l'agencement réel : géométrie des bâtiments, poteaux, intersections.",
              "Il faut au moins trois repères immuables concordants."
            ]
          }
        ],
        "takeaways": [
          "Du macro au micro, sans sauter d'étape.",
          "Combinaisons rares = candidats utiles.",
          "Validation au sol sur repères immuables.",
          "Au moins trois repères concordants."
        ],
        "mistakes": [
          "Chercher directement la rue exacte.",
          "Utiliser des repères mobiles.",
          "Oublier de vérifier sur plusieurs vues."
        ],
        "exercise": {
          "q": "Écris l'idée d'une requête Overpass pour trouver une boulangerie proche d'un arrêt de tram et d'un pont.",
          "a": "Chercher les nœuds « shop=bakery » à faible distance d'un « railway=tram_stop » et d'un « bridge=yes » dans une zone donnée, puis vérifier les candidats en vue au sol."
        }
      },
      {
        "level": "Avancé",
        "title": "Chronolocalisation par le soleil et les ombres",
        "objective": "Estimer une heure ou confirmer une orientation à partir des ombres.",
        "tools": [
          "SunCalc",
          "Google Earth",
          "NASA Worldview",
          "Copernicus Browser",
          "PeakVisor"
        ],
        "sections": [
          {
            "h": "Le principe",
            "p": [
              "La direction et la longueur d'une ombre dépendent de la latitude, de la date et de l'heure. C'est une horloge astronomique approximative.",
              "On repère un objet vertical (poteau, bâtiment) et la direction de son ombre."
            ]
          },
          {
            "h": "Avec SunCalc",
            "p": [
              "On place le point supposé sur la carte, on règle date et heure, et on compare l'azimut du soleil avec l'ombre observée.",
              "Cela permet de vérifier une heure (lieu/date connus) ou une orientation (heure connue)."
            ]
          },
          {
            "h": "Recouper",
            "p": [
              "On croise avec la météo historique, l'activité visible, le trafic, les événements. Une ombre seule ne conclut pas.",
              "L'incertitude reste : relief local, verticalité imparfaite, date supposée."
            ]
          }
        ],
        "takeaways": [
          "Ombres = horloge astronomique approximative.",
          "SunCalc relie azimut solaire et ombre.",
          "Toujours recouper avec d'autres indices.",
          "L'incertitude doit être annoncée."
        ],
        "mistakes": [
          "Prendre l'estimation pour une certitude.",
          "Oublier le relief et la hauteur des objets.",
          "Ignorer la date réelle de capture."
        ],
        "exercise": {
          "q": "L'ombre d'un poteau pointe vers l'est. Où est le soleil ?",
          "a": "À l'ouest. C'est cohérent avec une fin d'après-midi (hémisphère nord), à confirmer avec la date et SunCalc."
        }
      },
      {
        "level": "Débutant",
        "title": "Coordonnées, géocodage et systèmes de référence",
        "objective": "Lire, convertir et communiquer une position sans erreur de format ni de référence géodésique.",
        "tools": [
          "OpenStreetMap",
          "Google Maps / Street View",
          "Géoportail"
        ],
        "sections": [
          {
            "h": "Latitude, longitude et formats",
            "p": [
              "Une position se donne par une latitude (nord/sud, -90 à +90) et une longitude (est/ouest, -180 à +180). En degrés décimaux, Paris est à environ 48.8566, 2.3522. En degrés-minutes-secondes (DMS), on écrit 48°51'24\"N, 2°21'08\"E. Ces deux écritures représentent le même point.",
              "Le piège classique : confondre latitude et longitude, ou inverser le signe. Retiens que la latitude vient souvent en premier, mais vérifie toujours : une latitude de 48 en France, une longitude de 2. Un point à 48 de longitude serait en France aussi mais dans un autre référentiel… d'où l'importance de contrôler visuellement sur une carte."
            ],
            "list": [
              "Degrés décimaux (DD) : 48.8566, 2.3522",
              "Degrés-minutes-secondes (DMS) : 48°51'24\"N, 2°21'08\"E",
              "Conversion : 1 minute = 1/60 degré, 1 seconde = 1/3600 degré",
              "Toujours préciser le système de référence : WGS84 en usage courant"
            ]
          },
          {
            "h": "WGS84, projection et précision",
            "p": [
              "WGS84 est le système de référence mondial utilisé par le GPS et les cartes web. Une carte est une projection de la surface terrestre : il ne faut pas mesurer une distance au pixel sur une capture d'écran sans recalage. Google Maps, OpenStreetMap et Géoportail utilisent des fonds différents et des symboles différents.",
              "La précision d'un point relevé dépend de la méthode : adresse, intersection, bâtiment, pixel d'image satellite. Indique toujours l'incertitude : « bâtiment au 12 rue X, précision ~20 m » vaut mieux qu'une fausse précision à six décimales."
            ],
            "list": [
              "Géocodage : adresse → coordonnées (résultat parfois approximatif)",
              "Projection : transformation d'une surface courbe en carte plane",
              "Précision vs exactitude : un point peut être précis mais mal placé",
              "Toujours noter le fond de carte et la date de consultation"
            ]
          },
          {
            "h": "Comparer les échelles et les sources",
            "p": [
              "OpenStreetMap est collaboratif, riche en chemins et bâtiments, mais peut contenir des erreurs ou des vandalismes. Google Maps est très à jour sur les commerces et les routes, mais moins précis sur le bâti que des données cadastrales. Le Géoportail (IGN) offre des couches officielles (orthophotos, parcelles cadastrales, cartes anciennes).",
              "Pour un même lieu, compare au moins deux sources. Si elles divergent, note la divergence : elle est souvent une information sur la fraîcheur ou la qualité des données."
            ],
            "list": [
              "OpenStreetMap : données ouvertes, tags détaillés, consommation Overpass",
              "Géoportail / IGN : orthophotos et cadastre officiels",
              "Google Maps : commerces, Street View, mais symboles moins détaillés",
              "Cartes anciennes : utiles pour l'évolution d'un lieu"
            ]
          }
        ],
        "takeaways": [
          "Toujours vérifier le format (DD ou DMS) et l'ordre latitude/longitude.",
          "WGS84 est la référence par défaut ; mentionne-la dans tes notes.",
          "Exprime une position avec son incertitude et la source utilisée.",
          "Croise au moins deux fonds de carte avant de conclure."
        ],
        "mistakes": [
          "Inverser latitude et longitude ou oublier le signe ouest/sud.",
          "Recopier six décimales issues d'un géocodage approximatif.",
          "Se fier à une seule carte sans vérifier la date des données."
        ],
        "exercise": {
          "q": "Un témoin donne la position 45°45'30\"N, 4°50'15\"E. Comment la convertis-tu en degrés décimaux, et où se situe approximativement ce point ?",
          "a": "45 + 45/60 + 30/3600 = 45,7583° N ; 4 + 50/60 + 15/3600 = 4,8375° E. Ce point se situe dans la métropole de Lyon, en France. On vérifie ensuite le lieu précis sur une carte avant toute conclusion."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Imagerie satellite et sources gratuites",
        "objective": "Choisir, lire et comparer des images satellite libres pour observer un lieu à différentes dates et résolutions.",
        "tools": [
          "Copernicus Browser",
          "NASA Worldview",
          "NASA FIRMS",
          "Google Earth"
        ],
        "sections": [
          {
            "h": "Le paysage des sources",
            "p": [
              "Copernicus (Sentinel-2) fournit des images optiques gratuites à 10–60 m de résolution, revisitées tous les 5 jours environ. Sentinel-1 (radar) voit à travers les nuages. NASA Worldview propose des produits MODIS/VIIRS quotidiens, utiles pour de grandes surfaces et les feux actifs (FIRMS). Google Earth combine imagerie haute résolution et archives historiques.",
              "La résolution n'est pas tout : une image à 10 m ne permet pas de lire une plaque d'immatriculation, mais suffit à suivre un champ, un chantier, un trafic maritime ou l'évolution d'un littoral. Choisis la source selon la taille de l'objet observé."
            ],
            "list": [
              "Sentinel-2 : optique 10 m, couleurs naturelles, végétation",
              "Sentinel-1 : radar SAR, tout temps, humidité et structure",
              "MODIS / VIIRS : quotidien, grandes étendues, feux et neige",
              "Très haute résolution : Google Earth, images commerciales, parfois anciennes"
            ]
          },
          {
            "h": "Lire une image : date, météo, angle",
            "p": [
              "Avant d'interpréter, note la date exacte (pas seulement le mois), l'heure solaire, la couverture nuageuse, l'angle de prise de vue et le traitement colorimétrique. Une ombre longue indique le matin ou le soir ; une neige fraîche peut masquer un chantier ; une crue change complètement l'aspect d'une zone.",
              "Compare toujours au moins deux dates, et si possible deux saisons. Une parcelle labourée en avril et récoltée en août raconte une rotation ; un bâtiment qui apparaît entre deux images permet de dater le début du chantier à l'intervalle près."
            ],
            "list": [
              "Date et heure de l'acquisition",
              "Couverture nuageuse et ombres",
              "Angle de visée et résolution au sol",
              "Bandes spectrales : visible, proche infrarouge (fausses couleurs)"
            ]
          },
          {
            "h": "Surveiller un changement",
            "p": [
              "Pour suivre un site (carrière, base, port, déforestation), crée une série temporelle : une image par mois ou par trimestre. Repère les changements structurels (nouvelles routes, bassins, entrepôts, navires) et distingue-les des variations saisonnières.",
              "Termine par une vérification au sol si possible : Street View, Mapillary, presse locale, permis de construire. L'image satellite seule autorise des hypothèses, pas une conclusion sur l'usage d'un bâtiment."
            ]
          }
        ],
        "takeaways": [
          "Chaque source a une résolution, une cadence et des limites : choisis selon l'objet.",
          "Date, météo et angle de prise de vue conditionnent toute interprétation.",
          "Une série temporelle vaut mieux qu'une image unique pour détecter un changement.",
          "L'imagerie seule ne donne pas la fonction d'un lieu : corrèle avec d'autres sources."
        ],
        "mistakes": [
          "Oublier de noter la date de l'image ou de la confondre avec la date de consultation.",
          "Interpréter une image nuageuse ou une saison différente comme un changement réel.",
          "Affirmer l'usage d'un bâtiment sur la seule foi d'une image satellite."
        ],
        "exercise": {
          "q": "Tu veux suivre l'extension d'un parc photovoltaïque sur 2 ans. Quelles sources et quelle méthode privilégies-tu ?",
          "a": "On utilise Sentinel-2 (10 m, revisite fréquente) ou des images Google Earth datées, en créant une série trimestrielle avec dates, météo et angle. On repère l'apparition des rangées de panneaux et des pistes d'accès, on compare aux permis publiés ou à la presse locale, et on exprime l'évolution par des dates d'intervalle et une incertitude liée à la résolution."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Vues au sol, panoramas et cartographie collaborative",
        "objective": "Exploiter Street View, Mapillary, KartaView et les cartes contributives pour confirmer un lieu au niveau de la rue.",
        "tools": [
          "Google Maps / Street View",
          "Mapillary",
          "KartaView",
          "OpenStreetMap",
          "IGN Remonter le temps"
        ],
        "sections": [
          {
            "h": "Street View : forces et angles morts",
            "p": [
              "Street View couvre une grande partie des routes des pays développés, avec un historique de prises de vue parfois consultable. C'est un outil redoutable pour vérifier une devanture, un panneau, un carrefour ou une plaque. Mais la couverture est inégale, les zones rurales et les pays à faible couverture sont mal desservis, et certaines images datent de plusieurs années.",
              "L'interface permet de changer la date (horloge), de zoomer et de pivoter. Attention aux distorsions, aux flous de visages et de plaques, et aux images générées ou modifiées par les contributeurs : croise avec une autre source."
            ],
            "list": [
              "Comparer les millésimes pour dater un commerce ou des travaux",
              "Utiliser les panneaux, le nom des rues, les numéros et les devantures",
              "Vérifier la cohérence des lignes électriques, trottoirs, mobilier urbain",
              "Signaler l'incertitude si l'image date de plus de 3 ans"
            ]
          },
          {
            "h": "Mapillary, KartaView et photos citoyennes",
            "p": [
              "Mapillary (racheté par Meta) et KartaView (ex-OpenStreetCam) agrègent des images de rue contributives, parfois très récentes et sur des zones non couvertes par Google. Les séquences sont horodatées et géolocalisées, ce qui permet de suivre un itinéraire ou de dater un changement.",
              "La qualité varie fortement selon le contributeur. Vérifie la trajectoire GPS, la date, l'orientation de la caméra et la cohérence avec les autres sources. Une image contributive n'a pas la même valeur probante qu'une image officielle, mais elle peut confirmer un détail."
            ],
            "list": [
              "Date et heure de capture",
              "Trace GPS et direction de vue",
              "Qualité, résolution, compression",
              "Recoupement avec Street View et imagerie satellite"
            ]
          },
          {
            "h": "OpenStreetMap et cartes anciennes",
            "p": [
              "OpenStreetMap contient des tags très précis (matériaux, étages, noms de commerces, bornes, sentiers) et un historique de modification consultable. Overpass Turbo permet d'interroger ces données par zone et par attribut. L'IGN Remonter le temps et les cartes anciennes (Cassini, état-major) révèlent l'évolution d'un lieu sur un siècle.",
              "L'historique OSM montre quand un objet a été ajouté ou modifié, ce qui peut dater une information sans valeur absolue. Les cartes anciennes servent surtout à comprendre la toponymie, les anciens tracés et les bâtiments disparus."
            ]
          }
        ],
        "takeaways": [
          "Street View est excellent pour confirmer un détail au sol, à condition de vérifier la date.",
          "Mapillary et KartaView complètent les zones mal couvertes par Google.",
          "L'historique OSM et les cartes anciennes permettent de dater et de contextualiser.",
          "Toute vue au sol doit être recoupée avec au moins une autre source."
        ],
        "mistakes": [
          "Utiliser une capture Street View sans noter sa date.",
          "Prendre une image contributive pour une preuve définitive.",
          "Ignorer les distorsions et les floutages qui masquent des détails."
        ],
        "exercise": {
          "q": "Tu dois vérifier si une boulangerie a changé d'enseigne entre 2021 et aujourd'hui. Quels outils et quelles précautions ?",
          "a": "On consulte l'historique Street View aux mêmes coordonnées pour comparer les millésimes, on croise avec Mapillary/KartaView et les photos récentes, les réseaux sociaux du commerce, l'historique OSM et éventuellement la presse locale. On note la date de chaque image et on ne conclut au changement qu'avec au moins deux sources datées cohérentes."
        }
      },
      {
        "level": "Avancé",
        "title": "Analyser bâtiments, routes et infrastructures",
        "objective": "Déduire d'une image aérienne la nature, l'usage probable et l'évolution d'infrastructures sans surinterpréter.",
        "tools": [
          "Google Earth",
          "Copernicus Browser",
          "Overpass Turbo",
          "OpenStreetMap",
          "SunCalc"
        ],
        "sections": [
          {
            "h": "Lire les formes bâties",
            "p": [
              "La forme, la taille, l'orientation et l'environnement d'un bâtiment renseignent sur son usage probable. Un entrepôt logistique a une grande emprise, des quais de chargement et une cour bitumée pour camions. Une usine présente des cheminées, des bassins de rétention, des conduites et des stocks. Un site militaire ou sensible est souvent clôturé, avec des accès contrôlés et des zones de stationnement organisées.",
              "Ces indices sont des faisceaux : un grand bâtiment isolé peut être un entrepôt, un centre de données ou une salle de sport. Cherche des marqueurs discriminants (grues, rails, groupes froid, transformateurs, caméras, miradors) et compare avec des sites comparables."
            ],
            "list": [
              "Emprise au sol et hauteur (via les ombres)",
              "Accès : portails, barrières, routage des poids lourds",
              "Toiture : panneaux solaires, ventilation, climatisation, lanterneaux",
              "Environnement : parking, bassins, clôtures, rails, pylônes"
            ]
          },
          {
            "h": "Routes, réseaux et logistique",
            "p": [
              "Suis les routes et les voies ferrées : une route élargie, un rond-point ou une bretelle apparue entre deux images signale un projet logistique. Les aires de stationnement poids lourds, les zones de péage et les entrepôts « last mile » se lisent bien sur les images récentes.",
              "Les réseaux d'énergie se repèrent aux pylônes, postes de transformation, lignes visibles. Les conduites et câbles enterrés ne se voient pas : on les infère seulement via des travaux visibles, des regards ou des documents publics."
            ],
            "list": [
              "Compte des voies, marquages, barrières de péage",
              "Pylônes et postes électriques : corridors et points sensibles",
              "Rails : voie unique/double, aiguillages, gares de triage",
              "Chantiers : grues, terrassements, bases vie, évolution des stocks"
            ]
          },
          {
            "h": "Dater et contextualiser",
            "p": [
              "Les ombres permettent d'estimer la hauteur d'un bâtiment et d'approcher l'heure solaire de prise de vue (voir la leçon SunCalc). La date d'une image satellite et l'historique Google Earth donnent une chronologie. Les permis de construire, marchés publics et articles de presse locale confirment la fonction et les dates.",
              "Reste prudent sur les sites sensibles : certaines installations ne sont visibles que sous certains angles ou à certaines dates, et des mesures de dissimulation existent. Ne publie pas de localisation précise d'infrastructures critiques qui exposerait des vulnérabilités."
            ]
          }
        ],
        "takeaways": [
          "L'usage d'un bâtiment se déduit d'un faisceau d'indices, jamais d'une forme isolée.",
          "L'analyse temporelle (images datées) est la meilleure alliée pour reconstituer un chantier.",
          "Les documents publics (permis, marchés, presse) sont indispensables pour confirmer l'intention.",
          "Ne diffuse jamais de détails opérationnels sur des infrastructures critiques."
        ],
        "mistakes": [
          "Affirmer qu'un bâtiment est militaire ou industriel sans indice discriminant.",
          "Confondre un changement saisonnier avec une modification du site.",
          "Négliger les mesures de dissimulation sur les sites sensibles."
        ],
        "exercise": {
          "q": "Sur une image satellite, un grand bâtiment apparaît avec 12 quais de chargement, une vaste cour bitumée et un rond-point desservant des poids lourds. Quelles hypothèses privilégies-tu et comment les vérifies-tu ?",
          "a": "Hypothèse principale : plateforme logistique ou entrepôt de distribution. On vérifie avec les images historiques et la date d'apparition, OSM/Overpass (tags industrial/logistics), les permis de construire et les marchés publics, la presse locale et éventuellement Street View. On reste prudent : d'autres usages (usine, centre commercial avec livraisons) restent possibles sans confirmation."
        }
      },
      {
        "level": "Expert",
        "title": "Fiabiliser une géolocalisation : biais, IA et rapport",
        "objective": "Auditer sa propre géolocalisation, quantifier le doute et rédiger une conclusion géo défendable.",
        "tools": [
          "Google Lens",
          "Yandex Images",
          "InVID-WeVerify",
          "SunCalc",
          "PeakVisor"
        ],
        "sections": [
          {
            "h": "Les biais de l'analyste",
            "p": [
              "Le premier ennemi d'une géolocalisation est le biais de confirmation : on a trouvé un lieu qui ressemble et on force tous les détails à correspondre. Un autre biais est l'ancrage : la première hypothèse continue de guider la lecture des indices même quand elle est contredite.",
              "Contre-mesures : formule au moins deux hypothèses concurrentes, cherche activement les détails qui les infirment, et fais relire ton raisonnement par quelqu'un qui n'a pas vu ta conclusion. Documente aussi les indices négatifs : un élément qui devrait être présent et ne l'est pas."
            ],
            "list": [
              "Biais de confirmation : ne retenir que ce qui confirme",
              "Ancrage : rester accroché à la première piste",
              "Biais de cadrage : l'angle de l'image oriente l'interprétation",
              "Solution : hypothèses rivales et chasse aux contradictions"
            ]
          },
          {
            "h": "Images modifiées, IA et métadonnées",
            "p": [
              "Les images partagées en ligne sont recompressées, recadrées et souvent dépourvues de métadonnées. Les métadonnées EXIF peuvent être falsifiées ou absentes : leur absence n'est pas une preuve de manipulation, leur présence n'est pas une preuve d'authenticité. Les outils forensiques (ELA, bruit, copier-déplacer) donnent des indices, pas des preuves.",
              "Les images génératives et deepfakes peuvent produire des scènes géographiquement plausibles mais incohérentes. Vérifie la physique des ombres, les reflets, les textes, les enseignes, et surtout la première occurrence publique. Une géolocalisation réussie repose sur la concordance de plusieurs éléments indépendants."
            ],
            "list": [
              "Absence de métadonnées ≠ manipulation",
              "Chercher la première apparition publique",
              "Vérifier les incohérences physiques et textuelles",
              "Ne jamais s'appuyer sur un unique outil ou score automatique"
            ]
          },
          {
            "h": "Écrire la conclusion et l'incertitude",
            "p": [
              "Une conclusion géographique se structure : position retenue (coordonnées, précision), indices décisifs (avec source et date), hypothèses écartées et pourquoi, incertitudes restantes. Si le doute persiste, propose un classement de probabilité plutôt qu'une fausse certitude.",
              "Exemple : « Lieu probable à 85 % : intersection X (48.1234, 2.1234) ; indices : enseigne, château d'eau, orientation du pont ; élément non confirmé : année exacte de la photo ; hypothèse alternative écartée : Y, car la végétation et le relief ne correspondent pas. »"
            ]
          }
        ],
        "takeaways": [
          "Combats tes biais avec des hypothèses rivales et une relecture critique.",
          "Métadonnées absentes ne veut pas dire image truquée ; cherche l'origine.",
          "Un outil unique ne prouve jamais une géolocalisation.",
          "Rends compte de la précision et de l'incertitude de manière explicite."
        ],
        "mistakes": [
          "Forcer les détails à correspondre à la première hypothèse.",
          "Conclure à une fraude simplement parce que les EXIF sont absents.",
          "Présenter une position comme certaine alors que plusieurs lieux restent possibles."
        ],
        "exercise": {
          "q": "Ta géolocalisation repose sur trois indices : une enseigne, un panneau de rue partiellement lisible et la forme d'un bâtiment. Comment présentes-tu ta conclusion ?",
          "a": "On distingue les indices forts et faibles : l'enseigne et le panneau, s'ils sont nets, sont discriminant ; la forme du bâtiment est un indice de corroboration. On donne la position avec une précision estimée, on cite la source de chaque indice, on mentionne les éléments non confirmés et on indique l'hypothèse rivale éventuelle, avec un niveau de confiance argumenté."
        }
      }
    ]
  },
  {
    "domain": "OPSEC",
    "title": "OPSEC — Operations Security",
    "intro": "Protéger ses informations, ses identités et son infrastructure en réduisant les traces et les risques d'exploitation.",
    "lessons": [
      {
        "level": "Débutant",
        "title": "Hygiène de base",
        "objective": "Réduire les risques les plus courants par des gestes simples et systématiques.",
        "tools": [
          "Gestionnaire de mots de passe",
          "2FA (TOTP)",
          "Have I Been Pwned"
        ],
        "sections": [
          {
            "h": "Mots de passe et 2FA",
            "p": [
              "Un mot de passe long, unique par service, stocké dans un gestionnaire. La réutilisation est le premier facteur d'effondrement en cascade.",
              "Active la 2FA (TOTP ou clé physique) sur les comptes critiques : mail, banque, réseaux sociaux, compte cloud."
            ]
          },
          {
            "h": "Mises à jour et sauvegardes",
            "p": [
              "Système, navigateur et extensions doivent être à jour : beaucoup d'attaques exploitent des failles déjà corrigées.",
              "Des sauvegardes testées (règle 3-2-1) protègent contre la panne, la perte et le ransomware."
            ]
          },
          {
            "h": "Réduire l'exposition",
            "p": [
              "Méfiance face au phishing : vérifier l'expéditeur, le domaine, le contexte, ne pas cliquer sous l'urgence.",
              "Limiter les informations personnelles publiées et vérifier les permissions des applications."
            ]
          }
        ],
        "takeaways": [
          "Mots de passe uniques + gestionnaire + 2FA.",
          "Mises à jour et sauvegardes testées.",
          "Vérifier avant de cliquer.",
          "Moins on expose, moins on est exploitable."
        ],
        "mistakes": [
          "Réutiliser le même mot de passe partout.",
          "Cliquer sous le coup de l'urgence.",
          "Ne jamais tester ses sauvegardes."
        ],
        "exercise": {
          "q": "Un mail urgent demande de réinitialiser ton mot de passe via un lien. Que fais-tu ?",
          "a": "Tu ne cliques pas. Tu vérifies l'expéditeur et le domaine, puis tu te rends directement sur le site officiel pour vérifier. L'urgence est un signal classique de phishing."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Surface d'exposition & compartimentation",
        "objective": "Limiter la corrélation entre identités, services et appareils.",
        "tools": [
          "ExifTool",
          "Navigateurs/profils isolés",
          "Alias e-mail"
        ],
        "sections": [
          {
            "h": "La surface d'exposition",
            "p": [
              "C'est tout ce qu'un adversaire peut observer ou attaquer : comptes, appareils, métadonnées, habitudes, entourage.",
              "On la réduit en supprimant l'inutile et en cloisonnant le reste."
            ]
          },
          {
            "h": "Compartimenter",
            "p": [
              "Séparer les usages : e-mails dédiés, pseudos distincts, profils navigateur séparés, voire appareils ou VM selon le contexte.",
              "L'objectif est d'éviter qu'une compromission d'un usage contamine les autres."
            ]
          },
          {
            "h": "Métadonnées et permissions",
            "p": [
              "Une photo peut contenir du GPS, un PDF un nom d'auteur. On vérifie et on supprime avant de partager.",
              "On contrôle aussi qui voit quoi et quelles applications ont accès à quoi."
            ]
          }
        ],
        "takeaways": [
          "Réduire puis cloisonner la surface d'exposition.",
          "Séparer emails, pseudos, profils, appareils.",
          "Nettoyer les métadonnées avant partage.",
          "Auditer permissions et confidentialité."
        ],
        "mistakes": [
          "Tout centraliser sur une seule identité.",
          "Publier une photo sans vérifier ses EXIF.",
          "Laisser des accès applicatifs inutiles."
        ],
        "exercise": {
          "q": "Pourquoi un alias e-mail par service est-il utile ?",
          "a": "Il compartimente les inscriptions : une fuite ne relie pas tous tes comptes, et tu peux identifier qui a revendu ton adresse puis couper l'alias."
        }
      },
      {
        "level": "Avancé",
        "title": "Modèle de menace",
        "objective": "Adapter ses protections à un risque réel plutôt qu'empiler des outils.",
        "tools": [
          "Chiffrement de disque",
          "Messagerie chiffrée (concept)",
          "VPN/Tor (selon contexte)"
        ],
        "sections": [
          {
            "h": "Les bonnes questions",
            "p": [
              "Que veux-tu protéger ? Contre qui ? Quelles conséquences ? Quelle probabilité ? Les réponses déterminent les contre-mesures.",
              "Un modèle de menace trop large mène à la paralysie ; trop étroit, à l'aveuglement."
            ]
          },
          {
            "h": "Le processus OPSEC",
            "p": [
              "Identifier les infos critiques → analyser menaces et vulnérabilités → évaluer les risques → appliquer des contre-mesures → réévaluer.",
              "C'est un cycle, pas une liste statique."
            ]
          },
          {
            "h": "Technique et comportement",
            "p": [
              "Chiffrement du disque, communications sensibles, sauvegardes protégées : la technique aide.",
              "Mais l'humain reste central : écran visible, conversations, photos d'arrière-plan, habitudes prévisibles."
            ]
          }
        ],
        "takeaways": [
          "Protéger quoi, contre qui, avec quel impact ?",
          "Le processus OPSEC est un cycle.",
          "Proportionner les contre-mesures au risque.",
          "La technique ne remplace pas la discipline."
        ],
        "mistakes": [
          "Acheter des outils sans modèle de menace.",
          "Négliger le physique et le comportemental.",
          "Croire à une sécurité absolue."
        ],
        "exercise": {
          "q": "Tu es journaliste et tu veux protéger une source. Quel est le premier élément du modèle de menace ?",
          "a": "Identifier ce qui doit rester secret (l'identité de la source) et contre qui (acteurs capables d'intercepter, de contraindre ou de surveiller), puis adapter canal et procédures."
        }
      },
      {
        "level": "Expert",
        "title": "Anonymat opérationnel & discipline",
        "objective": "Gérer des contextes sensibles avec une cohérence durable.",
        "tools": [
          "Checklists OPSEC",
          "Navigateurs/profils isolés",
          "Comptes jetables dédiés (cadre légal)"
        ],
        "sections": [
          {
            "h": "L'humain, maillon faible",
            "p": [
              "La routine, la fatigue et la précipitation causent plus de fuites que les outils. L'anonymat est une discipline, pas un logiciel.",
              "On prépare des procédures avant l'action pour ne pas improviser sous stress."
            ]
          },
          {
            "h": "Éviter la contamination croisée",
            "p": [
              "Même pseudo, même photo, même e-mail de récupération, même style d'écriture, mêmes horaires : tout cela relie des identités.",
              "On cloisonne jusqu'aux détails comportementaux."
            ]
          },
          {
            "h": "Checklists et compromis",
            "p": [
              "Une checklist avant/pendant/après réduit les oublis : environnement, comptes, métadonnées, traces.",
              "Plus de sécurité signifie souvent moins de confort. On documente ses choix pour rester cohérent."
            ]
          }
        ],
        "takeaways": [
          "La discipline humaine prime sur l'outil.",
          "Cloisonner aussi le comportement, pas seulement les comptes.",
          "Checklists avant/pendant/après.",
          "Assumer et documenter les compromis."
        ],
        "mistakes": [
          "Réutiliser une identité « juste une fois ».",
          "Improviser sous stress.",
          "Croire qu'un VPN suffit à l'anonymat."
        ],
        "exercise": {
          "q": "Tu utilises deux personas mais la même photo de profil. Quel risque ?",
          "a": "La corrélation visuelle relie immédiatement les deux identités. Chaque persona doit avoir ses propres visuels, bio, style et canaux, sans recoupement."
        }
      },
      {
        "level": "Débutant",
        "title": "Cadre légal, éthique et limites",
        "objective": "Savoir ce qui est autorisé et ce qui ne l'est pas dans une démarche OSINT.",
        "tools": [
          "Cadre légal",
          "Mandat écrit",
          "Journal d'enquête",
          "Sources publiques uniquement"
        ],
        "sections": [
          {
            "h": "Le périmètre légal",
            "p": [
              "L'OSINT repose sur des sources publiques légalement accessibles. Intrusion, contournement d'authentification, vol de données et ingénierie sociale illégale en sont exclus.",
              "La reconnaissance passive (lire des données déjà publiques) diffère de l'active (interagir avec les systèmes de la cible)."
            ]
          },
          {
            "h": "Éthique et vie privée",
            "p": [
              "Ne pas doxer, ne pas harceler, ne pas publier de données personnelles. Le RGPD et le droit local s'appliquent.",
              "Le fait qu'une information soit trouvable ne rend pas son usage automatiquement légitime."
            ]
          },
          {
            "h": "Cadrer la mission",
            "p": [
              "Avant de commencer : objectif, périmètre, données autorisées, durée, mandat. Un cadre clair protège l'enquêteur et la cible.",
              "En cas de doute sur une action : ne pas la faire."
            ]
          }
        ],
        "takeaways": [
          "Sources publiques et accès légal uniquement.",
          "Passif ≠ actif : l'actif exige une autorisation.",
          "Vie privée et RGPD s'appliquent.",
          "Le doute = abstention."
        ],
        "mistakes": [
          "Croire que « public » signifie « libre d'exploitation ».",
          "Confondre curiosité et mandat.",
          "Publier des données personnelles."
        ],
        "exercise": {
          "q": "Un forum public contient des données personnelles fuitées. Peux-tu les collecter ?",
          "a": "Non. Ce sont des données personnelles exposées illégitimement ; les exploiter peut violer la loi et l'éthique. On s'abstient et on signale si nécessaire."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Cloisonnement d'une enquête numérique",
        "objective": "Séparer identités et infrastructure pour limiter l'exposition et la corrélation.",
        "tools": [
          "Navigateurs/profils isolés",
          "Alias e-mail",
          "VM/isolations",
          "Checklist OPSEC"
        ],
        "sections": [
          {
            "h": "Le persona d'enquête",
            "p": [
              "Crée une identité dédiée : e-mail, pseudo, navigateur, sans aucun lien avec ton identité réelle.",
              "Ne connecte jamais un compte personnel dans l'environnement d'enquête."
            ]
          },
          {
            "h": "Séparer les environnements",
            "p": [
              "Au minimum : profils navigateur distincts. Mieux : machine virtuelle ou appareil dédié, surtout pour des cibles sensibles.",
              "On sépare aussi le stockage des preuves du reste."
            ]
          },
          {
            "h": "Rester passif et propre",
            "p": [
              "Pas d'abonnement, pas de like, pas de message : chaque interaction est une trace.",
              "On nettoie les métadonnées des fichiers produits et on tient un journal d'enquête séparé."
            ]
          }
        ],
        "takeaways": [
          "Persona dédié, sans lien avec le réel.",
          "Profils/VM/appareils séparés.",
          "Observation passive par défaut.",
          "Journal et preuves cloisonnés."
        ],
        "mistakes": [
          "Mélanger perso et enquête dans un même navigateur.",
          "Interagir avec la cible « pour tester ».",
          "Laisser fuiter des métadonnées dans les captures."
        ],
        "exercise": {
          "q": "Pourquoi éviter de te connecter à ton compte personnel depuis la VM d'enquête ?",
          "a": "Cela relie immédiatement ton identité réelle à l'environnement d'enquête (cookies, IP, sessions, historique) et peut compromettre l'anonymat de toute l'opération."
        }
      },
      {
        "level": "Débutant",
        "title": "Mots de passe, passkeys et authentification à deux facteurs",
        "objective": "Construire une authentification solide et récupérable : gestionnaire de mots de passe, 2FA résistante au phishing et codes de secours.",
        "tools": [
          "Bitwarden",
          "KeePassXC",
          "Aegis Authenticator",
          "2FA / TOTP"
        ],
        "sections": [
          {
            "h": "Des mots de passe uniques, générés et stockés",
            "p": [
              "La règle n'a pas changé : un mot de passe long, aléatoire et unique par service. Seul un gestionnaire de mots de passe permet de tenir cette promesse. Choisis-le avec soin : open source et audité, chiffrement local ou de bout en bout, export possible, et un mot de passe maître long (une phrase de passe de 5–7 mots).",
              "Ne réutilise jamais le mot de passe de ta messagerie principale : c'est la clé de toutes les récupérations. Pour les comptes critiques (e-mail, banque, espace professionnel), utilise des mots de passe distincts et une double protection."
            ],
            "list": [
              "Bitwarden / KeePassXC : générateur, coffres, partage maîtrisé",
              "Phrase de passe maître longue et unique",
              "Sauvegarde chiffrée du coffre (pas de copie en clair)",
              "Ne jamais envoyer un mot de passe par messagerie"
            ]
          },
          {
            "h": "2FA : préférer les clés aux SMS",
            "p": [
              "L'authentification à deux facteurs ajoute une preuve de possession. Le code SMS est mieux que rien, mais vulnérable au SIM swapping et à l'interception. Les applications TOTP (Aegis, 2FAS, Google/Microsoft Authenticator) sont préférables. Les passkeys (FIDO2/WebAuthn) et les clés matérielles (YubiKey) sont la référence : résistantes au phishing et sans code à taper.",
              "Active toujours une méthode de secours : codes de récupération imprimés et rangés hors ligne, seconde clé pour les comptes critiques. Sans sauvegarde, une perte de téléphone peut te verrouiller définitivement."
            ],
            "list": [
              "Clé matérielle / passkey : résistance au phishing",
              "TOTP : application dédiée, codes à 30 secondes",
              "SMS : solution de dernier recours",
              "Codes de secours : imprimés, hors ligne, dans un coffre"
            ]
          },
          {
            "h": "Hygiène dans la durée",
            "p": [
              "Vérifie régulièrement les sessions actives, les appareils connectés et les applications tierces autorisées sur tes comptes principaux. Révoque ce que tu ne reconnais pas. Supprime les comptes inutilisés plutôt que de les laisser dormir avec un vieux mot de passe.",
              "Ne communique jamais tes codes 2FA ou de récupération à un tiers qui prétend être le support : aucun service légitime ne te les demande. C'est le schéma classique du phishing."
            ],
            "list": [
              "Revue trimestrielle des sessions et applications connectées",
              "Suppression des comptes obsolètes",
              "Mise à jour du gestionnaire et des applications 2FA",
              "Sensibiliser son entourage professionnel aux demandes de codes"
            ]
          }
        ],
        "takeaways": [
          "Un gestionnaire de mots de passe est la base de toute hygiène numérique.",
          "Le mot de passe de la messagerie principale doit être unique et très robuste.",
          "Clés matérielles et passkeys sont plus sûres que les SMS.",
          "Des codes de secours hors ligne évitent le verrouillage définitif."
        ],
        "mistakes": [
          "Réutiliser le même mot de passe sur plusieurs sites.",
          "Stocker ses mots de passe dans un fichier texte ou un e-mail à soi.",
          "Communiquer un code 2FA à quelqu'un qui se présente comme le support."
        ],
        "exercise": {
          "q": "Un « service informatique » t'appelle pour vérifier un incident et te demande de lui lire le code à 6 chiffres reçu par SMS. Que fais-tu ?",
          "a": "On ne communique jamais le code. On raccroche, on vérifie l'information par un canal officiel connu de manière indépendante (numéro interne, portail) et on signale la tentative de phishing à l'équipe sécurité. Un code 2FA est une preuve de possession personnelle qui ne se partage pas."
        }
      },
      {
        "level": "Débutant",
        "title": "Navigateur, cookies et empreinte numérique",
        "objective": "Réduire le pistage et le fingerprinting sans casser l'ergonomie, grâce à des profils séparés et des extensions maîtrisées.",
        "tools": [
          "Navigateurs/profils isolés",
          "uBlock Origin",
          "Tor Browser",
          "Firefox"
        ],
        "sections": [
          {
            "h": "Cookies, traceurs et identifiants",
            "p": [
              "Les cookies tiers permettent de suivre ta navigation entre sites ; le stockage local, les pixels et les identifiants publicitaires complètent le tableau. Les navigateurs modernes bloquent souvent les cookies tiers par défaut, mais le pistage subsiste par empreinte (fingerprinting) : combinaison de taille d'écran, polices, fuseau horaire, version du navigateur, GPU, etc.",
              "Bloquer tous les cookies casse de nombreux sites. L'approche pragmatique : navigateur orienté vie privée, uBlock Origin pour les publicités et traqueurs, nettoyage régulier, et surtout séparation des usages."
            ],
            "list": [
              "Cookies tiers et pixels : blocage par extension et réglages",
              "Empreinte : plus un navigateur est personnalisé, plus il est unique",
              "Ne pas installer d'extensions inutiles (elles aussi sont visibles)",
              "Mettre à jour le navigateur et ses extensions"
            ]
          },
          {
            "h": "Profils séparés plutôt que navigation mélangée",
            "p": [
              "Utilise des profils de navigateur distincts : un profil « perso », un profil « travail / enquête », un profil « jetable » pour les recherches sensibles. Chaque profil a ses cookies, son cache, ses extensions et sa session. Sur Firefox, les conteneurs (Multi-Account Containers) cloisonnent les sites en onglets étanches.",
              "Les navigateurs comme Brave ou LibreWolf renforcent les protections par défaut, mais aucun ne rend anonyme. La navigation privée efface la trace locale, pas ta visibilité côté serveur ni ton adresse IP."
            ],
            "list": [
              "Un profil par identité ou usage",
              "Conteneurs pour isoler des sites sur un même navigateur",
              "Navigation privée : protège de l'entourage, pas des sites",
              "Ne jamais mélanger un profil professionnel et un profil d'enquête"
            ]
          },
          {
            "h": "Tor, VPN et attentes réalistes",
            "p": [
              "Tor Browser relaie le trafic via trois nœuds et masque l'IP, avec un navigateur durci contre le fingerprinting. C'est utile pour consulter des sites sensibles, mais pas pour se connecter à ses comptes personnels (risque de désanonymisation par contenu ou par heure). Un VPN déplace la confiance vers un opérateur : il masque l'IP à destination, mais ne rend ni invisible ni anonyme.",
              "Définis menaces et objectifs avant de choisir un outil. Pour la plupart des usages, un bon navigateur + uBlock + gestionnaire de mots de passe + profils séparés couvrent l'essentiel."
            ],
            "list": [
              "Tor : anonymat réseau, navigation lente, site onion",
              "VPN : chiffre le lien local et change l'IP apparente",
              "Ne pas se connecter à ses comptes personnels via Tor",
              "Éviter les VPN gratuits et les extensions inconnues"
            ]
          }
        ],
        "takeaways": [
          "Le fingerprinting contourne la suppression des cookies : limite les extensions et segmente les usages.",
          "Des profils de navigateur distincts sont plus efficaces que la navigation privée.",
          "Tor et VPN répondent à des menaces différentes ; aucun n'est magique.",
          "La mise à jour du navigateur et des extensions est une mesure de sécurité majeure."
        ],
        "mistakes": [
          "Croire que la navigation privée rend anonyme.",
          "Installer des dizaines d'extensions qui augmentent l'empreinte.",
          "Utiliser un VPN gratuit opaque et y connecter ses comptes principaux."
        ],
        "exercise": {
          "q": "Tu dois faire des recherches sur un sujet sensible sans mélanger avec ton profil professionnel. Quelle organisation minimale mets-tu en place ?",
          "a": "On crée un profil de navigateur dédié (ou un conteneur), sans extension personnelle, avec uBlock Origin et un moteur de recherche respectueux de la vie privée. On évite toute connexion aux comptes personnels, on utilise un alias e-mail si nécessaire, et si l'anonymat réseau est requis on passe par Tor Browser avec un comportement constant (pas de connexion personnelle, pas de téléchargement de fichiers)."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Communications chiffrées et métadonnées",
        "objective": "Choisir un canal chiffré adapté, vérifier les identités et limiter les métadonnées révélées.",
        "tools": [
          "Signal",
          "Proton Mail",
          "PGP/GPG",
          "SimpleLogin"
        ],
        "sections": [
          {
            "h": "Chiffrement en transit, au repos et de bout en bout",
            "p": [
              "HTTPS chiffre le transport entre ton navigateur et le site, mais le site lit tes messages. Le chiffrement de bout en bout (E2EE) signifie que seuls l'expéditeur et le destinataire peuvent lire : Signal, WhatsApp (E2EE mais propriétaire, métadonnées Meta), iMessage (propriétaire). Proton Mail propose des e-mails chiffrés de bout en bout entre utilisateurs Proton, et un chiffrement au repos pour le reste.",
              "Les métadonnées (qui parle à qui, quand, pendant combien de temps, d'où) peuvent être aussi sensibles que le contenu. Signal minimise ce qu'il collecte, mais ton téléphone et ton opérateur connaissent encore beaucoup de choses."
            ],
            "list": [
              "Signal : messagerie E2EE open source, numéros cachés via alias",
              "Proton Mail : boîte chiffrée, suisse, compatible PGP",
              "PGP/GPG : chiffrement de fichiers et d'e-mails, mais ergonomie exigeante",
              "Alias e-mail : limitent le lien entre services"
            ]
          },
          {
            "h": "Vérifier l'identité et la clé",
            "p": [
              "Le chiffrement ne protège pas contre l'usurpation : si tu écris à la mauvaise clé ou au mauvais contact, le message est chiffré pour l'attaquant. Sur Signal, vérifie le numéro de sécurité (safety number) par un canal secondaire. En PGP, compare l'empreinte complète de la clé par un canal de confiance, et signe les clés que tu as vérifiées.",
              "Ne saute jamais l'étape de vérification sous prétexte d'urgence : c'est précisément le moment que choisissent les attaquants (faux profil, nouveau numéro, changement de coordonnées bancaires)."
            ]
          },
          {
            "h": "Limiter la surface : alias, séparation et prudence",
            "p": [
              "Utilise des alias d'e-mail (SimpleLogin, addy.io, relais de ton fournisseur) pour t'inscrire à des services : chaque service reçoit une adresse unique qui relaie vers ta vraie boîte. En cas de fuite, tu identifies la source et tu désactives l'alias. Pour les échanges sensibles, sépare les identités : un compte associé à une identité ne doit pas fuiter dans un autre contexte.",
              "Attention au contenu : captures d'écran, notifications, aperçus de messages sur l'écran verrouillé, sauvegardes cloud non chiffrées et métadonnées des pièces jointes (EXIF, nom de fichier) peuvent annuler tout le chiffrement."
            ],
            "list": [
              "Alias unique par service",
              "Notifications sans aperçu de contenu",
              "Sauvegardes chiffrées, pas de cloud en clair",
              "Nettoyer les métadonnées des fichiers avant envoi"
            ]
          }
        ],
        "takeaways": [
          "HTTPS n'est pas un chiffrement de bout en bout.",
          "Vérifie les clés ou les numéros de sécurité avant d'échanger des informations sensibles.",
          "Les métadonnées restent une source d'information même quand le contenu est chiffré.",
          "Les alias e-mail limitent la casse en cas de fuite et révèlent le service fautif."
        ],
        "mistakes": [
          "Croire que WhatsApp ou HTTPS garantissent l'anonymat des métadonnées.",
          "Faire confiance à un nouveau numéro sans vérification.",
          "Envoyer une photo non nettoyée qui contient des EXIF ou un nom de fichier révélateur."
        ],
        "exercise": {
          "q": "Un contact t'écrit sur Signal depuis un nouveau numéro en urgence et te demande des informations sensibles. Que vérifies-tu avant de répondre ?",
          "a": "On ne répond pas aux informations sensibles tant que l'identité n'est pas vérifiée par un second canal fiable (appel sur un numéro connu, rencontre, question de challenge convenue). On vérifie aussi le numéro de sécurité Signal avec le contact. L'urgence est un levier classique d'ingénierie sociale ; on documente la tentative."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Sécuriser ses appareils et ses sauvegardes",
        "objective": "Protéger les données au repos et survivre à une panne, une perte ou un vol grâce au chiffrement et à la règle 3-2-1.",
        "tools": [
          "Chiffrement de disque",
          "Sauvegardes 3-2-1",
          "Cryptomator",
          "VeraCrypt",
          "Bitwarden"
        ],
        "sections": [
          {
            "h": "Verrouillage et chiffrement du disque",
            "p": [
              "Un appareil sans verrouillage et sans chiffrement est lisible par toute personne qui le trouve ou le vole. Active le verrouillage par code fort ou biométrie, et le chiffrement du disque (BitLocker sur Windows, FileVault sur macOS, LUKS sur Linux, chiffrement activé par défaut sur iOS/Android récents). Vérifie que les sauvegardes de l'appareil sont elles aussi chiffrées.",
              "Le chiffrement protège les données au repos, pas un appareil déverrouillé infecté. Complète par des mises à jour automatiques, le moins de privilèges possibles et l'installation d'applications uniquement depuis des sources officielles."
            ],
            "list": [
              "Chiffrement du disque : BitLocker, FileVault, LUKS",
              "Code de verrouillage long, déverrouillage biométrique",
              "Mises à jour automatiques et redémarrages réguliers",
              "Comptes utilisateur standard distincts de l'administrateur"
            ]
          },
          {
            "h": "Sauvegardes 3-2-1 et test de restauration",
            "p": [
              "La règle 3-2-1 : 3 copies de tes données, sur 2 supports différents, dont 1 hors site (ou hors ligne). Un disque externe chiffré + un stockage cloud chiffré, avec une copie occasionnelle hors ligne, couvre la plupart des besoins. Attention : une synchronisation cloud n'est pas une sauvegarde si un rançongiciel chiffre le fichier local et que la synchro se propage.",
              "Une sauvegarde non testée n'existe pas. Restaure régulièrement un fichier au hasard et vérifie son intégrité. Pour les données sensibles, utilise des conteneurs chiffrés (Cryptomator, VeraCrypt) plutôt que de déposer le fichier en clair dans le cloud."
            ],
            "list": [
              "3 copies : originale + 2 sauvegardes",
              "2 supports : disque externe, cloud, NAS",
              "1 hors site / hors ligne",
              "Test de restauration semestriel"
            ]
          },
          {
            "h": "Perte, vol et réaction",
            "p": [
              "Active le verrouillage à distance et l'effacement à distance sur téléphones et ordinateurs portables. Note les numéros IMEI et les identifiants de ton matériel. En cas de vol : changement des mots de passe des comptes accessibles, révocation des sessions, surveillance des relevés et déclaration à la police / assurance.",
              "Pour les voyages, emporte le minimum de données : un appareil « voyage » avec les seuls comptes utiles, les données sensibles restant à la maison ou dans un coffre chiffré."
            ],
            "list": [
              "Localiser et effacer à distance",
              "Révoquer les sessions actives après un vol",
              "Changer les mots de passe de la messagerie principale",
              "Déclarer le vol et garder l'IMEI / numéro de série"
            ]
          }
        ],
        "takeaways": [
          "Chiffrer le disque et verrouiller l'appareil est un minimum non négociable.",
          "Une synchronisation cloud n'est pas une sauvegarde : garde une copie hors ligne.",
          "Teste régulièrement la restauration de tes sauvegardes.",
          "Après un vol, révoque sessions et mots de passe sans attendre."
        ],
        "mistakes": [
          "Croire que son cloud personnel est une sauvegarde suffisante.",
          "Utiliser des conteneurs chiffrés sans sauvegarder les clés ou le mot de passe.",
          "Ne pas tester la restauration avant d'en avoir besoin."
        ],
        "exercise": {
          "q": "Ton ordinateur portable professionnel est volé dans un train. Quelles sont les trois premières actions ?",
          "a": "1) Déclarer le vol (police/assurance) et alerter l'équipe sécurité avec l'IMEI/numéro de série. 2) Révoquer les sessions et changer les mots de passe des comptes accessibles depuis l'appareil, en commençant par la messagerie principale. 3) Vérifier le chiffrement du disque et l'effacement à distance ; surveiller les comptes et journaux pour détecter une utilisation frauduleuse."
        }
      },
      {
        "level": "Avancé",
        "title": "Ingénierie sociale, phishing et deepfakes",
        "objective": "Reconnaître et contrer les manipulations humaines et techniques qui contournent la sécurité par la confiance.",
        "tools": [
          "2FA / TOTP",
          "Signal",
          "InVID-WeVerify",
          "Have I Been Pwned"
        ],
        "sections": [
          {
            "h": "Les leviers psychologiques",
            "p": [
              "L'ingénierie sociale exploite des leviers prévisibles : autorité (un supérieur, un régulateur), urgence (un paiement à faire dans l'heure), rareté, sympathie, réciprocité, peur de l'erreur. Les attaquants préparent le terrain (reconnaissance via les réseaux sociaux, les offres d'emploi, les fuites) puis contactent la cible avec un prétexte crédible.",
              "Les attaques modernes combinent plusieurs canaux : un e-mail apparemment interne, suivi d'un appel téléphonique « pour confirmer », ou d'un message sur un réseau privé. La cohérence apparente entre canaux n'est pas une preuve d'authenticité : les attaquants soignent ces détails."
            ],
            "list": [
              "Autorité : « c'est la direction / le support / la banque »",
              "Urgence : délai très court, menace de perte",
              "Contexte : informations réelles glanées en OSINT",
              "Canal : bascule vers SMS, WhatsApp, Signal ou appel"
            ]
          },
          {
            "h": "Phishing, vishing, deepfake vocal",
            "p": [
              "Le phishing par e-mail reste le plus courant, mais le vishing (appel) et le smishing (SMS) progressent, facilités par les faux numéros et les messages automatisés. Les deepfakes vocaux clonent une voix à partir de quelques secondes d'audio public ; les deepfakes vidéo deviennent crédibles en visioconférence.",
              "Réflexe universel : vérifier la demande par un canal indépendant et connu de toi, pas par celui que l'attaquant contrôle. Ne jamais valider un changement de coordonnées bancaires, un virement urgent ou la communication d'un code 2FA sur la base d'un seul canal."
            ],
            "list": [
              "Vérifier l'expéditeur réel et les en-têtes du message",
              "Ne pas cliquer sur les liens : passer par l'application ou le site en favori",
              "Rappeler l'interlocuteur sur un numéro officiel",
              "Mettre en place des procédures de double validation pour les paiements"
            ]
          },
          {
            "h": "Durcir l'organisation et soi-même",
            "p": [
              "Au niveau personnel : activer le 2FA (idéalement clé matérielle), utiliser des mots de passe uniques, limiter les informations publiques exploitables (anniversaire, animaux, poste précis, photos de badges), et vérifier son exposition sur Have I Been Pwned. Contre les deepfakes : convenir de mots de passe ou de questions de vérification entre proches et équipes pour les demandes sensibles.",
              "Au niveau collectif : procédures de validation à deux personnes pour tout changement de coordonnées, sensibilisation régulière par des exercices contrôlés, et canal de signalement simple. La sécurité repose sur les process autant que sur les outils."
            ],
            "list": [
              "Double validation des paiements et changements de coordonnées",
              "Exercices de phishing autorisés et encadrés",
              "Mot de passe de vérification partagé uniquement avec les proches",
              "Limiter les détails personnels exploitables en ligne"
            ]
          }
        ],
        "takeaways": [
          "Toute demande urgente, surtout financière ou de code, doit être vérifiée par un canal indépendant.",
          "Un deepfake vocal ou vidéo est crédible : la confiance doit venir de la procédure, pas de l'apparence.",
          "La double validation organisationnelle bloque la majorité des fraudes au président.",
          "Réduire son exposition publique complique la reconnaissance préalable des attaquants."
        ],
        "mistakes": [
          "Rappeler l'interlocuteur sur le numéro fourni par le message suspect.",
          "Valider un virement urgent sans procédure de double contrôle.",
          "Publier en ligne trop de détails personnels (animaux, date de naissance, poste exact)."
        ],
        "exercise": {
          "q": "Tu reçois un appel vidéo de ton directeur, très ressemblant, qui te demande en urgence d'acheter des cartes prépayées et de lui envoyer les codes. Que fais-tu ?",
          "a": "On raccroche et on vérifie par un canal indépendant (numéro interne connu, rencontre, autre membre de l'équipe). On ne réalise jamais d'achat ou de virement sur la base d'un appel vidéo, même crédible. On signale l'incident, on conserve les preuves (numéro, capture, horodatage) et on alerte l'équipe sécurité."
        }
      }
    ]
  },
  {
    "domain": "SOCMINT",
    "title": "SOCMINT — Social Media Intelligence",
    "intro": "Investigation sur les réseaux sociaux (X, Instagram, LinkedIn, Telegram, TikTok, Reddit). Cartographie d'abonnés, footprints et recoupements d'identités.",
    "lessons": [
      {
        "level": "Débutant",
        "title": "Cartographie de présence en ligne",
        "objective": "Identifier et répertorier les profils sociaux publics liés à un identifiant ou une personne.",
        "tools": [
          "WhatsMyName",
          "Social Searcher",
          "Namechk",
          "Google Lens",
          "TGStat"
        ],
        "sections": [
          {
            "h": "Qu'est-ce que le SOCMINT ?",
            "p": [
              "Le SOCMINT (Social Media Intelligence) est la sous-discipline de l'OSINT dédiée à la collecte et l'analyse de données issues des plateformes de médias et réseaux sociaux.",
              "Sur les réseaux sociaux, les utilisateurs laissent des empreintes (footprints) : pseudos, photos de profil, abonnements, commentaires, horaires d'activité, localisation déclarée ou implicite."
            ]
          },
          {
            "h": "La méthode du recoupement d'identifiants (Handles)",
            "p": [
              "Les individus ont tendance à réutiliser le même pseudo (ou des variantes proches) sur plusieurs services par commodité.",
              "Des outils comme WhatsMyName ou Namechk permettent de tester l'existence d'un pseudo sur des centaines de sites simultanément."
            ],
            "list": [
              "Tester le pseudo principal (ex: alex_sec).",
              "Tester les variantes : alex.sec, alexsec, alex_sec01, alex_sec_fr.",
              "Croiser la photo d'avatar avec un moteur de recherche d'images inversé (Google Lens, Yandex Images)."
            ]
          },
          {
            "h": "L'analyse des profils publics",
            "p": [
              "Un profil public fournit de nombreuses métadonnées contextuelles : date de création du compte, biographie, liens web externes, fuseau horaire apparent.",
              "Attention aux faux comptes (homonymes ou impersonnations) : vérifie toujours la cohérence entre la date de création, l'activité historique et les contacts."
            ]
          }
        ],
        "takeaways": [
          "Le SOCMINT repose sur la réutilisation des pseudos et des photos de profil.",
          "Toujours tester les variantes syntaxiques d'un pseudo.",
          "Un profil trouvé doit être corroboré avant d'être attribué à la cible."
        ],
        "mistakes": [
          "Attribuer un compte à une cible uniquement sur la base d'un pseudo court ou courant (ex: alex).",
          "Ne pas vérifier la date de création du profil."
        ],
        "exercise": {
          "q": "Tu trouves un compte Twitter et un compte Instagram avec le même pseudo 'cyber_fan99'. Comment vérifier qu'il s'agit de la même personne ?",
          "a": "En croisant les indices : même avatar ou style visuel, bio similaire, liens externes pointant vers la même ressource, ou abonnements croisés avec les mêmes comptes."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Pivots et extraction d'identifiants sociaux immuables",
        "objective": "Extraire des identifiants numériques uniques (User IDs) insensibles aux changements de pseudo.",
        "tools": [
          "TGStat / Telemetr",
          "Reddit Metis",
          "Reveddit",
          "Epieos",
          "BoardReader"
        ],
        "sections": [
          {
            "h": "Pourquoi cibler les User IDs numériques ?",
            "p": [
              "Un utilisateur peut modifier son pseudo ou son nom d'affichage à tout moment.",
              "Cependant, la base de données de la plateforme lui attribue un identifiant numérique unique immuable (ex: Telegram ID `12345678`, Twitter ID `987654321`).",
              "Conserver et documenter cet ID permet de retrouver la cible même si elle efface ou renomme son compte."
            ]
          },
          {
            "h": "Investigation sur les messageries et canaux (Telegram, Discord)",
            "p": [
              "Telegram et Discord sont devenus des hubs majeurs d'échange d'informations. Sur Telegram, les canaux publics et groupes sont indexés par des moteurs comme TGStat.",
              "Tu peux rechercher l'historique des publications d'un canal, les messages modifiés ou supprimés, et les liens partagés."
            ]
          },
          {
            "h": "Restauration du contenu supprimé et archives",
            "p": [
              "Les utilisateurs suppriment souvent des messages ou des tweets compromettants après coup.",
              "Des services d'archivage (Wayback Machine, Archive.today, Reveddit pour Reddit) conservent des captures historiques des échanges."
            ]
          }
        ],
        "takeaways": [
          "L'User ID numérique est la seule constante immuable d'un profil social.",
          "TGStat et Reveddit permettent de retrouver des messages ou profils modifiés/supprimés.",
          "Les formulaires officiels de réinitialisation de mot de passe (utilisés passivement) peuvent révéler un domaine email masqué ou un indicatif de téléphone."
        ],
        "mistakes": [
          "Se fier uniquement au nom d'affichage qui peut être changé en un clic.",
          "Oublier de vérifier les archives web (Wayback Machine / Archive.today)."
        ],
        "exercise": {
          "q": "Un profil d'intérêt supprime tous ses messages sur Reddit. Quel outil consulter ?",
          "a": "Consulter Reveddit ou les archives Google/Archive.today qui conservent des captures des fils de discussion Reddit avant leur suppression."
        }
      },
      {
        "level": "Avancé",
        "title": "Graphes d'influence et réseaux de relations",
        "objective": "Cartographier les réseaux d'interactions et analyser le comportement d'un groupe de comptes.",
        "tools": [
          "Fedica",
          "Maltego",
          "Disboard",
          "Google Groups",
          "Sogou WeChat"
        ],
        "sections": [
          {
            "h": "Analyse d'abonnements croisés (Network Mapping)",
            "p": [
              "En isolant les comptes suivis en commun par plusieurs profils suspects, on peut identifier le noyau d'une communauté ou d'un réseau d'influence.",
              "Des outils d'analyse d'audience comme Fedica ou Maltego permettent d'extraire et de visualiser ces graphes de liens."
            ]
          },
          {
            "h": "La Stylométrie : l'empreinte linguistique",
            "p": [
              "Chaque personne possède des tics de langage : émojis récurrents, fautes d'orthographe spécifiques, espaces avant la ponctuation, expressions favorites.",
              "En analysant la stylométrie d'un compte anonyme et en la comparant avec d'autres comptes connus, on peut établir des probabilités d'attribution."
            ]
          },
          {
            "h": "Détection d'activité automatisée et de bots",
            "p": [
              "L'observation des heures de publication (timestamps) permet d'établir une carte thermique d'activité et de déduire un fuseau horaire probable.",
              "Des publications régulières 24h/24 ou à intervalles exacts (ex: toutes les 60 secondes) indiquent l'utilisation d'un bot ou d'un script d'automatisation."
            ]
          }
        ],
        "takeaways": [
          "Les connexions croisées (graphes de liens) révèlent les structures de réseaux.",
          "La stylométrie compare la syntaxe, le vocabulaire et la ponctuation entre personas.",
          "La chronologie des publications donne le rythme de sommeil et le fuseau horaire probable."
        ],
        "mistakes": [
          "Ignorer l'analyse de fuseau horaire tirée des horodatages de publications.",
          "Considérer un compte actif 24h/24 comme un être humain unique sans envisager un bot ou un compte partagé."
        ],
        "exercise": {
          "q": "Un compte publie exactement 100 messages par jour entre 02:00:00 et 02:05:00 UTC. Que déduire ?",
          "a": "Il s'agit très probablement d'un script automatisé ou d'un bot d'information programmé pour diffuser du contenu en lot."
        }
      },
      {
        "level": "Red Team",
        "title": "Sockpuppets & Investigation de réseaux complexes",
        "objective": "Créer et maintenir des personas sociaux étanches pour l'investigation sans compromettre l'enquête.",
        "tools": [
          "Navigateurs isolés (Brave/Firefox Profiles)",
          "Socks5 Proxies / Tor",
          "Hunchly (concept)",
          "Service de réception SMS dédié"
        ],
        "sections": [
          {
            "h": "Qu'est-ce qu'un Sockpuppet ?",
            "p": [
              "Un Sockpuppet est un faux profil créé spécifiquement par un chercheur ou un analyste pour consulter des contenus protégés (groupes fermés, canaux privés) sans révéler son identité réelle.",
              "Créer un sockpuppet crédible demande de l'historique, de l'activité réaliste et de la cohérence contextuelle."
            ]
          },
          {
            "h": "La règles d'or de l'isolation (Compartimentation)",
            "p": [
              "Une seule erreur de connexion peut faire sauter la couverture d'un sockpuppet et corréler l'investigateur avec son vrai nom.",
              "Séparer impérativement : l'adresse IP (VPN/Proxy résidentiel dédié), le profil de navigateur (cookies, cache), le numéro de téléphone de vérification et les moyens de paiement."
            ],
            "list": [
              "Ne JAMAIS se connecter au sockpuppet depuis son navigateur personnel.",
              "Ne JAMAIS réutiliser un numéro de téléphone ou un email personnel pour valider la 2FA du compte.",
              "Conserver un registre étanche de l'identité fictive (nom, date de naissance, histoire contextuelle)."
            ]
          },
          {
            "h": "Détection de campagnes de manipulation d'opinion",
            "p": [
              "Les équipes Red Team et les analystes OSINT étudient la propagation de fausses nouvelles et les réseaux d'influence (Astroturfing).",
              "L'analyse des métadonnées de création des comptes et la corrélation d'images d'avatars générées par IA (StyleGAN) permettent de démasquer ces réseaux."
            ]
          }
        ],
        "takeaways": [
          "Un sockpuppet exige une étanchéité totale : IP, navigateur, email, téléphone.",
          "Les images de profils générées par IA ont souvent des artéfacts spécifiques (yeux toujours au centre exact, accessoires asymétriques).",
          "Toute investigation sous couverture doit respecter un cadre légal et éthique strict."
        ],
        "mistakes": [
          "Se connecter par inadvertance à son sockpuppet avec son IP domestique ou professionnelle.",
          "Réutiliser la même photo de profil d'illustration trouvée sur Google Images (facilement démasquable)."
        ],
        "exercise": {
          "q": "Comment détecter si la photo de profil d'un sockpuppet adverse a été générée par une IA (StyleGAN) ?",
          "a": "En observant le centrage parfait des pupilles, la symétrie imparfaite des boucles d'oreilles/lunettes, ou le flou incohérent du fond d'arrière-plan."
        }
      },
      {
        "level": "Débutant",
        "title": "Éthique, cadre légal et collecte passive",
        "objective": "Comprendre les limites légales et éthiques du SOCMINT et adopter une démarche de collecte passive et tracée.",
        "tools": [
          "RGPD",
          "CNIL",
          "Mentions légales",
          "Archive web"
        ],
        "sections": [
          {
            "h": "Agir dans un cadre légal",
            "p": [
              "Le SOCMINT exploite des sources ouvertes (open source). Une information publiquement accessible reste une donnée personnelle protégée par le RGPD.",
              "La finalité du traitement, la minimisation des données et la durée de conservation doivent être définies avant toute collecte."
            ],
            "list": [
              "Ne collecter que les données strictement nécessaires à l'objectif d'enquête.",
              "Conserver la source et l'horodatage de chaque élément relevé.",
              "Éviter l'usage détourné (harcèlement, usurpation, discrimination)."
            ]
          },
          {
            "h": "OSINT passif vs actif",
            "p": [
              "La collecte passive consiste à lire des contenus publics sans interagir avec la cible : aucun message, aucun like, aucune invitation.",
              "La collecte active (sockpuppet, contact direct, ingénierie sociale) franchit une ligne : elle peut être considérée comme une intrusion et doit être strictement encadrée."
            ]
          },
          {
            "h": "Principes de traçabilité",
            "p": [
              "Un carnet de bord d'enquête consigne la question posée, la source consultée, la date, l'URL exacte et le hachage de la capture d'écran.",
              "Cette traçabilité permet de reconstruire le raisonnement et de prouver l'origine des informations."
            ]
          }
        ],
        "takeaways": [
          "Public ne signifie pas libre de droits : le RGPD s'applique aux données personnelles même publiques.",
          "Privilégier la collecte passive et documenter chaque source.",
          "Définir finalité et durée de conservation avant de collecter."
        ],
        "mistakes": [
          "Cibler une personne uniquement parce qu'elle a un profil public.",
          "Interagir avec la cible (like, message) et laisser une trace compromettante."
        ],
        "exercise": {
          "q": "Tu dois documenter un profil public. Quelles informations minimales dois-tu consigner pour garantir la traçabilité ?",
          "a": "L'URL exacte du profil, la date et l'heure de consultation, une capture d'écran horodatée (idéalement avec son empreinte SHA-256) et la source du lien qui t'a mené au profil."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Recherche inversée d'images et analyse multimédia",
        "objective": "Retrouver l'origine d'une image, détecter une manipulation et exploiter les indices d'une vidéo ou d'un audio.",
        "tools": [
          "Google Lens",
          "Yandex Images",
          "TinEye",
          "ExifTool",
          "InVID"
        ],
        "sections": [
          {
            "h": "Les moteurs de recherche inversée",
            "p": [
              "Google Lens, Yandex Images et TinEye retrouvent les copies indexées d'une image et leurs premières apparitions.",
              "Yandex est souvent plus performant sur les visages et les paysages, TinEye sur les images anciennes et les recadrages."
            ],
            "list": [
              "Tester l'image complète puis des recadrages (visage, panneau, bâtiment).",
              "Comparer les dates de première apparition pour dater une publication.",
              "Rechercher les variantes : miroir, filtre, compression, recadrage."
            ]
          },
          {
            "h": "Indices techniques et métadonnées",
            "p": [
              "Les métadonnées EXIF (appareil, date, GPS) sont souvent supprimées par les plateformes mais peuvent subsister dans le fichier original.",
              "Les erreurs de compression, les ombres incohérentes et les reflections incohérentes trahissent un montage."
            ]
          },
          {
            "h": "Vidéo et audio",
            "p": [
              "InVID permet d'extraire les photogrammes clés d'une vidéo pour les soumettre à une recherche inversée.",
              "Dans l'audio, le bruit de fond (cloche, circulation, accent) est un puissantindice de localisation."
            ]
          }
        ],
        "takeaways": [
          "Toujours tester plusieurs moteurs d'image inversée et des recadrages.",
          "La date de première apparition aide à dater une image.",
          "Extraire des photogrammes d'une vidéo pour la recherche inversée."
        ],
        "mistakes": [
          "Conclure à une manipulation sur la seule foi d'une image floue.",
          "Oublier que les réseaux sociaux suppriment souvent les métadonnées EXIF."
        ],
        "exercise": {
          "q": "Une image virale est publiée aujourd'hui mais TinEye la trouve datant de trois ans. Que conclure ?",
          "a": "L'image est réutilisée et le contexte actuel est probablement faux : il faut retrouver la publication originale et vérifier si le lieu ou l'événement correspond réellement."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Telegram, Discord et forums publics",
        "objective": "Explorer les communautés publiques et en extraire des indices d'identité, de hiérarchie et de temporalité.",
        "tools": [
          "TGStat",
          "Telegram Web",
          "Discord",
          "Wayback Machine",
          "Google Groups"
        ],
        "sections": [
          {
            "h": "Telegram : canaux et groupes publics",
            "p": [
              "Les canaux publics Telegram exposent le nom, le pseudo, l'ID numérique du canal, la date de création et les statistiques d'abonnés.",
              "TGStat permet de retrouver les canaux liés, les pics d'activité et l'historique d'un canal."
            ]
          },
          {
            "h": "Discord : serveurs et rôles",
            "p": [
              "Sur un serveur Discord public, la liste des rôles révèle la structure interne (modérateurs, administrateurs,équipes).",
              "Les pseudonymes et les horaires de connexion peuvent être corrélés avec d'autres plateformes."
            ]
          },
          {
            "h": "Forums et archives",
            "p": [
              "Les forums anciens sont des mines d'identifiants : signatures, avatars, citations et adresses email masquées.",
              "La Wayback Machine et Google Groups permettent de retrouver des messages supprimés."
            ]
          }
        ],
        "takeaways": [
          "L'ID numérique d'un canal Telegram est immuable, contrairement à son nom.",
          "Les rôles Discord révèlent la hiérarchie d'une communauté.",
          "Les archives web restaurent des contenus supprimés."
        ],
        "mistakes": [
          "Considérer un pseudonyme de forum comme une preuve d'identité.",
          "Négliger les métadonnées de-date de création d'un canal."
        ],
        "exercise": {
          "q": "Un canal Telegram change de nom. Comment continuer à le suivre de façon fiable ?",
          "a": "En notant son ID numérique immuable et en conservant le lien d'invitation d'origine, puis en vérifiant les statistiques et l'historique via TGStat."
        }
      },
      {
        "level": "Avancé",
        "title": "Détection de bots et de comportements coordonnés",
        "objective": "Repérer les réseaux inauthentiques (botnets, fermes de comptes, campagnes coordonnées) et éviter les faux positifs.",
        "tools": [
          "Botometer",
          "TGStat",
          "Gephi",
          "Bot or Not",
          "Cartographie thermique"
        ],
        "sections": [
          {
            "h": "Signaux individuels de comptes automatisés",
            "p": [
              "Un compte bot se trahit par une fréquence de publication régulière, un ratio abonnements/abonnésanormal, une bio vide et des noms générés aléatoirement.",
              "Les horaires de publication très réguliers (toutes les 5 minutes, 24h/24) sont un signe faible mais révélateur."
            ]
          },
          {
            "h": "Comportement coordonné",
            "p": [
              "Le CIB (Coordinated Inauthentic Behavior) se détecte par des comptes qui publient le même contenu au mêmeinstant ou qui se suivent en boucle.",
              "La cartographie des interactions fait apparaître des grappes denses et des nœuds centraux."
            ]
          },
          {
            "h": "Outils et limites",
            "p": [
              "Botometer estime une probabilité de bot, mais peut se tromper sur les comptes très actifs ou les militants.",
              "Toujours croiser plusieurs signaux avant de qualifier un compte de bot."
            ]
          }
        ],
        "takeaways": [
          "Un signal isolé ne suffit jamais : croiser fréquence, contenu et graphe.",
          "Les pics de publication synchronisés indiquent une campagne coordonnée.",
          "Les outils automatiques donnent une probabilité, pas une certitude."
        ],
        "mistakes": [
          "Qualifier un compte de bot parce qu'il publie beaucoup.",
          "Ignorer les faux positifs dans l'analyse automatisée."
        ],
        "exercise": {
          "q": "Cinquante comptes publient le même message en moins de deux minutes. Quel est le scénario le plus probable ?",
          "a": "Une campagne coordonnée (botnet ou ferme de comptes). Il faut vérifier les horaires de création des comptes, leurs avatars et les comptes qu'ils suivent en commun."
        }
      },
      {
        "level": "Avancé",
        "title": "Stylométrie et analyse de sentiment",
        "objective": "Comparer des styles d'écriture pour relier des comptes et interpréter le ton d'une communication avec prudence.",
        "tools": [
          "Antidote",
          "Python / NLTK",
          "VADER",
          "Word frequency",
          "Emoji analysis"
        ],
        "sections": [
          {
            "h": "La stylométrie",
            "p": [
              "La stylométrie analyse les habitudes linguistiques : longueur des phrases, vocabulaire, ponctuation, usage des émojis et fautes récurrentes.",
              "Deux comptes partageant des tournures rares et une ponctuation identique peuvent être reliés avec un niveau de confiance modéré à élevé."
            ]
          },
          {
            "h": "Analyse de sentiment",
            "p": [
              "Les outils de sentiment (VADER, lexiques) classifient un texte en positif, neutre ou négatif.",
              "Ils sont sensibles à l'ironie, au sarcasme et au langage familier : les résultats doivent être vérifiésmanuellement."
            ]
          },
          {
            "h": "Biais et limites",
            "p": [
              "Un style d'écriture peut être imité ou généré par une IA.",
              "La stylométrie fournit un indice de corrélation, jamais une preuve d'identité."
            ]
          }
        ],
        "takeaways": [
          "Les tournures rares et la ponctuation sont de meilleurs marqueurs que les mots courants.",
          "L'analyse de sentiment doit être validée manuellement.",
          "La stylométrie ne prouve pas l'identité, elle suggère un lien."
        ],
        "mistakes": [
          "Se fier à un score de sentiment sans lire le texte.",
          "Affirmer que deux comptes appartiennent à la même personne sur la seule base du style."
        ],
        "exercise": {
          "q": "Deux comptes utilisent la même tournure rare et le même enchaînement d'émojis. Que peux-tu conclure ?",
          "a": "Un lien probable entre les deux comptes, à confirmer par d'autres indices (avatar, horaires, liens externes). Le style seul ne constitue pas une preuve définitive."
        }
      },
      {
        "level": "Expert",
        "title": "Niveaux de confiance et base de connaissances",
        "objective": "Structurer une enquête SOCMINT avec une cotation de confiance explicite et une base de données exploitable.",
        "tools": [
          "Tableur",
          "Notion",
          "Obsidian",
          "Hachage SHA-256",
          "Matrice de confiance"
        ],
        "sections": [
          {
            "h": "Coter la confiance",
            "p": [
              "Chaque information est évaluée selon une échelle : faible, modérée, élevée, confirmée.",
              "La cotation dépend du nombre de sources indépendantes, de leur fiabilité et de la cohérence des recoupements."
            ]
          },
          {
            "h": "Structure d'une base d'enquête",
            "p": [
              "Une fiche d'identité contient : identifiants, aliases, URL, date de création, avatar (haché), indices de localisation et relations.",
              "Le hachage de l'avatar permet de détecter une réutilisation d'image sans stocker des fichiers lourds."
            ]
          },
          {
            "h": "Cycle de validation",
            "p": [
              "Collecter → Normaliser → Corréler → Coter → Réévaluer. Ce cycle est répété à chaque nouvelle découverte.",
              "Une conclusion doit toujours pouvoir être retracée jusqu'à ses sources brutes."
            ]
          }
        ],
        "takeaways": [
          "Attribuer un niveau de confiance à chaque information.",
          "Hacher les avatars pour détecter les réutilisations d'images.",
          "Toute conclusion doit être réversible jusqu'à la source brute."
        ],
        "mistakes": [
          "Mélanger faits observés et hypothèses dans la même fiche.",
          "Conserver une conclusion obsolète après une contre-preuve."
        ],
        "exercise": {
          "q": "Un pseudo est trouvé sur 5 plateformes, mais les avatars diffèrent. Comment coter la confiance ?",
          "a": "Confiance modérée : le pseudo est un indice fort mais les avatars différents empêchent une attribution élevée. Il faut chercher des recoupements supplémentaires (bio, liens, horaires)."
        }
      },
      {
        "level": "Red Team",
        "title": "Contre-OSINT : protéger sa propre empreinte sociale",
        "objective": "Comprendre comment réduire son exposition et défendre une identité contre l'OSINT hostile.",
        "tools": [
          "Paramètres de confidentialité",
          "Alias",
          "Séparation des identités",
          "Audit d'empreinte"
        ],
        "sections": [
          {
            "h": "Cartographier sa propre empreinte",
            "p": [
              "Commence par te rechercher toi-même : pseudonymes, emails, numéros, avatars et photos.",
              "Utilise les mêmes outils que tes adversaires pour anticiper ce qu'ils verront."
            ]
          },
          {
            "h": "Séparation des identités",
            "p": [
              "Ne réutilise jamais le même pseudo et le même avatar sur un compte professionnel et un compte personnel.",
              "Un email unique par service permet d'identifier la source d'une fuite."
            ]
          },
          {
            "h": "Mesures défensives",
            "p": [
              "Active la double authentification, limite la visibilité des abonnements et désactive la géolocalisation des publications.",
              "Supprime les anciennes publications qui révèlent ton lieu de travail, ton adresse ou tes horaires."
            ]
          }
        ],
        "takeaways": [
          "S'auto-auditer est la meilleure défense contre l'OSINT.",
          "Un pseudo et un avatar distincts par identité empêchent la corrélation.",
          "Un email unique par service permet de tracer une fuite."
        ],
        "mistakes": [
          "Croire que supprimer un compte supprime toutes ses traces (archives, captures).",
          "Réutiliser la même photo de profil partout."
        ],
        "exercise": {
          "q": "Tu découvres que ton pseudo professionnel est lié à un forum personnel. Quelle est la première mesure à prendre ?",
          "a": "Séparer immédiatement les identités : changer le pseudo et l'avatar sur l'un des comptes, puis activer les paramètres de confidentialité et supprimer les anciennes publications compromettantes."
        }
      }
    ]
  },
  {
    "domain": "SOCIAL",
    "title": "Ingénierie Sociale — Social Engineering & Pretexting",
    "intro": "Comprendre les mécanismes de manipulation humaine, de pretexting et de phishing pour auditer et renforcer le facteur humain.",
    "lessons": [
      {
        "level": "Débutant",
        "title": "Les bases de la manipulation humaine",
        "objective": "Identifier les principaux vecteurs d'attaque par ingénierie sociale.",
        "tools": [
          "Checklists anti-phishing",
          "Analyseur d'en-têtes email",
          "Sensibilisation comportementale"
        ],
        "sections": [
          {
            "h": "Qu'est-ce que l'Ingénierie Sociale ?",
            "p": [
              "L'ingénierie sociale (Social Engineering) est l'art de manipuler des individus pour les inciter à accomplir des actes ou à divulguer des informations confidentielles.",
              "Plutôt que d'attaquer la sécurité technique d'un système chiffré, l'attaquant exploite le 'facteur humain', considéré comme le maillon le plus vulnérable de la chaîne de sécurité."
            ]
          },
          {
            "h": "Les vecteurs d'attaque majeurs",
            "p": [
              "Les attaques se déclinent sur plusieurs canaux de communication :"
            ],
            "list": [
              "Phishing (Hameçonnage par email) : inciter à cliquer sur un lien malveillant ou saisir des identifiants.",
              "Vishing (Phishing vocal par téléphone) : se faire passer pour un technicien ou un responsable financier.",
              "Smishing (Phishing par SMS) : SMS piégé prétendant être un colis en attente ou une alerte bancaire.",
              "Baiting (Piège physique) : laisser une clé USB piégée dans un parking d'entreprise.",
              "Tailgating (Usurpation d'accès) : suivre un employé accrédité pour franchir une porte sécurisée."
            ]
          },
          {
            "h": "Le Pretexting et les leviers psychologiques",
            "p": [
              "Le Pretexting consiste à inventer un scénario fictif crédible (un 'prétexte') appuyé par du vocabulaire et du contexte réalistes.",
              "Les attaquants s'appuient sur 6 leviers psychologiques universels : l'Autorité, l'Urgence, la Rareté, la Sympathie, la Réciprocité et la Preuve Sociale."
            ]
          }
        ],
        "takeaways": [
          "L'ingénierie sociale vise l'humain plutôt que les failles informatiques.",
          "L'urgence et l'autorité sont les deux leviers les plus couramment exploités.",
          "Toute demande inhabituelle d'information confidentielle doit être vérifiée par un canal alternatif."
        ],
        "mistakes": [
          "Penser qu'un pare-feu ou un antivirus protège contre une manipulation par téléphone.",
          "Céder immédiatement à la pression de l'urgence insufflée par un interlocuteur inconnu."
        ],
        "exercise": {
          "q": "Un appel prétend provenir de votre banque exigeant le code 2FA reçu par SMS pour 'annuler une fraude'. Que faire ?",
          "a": "Raccrocher immédiatement. Les banques ne demandent JAMAIS un code de confirmation 2FA par téléphone. Rappeler soi-même le numéro officiel de la banque."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Reconnaissance pré-attaque & OSINT de ciblage",
        "objective": "Auditer les informations publiques d'une organisation exploitables par un ingénieur social.",
        "tools": [
          "Hunter.io",
          "Email Format",
          "LinkedIn / PeakYou",
          "Google Dorking (GHDB)"
        ],
        "sections": [
          {
            "h": "L'OSINT au service de la reconnaissance humaine",
            "p": [
              "Avant de lancer une attaque, l'ingénieur social mène une phase d'OSINT approfondie sur l'organisation cible.",
              "Il cherche à établir l'organigramme de l'entreprise, identifier les rôles clés (RH, comptabilité, administrateurs système) et comprendre les habitudes internes."
            ]
          },
          {
            "h": "Cartographie des emails et des employés",
            "p": [
              "Grâce à des outils comme Hunter.io ou Email Format, l'attaquant découvre la formule exacte d'adresse email de l'entreprise (ex: `prenom.nom@entreprise.com`).",
              "Sur LinkedIn, il identifie les nouveaux arrivants (souvent moins informés des procédures et plus faciles à piéger) ou les assistants de direction."
            ]
          },
          {
            "h": "L'empreinte technique et logistique exposée",
            "p": [
              "Des photos publiées par des employés sur les réseaux sociaux (Instagram, LinkedIn) révèlent parfois des éléments d'infrastructures sensibles :",
              "Badges d'accès pendus au cou, modèle d'écran ou de système d'exploitation, marques des imprimantes, fournisseurs de café ou d'entretien."
            ]
          }
        ],
        "takeaways": [
          "LinkedIn et les offres d'emploi fournissent l'organigramme et les technologies utilisées par l'entreprise.",
          "Les nouveaux employés sont des cibles privilégiées pour le pretexting.",
          "Les photos de bureaux sur les réseaux sociaux contiennent souvent des fuites d'informations physiques (badges, écrans)."
        ],
        "mistakes": [
          "Publier une photo de son badge d'accès ou de son poste de travail sur les réseaux sociaux.",
          "Indiquer en détail les outils et logiciels de sécurité internes dans une offre d'emploi."
        ],
        "exercise": {
          "q": "Pourquoi une offre d'emploi demandant 'Maîtrise de l'antivirus CrowdStrike et du pare-feu Fortinet' intéresse-t-elle un ingénieur social ?",
          "a": "Elle lui indique la pile de sécurité exacte de l'entreprise, ce qui lui permet d'adapter son pretexte (ex: se faire passer pour le support de Fortinet ou CrowdStrike)."
        }
      },
      {
        "level": "Avancé",
        "title": "Scénarios d'approche, Spear-Phishing et Pretexting pro",
        "objective": "Comprendre la construction et l'exécution de scénarios ciblés d'ingénierie sociale.",
        "tools": [
          "Templates de sensibilisation",
          "GoPhish (concept)",
          "Checklists OPSEC & Validation"
        ],
        "sections": [
          {
            "h": "Spear-Phishing vs Phishing de masse",
            "p": [
              "Le Phishing de masse arrose des milliers d'adresses au hasard avec un message générique.",
              "Le Spear-Phishing est hautement personnalisé : le courriel s'adresse nommément à la victime, fait référence à un projet réel, à un collègue précis ou à un événement récent d'entreprise."
            ]
          },
          {
            "h": "L'Arnaque au Président (CEO Fraud / BEC)",
            "p": [
              "Une variante dévastatrice du Spear-Phishing est la fraude au président (Business Email Compromise).",
              "L'attaquant usurpé l'identité du PDG ou d'un directeur financier et contacte un comptable pour ordonner un virement bancaire urgent et 'confidentiel' vers un compte bancaire externe sous prétexte d'une acquisition secrète."
            ]
          },
          {
            "h": "Vishing avancé et usurpation d'identité vocale (Deepfake)",
            "p": [
              "Au téléphone, l'attaquant utilise des techniques de Spoofing d'identifiant d'appelant (faisant afficher le numéro du support interne ou de la banque).",
              "L'émergence des clones vocaux par IA (AI Voice Deepfake) permet aujourd'hui d'imiter la voix exacte d'un responsable à partir de quelques secondes d'enregistrement audio public."
            ]
          }
        ],
        "takeaways": [
          "Le Spear-Phishing intègre du contexte réel pour contourner la vigilance.",
          "La CEO Fraud exploite l'obéissance à l'autorité et la confidentialité exigée.",
          "Le spoofing téléphonique peut faire apparaître n'importe quel numéro sur l'écran du destinataire."
        ],
        "mistakes": [
          "Se fier uniquement au nom d'affichage de l'expéditeur d'un email ou au numéro affiché sur le téléphone.",
          "Effectuer un virement exceptionnel sur ordre écrit/oral sans procédure de validation croisée."
        ],
        "exercise": {
          "q": "Vous recevez un email urgent du 'PDG' demandant un virement de 50 000€ pour une mission urgente. Quelle procédure appliquer ?",
          "a": "Ne pas répondre directement au mail. Contacter le PDG ou son secrétariat via un canal officiel indépendant (téléphone connu, de visu) pour faire valider l'ordre."
        }
      },
      {
        "level": "Red Team",
        "title": "Audit Red Team & Défense du facteur humain",
        "objective": "Mener des tests d'intrusion humaine éthiques et établir des procédures de défense solides.",
        "tools": [
          "Mandats d'audit & Rules of Engagement",
          "Procédures de vérification croisée",
          "Plateformes de simulation & Debriefing"
        ],
        "sections": [
          {
            "h": "Cadre éthique et légal d'un audit d'ingénierie sociale",
            "p": [
              "Un test d'ingénierie sociale Red Team sans mandat explicite écrit constitue une infraction pénale (usurpation d'identité, tentative d'accès frauduleux).",
              "Les règles d'engagement (Rules of Engagement) fixent clairement les limites : interdiction de piéger les vies personnelles, pas de chantage immoral, et préservation de la dignité des employés."
            ]
          },
          {
            "h": "Tests d'intrusion physique (Physical Red Team)",
            "p": [
              "L'équipe Red Team teste la résistance physique des locaux en utilisant le pretexting : se présenter comme un technicien fibre, un livreur ou un agent d'entretien.",
              "L'objectif est d'accéder aux bureaux, brancher une sonde réseau (Dropbox/Keylogger) ou récupérer des documents sensibles laissés sur les bureaux (Clean Desk Policy)."
            ]
          },
          {
            "h": "Mise en place de contre-mesures organisationnelles",
            "p": [
              "La meilleure défense contre l'ingénierie sociale ne réside pas dans la punition, mais dans des procédures claires et une culture de sécurité bienveillante :"
            ],
            "list": [
              "Procédure de double validation hors ligne pour tout virement ou changement de RIB.",
              "Politique du 'Clean Desk' (bureau propre : rangement des documents sensibles et verrouillage des sessions).",
              "Mise en place d'un bouton de signalement de phishing dans la messagerie d'entreprise.",
              "Formations régulières et simulations d'attaques bienveillantes avec débriefing positif."
            ]
          }
        ],
        "takeaways": [
          "Un audit d'ingénierie sociale Red Team nécessite impérativement un mandat légal écrit.",
          "Le but d'un test Red Team n'est pas de blâmer l'humain, mais de corriger les failles de procédures.",
          "La double vérification par canal indépendant neutralise la quasi-totalité des tentatives d'arnaque au président."
        ],
        "mistakes": [
          "Sanctionner brutalement un employé ayant cliqué sur un test de phishing, ce qui l'incitera à cacher ses erreurs futures au lieu de les signaler.",
          "Mener un test d'ingénierie sociale sans avoir défini au préalable de procédure d'alerte interne."
        ],
        "exercise": {
          "q": "Quel est le principe d'une politique 'Clean Desk' en entreprise ?",
          "a": "Verrouiller systématiquement sa session en quittant son poste et ne laisser aucun document papier confidentiel ou badge d'accès visible sur les bureaux en son absence."
        }
      },
      {
        "level": "Débutant",
        "title": "Les leviers psychologiques de l'influence",
        "objective": "Identifier les biais cognitifs exploited par les attaquants et comprendre pourquoi ils fonctionnent.",
        "tools": [
          "Psychologie sociale",
          "Cialdini",
          "Biais cognitifs",
          "Scénarios"
        ],
        "sections": [
          {
            "h": "Les six principes de Cialdini",
            "p": [
              "Robert Cialdini identifie six leviers : réciprocité, engagement, preuve sociale, sympathie, autorité et rareté.",
              "Un attaquant les combine pour court-circuiter l'esprit critique de la victime."
            ],
            "list": [
              "Autorité : usurper l'identité d'un dirigeant ou d'un service officiel.",
              "Urgence et rareté : pousser à agir avant de réfléchir.",
              "Sympathie et preuve sociale : se présenter comme un collègue ou une victime."
            ]
          },
          {
            "h": "Urgence et pression",
            "p": [
              "L'urgence est le levier le plus efficace : elle réduit le temps disponible pour vérifier et active la peur de répercussion.",
              "Toute demande urgente et confidentielle doit déclencher un réflexe de vérification hors ligne."
            ]
          },
          {
            "h": "Comment se protéger",
            "p": [
              "La règle d'or : ralentir. Prendre 30 secondes pour vérifier l'expéditeur et le canal suffit souvent à déjouer l'attaque.",
              "La méfiance systématique envers toute demande inhabituelle est une compétence, pas un défaut."
            ]
          }
        ],
        "takeaways": [
          "Urgence + autorité = combinaison la plus dangereuse.",
          "Ralentir est la première défense contre l'ingénierie sociale.",
          "Les six leviers de Cialdini sont le socle de la plupart des attaques."
        ],
        "mistakes": [
          "Croire que seules les personnes peu informées sont victimes.",
          "Oublier que la pression positive (sympathie) est aussi efficace que la peur."
        ],
        "exercise": {
          "q": "Un.collègue prétendu t'envoie un message urgent demandant un accès immédiat. Quel réflexe adopter ?",
          "a": "Ralentir et vérifier par un autre canal (appel au numéro interne connu) avant toute action, quelle que soit l'urgence affichée."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Phishing, Smishing et Vishing : mécaniques et détection",
        "objective": "Reconnaître les campagnes d'hameçonnage par email, SMS et téléphone, et connaître les bons réflexes.",
        "tools": [
          "Analyse d'en-tête",
          "Whois",
          "URLScan",
          "Have I Been Pwned",
          "Bouton de signalement"
        ],
        "sections": [
          {
            "h": "Phishing par email",
            "p": [
              "Le phishing usurpe une marque ou un collègue pour voler des identifiants ou faire exécuter une action.",
              "Les signes : domaine proche mais différent, urgence, lienmasqué, pièce jointe inattendue."
            ],
            "list": [
              "Vérifier l'adresse d'expéditeur réelle, pas seulement le nom affiché.",
              "Survoler le lien sans cliquer pour lire l'URL de destination.",
              "Ne jamais saisir de mot de passe depuis un lien reçu par email."
            ]
          },
          {
            "h": "Smishing (SMS) et quishing (QR code)",
            "p": [
              "Le smishing exploite la confiance accordée aux SMS : faux livraison, faux banque, faux code 2FA.",
              "Le quishing utilise un QR code pour masquer une URL malveillante."
            ]
          },
          {
            "h": "Vishing (appel vocal)",
            "p": [
              "L'appelant se prétend du support informatique ou de la banque et demande un code ou un accès distant.",
              "Aucun service légitime ne demande jamais de code 2FA par téléphone."
            ]
          }
        ],
        "takeaways": [
          "Le nom affiché d'un expéditeur peut être falsifié : lire l'adresse réelle.",
          "Ne jamais communiquer de code 2FA, même par téléphone.",
          "Un QR code non sollicité doit être traité comme un lien suspect."
        ],
        "mistakes": [
          "Cliquer sur le bouton 'se désabonner' d'un phishing.",
          "Penser qu'un SMS est forcément fiable parce qu'il arrive sur son téléphone."
        ],
        "exercise": {
          "q": "Tu reçois un SMS de ta 'banque' avec un lien pour 'confirmer un code'. Quel est le bon réflexe ?",
          "a": "Ne pas cliquer, ne jamais communiquer le code, et contacter la banque via l'application officielle ou le numéro au dos de la carte."
        }
      },
      {
        "level": "Intermédiaire",
        "title": "Baiting, Tailgating et ingénierie physique",
        "objective": "Comprendre les attaques qui exploitent la curiosité et la politesse dans le monde physique.",
        "tools": [
          "Badges",
          "Politique Clean Desk",
          "Serrures",
          "Formation du personnel"
        ],
        "sections": [
          {
            "h": "Le baiting (appât)",
            "p": [
              "L'attaquant dépose un support infecté (clé USB, disque) ou un site attractif pour déclencher la curiosité.",
              "Une clé USB trouvée dans un hall d'entreprise est un piège classique."
            ]
          },
          {
            "h": "Le tailgating (suivi)",
            "p": [
              "L'attaquant suit un employé autorisé à travers une porte sécurisée en profitant de la politesse (tenir la porte).",
              "La défense : chaque personne doit badge individuellement, sans exception."
            ]
          },
          {
            "h": "Prétextes physiques",
            "p": [
              "Faux technicien, faux livreur, fausse intervention de maintenance : l'attaquant invente un rôle pour accéder à un site.",
              "Un badge visible et une procédure de vérification auprès du service concerné neutralisent le prétexte."
            ]
          }
        ],
        "takeaways": [
          "Ne jamais brancher un support trouvé sur un poste de travail.",
          "Chaque personne doit badge individuellement : la politesse est une faille.",
          "Tout intervenant inconnu doit être vérifié auprès du service émetteur."
        ],
        "mistakes": [
          "Tenir la porte à un inconnu 'bien habillé'.",
          "Laisser un poste déverrouillé pendant une pause."
        ],
        "exercise": {
          "q": "Une personne en costume suit un collègue vers une porte sécurisée en disant qu'elle vient pour la maintenance. Que faire ?",
          "a": "Lui demander de badger elle-même et vérifier l'intervention auprès du service concerné avant de la laisser entrer."
        }
      },
      {
        "level": "Avancé",
        "title": "Deepfakes et impersonation par IA",
        "objective": "Détecter une usurpation audio ou vidéo générée par IA et mettre en place des procédures de contre-vérification.",
        "tools": [
          "Analyse spectrale",
          "Détecteurs de deepfake",
          "Mot de passe de validation",
          "Canal secondaire"
        ],
        "sections": [
          {
            "h": "Deepfake audio et clonage vocal",
            "p": [
              "Quelques secondes de voix suffisent aujourd'hui àcloner une voix et à simuler une demande de virement.",
              "Les signes : respiration absente, timbre trop régulier, erreurs de prononciation sur les nomspropres."
            ]
          },
          {
            "h": "Deepfake vidéo",
            "p": [
              "La visioconférence peut être simulée en temps réel ou par diffusion d'une vidéo préenregistrée.",
              "Demander à la personne de tourner la tête, de bouger un objet ou de répondre à une question imprévisible révèle souvent le subterfuge."
            ]
          },
          {
            "h": "Procédures de contre-vérification",
            "p": [
              "Établir un 'mot de passe familial' ou un code de validation connu uniquement des participants légitimes.",
              "Toute demande financière ou d'accès doit être confirmée sur un canal secondaire prédéfini."
            ]
          }
        ],
        "takeaways": [
          "Une voix ou un visage connu ne constitue plus une preuve suffisante.",
          "Un code de validation personnel neutralise le clonage vocal.",
          "Toujours confirmer sur un canal secondaire."
        ],
        "mistakes": [
          "Considérer une visioconférence comme une preuve d'identité.",
          "Oublier que quelques secondes d'audio publiques suffisent à cloner une voix."
        ],
        "exercise": {
          "q": "Le 'directeur' appelle en visioconférence et exige un virement confidentiel. Quelle contre-mesure immédiate ?",
          "a": "Refuser d'exécuter, couper la communication et rappeler le numéro interne officiel ou poser une question de validation connue uniquement du directeur."
        }
      },
      {
        "level": "Avancé",
        "title": "Fraude BEC et fraude au fournisseur",
        "objective": "Comprendre la mécanique de la fraude au président et de la fraude au fournisseur, et appliquer les bons réflexes.",
        "tools": [
          "Analyse d'en-tête",
          "Typosquatting",
          "Double validation",
          "Signalement"
        ],
        "sections": [
          {
            "h": "La fraude au président (BEC)",
            "p": [
              "L'attaquant usurpe l'identité d'un dirigeant et demande un virement urgent et confidentiel à la comptabilité.",
              "Le domaine email est souvent une variante trompeuse (typosquatting) du domaine réel."
            ]
          },
          {
            "h": "La fraude au fournisseur",
            "p": [
              "L'attaquant intercepte ou imite une facture et modifie les coordonnées bancaires (IBAN) du bénéficiaire.",
              "Un changement d'IBAN doit toujours être confirmé par téléphone au contact habituel."
            ]
          },
          {
            "h": "Barrières efficaces",
            "p": [
              "Double validation hors ligne, limitation des montants, et procédure de signalement direct dans la messagerie.",
              "La formation continue des équipes financières est le dernier rempart."
            ]
          }
        ],
        "takeaways": [
          "Un changement d'IBAN doit être vérifié par téléphone au numéro connu.",
          "Le typosquatting rend l'adresse presque identique à l'originale.",
          "La double validation hors ligne bat l'urgence à chaque fois."
        ],
        "mistakes": [
          "Faire confiance au nom affiché dans l'expéditeur.",
          "Exécuter un virement confidentiel sans validation seconde."
        ],
        "exercise": {
          "q": "Un fournisseur envoie un email avec un nouvel IBAN 'pour des raisons de confidentialité'. Que faire ?",
          "a": "Ne pas modifier l'IBAN sur la base de l'email : appeler le contact habituel au numéro déjà connu pour confirmer, puis signaler l'incident."
        }
      },
      {
        "level": "Expert",
        "title": "Programme de sensibilisation et tests de phishing",
        "objective": "Concevoir un programme de security awareness et mesurer la résilience humaine avec des tests encadrés.",
        "tools": [
          "Campagnes simulées",
          "LMS",
          "Métriques",
          "Micro-learning",
          "Bouton de signalement"
        ],
        "sections": [
          {
            "h": "Construire le programme",
            "p": [
              "Un programme efficace alterne micro-formations courtes, rappels réguliers et scénarios réalistes adaptés aux rôles.",
              "Le contenu doit être positif et éducatif, jamais humiliant pour les employés piégés."
            ]
          },
          {
            "h": "Campagnes de test",
            "p": [
              "Les simulations de phishing mesurent le taux de clic et le taux de signalement.",
              "Les scénarios doivent être validés par la direction et respecter le cadre légal et les règles internes."
            ]
          },
          {
            "h": "Métriques et amélioration",
            "p": [
              "Le taux de signalement est un indicateur plus utile que le taux de clic : il mesure la vigilance active.",
              "Les résultats alimentent un plan d'amélioration et des formations ciblées par service."
            ]
          }
        ],
        "takeaways": [
          "Former de façon continue et bienveillante, pas une fois par an.",
          "Le taux de signalement est le meilleur indicateur de résilience.",
          "Toute simulation doit être合法ement encadrée."
        ],
        "mistakes": [
          "Blâmer publiquement les employés qui tombent dans un test.",
          "Limiter la sensibilisation à un unique email annuel."
        ],
        "exercise": {
          "q": "Après une simulation, 30 % des employés ont cliqué. Quelle est la meilleure action ?",
          "a": "Organiser une micro-formation ciblée pour les services concernés, renforcer le bouton de signalement et remesurer, sans blâmer les individus."
        }
      },
      {
        "level": "Red Team",
        "title": "Rapport d'audit et remédiation du facteur humain",
        "objective": "Produire un rapport d'audit exploitable et prioriser les mesures correctives après un test d'ingénierie sociale.",
        "tools": [
          "Rules of Engagement",
          "Matrice de risque",
          "Plan de remédiation",
          "Restitution"
        ],
        "sections": [
          {
            "h": "Structurer le rapport",
            "p": [
              "Le rapport présente le périmètre, les scénarios exécutés, les résultats par vecteur et les preuves (captures, journaux).",
              "Chaque finding est coté selon son impact et sa probabilité."
            ]
          },
          {
            "h": "Prioriser la remédiation",
            "p": [
              "Les mesures sont classées en correctifs immédiats (procédures), moyens (formation) et longs (architecture, contrôles techniques).",
              "Une recommandation doit toujours être mesurable et associée à un responsable."
            ]
          },
          {
            "h": "Restitution et suivi",
            "p": [
              "La restitution doit être factuelle et non accusatoire : l'objectif est d'améliorer la défense, pas de blâmer.",
              "Un suivi à 3 et 6 mois vérifie la mise en œuvre effective des recommandations."
            ]
          }
        ],
        "takeaways": [
          "Un finding sans preuve et sans recommandation est inutile.",
          "Classer les correctifs par immédiateté et impact.",
          "La restitution doit rester factuelle et bienveillante."
        ],
        "mistakes": [
          "Présenter des noms d'employés dans un rapport largement diffusé.",
          "Oublier le suivi après la remise du rapport."
        ],
        "exercise": {
          "q": "Le rapport montre que le tailgating fonctionne à 80 %. Quelle recommandation prioriser ?",
          "a": "Mesure immédiate : obligation de badger individuellement avec contrôle à l'entrée, puis formation du personnel et ré-test à 3 mois."
        }
      }
    ]
  }
];
