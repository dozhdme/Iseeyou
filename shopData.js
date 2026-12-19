const SHOP_CONFIG = {
  "demoMode": true,
  "orderUrl": "",
  "orderLabel": "Commander",
  "discordUrl": "",
  "checkoutUrl": {},
  "promoEnds": "",
  "billing": "Paiement unique · accès à vie",
  "guarantee": "7 jours satisfait ou remboursé",
  "supportNote": "Les modules OSINT, GEOINT et OPSEC restent gratuits. SOCMINT est inclus dans VIP, SOCIAL dans Criminal (et Elite).",
  "note": "Version locale de démonstration : aucun paiement ni contrôle d'accès serveur n'est appliqué. Les modules SOCMINT et SOCIAL sont déverrouillés côté navigateur selon le grade local (activation démo sans paiement)."
};

const SHOP_TIER_ORDER = ["free", "vip", "criminal", "elite"];

const SHOP_FREE = {
  "id": "free",
  "name": "Gratuit",
  "price": "0 €",
  "features": {
    "fr": [
      "Catalogue gratuit : leçons, cas pratiques, QCM, lexique et checklists en OSINT, GEOINT et OPSEC",
      "Parcours guidés OSINT, GEOINT et OPSEC, badges de réussite, série quotidienne et objectif du jour",
      "Révision du jour, répétition espacée, recherche globale (Ctrl+K), test de niveau et mode hors-ligne PWA",
      "Progression locale, profil public, favoris, notes de leçon, export/import JSON, export PDF et carte PNG"
    ],
    "en": [
      "Free catalog: lessons, case studies, quizzes, glossary and checklists for OSINT, GEOINT and OPSEC",
      "OSINT, GEOINT and OPSEC guided tracks, achievement badges, daily streak and daily goal",
      "Daily review, spaced repetition, global search (Ctrl+K), placement test and offline PWA mode",
      "Local progress, public profile, favorites, lesson notes, JSON export/import, PDF export and PNG card"
    ]
  }
};

const SHOP_TIERS = [
  {
    "id": "vip",
    "name": "VIP",
    "tag": "Pour bien commencer",
    "price": "1,90 €",
    "oldPrice": "3,90 €",
    "color": "#9B318E",
    "bg": "#2D0A21",
    "modules": ["SOCMINT"],
    "features": {
      "fr": [
        "Tout le contenu gratuit inclus",
        "Accès intégral au module SOCMINT : 11 leçons, 2 cas pratiques, 29 questions, lexique et checklists",
        "Parcours guidé SOCMINT et suivi de progression dans les 4 domaines",
        "Cadre d'avatar Violet et badge VIP sur ton profil (démo locale)",
        "Soutien direct au projet"
      ],
      "en": [
        "Everything in the free plan included",
        "Full SOCMINT module: 11 lessons, 2 case studies, 29 questions, glossary and checklists",
        "SOCMINT guided track and progress tracking across 4 domains",
        "Violet avatar frame and VIP badge on your profile (local demo)",
        "Direct support for the project"
      ]
    },
    "roadmap": {
      "fr": [
        "Rôle Discord VIP et salon réservé",
        "1 changement de nom d'utilisateur"
      ],
      "en": [
        "VIP Discord role and private channel",
        "1 username change"
      ]
    }
  },
  {
    "id": "criminal",
    "name": "Criminal",
    "tag": "Le plus populaire",
    "price": "3,90 €",
    "oldPrice": "7,90 €",
    "color": "#780A48",
    "bg": "#2B021B",
    "modules": ["SOCIAL"],
    "features": {
      "fr": [
        "Tout le grade VIP inclus",
        "Les cinq domaines débloqués : OSINT, GEOINT, OPSEC, SOCMINT et SOCIAL",
        "Accès intégral au module SOCIAL : 11 leçons, 2 cas pratiques, 29 questions, lexique et checklists",
        "Cadre d'avatar Crimson et badge Criminal sur ton profil (démo locale)",
        "Dossiers d'enquête privés chiffrés (PBKDF2 + AES-GCM, mot de passe local)",
        "Soutien renforcé au projet"
      ],
      "en": [
        "Everything in the VIP tier included",
        "All five domains unlocked: OSINT, GEOINT, OPSEC, SOCMINT and SOCIAL",
        "Full SOCIAL module: 11 lessons, 2 case studies, 29 questions, glossary and checklists",
        "Crimson avatar frame and Criminal badge on your profile (local demo)",
        "Private encrypted investigation files (PBKDF2 + AES-GCM, local password)",
        "Stronger support for the project"
      ]
    },
    "roadmap": {
      "fr": [
        "Templates de rapports OSINT pré-remplis",
        "2 changements de nom d'utilisateur"
      ],
      "en": [
        "Pre-filled OSINT report templates",
        "2 username changes"
      ]
    }
  },
  {
    "id": "elite",
    "name": "Elite",
    "tag": "Accès total",
    "price": "9,90 €",
    "oldPrice": "19,90 €",
    "color": "#FF7518",
    "bg": "#3B1F00",
    "modules": ["SOCMINT", "SOCIAL"],
    "features": {
      "fr": [
        "Tout le grade Criminal inclus",
        "Cadre d'avatar Elite animé et badge Elite sur ton profil (démo locale)",
        "Bibliothèque Elite : 3 scripts & mémos OSINT/OPSEC à copier et télécharger",
        "Export Markdown des dossiers d'enquête déverrouillés",
        "Statistiques avancées : calendrier d'activité sur 12 semaines",
        "Soutien maximal au projet"
      ],
      "en": [
        "Everything in the Criminal tier included",
        "Animated Elite avatar frame and Elite badge on your profile (local demo)",
        "Elite library: 3 OSINT/OPSEC scripts & cheat sheets to copy and download",
        "Markdown export of unlocked investigation files",
        "Advanced stats: 12-week activity calendar",
        "Maximum support for the project"
      ]
    },
    "roadmap": {
      "fr": [
        "Tous les modules futurs inclus à vie",
        "Accès anticipé aux nouveaux cours, cas pratiques et scénarios",
        "Rôle de contributeur : tes retours priorisent les prochains contenus",
        "Bio HTML et transfert de dossiers",
        "Épinglage de dossiers et bump quotidien",
        "Rôle Discord Elite et canal privé",
        "Changements de nom d'utilisateur illimités"
      ],
      "en": [
        "All future modules included for life",
        "Early access to new lessons, case studies and scenarios",
        "Contributor role: your feedback prioritizes upcoming content",
        "HTML bio and file transfers",
        "Pinned files and daily bump",
        "Elite Discord role and private channel",
        "Unlimited username changes"
      ]
    }
  }
];

const SHOP_FAQ = [
  {
    "q": {
      "fr": "Les cours sont-ils payants ?",
      "en": "Are the lessons paid?"
    },
    "a": {
      "fr": "Non : les modules OSINT, GEOINT et OPSEC (leçons, cas pratiques, QCM, lexique et checklists) restent gratuits. Les modules SOCMINT et SOCIAL sont réservés aux grades : SOCMINT est inclus dans VIP, SOCIAL dans Criminal (et donc Elite).",
      "en": "No: the OSINT, GEOINT and OPSEC modules (lessons, case studies, quizzes, glossary and checklists) stay free. SOCMINT and SOCIAL are reserved for tiers: SOCMINT is included in VIP, SOCIAL in Criminal (and therefore Elite)."
    }
  },
  {
    "q": {
      "fr": "Comment fonctionne un grade ?",
      "en": "How does a tier work?"
    },
    "a": {
      "fr": "Chaque grade inclut le précédent et ajoute des avantages indiqués sur la carte. Ce qui est listé sous « Sur la roadmap » n'est pas encore disponible.",
      "en": "Each tier includes the previous one and adds the perks listed on the card. Items under \"On the roadmap\" are not available yet."
    }
  },
  {
    "q": {
      "fr": "Puis-je changer de grade ou être remboursé ?",
      "en": "Can I change tier or get a refund?"
    },
    "a": {
      "fr": "Oui : tu peux passer à un grade supérieur à tout moment, et la garantie 7 jours satisfait ou remboursé s'applique. En mode démo locale, l'activation se fait sans paiement.",
      "en": "Yes: you can upgrade at any time, and the 7-day money-back guarantee applies. In local demo mode, activation happens without payment."
    }
  },
  {
    "q": {
      "fr": "Mes données sont-elles envoyées à un serveur ?",
      "en": "Is my data sent to a server?"
    },
    "a": {
      "fr": "Non par défaut : la progression et les dossiers chiffrés restent dans ton navigateur. Seule la publication volontaire d'un profil public utilise Supabase.",
      "en": "Not by default: progress and encrypted files stay in your browser. Only voluntarily publishing a public profile uses Supabase."
    }
  },
  {
    "q": {
      "fr": "Pourquoi la mention « démo locale » ?",
      "en": "Why the \"local demo\" notice?"
    },
    "a": {
      "fr": "Le site n'a pas de backend de paiement ni de contrôle d'accès serveur : les grades et le déverrouillage des modules sont simulés localement dans le navigateur pour tester l'interface.",
      "en": "The site has no payment backend or server-side access control: tiers and module unlocking are simulated locally in the browser to test the UI."
    }
  }
];
