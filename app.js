// updated: 2026-12-18
/**
 * Intel Learn
 * - Local login (no server)
 * - Quiz modes: training / exam
 * - Progress saved in localStorage per user
 */

(() => {

  // ---------- Theme & Language state ----------
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const langToggleBtn = document.getElementById("langToggleBtn");

  function getStoredTheme() {
    return localStorage.getItem("intel-learn-theme") || "dark";
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("intel-learn-theme", theme);
    if (themeToggleBtn) {
      themeToggleBtn.textContent = theme === "dark" ? "☀️ Clair" : "🌙 Sombre";
    }
  }

  function getStoredLang() {
    return localStorage.getItem("intel-learn-lang") || "fr";
  }

  function setLang(lang) {
    localStorage.setItem("intel-learn-lang", lang);
    if (langToggleBtn) {
      langToggleBtn.textContent = lang === "fr" ? "EN" : "FR";
    }
    applyTranslations(lang);
  }

  function applyTranslations(lang) {
    const t = (typeof TRANSLATIONS !== "undefined" && TRANSLATIONS[lang]) ? TRANSLATIONS[lang] : null;
    if (!t) return;
    
    // Translate standard elements by data attributes or query selectors
    const setTxt = (sel, val) => { const el = document.querySelector(sel); if(el && val) el.innerHTML = val; };
    const setAttr = (sel, attr, val) => { const el = document.querySelector(sel); if(el && val) el.setAttribute(attr, val); };

    setTxt("#authEyebrow", t.eyebrowAuth);
    setTxt("#authTitle", t.authTitle);
    setTxt("#authLead", t.authLead);
    setTxt("#authPoint1", t.p1);
    setTxt("#authPoint2", t.p2);
    setTxt("#authPoint3", t.p3);
    setTxt("#authCardKicker", t.cardKicker);
    setTxt("#authCardTitle", t.cardTitle);
    setTxt("#authCardSub", t.cardSub);
    setTxt("#usernameLabelText", t.userLabel);
    setTxt("#passwordLabelText", t.passLabel);
    setAttr("#usernameInput", "placeholder", lang === "en" ? "e.g. analyst01" : "ex: analyste01");
    setAttr("#passwordInput", "placeholder", lang === "en" ? "Local password" : "Mot de passe local");
    setTxt("#loginSubmitBtn", t.loginBtn);
    setTxt("#firstVisitNote", t.firstVisit);
    setTxt("#logoutBtn", t.logoutBtn);

    setTxt("#heroEyebrow", t.heroEyebrow);
    setTxt("#heroH1", t.heroH1);
    setTxt("#heroLead", t.heroLead);
    setTxt("#setupKicker", t.setupKicker);
    setTxt("#setupTitle", t.setupTitle);
    setTxt("#domainLabelText", t.domainLabel);
    setTxt("#levelLabelText", t.levelLabel);
    setTxt("#modeLabelText", t.modeLabel);
    setTxt("#trainingModeTitle", t.trainingMode);
    setTxt("#trainingModeSub", t.trainingSub);
    setTxt("#examModeTitle", t.examMode);
    setTxt("#examModeSub", t.examSub);
    setTxt("#startBtn", t.startBtn);
    setTxt("#shuffleBtn", t.shuffleBtn);
    setTxt("#setupNote", t.setupNote);

    const navButtons = document.querySelectorAll("[data-nav-tab]");
    navButtons.forEach(btn => {
      const tab = btn.getAttribute("data-nav-tab");
      if (!t[tab]) return;
      const labelSpan = btn.querySelector(".mobile-tab-label");
      if (labelSpan) labelSpan.textContent = t[tab];
      else btn.textContent = t[tab];
    });

    const logoutBtnProfile = document.getElementById("logoutBtnProfile");
    if (logoutBtnProfile && t.logoutBtn) logoutBtnProfile.textContent = t.logoutBtn;

    setTxt("#shopSub", t.shopSub);
    setTxt("#pathsKicker", t.pathsKicker);
    setTxt("#pathsTitle", t.pathsTitle);
    setTxt("#pathsSub", t.pathsSub);
    setTxt("#heroPathsBtn", t.pathsBtn);
    setTxt("#dossierListLabel", t.dossierListLabel);
    setTxt("#dailyGoalHint", t.dailyGoalHint);
    const dailyReviewTitleBtn = document.getElementById("dailyReviewBtn");
    if (dailyReviewTitleBtn && t.dailyReviewTitle) dailyReviewTitleBtn.title = t.dailyReviewTitle;
    const changelogTitleBtn = document.getElementById("changelogBtn");
    if (changelogTitleBtn && t.changelogTitle) changelogTitleBtn.title = t.changelogTitle;
    const contentNote = document.getElementById("contentLangNote");
    if (contentNote) {
      contentNote.textContent = lang === "en" ? t.contentLangNote : "";
      contentNote.classList.toggle("hidden", lang !== "en");
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const current = getStoredTheme();
      setTheme(current === "dark" ? "light" : "dark");
    });
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      const current = getStoredLang();
      setLang(current === "fr" ? "en" : "fr");
      // Les cartes de boutique sont générées dynamiquement : on rafraîchit leurs libellés.
      if (typeof renderShopTab === "function") renderShopTab();
      if (typeof syncDomainAccessUI === "function") syncDomainAccessUI();
    });
  }

  // Initialize theme & lang on startup
  setTheme(getStoredTheme());
  setLang(getStoredLang());

  "use strict";

  // ---------- Storage keys ----------
  const USERS_KEY = "intel-learn-users";
  const SESSION_KEY = "intel-learn-current-user";
  const PROGRESS_PREFIX = "intel-learn-progress:";

  // ---------- Toasts ----------
  let toastContainer = null;

  function showToast(message, type = "info", duration = 5000) {
    if (!toastContainer) {
      toastContainer = document.createElement("div");
      toastContainer.className = "toast-container";
      document.body.appendChild(toastContainer);
    }

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    let icon = "ℹ️";
    if (type === "success") icon = "✅";
    if (type === "error") icon = "❌";
    if (type === "warn") icon = "⚠️";

    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <div class="toast-content">${escapeHtml(message)}</div>
    `;

    toastContainer.appendChild(toast);

    // Remove toast after duration
    setTimeout(() => {
      toast.classList.add("toast-out");
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  function escapeHtml(text) {
    if (typeof text !== "string") return "";
    const p = document.createElement("p");
    p.textContent = text;
    return p.innerHTML;
  }

  // ---------- DOM ----------
  const authPanel = document.getElementById("authPanel");
  const appContent = document.getElementById("appContent");
  const loginForm = document.getElementById("loginForm");
  const usernameInput = document.getElementById("usernameInput");
  const passwordInput = document.getElementById("passwordInput");
  const authError = document.getElementById("authError");
  const userArea = document.getElementById("userArea");
  const userBadge = document.getElementById("userBadge");
  const userProfileBtn = document.getElementById("userProfileBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const brandHome = document.getElementById("brandHome");
  const headerNavButtons = Array.from(document.querySelectorAll("[data-nav-tab]"));
  const heroStartBtn = document.getElementById("heroStartBtn");
  const heroCoursesBtn = document.getElementById("heroCoursesBtn");
  const heroContinueBtn = document.getElementById("heroContinueBtn");
  const heroStatQuestions = document.getElementById("heroStatQuestions");
  const heroStatLessons = document.getElementById("heroStatLessons");
  const heroStatCases = document.getElementById("heroStatCases");
  const heroStatTools = document.getElementById("heroStatTools");

  const tabButtons = Array.from(document.querySelectorAll(".tab-btn[data-tab]"));
  const tabPanels = Array.from(document.querySelectorAll(".tab-panel[id^='tab-']"));
  const courseModuleCards = Array.from(document.querySelectorAll(".module-card[data-course-domain]"));
  const courseList = document.getElementById("courseList");
  const courseSearch = document.getElementById("courseSearch");
  const courseSearchClear = document.getElementById("courseSearchClear");
  const courseSearchInfo = document.getElementById("courseSearchInfo");
  const courseLevelFilters = document.getElementById("courseLevelFilters");

  const practiceFilters = document.getElementById("practiceFilters");
  const practiceSummary = document.getElementById("practiceSummary");
  const caseList = document.getElementById("caseList");
  const toolsSearch = document.getElementById("toolsSearch");
  const toolsDomainFilter = document.getElementById("toolsDomainFilter");
  const toolsCount = document.getElementById("toolsCount");
  const toolList = document.getElementById("toolList");
  const glossarySearch = document.getElementById("glossarySearch");
  const glossaryDomainFilter = document.getElementById("glossaryDomainFilter");
  const glossaryCount = document.getElementById("glossaryCount");
  const glossaryList = document.getElementById("glossaryList");

  const lessonReader = document.getElementById("lessonReader");
  const lessonReaderBackdrop = document.getElementById("lessonReaderBackdrop");
  const lessonReaderDialog = lessonReader ? lessonReader.querySelector(".lesson-reader-dialog") : null;
  const lessonReaderClose = document.getElementById("lessonReaderClose");
  const lessonReaderPractice = document.getElementById("lessonReaderPractice");
  const lessonReaderToggleRead = document.getElementById("lessonReaderToggleRead");
  const lessonReaderPrev = document.getElementById("lessonReaderPrev");
  const lessonReaderNext = document.getElementById("lessonReaderNext");
  const lessonReaderKicker = document.getElementById("lessonReaderKicker");
  const lessonReaderTitle = document.getElementById("lessonReaderTitle");
  const lessonReaderMeta = document.getElementById("lessonReaderMeta");
  const lessonReaderBody = document.getElementById("lessonReaderBody");
  const lessonReaderTools = document.getElementById("lessonReaderTools");
  const lessonReaderFavBtn = document.getElementById("lessonReaderFavBtn");
  const lessonReaderReportBtn = document.getElementById("lessonReaderReportBtn");
  const lessonNotesInput = document.getElementById("lessonNotesInput");
  const lessonNotesHint = document.getElementById("lessonNotesHint");
  const lessonNextBox = document.getElementById("lessonNextBox");
  const placementBtn = document.getElementById("placementBtn");
  const globalSearchBtn = document.getElementById("globalSearchBtn");
  const courseFavToggle = document.getElementById("courseFavToggle");
  const toolsFavToggle = document.getElementById("toolsFavToggle");
  const startSpacedBtn = document.getElementById("startSpacedBtn");
  const dailyReviewBtn = document.getElementById("dailyReviewBtn");
  const dailyReviewCount = document.getElementById("dailyReviewCount");
  const changelogBtn = document.getElementById("changelogBtn");
  const changelogDot = document.getElementById("changelogDot");
  const heroPathsBtn = document.getElementById("heroPathsBtn");
  const pathsList = document.getElementById("pathsList");
  const exportPdfBtn = document.getElementById("exportPdfBtn");
  const dossierBtn = document.getElementById("dossierBtn");
  const dailyGoalSelect = document.getElementById("dailyGoalSelect");
  const printReport = document.getElementById("printReport");

  const domainSelect = document.getElementById("domainSelect");
  const levelSelect = document.getElementById("levelSelect");
  const examTimerSelect = document.getElementById("examTimerSelect");
  const startBtn = document.getElementById("startBtn");
  const reviewMistakesBtn = document.getElementById("reviewMistakesBtn");
  const shuffleBtn = document.getElementById("shuffleBtn");
  const setupNote = document.getElementById("setupNote");
  const availableCount = document.getElementById("availableCount");
  const moduleCards = Array.from(document.querySelectorAll(".module-card[data-domain]"));

  const sessionModeLabel = document.getElementById("sessionModeLabel");
  const quizTitle = document.getElementById("quizTitle");
  const progressText = document.getElementById("progressText");
  const scoreText = document.getElementById("scoreText");
  const timerText = document.getElementById("timerText");
  const progressFill = document.getElementById("progressFill");
  const progressBar = document.getElementById("progressBar");
  const quizBody = document.getElementById("quizBody");
  const quizActions = document.getElementById("quizActions");

  const resultsPanel = document.getElementById("resultsPanel");
  const resultsTitle = document.getElementById("resultsTitle");
  const scoreCards = document.getElementById("scoreCards");
  const reviewList = document.getElementById("reviewList");
  const restartBtn = document.getElementById("restartBtn");

  const progressOverview = document.getElementById("progressOverview");
  const progressDomains = document.getElementById("progressDomains");
  const resetProgressBtn = document.getElementById("resetProgressBtn");
  const exportProgressBtn = document.getElementById("exportProgressBtn");
  const importProgressBtn = document.getElementById("importProgressBtn");
  const importProgressInput = document.getElementById("importProgressInput");
  const progressMessage = document.getElementById("progressMessage");
  const mistakesSummary = document.getElementById("mistakesSummary");
  const reviewMistakesProgBtn = document.getElementById("reviewMistakesProgBtn");

  // ---------- App state ----------
  const state = {
    currentUser: null,
    activeTab: "cours",
    courseDomain: "all",
    courseLevel: "all",
    courseSearch: "",
    practiceFilter: "all",
    courseFavOnly: false,
    toolsFavOnly: false,
    openCaseIds: new Set(),
    shownSolutions: new Set(),
    questions: [],
    currentIndex: 0,
    answers: [], // { selected, checked, correct, counted }
    mode: "training", // training | exam
    sessionLabel: "",
    finished: false,
    shuffle: false,
    timerId: null,
    timerSeconds: 0,
    timerTotal: 0,
    lastFocusedElement: null,
    lastFocusedLesson: null,
    activeDossierId: null,
    dossierKeys: {}, // id -> CryptoKey dérivée en mémoire pour la session
    pathsSeen: new Set()
  };

  const CHANGELOG_SEEN_KEY = "intel-learn-changelog-seen";

  const LEARNING_PATHS = [
    {
      id: "osint",
      name: "OSINT : du débutant au pro",
      domain: "OSINT",
      icon: "🔎",
      description: "Collecte, vérification et documentation des sources ouvertes, jusqu'à la rédaction d'un rapport.",
      lessons: 4,
      cases: 2,
      quiz: 15
    },
    {
      id: "geoint",
      name: "GEOINT : images, cartes et terrain",
      domain: "GEOINT",
      icon: "🛰️",
      description: "Géolocaliser une image, lire une carte, croiser imagerie satellite et indices de terrain.",
      lessons: 4,
      cases: 2,
      quiz: 15
    },
    {
      id: "opsec",
      name: "OPSEC & contre-ingérence",
      domain: "OPSEC",
      icon: "🛡️",
      description: "Réduire son empreinte, protéger ses sources et structurer une hygiène opérationnelle.",
      lessons: 4,
      cases: 2,
      quiz: 15
    },
    {
      id: "socmint",
      name: "SOCMINT : réseaux et graphes sociaux",
      domain: "SOCMINT",
      icon: "🕸️",
      description: "Exploiter les profils publics, cartographier un réseau et qualifier les liens forts et faibles.",
      lessons: 4,
      cases: 2,
      quiz: 15
    },
    {
      id: "social",
      name: "SOCIAL : ingénierie sociale défensive",
      domain: "SOCIAL",
      icon: "🎭",
      description: "Comprendre pretexting, phishing et manipulation pour mieux les reconnaître et protéger les équipes.",
      lessons: 4,
      cases: 2,
      quiz: 15
    }
  ];

  const CHANGELOG = [
    {
      version: "1.7.0",
      date: "2026-12-19",
      title: "Gratuit limité à 3 domaines et audit complet des grades",
      items: [
        "Le gratuit couvre désormais OSINT, GEOINT et OPSEC uniquement : SOCMINT est débloqué par VIP, SOCIAL par Criminal (et Elite).",
        "Examen complet des grades : les avantages déjà gratuits sont retirés des listes payantes et les fonctionnalités premium sont réellement verrouillées (dossiers chiffrés Criminal, scripts + export Markdown + stats 12 semaines Elite).",
        "Checklists cochables, favoris (leçons et outils) et notes de leçon câblés et sauvegardés localement.",
        "Boutique, FAQ et textes alignés sur l'accès réel aux modules (démo locale, sans paiement ni contrôle serveur)."
      ]
    },
    {
      version: "1.6.0",
      date: "2026-12-19",
      title: "Boutique simplifiée : trois grades",
      items: [
        "Grade Rich retiré : la boutique propose désormais VIP (1,90 €), Criminal (3,90 €) et Elite (9,90 €).",
        "Les avantages de Rich sont répartis : outils et export PDF restent gratuits ; scripts, export Markdown et statistiques avancées sont rattachés à Elite.",
        "Les comptes locaux et profils publiés qui avaient le grade Rich sont basculés vers Elite.",
        "Criminal devient le grade mis en avant « Le plus populaire »."
      ]
    },
    {
      version: "1.5.0",
      date: "2026-12-19",
      title: "Cadres VIP, badge de grade et export Markdown",
      items: [
        "Cadres d'avatar exclusifs par grade : Violet (VIP), Crimson (Criminal), Or (Rich) et Elite animé (Elite).",
        "Badge de grade affiché sur l'aperçu du profil, la page publique et l'annuaire (démo locale, publié avec le profil).",
        "Export Markdown d'un dossier d'enquête déverrouillé.",
        "Boutique : modules inclus affichés sur chaque carte et avantages mise à jour."
      ]
    },
    {
      version: "1.4.0",
      date: "2026-12-19",
      title: "Parcours guidés, dossiers chiffrés et progression enrichie",
      items: [
        "Parcours guidés par domaine : leçons → cas pratiques → QCM, avec suivi étape par étape.",
        "Dossiers d'enquête chiffrés localement (PBKDF2 + AES-GCM), protégés par mot de passe.",
        "Badges de réussite, série quotidienne et objectif du jour configurable.",
        "Révision du jour en un clic depuis l'en-tête (répétition espacée, erreurs, puis questions non maîtrisées).",
        "Export PDF de la progression et carte de progression partageable en PNG.",
        "Annuaire public : classement par score de préparation et médailles du top 3."
      ]
    },
    {
      version: "1.3.0",
      date: "2026-12-18",
      title: "Boutique VIP plus lisible",
      items: [
        "Tarifs en euros sous les 10 € : 1,90 / 3,90 / 6,90 / 9,90 €.",
        "Avantages réellement disponibles séparés de la feuille de route « Bientôt ».",
        "Mention paiement unique, accès à vie et garantie 7 jours.",
        "Modules SOCMINT et SOCIAL rattachés aux grades d'entrée."
      ]
    },
    {
      version: "1.2.0",
      date: "2026-12-17",
      title: "Progression et profil public",
      items: [
        "Export/import JSON de la progression et répétition espacée J+1 / J+3 / J+7 / J+14.",
        "Profil public avec avatar, bannière, bio, liens et visibilité au choix.",
        "Recherche globale (Ctrl+K), test de niveau et mode hors-ligne PWA."
      ]
    }
  ];

  // ---------- Accès aux modules & grades (démo locale) ----------
  const ALL_DOMAINS = ["OSINT", "GEOINT", "OPSEC", "SOCMINT", "SOCIAL"];
  const DOMAIN_TIER_REQUIREMENTS = { SOCMINT: "vip", SOCIAL: "criminal" };
  const TIER_NAMES = { free: "Gratuit", vip: "VIP", criminal: "Criminal", elite: "Elite" };

  function domainRequiredTier(domain) {
    return DOMAIN_TIER_REQUIREMENTS[domain] || "free";
  }

  function hasTierAtLeast(requiredTier) {
    return tierRank(getCurrentTier()) >= tierRank(requiredTier);
  }

  function isDomainUnlocked(domain) {
    return hasTierAtLeast(domainRequiredTier(domain));
  }

  function accessibleDomains() {
    return ALL_DOMAINS.filter((domain) => isDomainUnlocked(domain));
  }

  function accessibleCourses() {
    return (typeof COURSES !== "undefined" ? COURSES : []).filter((c) => isDomainUnlocked(c.domain));
  }

  function accessibleQuestions() {
    return (typeof QUESTIONS !== "undefined" ? QUESTIONS : []).filter((q) => isDomainUnlocked(q.domain));
  }

  function accessibleCases() {
    return (typeof CASE_STUDIES !== "undefined" ? CASE_STUDIES : []).filter((c) => isDomainUnlocked(c.domain));
  }

  function accessibleGlossary() {
    return (typeof GLOSSARY !== "undefined" ? GLOSSARY : []).filter((item) => isDomainUnlocked(item.domain));
  }

  function accessibleChecklists() {
    return (typeof CHECKLISTS !== "undefined" ? CHECKLISTS : []).filter((c) => isDomainUnlocked(c.domain));
  }

  function showPaywall(requiredTier, options = {}) {
    const tierId = typeof SHOP_TIER_ORDER !== "undefined" && SHOP_TIER_ORDER.includes(requiredTier) && requiredTier !== "free"
      ? requiredTier
      : "vip";
    const tier = tierById(tierId);
    const modal = document.getElementById("paywallModal");
    if (!modal || !tier) return;
    const kicker = document.getElementById("paywallKicker");
    const title = document.getElementById("paywallTitle");
    const text = document.getElementById("paywallText");
    const perks = document.getElementById("paywallPerks");
    const shopBtn = document.getElementById("paywallShopBtn");
    if (kicker) kicker.textContent = options.kicker || `Grade ${tier.name} requis`;
    if (title) title.textContent = options.title || `${tier.name} — ${tier.price}`;
    if (text) text.textContent = options.text || `Cette fonctionnalité est incluse dans le grade ${tier.name} (${tier.price}).`;
    if (perks) {
      const items = shopLoc(tier.features).slice(1).slice(0, 5);
      perks.innerHTML = items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
      perks.classList.toggle("hidden", !items.length);
    }
    if (shopBtn) {
      shopBtn.textContent = `Voir le grade ${tier.name}`;
      shopBtn.setAttribute("data-paywall-tier", tier.id);
    }
    openOverlayGeneric(modal, "[data-close-paywall]");
  }

  function showModulePaywall(domain) {
    const req = domainRequiredTier(domain);
    const tier = tierById(req);
    const label = tier ? tier.name : "premium";
    const content = {
      SOCMINT: "11 leçons, 2 cas pratiques, 29 questions, lexique et 2 checklists",
      SOCIAL: "11 leçons, 2 cas pratiques, 29 questions, lexique et 2 checklists"
    };
    showPaywall(req, {
      kicker: "Module premium",
      title: `Module ${domain} — inclus dans ${label}`,
      text: `Le module ${domain} (${content[domain] || "contenu complet"}) est réservé au grade ${label}. Les modules OSINT, GEOINT et OPSEC restent gratuits.`
    });
  }

  function syncDomainAccessUI() {
    const syncSelect = (select) => {
      if (!select || !select.options) return;
      Array.from(select.options).forEach((opt) => {
        if (!opt || !DOMAIN_TIER_REQUIREMENTS[opt.value]) return;
        const unlocked = isDomainUnlocked(opt.value);
        const base = opt.value === "SOCIAL" ? "Ingénierie Sociale" : opt.value;
        const reqTier = domainRequiredTier(opt.value);
        opt.disabled = !unlocked;
        opt.textContent = unlocked ? base : `${base} 🔒 ${TIER_NAMES[reqTier] || reqTier}`;
      });
    };
    syncSelect(domainSelect);
    syncSelect(glossaryDomainFilter);
    if (toolsDomainFilter && toolsDomainFilter.options) {
      Array.from(toolsDomainFilter.options).forEach((opt) => {
        if (opt && DOMAIN_TIER_REQUIREMENTS[opt.value] && typeof opt.remove === "function") opt.remove();
      });
    }
    const markCard = (card, domain) => {
      if (!card || !domain || domain === "all") return;
      const locked = !isDomainUnlocked(domain);
      const reqTier = domainRequiredTier(domain);
      const label = TIER_NAMES[reqTier] || reqTier;
      card.classList.toggle("is-locked", locked);
      card.setAttribute("aria-disabled", locked ? "true" : "false");
      const line = card.querySelector("[data-tier-line]") || card.querySelector(".module-tier-line");
      if (line) line.textContent = locked ? `🔒 ${label} · débloquer le module` : `Inclus · ${label}`;
    };
    moduleCards.forEach((card) => markCard(card, card.dataset.domain || card.getAttribute("data-domain")));
    courseModuleCards.forEach((card) => markCard(card, card.dataset.courseDomain || card.getAttribute("data-course-domain")));

    // Verrous des fonctionnalités payantes (démo locale).
    if (dossierBtn) {
      const criminalUnlocked = hasTierAtLeast("criminal");
      const tr = shopTranslation();
      dossierBtn.textContent = criminalUnlocked
        ? (tr.dossierBtnOpen || "Dossiers chiffrés")
        : (tr.dossierBtnLocked || "🔒 Dossiers (Criminal)");
      dossierBtn.title = criminalUnlocked
        ? "Dossiers d'enquête chiffrés (Criminal et supérieurs)"
        : "Dossiers chiffrés — débloquer avec Criminal";
      dossierBtn.classList.toggle("is-locked-feature", !criminalUnlocked);
    }
    const dossierExportBtn = document.getElementById("dossierExportBtn");
    if (dossierExportBtn) {
      const eliteUnlocked = hasTierAtLeast("elite");
      dossierExportBtn.textContent = eliteUnlocked ? "Exporter .md" : "Exporter .md 🔒 Elite";
      dossierExportBtn.title = eliteUnlocked
        ? "Déverrouille le dossier puis exporte-le en Markdown"
        : "Export Markdown réservé au grade Elite";
    }
  }

  function enforceAccessibleFilters() {
    if (domainSelect && domainSelect.value && domainSelect.value !== "all" && !isDomainUnlocked(domainSelect.value)) domainSelect.value = "all";
    if (glossaryDomainFilter && glossaryDomainFilter.value && glossaryDomainFilter.value !== "all" && !isDomainUnlocked(glossaryDomainFilter.value)) glossaryDomainFilter.value = "all";
    if (state.courseDomain !== "all" && !isDomainUnlocked(state.courseDomain)) state.courseDomain = "all";
    if (state.practiceFilter !== "all" && !isDomainUnlocked(state.practiceFilter)) state.practiceFilter = "all";
    syncModuleActive();
    syncCourseModuleActive();
  }

  function refreshAccessUI() {
    if (lessonReader && !lessonReader.classList.contains("hidden") && currentLessonRef && !isDomainUnlocked(currentLessonRef.domain)) {
      closeLessonReader(false);
    }
    const dossierModal = document.getElementById("dossierModal");
    if (dossierModal && !dossierModal.classList.contains("hidden") && !hasTierAtLeast("criminal")) {
      closeOverlayGeneric(dossierModal);
    }
    if (Array.isArray(state.questions) && state.questions.some((q) => q && !isDomainUnlocked(q.domain))) {
      state.questions = [];
      state.answers = [];
      state.currentIndex = 0;
      state.finished = false;
      state.sessionLabel = "";
      renderEmpty();
    }
    enforceAccessibleFilters();
    syncDomainAccessUI();
    updateHeroStats();
    updateCategoryCounts();
    updateCourseCounts();
    updateAvailableCount();
    renderCourses();
    renderCaseStudies();
    renderTools();
    renderGlossary();
    renderChecklists();
    renderPaths();
    renderScriptsTab();
    if (state.currentUser) {
      renderProgressPanel();
      updateContinueButton();
    }
    globalSearchIndex = null;
  }

  // ---------- Utils ----------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function openOverlayGeneric(modal, focusSelector) {
    if (!modal) return;
    modal._lastFocusedElement = document.activeElement;
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    const target = modal.querySelector(focusSelector || 'button:not([disabled])');
    if (target) target.focus({ preventScroll: true });
  }

  function closeOverlayGeneric(modal) {
    if (!modal || modal.classList.contains("hidden")) return;
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    const target = modal._lastFocusedElement;
    if (target && typeof target.focus === "function" && document.contains(target)) {
      target.focus({ preventScroll: true });
    }
  }

  function uidHash(str) {
    // Ancien hash local (non cryptographique) — conservé uniquement pour migrer les comptes existants.
    let h = 5381;
    for (let i = 0; i < str.length; i++) {
      h = ((h << 5) + h) ^ str.charCodeAt(i);
    }
    return "h" + (h >>> 0).toString(16);
  }

  const PASSWORD_ITERATIONS = 120000;

  function canUseStrongHash() {
    return !!(globalThis.crypto && crypto.subtle && typeof TextEncoder !== "undefined" && crypto.getRandomValues);
  }

  function bytesToHex(bytes) {
    return Array.from(new Uint8Array(bytes)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function hexToBytes(hex) {
    const clean = String(hex || "").replace(/[^0-9a-f]/gi, "");
    const out = new Uint8Array(Math.floor(clean.length / 2));
    for (let i = 0; i < out.length; i++) out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
    return out;
  }

  async function hashPassword(password, saltHex) {
    const salt = saltHex ? hexToBytes(saltHex) : crypto.getRandomValues(new Uint8Array(16));
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt, iterations: PASSWORD_ITERATIONS, hash: "SHA-256" },
      key,
      256
    );
    return { hash: bytesToHex(bits), salt: bytesToHex(salt) };
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function pct(num, den) {
    if (!den) return 0;
    return Math.round((num / den) * 100);
  }

  function levelRank(level) {
    const ranks = { "Débutant": 0, "Intermédiaire": 1, "Avancé": 2, "Expert": 3 };
    return ranks[level] !== undefined ? ranks[level] : 9;
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function matchesQuery(text, query) {
    const q = normalizeText(query).trim();
    if (!q) return true;
    const hay = normalizeText(text);
    return q.split(/\s+/).every((token) => hay.includes(token));
  }

  function formatMode(mode) {
    return mode === "exam" ? "Examen" : "Entraînement";
  }

  function levelTone(percent) {
    if (percent >= 80) return "good";
    if (percent >= 50) return "warn";
    return "bad";
  }

  function normalizeUsername(name) {
    return name.trim().replace(/\s+/g, " ").slice(0, 24);
  }

  function validUsername(name) {
    return /^[A-Za-z0-9À-ÿ _.\-]{2,24}$/.test(name);
  }

  function getSelectedMode() {
    const checked = document.querySelector('input[name="mode"]:checked');
    return checked ? checked.value : "training";
  }

  function setSelectedMode(mode) {
    const radio = document.querySelector(`input[name="mode"][value="${mode}"]`);
    if (radio) radio.checked = true;
  }

  // ---------- Users / auth ----------
  function getUsers() {
    return loadJSON(USERS_KEY, {});
  }

  function setUsers(users) {
    saveJSON(USERS_KEY, users);
  }

  function getCurrentUsername() {
    return localStorage.getItem(SESSION_KEY) || null;
  }

  function setCurrentUsername(username) {
    if (username) localStorage.setItem(SESSION_KEY, username);
    else localStorage.removeItem(SESSION_KEY);
  }

  function defaultProgress(username) {
    return {
      username,
      createdAt: new Date().toISOString(),
      sessions: 0,
      totalAnswered: 0,
      totalCorrect: 0,
      bestByQuestionId: {}, // { [id]: { correct, lastCorrect, attempts, lastSelected, lastMode } }
      readLessons: {}, // { "DOMAIN::Title": true }
      completedCases: {}, // { [caseId]: { at } }
      favorites: { lessons: [], tools: [] }, // { lessons: ["DOMAIN::Title"], tools: ["Nom"] }
      lessonNotes: {}, // { "DOMAIN::Title": "texte" }
      checklists: {}, // { [checklistId]: [indexes cochés] }
      activity: {}, // { "YYYY-MM-DD": nombre d'actions }
      reviewSchedule: {}, // { [questionId]: { stage, due, correct, wrong } }
      placement: null, // { at, correct, total, recommendedDomain, recommendedLevel }
      lastLesson: null, // { domain, lessonIndex, title }
      lastSettings: { domain: "all", level: "all", mode: "training", shuffle: false, tab: "cours", courseDomain: "all", courseLevel: "all" },
      dailyGoal: 10,
      tier: "free", // free | vip | criminal | elite
      tierSince: null,
      dossiers: {} // { [id]: { id, title, salt, iv, cipher, createdAt, updatedAt } }
    };
  }

  function normalizeTier(tier) {
    // Migration douce : l'ancien grade « rich » est fusionné dans « elite ».
    if (tier === "rich") return "elite";
    return (typeof SHOP_TIER_ORDER !== "undefined" && SHOP_TIER_ORDER.includes(tier)) ? tier : "free";
  }

  function getProgress(username) {
    const key = PROGRESS_PREFIX + username;
    const p = loadJSON(key, null);
    if (!p || typeof p !== "object") return defaultProgress(username);
    // merge defaults for resilience
    return {
      ...defaultProgress(username),
      ...p,
      bestByQuestionId: p.bestByQuestionId && typeof p.bestByQuestionId === "object" ? p.bestByQuestionId : {},
      readLessons: p.readLessons && typeof p.readLessons === "object" ? p.readLessons : {},
      completedCases: p.completedCases && typeof p.completedCases === "object" ? p.completedCases : {},
      favorites: p.favorites && typeof p.favorites === "object" && !Array.isArray(p.favorites)
        ? {
            lessons: Array.isArray(p.favorites.lessons) ? p.favorites.lessons.filter((v) => typeof v === "string").slice(0, 200) : [],
            tools: Array.isArray(p.favorites.tools) ? p.favorites.tools.filter((v) => typeof v === "string").slice(0, 200) : []
          }
        : { lessons: [], tools: [] },
      lessonNotes: p.lessonNotes && typeof p.lessonNotes === "object" ? p.lessonNotes : {},
      checklists: p.checklists && typeof p.checklists === "object" ? p.checklists : {},
      activity: p.activity && typeof p.activity === "object" ? p.activity : {},
      reviewSchedule: p.reviewSchedule && typeof p.reviewSchedule === "object" ? p.reviewSchedule : {},
      placement: p.placement && typeof p.placement === "object" && !Array.isArray(p.placement) ? p.placement : null,
      lastLesson: p.lastLesson && typeof p.lastLesson === "object" ? p.lastLesson : null,
      dailyGoal: [5, 10, 20, 50].includes(Number(p.dailyGoal)) ? Number(p.dailyGoal) : 10,
      tier: normalizeTier(p.tier),
      tierSince: typeof p.tierSince === "string" ? p.tierSince : null,
      dossiers: p.dossiers && typeof p.dossiers === "object" && !Array.isArray(p.dossiers) ? p.dossiers : {},
      lastSettings: { ...defaultProgress(username).lastSettings, ...(p.lastSettings || {}) }
    };
  }

  function saveProgress(username, progress) {
    saveJSON(PROGRESS_PREFIX + username, progress);
    // Notifie le module profil (profile.js) pour une synchronisation éventuelle du profil public.
    document.dispatchEvent(new CustomEvent("intel:progress-changed", { detail: { username } }));
  }

  async function loginOrCreate(username, password) {
    const users = getUsers();
    const existing = users[username];

    if (!existing) {
      if (canUseStrongHash()) {
        const { hash, salt } = await hashPassword(password);
        users[username] = {
          passwordHash: hash,
          salt,
          iterations: PASSWORD_ITERATIONS,
          algo: "pbkdf2-sha256",
          createdAt: new Date().toISOString()
        };
      } else {
        // Contexte non sécurisé (fichier local sans Web Crypto) : on garde le comportement historique.
        users[username] = { passwordHash: uidHash(password), createdAt: new Date().toISOString() };
      }
      setUsers(users);
      const progress = defaultProgress(username);
      saveProgress(username, progress);
      return { ok: true, username, created: true };
    }

    let valid = false;
    if (existing.algo === "pbkdf2-sha256" && existing.salt && canUseStrongHash()) {
      const { hash } = await hashPassword(password, existing.salt);
      valid = hash === existing.passwordHash;
    } else if (!existing.algo && existing.passwordHash === uidHash(password)) {
      valid = true;
      // Migration transparente d'un ancien compte local vers PBKDF2.
      if (canUseStrongHash()) {
        const { hash, salt } = await hashPassword(password);
        users[username] = {
          ...existing,
          passwordHash: hash,
          salt,
          iterations: PASSWORD_ITERATIONS,
          algo: "pbkdf2-sha256"
        };
        setUsers(users);
      }
    }

    if (!valid) {
      return { ok: false, message: "Mot de passe incorrect pour cet utilisateur." };
    }
    return { ok: true, username, created: false };
  }

  function showAuth(message) {
    state.currentUser = null;
    authPanel.classList.remove("hidden");
    appContent.classList.add("hidden");
    userArea.classList.add("hidden");
    const mobileBottomBar = document.getElementById("mobileBottomBar");
    if (mobileBottomBar) mobileBottomBar.classList.add("hidden");
    const headerNav = document.getElementById("headerNav");
    if (headerNav) headerNav.classList.add("hidden");
    if (dailyReviewBtn) dailyReviewBtn.classList.add("hidden");
    if (changelogBtn) changelogBtn.classList.add("hidden");
    userBadge.textContent = "";
    authError.textContent = message || "";
  }

  function showApp(username) {
    state.currentUser = username;
    authPanel.classList.add("hidden");
    appContent.classList.remove("hidden");
    userArea.classList.remove("hidden");
    const mobileBottomBar = document.getElementById("mobileBottomBar");
    if (mobileBottomBar) mobileBottomBar.classList.remove("hidden");
    const headerNav = document.getElementById("headerNav");
    if (headerNav) headerNav.classList.remove("hidden");
    if (changelogBtn) changelogBtn.classList.remove("hidden");
    userBadge.textContent = "@" + username;
    authError.textContent = "";
    setProgressMessage("");

    restoreSettingsFromProgress();
    enforceAccessibleFilters();
    syncDomainAccessUI();
    updateHeroStats();
    updateCategoryCounts();
    updateCourseCounts();
    updateAvailableCount();
    renderCourses();
    renderCaseStudies();
    renderTools();
    renderGlossary();
    renderChecklists();
    renderScriptsTab();
    renderProgressPanel();
    updateContinueButton();
    syncTimerControl();
    renderEmpty();
    globalSearchIndex = null;
    syncShopBadges();
    switchTab(state.activeTab || "cours", false);
    document.dispatchEvent(new CustomEvent("intel:login", { detail: { username } }));
  }

  function logout() {
    if (lessonReader && !lessonReader.classList.contains("hidden")) closeLessonReader();
    setCurrentUsername(null);
    state.currentUser = null;
    clearTimer();
    state.questions = [];
    state.answers = [];
    state.currentIndex = 0;
    state.finished = false;
    state.sessionLabel = "";
    globalSearchIndex = null;
    renderEmpty();
    setProgressMessage("");
    showAuth("");
    passwordInput.value = "";
    document.dispatchEvent(new CustomEvent("intel:logout", { detail: {} }));
  }

  // ---------- Progress ----------
  function recordAnswerProgress(question, answer, mode) {
    if (!state.currentUser) return;
    const progress = getProgress(state.currentUser);
    const qid = String(question.id);
    const prev = progress.bestByQuestionId[qid] || { correct: false, attempts: 0 };

    // count this attempt once per session question (caller ensures)
    progress.totalAnswered += 1;
    if (answer.correct) progress.totalCorrect += 1;

    progress.bestByQuestionId[qid] = {
      correct: Boolean(prev.correct || answer.correct),
      lastCorrect: Boolean(answer.correct),
      attempts: Number(prev.attempts || 0) + 1,
      lastSelected: answer.selected,
      lastMode: mode,
      lastAt: new Date().toISOString()
    };

    touchActivity(progress);
    updateSpacedReview(progress, qid, Boolean(answer.correct));
    saveProgress(state.currentUser, progress);
    renderProgressPanel();
    updateCategoryCounts();
  }

  function recordSessionFinished() {
    if (!state.currentUser) return;
    const progress = getProgress(state.currentUser);
    progress.sessions += 1;
    progress.lastSessionAt = new Date().toISOString();
    saveProgress(state.currentUser, progress);
    renderProgressPanel();
  }

  function persistSettings() {
    if (!state.currentUser) return;
    const progress = getProgress(state.currentUser);
    progress.lastSettings = {
      domain: domainSelect.value,
      level: levelSelect.value,
      mode: getSelectedMode(),
      shuffle: state.shuffle,
      tab: state.activeTab || "cours",
      courseDomain: state.courseDomain || "all",
      courseLevel: state.courseLevel || "all"
    };
    saveProgress(state.currentUser, progress);
  }

  function restoreSettingsFromProgress() {
    if (!state.currentUser) return;
    const progress = getProgress(state.currentUser);
    const s = progress.lastSettings || {};
    if (s.domain) domainSelect.value = s.domain;
    if (s.level) levelSelect.value = s.level;
    if (s.mode) setSelectedMode(s.mode);
    if (s.tab) state.activeTab = s.tab;
    if (s.courseDomain) state.courseDomain = s.courseDomain;
    state.courseLevel = s.courseLevel || "all";
    state.shuffle = Boolean(s.shuffle);
    syncShuffleButton();
    enforceAccessibleFilters();
  }

  // ---------- Export / import progress ----------
  function setProgressMessage(text, tone) {
    if (!progressMessage) return;
    progressMessage.textContent = text || "";
    progressMessage.classList.toggle("is-error", tone === "error");
    progressMessage.classList.toggle("is-success", tone === "success");
    if (text) showToast(text, tone === "error" ? "error" : tone === "success" ? "success" : "info");
  }

  function exportProgress() {
    if (!state.currentUser) return;
    const progress = getProgress(state.currentUser);
    const payload = {
      app: "intel-learn",
      version: 1,
      username: state.currentUser,
      exportedAt: new Date().toISOString(),
      progress
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `intel-learn-progression-${state.currentUser}-${stamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(getStoredLang() === "fr" ? "Progression exportée au format JSON." : "Progress exported as JSON.", "success");
  }

  function sanitizeImportedProgress(raw, username) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    const source = raw.progress && typeof raw.progress === "object" && !Array.isArray(raw.progress) ? raw.progress : raw;
    const hasSignature = ["bestByQuestionId", "readLessons", "completedCases", "sessions", "totalAnswered"].some((k) => k in source);
    if (!hasSignature) return null;

    const fresh = defaultProgress(username);
    const currentProgress = typeof getProgress === "function" ? getProgress(username) : fresh;
    const num = (value) => (Number.isFinite(Number(value)) && Number(value) > 0 ? Math.floor(Number(value)) : 0);
    const obj = (value) => (value && typeof value === "object" && !Array.isArray(value) ? value : {});
    const favSrc = obj(source.favorites);
    const cleanFavorites = {
      lessons: Array.isArray(favSrc.lessons) ? favSrc.lessons.filter((v) => typeof v === "string").slice(0, 200) : [],
      tools: Array.isArray(favSrc.tools) ? favSrc.tools.filter((v) => typeof v === "string").slice(0, 200) : []
    };
    const rawDossiers = obj(source.dossiers);
    const cleanDossiers = {};
    Object.keys(rawDossiers).slice(0, 100).forEach((id) => {
      const d = rawDossiers[id];
      if (!d || typeof d !== "object") return;
      if (typeof d.title !== "string" || typeof d.salt !== "string" || typeof d.iv !== "string" || typeof d.cipher !== "string") return;
      cleanDossiers[id] = {
        id,
        title: d.title.slice(0, 120),
        salt: d.salt.slice(0, 64),
        iv: d.iv.slice(0, 64),
        cipher: d.cipher.slice(0, 200000),
        createdAt: typeof d.createdAt === "string" ? d.createdAt : "",
        updatedAt: typeof d.updatedAt === "string" ? d.updatedAt : ""
      };
    });
    const clean = {
      ...fresh,
      sessions: num(source.sessions),
      totalAnswered: num(source.totalAnswered),
      totalCorrect: num(source.totalCorrect),
      bestByQuestionId: obj(source.bestByQuestionId),
      readLessons: obj(source.readLessons),
      completedCases: obj(source.completedCases),
      favorites: cleanFavorites,
      lessonNotes: obj(source.lessonNotes),
      checklists: obj(source.checklists),
      activity: obj(source.activity),
      reviewSchedule: obj(source.reviewSchedule),
      placement: source.placement && typeof source.placement === "object" && !Array.isArray(source.placement) ? source.placement : null,
      lastLesson: source.lastLesson && typeof source.lastLesson === "object" ? source.lastLesson : null,
      lastSettings: { ...fresh.lastSettings, ...obj(source.lastSettings) },
      dailyGoal: [5, 10, 20, 50].includes(Number(source.dailyGoal)) ? Number(source.dailyGoal) : fresh.dailyGoal,
      dossiers: cleanDossiers,
      // Le grade n'est jamais importé depuis un fichier : il reste géré localement.
      tier: normalizeTier(currentProgress.tier),
      tierSince: typeof currentProgress.tierSince === "string" ? currentProgress.tierSince : null,
      createdAt: typeof source.createdAt === "string" ? source.createdAt : fresh.createdAt
    };
    if (clean.totalCorrect > clean.totalAnswered) clean.totalCorrect = clean.totalAnswered;
    // Keep only known question/case keys so an imported file cannot pollute unexpected data.
    const knownQuestions = new Set((typeof QUESTIONS !== "undefined" ? QUESTIONS : []).map((q) => String(q.id)));
    const knownCases = new Set((typeof CASE_STUDIES !== "undefined" ? CASE_STUDIES : []).map((c) => c.id));
    Object.keys(clean.bestByQuestionId).forEach((id) => {
      if (!knownQuestions.has(String(id))) delete clean.bestByQuestionId[id];
    });
    Object.keys(clean.reviewSchedule).forEach((id) => {
      if (!knownQuestions.has(String(id))) delete clean.reviewSchedule[id];
    });
    Object.keys(clean.completedCases).forEach((id) => {
      if (!knownCases.has(id)) delete clean.completedCases[id];
    });
    return clean;
  }

  function refreshAfterProgressChange() {
    enforceAccessibleFilters();
    syncDomainAccessUI();
    renderProgressPanel();
    updateCategoryCounts();
    updateCourseCounts();
    renderCourses();
    renderCaseStudies();
    renderGlossary();
    renderChecklists();
    renderPaths();
    renderScriptsTab();
    updateContinueButton();
    updateAvailableCount();
    updateMistakeUI();
    syncShopBadges();
    renderShopTab();
    globalSearchIndex = null;
  }

  function importProgressFile(file) {
    if (!file || !state.currentUser) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const clean = sanitizeImportedProgress(parsed, state.currentUser);
        if (!clean) throw new Error("format");
        const ok = window.confirm(
          `Importer cette progression ?\n\nElle remplacera la progression actuelle de @${state.currentUser} (${clean.sessions} session(s), ${Object.keys(clean.bestByQuestionId).length} question(s) suivie(s), ${Object.keys(clean.completedCases).length} cas résolu(s)).`
        );
        if (!ok) {
          setProgressMessage("Import annulé.", "");
          return;
        }
        saveProgress(state.currentUser, clean);
        state.dossierKeys = {};
        state.activeDossierId = null;
        restoreSettingsFromProgress();
        state.courseLevel = clean.lastSettings.courseLevel || "all";
        refreshAfterProgressChange();
        syncTimerControl();
        setProgressMessage(`Progression importée : ${clean.sessions} session(s), ${Object.keys(clean.bestByQuestionId).length} question(s) suivie(s), ${Object.keys(clean.completedCases).length} cas résolu(s).`, "success");
      } catch (err) {
        setProgressMessage("Impossible d'importer ce fichier : JSON invalide ou progression IntelLearn non reconnue.", "error");
      }
      if (importProgressInput) importProgressInput.value = "";
    };
    reader.onerror = () => {
      setProgressMessage("Lecture du fichier impossible. Réessaie avec un autre fichier.", "error");
      if (importProgressInput) importProgressInput.value = "";
    };
    reader.readAsText(file);
  }

  function resetCurrentUserProgress() {
    if (!state.currentUser) return;
    const ok = window.confirm("Réinitialiser toute ta progression pour cet utilisateur ? Cette action est irréversible.");
    if (!ok) return;
    const fresh = defaultProgress(state.currentUser);
    saveProgress(state.currentUser, fresh);
    state.dossierKeys = {};
    state.activeDossierId = null;
    state.openCaseIds.clear();
    state.shownSolutions.clear();
    state.courseLevel = "all";
    refreshAfterProgressChange();
    setupNote.textContent = "Progression réinitialisée.";
    setupNote.classList.remove("error");
    setProgressMessage("Progression réinitialisée. Ton compte local est conservé.", "success");
  }

  function computeDomainStats(domain) {
    if (!isDomainUnlocked(domain)) return { domain, total: 0, mastered: 0, attempted: 0, totalAttempts: 0 };
    const questions = accessibleQuestions().filter((q) => q.domain === domain);
    const total = questions.length;
    let mastered = 0;
    let attempted = 0;
    let correctAttempts = 0;
    let totalAttempts = 0;

    const progress = state.currentUser ? getProgress(state.currentUser) : null;
    const best = (progress && progress.bestByQuestionId) || {};

    for (const q of questions) {
      const entry = best[String(q.id)];
      if (entry) {
        attempted += 1;
        totalAttempts += Number(entry.attempts || 0);
        if (entry.correct) mastered += 1;
      }
    }

    // For "correct attempts" we only know totals globally; estimate per domain via best entries is limited.
    // We'll show mastered/attempted which is clear and useful.
    return { domain, total, mastered, attempted, totalAttempts };
  }

  function lessonKey(domain, title) {
    return `${domain}::${title}`;
  }

  // ---------- Activité, répétition espacée, favoris, badges ----------
  function dateKey(date) {
    const d = date instanceof Date ? date : new Date();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${m}-${day}`;
  }

  function addDaysKey(days) {
    const d = new Date();
    d.setDate(d.getDate() + Number(days || 0));
    return dateKey(d);
  }

  function touchActivity(progress) {
    if (!progress || typeof progress !== "object") return;
    if (!progress.activity || typeof progress.activity !== "object" || Array.isArray(progress.activity)) progress.activity = {};
    const key = dateKey();
    const current = Number(progress.activity[key]) || 0;
    progress.activity[key] = Math.min(60, current + 1);
  }

  function computeStreakDays(progress) {
    const activity = (progress && progress.activity) || {};
    const cursor = new Date();
    if (!activity[dateKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
    let streak = 0;
    while (activity[dateKey(cursor)]) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
      if (streak > 3650) break;
    }
    return streak;
  }

  const SPACED_INTERVALS = [1, 3, 7, 14];

  function updateSpacedReview(progress, qid, correct) {
    if (!progress || typeof progress !== "object") return;
    if (!progress.reviewSchedule || typeof progress.reviewSchedule !== "object" || Array.isArray(progress.reviewSchedule)) progress.reviewSchedule = {};
    const key = String(qid);
    const prev = progress.reviewSchedule[key] && typeof progress.reviewSchedule[key] === "object" ? progress.reviewSchedule[key] : {};
    if (!correct) {
      progress.reviewSchedule[key] = {
        stage: 0,
        due: addDaysKey(1),
        correct: Number(prev.correct || 0),
        wrong: Number(prev.wrong || 0) + 1
      };
      return;
    }
    const stage = Math.min(4, Number(prev.stage || 0) + 1);
    if (stage >= 4 && Number(prev.stage || 0) >= 4) {
      delete progress.reviewSchedule[key];
      return;
    }
    progress.reviewSchedule[key] = {
      stage: stage,
      due: addDaysKey(SPACED_INTERVALS[stage - 1] || 1),
      correct: Number(prev.correct || 0) + 1,
      wrong: Number(prev.wrong || 0)
    };
    if (stage >= 4) {
      // dernière marche (J+14) : entrée conservée jusqu'à sa réussite
    }
  }

  function getDueReviewQuestions(progressArg) {
    const progress = progressArg || (state.currentUser ? getProgress(state.currentUser) : null);
    if (!progress || !progress.reviewSchedule) return [];
    const today = dateKey();
    return Object.keys(progress.reviewSchedule)
      .filter((qid) => {
        const entry = progress.reviewSchedule[qid];
        return entry && typeof entry.due === "string" && entry.due <= today;
      })
      .sort((a, b) => String(progress.reviewSchedule[a].due).localeCompare(String(progress.reviewSchedule[b].due)))
      .map((qid) => accessibleQuestions().find((q) => String(q.id) === String(qid)))
      .filter(Boolean);
  }

  function getNextReviewDate(progress) {
    if (!progress || !progress.reviewSchedule) return "";
    const accessibleIds = new Set(accessibleQuestions().map((q) => String(q.id)));
    const dues = Object.entries(progress.reviewSchedule)
      .filter(([id, entry]) => accessibleIds.has(String(id)) && entry && typeof entry.due === "string")
      .map(([, entry]) => entry.due)
      .sort();
    return dues.length ? dues[0] : "";
  }

  function getFavorites(progress) {
    const p = progress || (state.currentUser ? getProgress(state.currentUser) : null);
    if (!p) return { lessons: [], tools: [] };
    if (!p.favorites || typeof p.favorites !== "object") p.favorites = { lessons: [], tools: [] };
    if (!Array.isArray(p.favorites.lessons)) p.favorites.lessons = [];
    if (!Array.isArray(p.favorites.tools)) p.favorites.tools = [];
    return p.favorites;
  }

  function toggleLessonFavorite(key) {
    if (!state.currentUser || !key) return false;
    const progress = getProgress(state.currentUser);
    const favs = getFavorites(progress);
    const idx = favs.lessons.indexOf(key);
    if (idx === -1) favs.lessons.push(key);
    else favs.lessons.splice(idx, 1);
    saveProgress(state.currentUser, progress);
    return idx === -1;
  }

  function toggleToolFavorite(name) {
    if (!state.currentUser || !name) return false;
    const progress = getProgress(state.currentUser);
    const favs = getFavorites(progress);
    const idx = favs.tools.indexOf(name);
    if (idx === -1) favs.tools.push(name);
    else favs.tools.splice(idx, 1);
    saveProgress(state.currentUser, progress);
    return idx === -1;
  }

  function domainBeginnerLessonsRead(progress, domain) {
    if (!isDomainUnlocked(domain)) return false;
    const course = accessibleCourses().find((c) => c.domain === domain);
    if (!course) return false;
    const beginners = (course.lessons || []).filter((l) => l.level === "Débutant");
    return beginners.length > 0 && beginners.every((l) => isLessonRead(progress, domain, l.title));
  }

  function computeAllBadges(progressArg) {
    const progress = progressArg || (state.currentUser ? getProgress(state.currentUser) : null);
    if (!progress) return [];
    const courses = accessibleCourses();
    const totalLessons = courses.reduce((n, c) => n + (c.lessons || []).length, 0);
    const lessonsRead = getReadLessonCount(progress, "all");
    const cases = accessibleCases();
    const casesDone = cases.filter((c) => isCaseCompleted(progress, c.id)).length;
    const accessibleQs = accessibleQuestions();
    const mastered = accessibleQs.filter((q) => progress.bestByQuestionId[String(q.id)] && progress.bestByQuestionId[String(q.id)].correct).length;
    const attempted = accessibleQs.filter((q) => progress.bestByQuestionId[String(q.id)]).length;
    const accuracy = progress.totalAnswered ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100) : 0;
    const prepScore = Math.round(
      pct(lessonsRead, totalLessons) * 0.25 +
      pct(casesDone, cases.length) * 0.20 +
      pct(mastered, accessibleQs.length) * 0.55
    );
    const streak = computeStreakDays(progress);
    const half = (domain) => {
      const s = computeDomainStats(domain);
      return s.total > 0 && s.mastered / s.total >= 0.5;
    };
    const defs = [
      ["first-lesson", "Première leçon lue", lessonsRead >= 1],
      ["lessons-10", "10 leçons lues", lessonsRead >= 10],
      ["lessons-25", "25 leçons lues", lessonsRead >= 25],
      ["first-case", "Premier cas résolu", casesDone >= 1],
      ["cases-10", "10 cas résolus", casesDone >= 10],
      ["questions-50", "50 questions maîtrisées", mastered >= 50],
      ["questions-150", "150 questions maîtrisées", mastered >= 150],
      ["accuracy-80", "Précision 80 % (50+ tentées)", attempted >= 50 && accuracy >= 80],
      ["sessions-10", "10 sessions terminées", Number(progress.sessions || 0) >= 10],
      ["prep-60", "Niveau confirmé (préparation 60 %)", prepScore >= 60],
      ["prep-85", "Niveau opérationnel (préparation 85 %)", prepScore >= 85],
      ["streak-3", "Série de 3 jours d'activité", streak >= 3],
      ["streak-7", "Série de 7 jours d'activité", streak >= 7],
      ["bases-osint", "Bases OSINT terminées", domainBeginnerLessonsRead(progress, "OSINT")],
      ["bases-geoint", "Bases GEOINT terminées", domainBeginnerLessonsRead(progress, "GEOINT")],
      ["bases-opsec", "Bases OPSEC terminées", domainBeginnerLessonsRead(progress, "OPSEC")],
      ["half-osint", "OSINT : moitié maîtrisée", half("OSINT")],
      ["half-geoint", "GEOINT : moitié maîtrisée", half("GEOINT")],
      ["half-opsec", "OPSEC : moitié maîtrisée", half("OPSEC")]
    ];
    return defs.map(([id, label, earned]) => ({ id, label, earned: Boolean(earned) }));
  }

  function findToolByName(name) {
    const tools = typeof TOOLS !== "undefined" ? TOOLS : [];
    const exact = tools.find((t) => t.name === name);
    if (exact) return exact;
    const target = normalizeText(name);
    return tools.find((t) => normalizeText(t.name) === target) || null;
  }

  function openLessonByTitle(domain, title) {
    const courses = accessibleCourses();
    let course = courses.find((c) => c.domain === domain);
    let idx = course ? (course.lessons || []).findIndex((l) => l.title === title) : -1;
    if (idx === -1) {
      for (const c of courses) {
        const i = (c.lessons || []).findIndex((l) => l.title === title);
        if (i !== -1) { course = c; idx = i; break; }
      }
    }
    if (!course || idx === -1) return;
    openLesson(course.domain, idx);
  }

  function relatedLessonHtml(q) {
    if (!q || !q.lesson) return "";
    return `<button type="button" class="btn btn-secondary btn-small related-lesson-btn" data-related-domain="${escapeHtml(q.domain)}" data-related-title="${escapeHtml(q.lesson)}">Revoir la leçon : ${escapeHtml(q.lesson)}</button>`;
  }

  function getRecommendedNextLesson(currentDomain, currentTitle) {
    const progress = state.currentUser ? getProgress(state.currentUser) : null;
    const ordered = [];
    const courses = accessibleCourses();
    const sortedDomains = courses.slice().sort((a, b) => (a.domain === currentDomain ? -1 : b.domain === currentDomain ? 1 : 0));
    sortedDomains.forEach((course) => {
      (course.lessons || [])
        .map((lesson, lessonIndex) => ({ lesson, lessonIndex, domain: course.domain }))
        .sort((a, b) => levelRank(a.lesson.level) - levelRank(b.lesson.level) || a.lessonIndex - b.lessonIndex)
        .forEach((entry) => ordered.push(entry));
    });
    return ordered.find((e) => !isLessonRead(progress, e.domain, e.lesson.title) && !(e.domain === currentDomain && e.lesson.title === currentTitle)) || null;
  }

  function isCaseCompleted(progress, id) {
    return Boolean(progress && progress.completedCases && progress.completedCases[id]);
  }

  function setCaseCompleted(id, done) {
    if (!state.currentUser) return;
    const item = (typeof CASE_STUDIES !== "undefined" ? CASE_STUDIES : []).find((c) => c.id === id);
    if (!item || !isDomainUnlocked(item.domain)) return;
    const progress = getProgress(state.currentUser);
    progress.completedCases = progress.completedCases || {};
    if (done) progress.completedCases[id] = { at: new Date().toISOString() };
    else delete progress.completedCases[id];
    if (done) touchActivity(progress);
    saveProgress(state.currentUser, progress);
    renderCaseStudies();
    renderProgressPanel();
  }

  function getCaseCounts(progress, domain) {
    const cases = accessibleCases();
    const list = domain && domain !== "all" ? cases.filter((c) => c.domain === domain) : cases;
    const done = list.filter((c) => isCaseCompleted(progress, c.id)).length;
    return { total: list.length, done };
  }

  function getMistakeQuestions(progressArg) {
    const progress = progressArg || (state.currentUser ? getProgress(state.currentUser) : null);
    if (!progress) return [];
    return accessibleQuestions().filter((q) => {
      const entry = progress.bestByQuestionId[String(q.id)];
      if (!entry) return false;
      if (typeof entry.lastCorrect === "boolean") return !entry.lastCorrect;
      return !entry.correct;
    });
  }

  function updateMistakeUI() {
    const progress = state.currentUser ? getProgress(state.currentUser) : null;
    const mistakes = progress ? getMistakeQuestions(progress) : [];
    const count = mistakes.length;

    if (reviewMistakesBtn) {
      reviewMistakesBtn.classList.toggle("hidden", !state.currentUser || count === 0);
      reviewMistakesBtn.textContent = `Revoir mes erreurs (${count})`;
    }
    if (reviewMistakesProgBtn) {
      reviewMistakesProgBtn.disabled = count === 0;
      reviewMistakesProgBtn.textContent = count
        ? `Réviser ${count} question${count > 1 ? "s" : ""}`
        : "Aucune erreur à réviser";
    }
    if (mistakesSummary) {
      if (!count) {
        mistakesSummary.textContent = "Aucune erreur enregistrée pour le moment. Les questions ratées apparaîtront ici pour une révision ciblée.";
      } else {
        const byDomain = {};
        accessibleDomains().forEach((d) => { byDomain[d] = 0; });
        mistakes.forEach((q) => { if (byDomain[q.domain] !== undefined) byDomain[q.domain] += 1; });
        const detail = Object.keys(byDomain).filter((d) => byDomain[d] > 0).map((d) => `${d}: ${byDomain[d]}`).join(" · ");
        mistakesSummary.textContent = `${count} question${count > 1 ? "s" : ""} à revoir (${detail}). Lance une session ciblée en mode entraînement pour corriger tes erreurs.`;
      }
    }
  }

  function startMistakeReview() {
    const mistakes = getMistakeQuestions();
    if (!mistakes.length) return;
    setSelectedMode("training");
    syncTimerControl();
    switchTab("exercices");
    startSession({
      questions: mistakes,
      mode: "training",
      label: "Révision de mes erreurs",
      preserveSettings: true
    });
  }

  function startSpacedReview() {
    const due = getDueReviewQuestions().slice(0, 20);
    if (!due.length) return;
    setSelectedMode("training");
    syncTimerControl();
    switchTab("exercices");
    startSession({
      questions: due,
      mode: "training",
      label: "Répétition espacée",
      preserveSettings: true
    });
  }

  function isLessonRead(progress, domain, title) {
    return Boolean(progress && progress.readLessons && progress.readLessons[lessonKey(domain, title)]);
  }

  function getReadLessonCount(progress, domain) {
    if (domain && domain !== "all" && !isDomainUnlocked(domain)) return 0;
    const courses = accessibleCourses().filter((c) => !domain || domain === "all" || c.domain === domain);
    let count = 0;
    courses.forEach((c) => (c.lessons || []).forEach((l) => { if (isLessonRead(progress, c.domain, l.title)) count++; }));
    return count;
  }

  function setLessonRead(domain, title, read) {
    if (!state.currentUser) return;
    const progress = getProgress(state.currentUser);
    progress.readLessons = progress.readLessons || {};
    const key = lessonKey(domain, title);
    if (read) progress.readLessons[key] = true;
    else delete progress.readLessons[key];
    if (read) touchActivity(progress);
    saveProgress(state.currentUser, progress);
    renderCourses();
    renderProgressPanel();
    updateCourseCounts();
  }

  function setLastLesson(domain, lessonIndex, title) {
    if (!state.currentUser) return;
    const progress = getProgress(state.currentUser);
    progress.lastLesson = { domain, lessonIndex, title };
    saveProgress(state.currentUser, progress);
    updateContinueButton();
  }

  function updateContinueButton() {
    if (!heroContinueBtn || !state.currentUser) return;
    const progress = getProgress(state.currentUser);
    const last = progress.lastLesson;
    const course = last && isDomainUnlocked(last.domain) ? accessibleCourses().find((c) => c.domain === last.domain) : null;
    const lesson = course ? (course.lessons || [])[last.lessonIndex] : null;
    if (lesson) {
      heroContinueBtn.classList.remove("hidden");
      heroContinueBtn.textContent = `Continuer : ${lesson.title}`;
      heroContinueBtn.onclick = () => {
        switchTab("cours");
        openLesson(last.domain, last.lessonIndex);
      };
    } else {
      heroContinueBtn.classList.add("hidden");
      heroContinueBtn.onclick = null;
    }
  }

  function updateHeroStats() {
    const statsCourses = accessibleCourses();
    const statsQuestions = accessibleQuestions();
    const statsCases = accessibleCases();
    const lessonCount = statsCourses.reduce((sum, c) => sum + (c.lessons || []).length, 0);
    if (heroStatQuestions) heroStatQuestions.textContent = String(statsQuestions.length);
    if (heroStatLessons) heroStatLessons.textContent = String(lessonCount);
    if (heroStatCases) heroStatCases.textContent = String(statsCases.length);
    if (heroStatTools) heroStatTools.textContent = String(typeof TOOLS !== "undefined" ? TOOLS.length : 0);
    syncMetaCounts();
  }

  function syncMetaCounts() {
    const allCourses = typeof COURSES !== "undefined" ? COURSES : [];
    const allQuestions = typeof QUESTIONS !== "undefined" ? QUESTIONS : [];
    const lessonCount = allCourses.reduce((sum, c) => sum + (c.lessons || []).length, 0);
    const cases = typeof CASE_STUDIES !== "undefined" ? CASE_STUDIES.length : 0;
    const tools = typeof TOOLS !== "undefined" ? TOOLS.length : 0;
    const description = `Parcours guidé OSINT, GEOINT, OPSEC, SOCMINT et ingénierie sociale : ${lessonCount} leçons, ${cases} cas pratiques, ${allQuestions.length} questions, ${tools} outils et un lexique — du débutant au niveau professionnel.`;
    const meta = document.querySelector('meta[property="og:description"]');
    const twitter = document.querySelector('meta[name="twitter:description"]');
    if (meta) meta.setAttribute("content", description);
    if (twitter) twitter.setAttribute("content", `Parcours guidé OSINT, GEOINT, OPSEC, SOCMINT et ingénierie sociale : ${lessonCount} leçons, ${cases} cas, ${allQuestions.length} QCM, ${tools} outils, avec profil public de progression.`);
  }

  function renderProgressPanel() {
    if (!state.currentUser) return;
    const progress = getProgress(state.currentUser);
    const accessibleQs = accessibleQuestions();
    const totalQuestions = accessibleQs.length;
    const masteredTotal = accessibleQs.filter((q) => progress.bestByQuestionId[String(q.id)]?.correct).length;
    const attemptedTotal = accessibleQs.filter((q) => progress.bestByQuestionId[String(q.id)]).length;
    const globalRate = pct(progress.totalCorrect, progress.totalAnswered);

    const totalLessons = accessibleCourses().reduce((sum, c) => sum + (c.lessons || []).length, 0);
    const readLessons = getReadLessonCount(progress, "all");
    const caseStatsAll = getCaseCounts(progress, "all");
    const prepScore = Math.round(
      pct(readLessons, totalLessons) * 0.25 +
      pct(caseStatsAll.done, caseStatsAll.total) * 0.20 +
      pct(masteredTotal, totalQuestions) * 0.55
    );
    const prepLabel = prepScore >= 85 ? "Niveau opérationnel" : prepScore >= 60 ? "Niveau confirmé" : prepScore >= 30 ? "En progression" : "Début du parcours";

    progressOverview.innerHTML = `
      <div class="progress-stat">
        <span class="progress-stat-label">Sessions terminées</span>
        <span class="progress-stat-value">${progress.sessions}</span>
        <span class="progress-stat-sub">Total cumulé</span>
      </div>
      <div class="progress-stat">
        <span class="progress-stat-label">Leçons lues</span>
        <span class="progress-stat-value">${readLessons} / ${totalLessons}</span>
        <span class="progress-stat-sub">Catalogue parcouru</span>
      </div>
      <div class="progress-stat">
        <span class="progress-stat-label">Cas résolus</span>
        <span class="progress-stat-value">${caseStatsAll.done} / ${caseStatsAll.total}</span>
        <span class="progress-stat-sub">Cas pratiques validés</span>
      </div>
      <div class="progress-stat">
        <span class="progress-stat-label">Questions maîtrisées</span>
        <span class="progress-stat-value">${masteredTotal} / ${totalQuestions}</span>
        <span class="progress-stat-sub">${attemptedTotal} tentée(s)</span>
      </div>
      <div class="progress-stat">
        <span class="progress-stat-label">Précision globale</span>
        <span class="progress-stat-value">${globalRate}%</span>
        <span class="progress-stat-sub">${progress.totalCorrect} / ${progress.totalAnswered} réponses justes</span>
      </div>
      <div class="progress-stat">
        <span class="progress-stat-label">Préparation globale</span>
        <span class="progress-stat-value">${prepScore}%</span>
        <span class="progress-stat-sub">${prepLabel}</span>
      </div>
    `;

    const domains = accessibleDomains();
    progressDomains.innerHTML = domains.map((domain) => {
      const s = computeDomainStats(domain);
      const pMastered = pct(s.mastered, s.total);
      const pAttempted = pct(s.attempted, s.total);
      const lessonTotal = accessibleCourses().filter((c) => c.domain === domain).reduce((n, c) => n + (c.lessons || []).length, 0);
      const lessonRead = getReadLessonCount(progress, domain);
      const caseStats = getCaseCounts(progress, domain);
      return `
        <div class="domain-progress-row">
          <div class="domain-progress-top">
            <span class="domain-name">${domain}</span>
            <span class="domain-meta">${s.mastered}/${s.total} maîtrisées · ${lessonRead}/${lessonTotal} leçons lues · ${caseStats.done}/${caseStats.total} cas résolus</span>
          </div>
          <div class="domain-bar" aria-hidden="true">
            <div class="domain-bar-fill" style="width:${pMastered}%"></div>
          </div>
          <div class="domain-foot">
            <span>${pAttempted}% tentées (${s.attempted}/${s.total})</span>
            <span>${s.totalAttempts} tentative(s)</span>
          </div>
        </div>
      `;
    }).join("");

    renderProgressExtras(progress);
    updateMistakeUI();
  }

  // ---------- Quiz helpers ----------
  function getFilteredQuestions() {
    const domain = domainSelect.value;
    const level = levelSelect.value;
    return accessibleQuestions().filter((q) => {
      const domainOk = domain === "all" || q.domain === domain;
      const levelOk = level === "all" || q.level === level;
      return domainOk && levelOk;
    });
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function shuffleQuestionChoices(question) {
    const indices = question.choices.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return {
      ...question,
      choices: indices.map((i) => question.choices[i]),
      answer: indices.indexOf(question.answer)
    };
  }

  function updateAvailableCount() {
    const count = getFilteredQuestions().length;
    availableCount.textContent = String(count);
    setupNote.textContent = count
      ? `${count} question${count > 1 ? "s" : ""} disponible${count > 1 ? "s" : ""} avec ces filtres.`
      : "Aucune question pour cette combinaison de filtres.";
    setupNote.classList.toggle("error", count === 0);
  }

  function updateCategoryCounts() {
    const questions = accessibleQuestions();
    const counts = { all: questions.length };
    ALL_DOMAINS.forEach((domain) => {
      counts[domain] = questions.filter((q) => q.domain === domain).length;
    });
    const map = {
      all: "count-all",
      OSINT: "count-osint",
      GEOINT: "count-geoint",
      OPSEC: "count-opsec",
      SOCMINT: "count-socmint",
      SOCIAL: "count-social"
    };
    Object.keys(map).forEach((key) => {
      const el = document.getElementById(map[key]);
      if (el) el.textContent = String(counts[key] || 0);
    });
  }

  function updateCourseCounts() {
    const counts = { all: 0, OSINT: 0, GEOINT: 0, OPSEC: 0, SOCMINT: 0, SOCIAL: 0 };
    accessibleCourses().forEach((c) => {
      const n = (c.lessons || []).length;
      counts.all += n;
      if (counts[c.domain] !== undefined) counts[c.domain] += n;
    });
    const map = { all: "course-count-all", OSINT: "course-count-osint", GEOINT: "course-count-geoint", OPSEC: "course-count-opsec", SOCMINT: "course-count-socmint", SOCIAL: "course-count-social" };
    Object.keys(map).forEach((k) => {
      const el = document.getElementById(map[k]);
      if (el) el.textContent = String(counts[k] || 0);
    });

    const progress = state.currentUser ? getProgress(state.currentUser) : null;
    const accessibleQs = accessibleQuestions();
    const questionCounts = {
      all: accessibleQs.length,
      OSINT: accessibleQs.filter((q) => q.domain === "OSINT").length,
      GEOINT: accessibleQs.filter((q) => q.domain === "GEOINT").length,
      OPSEC: accessibleQs.filter((q) => q.domain === "OPSEC").length
    };
    const metaMap = { all: "course-meta-all", OSINT: "course-meta-osint", GEOINT: "course-meta-geoint", OPSEC: "course-meta-opsec" };
    Object.keys(metaMap).forEach((k) => {
      const el = document.getElementById(metaMap[k]);
      if (!el) return;
      const lessons = counts[k] || 0;
      const qs = questionCounts[k] || 0;
      const read = getReadLessonCount(progress, k);
      el.textContent = `${read}/${lessons} lue${lessons > 1 ? "s" : ""} · ${qs} ex.`;
    });
  }

  function syncModuleActive() {
    const domain = domainSelect.value;
    moduleCards.forEach((card) => {
      card.classList.toggle("active", card.dataset.domain === domain);
    });
  }

  function syncCourseModuleActive() {
    courseModuleCards.forEach((card) => {
      card.classList.toggle("active", card.dataset.courseDomain === state.courseDomain);
    });
  }

  function resetResults() {
    resultsPanel.classList.add("hidden");
    scoreCards.innerHTML = "";
    reviewList.innerHTML = "";
  }

  function scrollToQuiz() {
    document.getElementById("quizPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function scrollToResults() {
    resultsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function syncShuffleButton() {
    shuffleBtn.textContent = state.shuffle ? "Ordre mélangé ✓" : "Mélanger l'ordre";
    shuffleBtn.classList.toggle("btn-secondary", state.shuffle);
    shuffleBtn.classList.toggle("btn-ghost", !state.shuffle);
  }

  function syncTimerControl() {
    if (!examTimerSelect) return;
    const isExam = getSelectedMode() === "exam";
    examTimerSelect.disabled = !isExam;
    examTimerSelect.closest(".field-timer")?.classList.toggle("is-disabled", !isExam);
  }

  function formatClock(seconds) {
    const safe = Math.max(0, Math.floor(seconds));
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function clearTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    state.timerSeconds = 0;
    state.timerTotal = 0;
    if (timerText) {
      timerText.classList.add("hidden");
      timerText.classList.remove("timer-low");
      timerText.textContent = "";
    }
  }

  function updateTimerDisplay() {
    if (!timerText) return;
    timerText.classList.remove("hidden");
    timerText.textContent = `⏱ ${formatClock(state.timerSeconds)}`;
    timerText.classList.toggle("timer-low", state.timerSeconds <= 60 && state.timerTotal > 0);
  }

  function startExamTimer() {
    clearTimer();
    if (state.mode !== "exam" || !examTimerSelect) return;
    const minutes = Number(examTimerSelect.value || 0);
    if (!minutes) return;

    state.timerSeconds = minutes * 60;
    state.timerTotal = minutes * 60;
    updateTimerDisplay();

    state.timerId = setInterval(() => {

      if (state.finished) {
        clearTimer();
        return;
      }
      state.timerSeconds -= 1;
      if (state.timerSeconds <= 0) {
        state.timerSeconds = 0;
        updateTimerDisplay();
        clearTimer();
        finishSession({ timedOut: true });
        return;
      }
      updateTimerDisplay();
    }, 1000);
  }

  // ---------- Session ----------
  function startSession(options = {}) {
    const customQuestions = Array.isArray(options.questions) ? options.questions : null;
    const filtered = (customQuestions || getFilteredQuestions()).filter((q) => q && isDomainUnlocked(q.domain));
    if (filtered.length === 0) {
      updateAvailableCount();
      return;
    }

    state.mode = options.mode || getSelectedMode();
    state.sessionLabel = options.label || "";
    const ordered = state.shuffle ? shuffleArray(filtered) : filtered.slice();
    // Always randomize answer positions so the correct choice is not predictable.
    state.questions = ordered.map(shuffleQuestionChoices);
    state.currentIndex = 0;
    state.answers = state.questions.map(() => ({
      selected: null,
      checked: false,
      correct: false,
      counted: false
    }));
    state.finished = false;

    if (!options.preserveSettings) persistSettings();
    resetResults();
    clearTimer();
    render();
    startExamTimer();
    scrollToQuiz();
  }

  function currentQuestion() {
    return state.questions[state.currentIndex];
  }

  function currentAnswer() {
    return state.answers[state.currentIndex];
  }

  function answeredCount() {
    return state.answers.filter((a) => a.selected !== null).length;
  }

  function correctCount() {
    return state.answers.filter((a) => a.correct).length;
  }

  // ---------- Render quiz ----------
  function render() {
    if (!state.questions.length) {
      renderEmpty();
      return;
    }

    const q = currentQuestion();
    const a = currentAnswer();
    const total = state.questions.length;
    const index = state.currentIndex;
    const modeLabel = formatMode(state.mode);

    sessionModeLabel.textContent = state.sessionLabel || `Session ${modeLabel.toLowerCase()}`;
    quizTitle.textContent = `Question ${index + 1}`;
    progressText.textContent = `${index + 1} / ${total}`;
    const progressPct = Math.round(((index + 1) / total) * 100);
    progressFill.style.width = `${progressPct}%`;
    if (progressBar) {
      progressBar.setAttribute("aria-valuenow", String(progressPct));
      progressBar.setAttribute("aria-valuetext", `Question ${index + 1} sur ${total}`);
    }

    if (state.mode === "training") {
      const checked = state.answers.filter((ans) => ans.checked).length;
      const correct = state.answers.filter((ans) => ans.checked && ans.correct).length;
      scoreText.textContent = checked > 0 ? `Score: ${correct}/${checked}` : "Score: —";
    } else {
      const answered = answeredCount();
      scoreText.textContent = `Répondu: ${answered}/${total}`;
    }

    const showFeedback = state.mode === "training" && a.checked;
    const locked = showFeedback;

    quizBody.innerHTML = `
      <div class="question-meta">
        <span class="badge badge-domain">${escapeHtml(q.domain)}</span>
        <span class="badge badge-level">${escapeHtml(q.level)}</span>
        <span class="badge badge-mode">${modeLabel}</span>
      </div>

      <h3 class="question-text">${escapeHtml(q.question)}</h3>
      ${renderGeointImageVisual(q)}

      ${renderHintButton(q)}

      <div class="choices" id="choicesList" style="margin-top:12px;">
        ${q.choices.map((choice, i) => renderChoice(choice, i, q, a, locked)).join("")}
      </div>

      ${showFeedback ? renderFeedback(q, a) : ""}
      ${state.mode === "exam" && a.selected !== null ? renderExamNote() : ""}
    `;

    bindChoiceEvents(locked);
    bindHintEvent(q);
    renderActions();
  }

  function renderChoice(choice, i, q, a, locked) {
    const letters = ["A", "B", "C", "D", "E", "F"];
    const isSelected = a.selected === i;
    const isCorrect = q.answer === i;
    const showCorrection = state.mode === "training" && a.checked;

    let classes = "choice";
    if (isSelected) classes += " selected";
    if (showCorrection) {
      if (isCorrect) classes += " correct";
      else if (isSelected && !isCorrect) classes += " wrong";
      else classes += " dim";
    }

    const disabled = locked ? "disabled" : "";
    return `
      <button type="button" class="${classes}" data-index="${i}" ${disabled}>
        <span class="choice-index">${letters[i] || i + 1}</span>
        <span class="choice-label">${escapeHtml(choice)}</span>
      </button>
    `;
  }

  function renderFeedback(q, a) {
    const isCorrect = a.correct;
    const goodClass = isCorrect ? "good" : "bad";
    const title = isCorrect ? "Bonne réponse." : "Mauvaise réponse.";
    return `
      <div class="feedback ${goodClass}">
        <p class="feedback-title">${title}</p>
        <p>${escapeHtml(q.explanation)}</p>
        ${!isCorrect ? `<p class="answer-line"><strong>Bonne réponse :</strong> ${escapeHtml(q.choices[q.answer])}</p>` : ""}
        <div class="feedback-actions">
          ${relatedLessonHtml(q)}
          <button type="button" class="btn btn-ghost btn-small" data-report-question="${escapeHtml(String(q.id))}">Signaler cette question</button>
        </div>
      </div>
    `;
  }

  function renderExamNote() {
    return `
      <div class="feedback neutral">
        <p class="feedback-title">Réponse enregistrée.</p>
        <p>En mode examen, la correction s'affichera à la fin de la session.</p>
      </div>
    `;
  }

  function renderEmpty() {
    sessionModeLabel.textContent = "Session";
    quizTitle.textContent = "Prêt ?";
    progressText.textContent = "0 / 0";
    scoreText.textContent = "";
    progressFill.style.width = "0%";
    if (progressBar) {
      progressBar.setAttribute("aria-valuenow", "0");
      progressBar.removeAttribute("aria-valuetext");
    }
    quizBody.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">?</div>
        <h3>Aucune session lancée</h3>
        <p>Choisis un domaine, un niveau et un mode, puis clique sur <strong>Commencer</strong>.</p>
      </div>
    `;
    quizActions.innerHTML = "";
  }

  function renderActions() {
    const total = state.questions.length;
    const index = state.currentIndex;
    const a = currentAnswer();
    const isFirst = index === 0;
    const isLast = index === total - 1;

    let leftHtml = "";
    let rightHtml = "";

    leftHtml += `<button type="button" class="btn btn-ghost" id="prevBtn" ${isFirst ? "disabled" : ""}>Précédent</button>`;

    if (state.mode === "training") {
      if (!a.checked) {
        rightHtml += `<button type="button" class="btn btn-primary" id="checkBtn" ${a.selected === null ? "disabled" : ""}>Valider</button>`;
      } else if (!isLast) {
        rightHtml += `<button type="button" class="btn btn-primary" id="nextBtn">Question suivante</button>`;
      } else {
        rightHtml += `<button type="button" class="btn btn-primary" id="finishBtn">Voir le bilan</button>`;
      }
      leftHtml += `<span class="action-hint">Choisis une réponse puis valide.</span>`;
    } else {
      if (!isLast) {
        rightHtml += `<button type="button" class="btn btn-secondary" id="nextBtn">Suivant</button>`;
      }
      rightHtml += `<button type="button" class="btn btn-primary" id="finishBtn">${isLast ? "Terminer l'examen" : "Terminer"}</button>`;
      const remaining = total - answeredCount();
      leftHtml += `<span class="action-hint">${remaining > 0 ? `${remaining} sans réponse` : "Toutes les questions ont une réponse"}</span>`;
    }

    quizActions.innerHTML = `
      <div class="actions-left">${leftHtml}</div>
      <div class="actions-right">${rightHtml}</div>
    `;

    bindActionEvents();
  }

  // ---------- Quiz events ----------
  function bindChoiceEvents(locked) {
    const buttons = quizBody.querySelectorAll(".choice[data-index]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (locked) return;
        const idx = Number(btn.dataset.index);
        selectChoice(idx);
      });
    });
  }

  function selectChoice(idx) {
    const a = currentAnswer();
    if (state.mode === "training" && a.checked) return;
    a.selected = idx;
    if (state.mode === "exam") {
      a.checked = false;
      a.correct = idx === currentQuestion().answer;
    }
    render();
  }

  function bindActionEvents() {
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const checkBtn = document.getElementById("checkBtn");
    const finishBtn = document.getElementById("finishBtn");

    if (prevBtn) prevBtn.addEventListener("click", () => {
      if (state.currentIndex > 0) {
        state.currentIndex -= 1;
        render();
      }
    });

    if (nextBtn) nextBtn.addEventListener("click", () => {
      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex += 1;
        render();
      }
    });

    if (checkBtn) checkBtn.addEventListener("click", () => {
      const a = currentAnswer();
      const q = currentQuestion();
      if (a.selected === null || a.checked) return;
      a.checked = true;
      a.correct = a.selected === q.answer;
      if (!a.counted) {
        a.counted = true;
        recordAnswerProgress(q, a, state.mode);
      }
      render();
    });

    if (finishBtn) finishBtn.addEventListener("click", () => {
      finishSession();
    });
  }

  // ---------- Finish / results ----------
  function finishSession(options = {}) {
    const timedOut = Boolean(options && options.timedOut);
    clearTimer();

    // Exam: compute and record answers that were not counted yet
    if (state.mode === "exam") {
      state.questions.forEach((q, i) => {
        const a = state.answers[i];
        a.correct = a.selected === q.answer;
        a.checked = a.selected !== null;
        if (!a.counted && a.selected !== null) {
          a.counted = true;
          recordAnswerProgress(q, a, state.mode);
        }
      });
    } else {
      // Training: if last question selected but not validated, validate it now so it counts.
      const a = currentAnswer();
      const q = currentQuestion();
      if (a && a.selected !== null && !a.checked) {
        a.checked = true;
        a.correct = a.selected === q.answer;
        if (!a.counted) {
          a.counted = true;
          recordAnswerProgress(q, a, state.mode);
        }
      }
    }

    state.finished = true;
    recordSessionFinished();
    renderResults();

    sessionModeLabel.textContent = state.sessionLabel || `Session ${formatMode(state.mode).toLowerCase()}`;
    quizTitle.textContent = timedOut ? "Temps écoulé" : "Session terminée";
    progressFill.style.width = "100%";
    if (progressBar) {
      progressBar.setAttribute("aria-valuenow", "100");
      progressBar.setAttribute("aria-valuetext", "Session terminée");
    }
    progressText.textContent = `${state.questions.length} / ${state.questions.length}`;
    const correct = correctCount();
    scoreText.textContent = `Score: ${correct}/${state.questions.length}`;

    quizBody.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">✓</div>
        <h3>${timedOut ? "Temps écoulé — examen soumis" : "Session terminée"}</h3>
        <p>Tu as obtenu <strong>${correct} / ${state.questions.length}</strong> (${pct(correct, state.questions.length)}%).
        Consulte le bilan détaillé ci-dessous.</p>
      </div>
    `;
    quizActions.innerHTML = `
      <div class="actions-left">
        <span class="action-hint">Ta progression a été sauvegardée sur cet appareil.</span>
      </div>
      <div class="actions-right">
        <button type="button" class="btn btn-secondary" id="reviewFirstBtn">Revoir les questions</button>
        <button type="button" class="btn btn-primary" id="newSessionBtn">Nouvelle session</button>
      </div>
    `;
    document.getElementById("reviewFirstBtn").addEventListener("click", () => {
      state.currentIndex = 0;
      renderReviewInQuiz();
      scrollToQuiz();
    });
    document.getElementById("newSessionBtn").addEventListener("click", () => {
      startSession();
    });
  }

  function renderResults() {
    const total = state.questions.length;
    const correct = correctCount();
    const answered = answeredCount();
    const wrong = answered - correct;
    const unanswered = total - answered;
    const percent = pct(correct, total);

    resultsTitle.textContent = `Bilan — ${formatMode(state.mode)}`;
    scoreCards.innerHTML = `
      <div class="score-card">
        <span class="score-card-label">Score</span>
        <span class="score-card-value ${levelTone(percent)}">${correct} / ${total}</span>
      </div>
      <div class="score-card">
        <span class="score-card-label">Réussite</span>
        <span class="score-card-value ${levelTone(percent)}">${percent}%</span>
      </div>
      <div class="score-card">
        <span class="score-card-label">Bonnes / Mauvaises</span>
        <span class="score-card-value"><span style="color:#86e8be">${correct}</span> / <span style="color:#ffb0b0">${wrong}</span></span>
      </div>
      <div class="score-card">
        <span class="score-card-label">Sans réponse</span>
        <span class="score-card-value ${unanswered > 0 ? 'warn' : ''}">${unanswered}</span>
      </div>
    `;

    reviewList.innerHTML = state.questions.map((q, i) => {
      const a = state.answers[i];
      const selectedText = a.selected === null ? "Aucune réponse" : q.choices[a.selected];
      const correctText = q.choices[q.answer];
      const isCorrect = a.selected !== null && a.correct;
      const isWrong = a.selected !== null && !a.correct;
      const statusClass = isCorrect ? "ok" : (isWrong ? "ko" : "skip");
      const statusLabel = isCorrect ? "Correct" : (isWrong ? "Incorrect" : "Sans réponse");
      const itemClass = isCorrect ? "is-correct" : (isWrong ? "is-wrong" : "");

      return `
        <article class="review-item ${itemClass}">
          <div class="review-top">
            <div>
              <p class="review-qnum">Question ${i + 1} • ${escapeHtml(q.domain)} • ${escapeHtml(q.level)}</p>
              <h4 class="review-question">${escapeHtml(q.question)}</h4>
            </div>
            <span class="status-pill ${statusClass}">${statusLabel}</span>
          </div>
          <div class="review-answers">
            <p><span class="label">Ta réponse :</span> <span class="${isCorrect ? 'ok' : (isWrong ? 'ko' : '')}">${escapeHtml(selectedText)}</span></p>
            <p><span class="label">Bonne réponse :</span> <span class="ok">${escapeHtml(correctText)}</span></p>
          </div>
          <p class="review-explanation">${escapeHtml(q.explanation)}</p>
          <div class="feedback-actions">
            ${relatedLessonHtml(q)}
            <button type="button" class="btn btn-ghost btn-small" data-report-question="${escapeHtml(String(q.id))}">Signaler cette question</button>
          </div>
        </article>
      `;
    }).join("");

    resultsPanel.classList.remove("hidden");
    scrollToResults();
  }

  function renderReviewInQuiz() {
    const q = currentQuestion();
    const a = currentAnswer();
    const total = state.questions.length;
    const index = state.currentIndex;

    sessionModeLabel.textContent = state.sessionLabel ? `Correction — ${state.sessionLabel}` : `Correction (${formatMode(state.mode).toLowerCase()})`;
    quizTitle.textContent = `Question ${index + 1}`;
    progressText.textContent = `${index + 1} / ${total}`;
    const progressPct = Math.round(((index + 1) / total) * 100);
    progressFill.style.width = `${progressPct}%`;
    if (progressBar) {
      progressBar.setAttribute("aria-valuenow", String(progressPct));
      progressBar.setAttribute("aria-valuetext", `Question ${index + 1} sur ${total}`);
    }
    const correct = correctCount();
    scoreText.textContent = `Score: ${correct}/${total}`;

    const fakeAnswer = { ...a, checked: true, correct: a.selected === q.answer };

    quizBody.innerHTML = `
      <div class="question-meta">
        <span class="badge badge-domain">${escapeHtml(q.domain)}</span>
        <span class="badge badge-level">${escapeHtml(q.level)}</span>
        <span class="badge badge-mode">Correction</span>
      </div>
      <h3 class="question-text">${escapeHtml(q.question)}</h3>
      <div class="choices">
        ${q.choices.map((choice, i) => renderChoice(choice, i, q, fakeAnswer, true)).join("")}
      </div>
      ${a.selected === null
        ? `<div class="feedback neutral"><p class="feedback-title">Sans réponse.</p><p>${escapeHtml(q.explanation)}</p><p class="answer-line"><strong>Bonne réponse :</strong> ${escapeHtml(q.choices[q.answer])}</p></div>`
        : renderFeedback(q, fakeAnswer)}
    `;

    const isFirst = index === 0;
    const isLast = index === total - 1;
    quizActions.innerHTML = `
      <div class="actions-left">
        <button type="button" class="btn btn-ghost" id="prevBtn" ${isFirst ? "disabled" : ""}>Précédent</button>
        <span class="action-hint">Navigation en mode correction.</span>
      </div>
      <div class="actions-right">
        ${!isLast ? `<button type="button" class="btn btn-secondary" id="nextBtn">Suivant</button>` : ""}
        <button type="button" class="btn btn-primary" id="newSessionBtn">Nouvelle session</button>
      </div>
    `;

    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const newSessionBtn = document.getElementById("newSessionBtn");
    if (prevBtn) prevBtn.addEventListener("click", () => { if (state.currentIndex > 0) { state.currentIndex--; renderReviewInQuiz(); } });
    if (nextBtn) nextBtn.addEventListener("click", () => { if (state.currentIndex < total - 1) { state.currentIndex++; renderReviewInQuiz(); } });
    if (newSessionBtn) newSessionBtn.addEventListener("click", startSession);
  }

  // ---------- Lesson reader ----------
  let currentLessonRef = null;

  function updateLessonReadButton(domain, title) {
    if (!lessonReaderToggleRead) return;
    const progress = state.currentUser ? getProgress(state.currentUser) : null;
    const read = isLessonRead(progress, domain, title);
    lessonReaderToggleRead.textContent = read ? "Marquée comme lue ✓" : "Marquer comme lue";
    lessonReaderToggleRead.classList.toggle("btn-secondary", read);
    lessonReaderToggleRead.classList.toggle("btn-ghost", !read);
  }

  function updateLessonFavoriteButton(domain, title) {
    if (!lessonReaderFavBtn) return;
    const progress = state.currentUser ? getProgress(state.currentUser) : null;
    const key = lessonKey(domain, title);
    const fav = Boolean(progress && getFavorites(progress).lessons.includes(key));
    lessonReaderFavBtn.setAttribute("aria-pressed", fav ? "true" : "false");
    lessonReaderFavBtn.classList.toggle("is-active", fav);
    lessonReaderFavBtn.textContent = fav ? "★ Favori enregistré" : "★ Favori";
    lessonReaderFavBtn.title = fav ? "Retirer des favoris" : "Ajouter aux favoris";
  }

  function updateLessonNotesField(domain, title) {
    if (!lessonNotesInput) return;
    const progress = state.currentUser ? getProgress(state.currentUser) : null;
    const key = lessonKey(domain, title);
    lessonNotesInput.value = progress && progress.lessonNotes && typeof progress.lessonNotes[key] === "string"
      ? progress.lessonNotes[key]
      : "";
    lessonNotesInput.disabled = !state.currentUser;
    if (lessonNotesHint) {
      lessonNotesHint.textContent = state.currentUser
        ? "Enregistrées automatiquement sur cet appareil"
        : "Connecte-toi pour enregistrer tes notes";
    }
  }

  function updateLessonReaderNav(course, lessonIndex) {
    const lessons = course.lessons || [];
    if (lessonReaderPrev) {
      lessonReaderPrev.disabled = lessonIndex <= 0;
      lessonReaderPrev.setAttribute("aria-disabled", lessonIndex <= 0 ? "true" : "false");
    }
    if (lessonReaderNext) {
      lessonReaderNext.disabled = lessonIndex >= lessons.length - 1;
      lessonReaderNext.setAttribute("aria-disabled", lessonIndex >= lessons.length - 1 ? "true" : "false");
    }
  }

  function openLesson(domain, lessonIndex, options = {}) {
    if (!isDomainUnlocked(domain)) {
      showModulePaywall(domain);
      return;
    }
    const course = accessibleCourses().find((c) => c.domain === domain);
    if (!course) return;
    const lesson = (course.lessons || [])[lessonIndex];
    if (!lesson || !lessonReader) return;
    const wasClosed = lessonReader.classList.contains("hidden");
    if (wasClosed) {
      state.lastFocusedElement = options.returnFocus || document.activeElement;
      state.lastFocusedLesson = { domain, lessonIndex };
    }
    currentLessonRef = { domain, level: lesson.level, title: lesson.title, lessonIndex };
    const lessons = course.lessons || [];

    lessonReaderKicker.textContent = `${course.domain} • ${lesson.level} • Leçon ${lessonIndex + 1}/${lessons.length}`;
    lessonReaderTitle.textContent = lesson.title;
    lessonReaderMeta.textContent = lesson.objective ? `Objectif : ${lesson.objective}` : "";
    updateLessonReaderNav(course, lessonIndex);

    const sections = Array.isArray(lesson.sections) ? lesson.sections : [];
    const legacyContent = Array.isArray(lesson.content) ? lesson.content : [];
    const takeaways = Array.isArray(lesson.takeaways) ? lesson.takeaways : [];
    const mistakes = Array.isArray(lesson.mistakes) ? lesson.mistakes : [];
    const exercise = lesson.exercise && lesson.exercise.q ? lesson.exercise : null;

    const parts = [];
    if (sections.length) {
      parts.push(`
        <div class="lesson-sections">
          ${sections.map((sec) => `
            <section class="lesson-section">
              <h3>${escapeHtml(sec.h || "")}</h3>
              ${(sec.p || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
              ${(sec.list || []).length ? `<ul class="lesson-list">${sec.list.map((li) => `<li>${escapeHtml(li)}</li>`).join("")}</ul>` : ""}
            </section>
          `).join("")}
        </div>
      `);
    } else if (legacyContent.length) {
      parts.push(`<div class="lesson-reader-content">${legacyContent.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}</div>`);
    } else {
      parts.push(`<p class="muted">Le contenu détaillé de cette leçon sera bientôt disponible.</p>`);
    }

    if (takeaways.length) {
      parts.push(`
        <div class="lesson-callout lesson-takeaways">
          <h3>À retenir</h3>
          <ul>${takeaways.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
      `);
    }

    if (mistakes.length) {
      parts.push(`
        <div class="lesson-callout lesson-mistakes">
          <h3>Erreurs fréquentes</h3>
          <ul>${mistakes.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
      `);
    }

    if (exercise) {
      parts.push(`
        <div class="lesson-callout lesson-exercise">
          <h3>Mini-exercice</h3>
          <p class="lesson-exercise-q">${escapeHtml(exercise.q)}</p>
          <button class="btn btn-secondary btn-small lesson-exercise-toggle" type="button" aria-expanded="false" aria-controls="lessonExerciseAnswer">Voir la correction</button>
          <p class="lesson-exercise-answer hidden" id="lessonExerciseAnswer">${escapeHtml(exercise.a || "")}</p>
        </div>
      `);
    }

    lessonReaderBody.innerHTML = parts.join("");

    const exerciseToggle = lessonReaderBody.querySelector(".lesson-exercise-toggle");
    const exerciseAnswer = lessonReaderBody.querySelector(".lesson-exercise-answer");
    if (exerciseToggle && exerciseAnswer) {
      exerciseToggle.addEventListener("click", () => {
        const isHidden = exerciseAnswer.classList.toggle("hidden");
        exerciseToggle.textContent = isHidden ? "Voir la correction" : "Masquer la correction";
        exerciseToggle.setAttribute("aria-expanded", isHidden ? "false" : "true");
      });
    }

    const tools = Array.isArray(lesson.tools) ? lesson.tools : [];
    lessonReaderTools.innerHTML = tools.length
      ? `<span class="lesson-tools-label">Outils / notions liés</span><div class="tool-tags">${tools.map((t) => `<span class="tool-tag">${escapeHtml(t)}</span>`).join("")}</div>`
      : "";

    setLastLesson(domain, lessonIndex, lesson.title);
    updateLessonReadButton(domain, lesson.title);
    updateLessonFavoriteButton(domain, lesson.title);
    updateLessonNotesField(domain, lesson.title);

    lessonReader.classList.remove("hidden");
    lessonReader.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (lessonReaderBody) lessonReaderBody.scrollTop = 0;
    if (wasClosed) {
      window.requestAnimationFrame(() => {

        if (lessonReaderDialog) lessonReaderDialog.focus({ preventScroll: true });
      });
    }
  }

  function closeLessonReader(restoreFocus = true) {
    if (!lessonReader) return;
    const wasOpen = !lessonReader.classList.contains("hidden");
    lessonReader.classList.add("hidden");
    lessonReader.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (wasOpen && restoreFocus) {
      const focusKey = state.lastFocusedLesson;
      let target = state.lastFocusedElement;
      state.lastFocusedElement = null;
      state.lastFocusedLesson = null;
      if (focusKey && courseList) {
        const freshBtn = Array.from(courseList.querySelectorAll(".lesson-read-btn")).find(
          (btn) => btn.getAttribute("data-read-domain") === focusKey.domain && Number(btn.getAttribute("data-read-index")) === focusKey.lessonIndex
        );
        if (freshBtn) target = freshBtn;
      }
      if (target && typeof target.focus === "function" && document.contains(target)) {
        target.focus({ preventScroll: true });
      }
    } else if (wasOpen) {
      state.lastFocusedElement = null;
      state.lastFocusedLesson = null;
    }
  }

  function goToAdjacentLesson(direction) {
    if (!currentLessonRef) return;
    const { domain, lessonIndex } = currentLessonRef;
    if (!isDomainUnlocked(domain)) { showModulePaywall(domain); return; }
    const course = accessibleCourses().find((c) => c.domain === domain);
    if (!course) return;
    const nextIndex = lessonIndex + direction;
    if (nextIndex < 0 || nextIndex >= (course.lessons || []).length) return;
    openLesson(domain, nextIndex);
  }

  function bindLessonReaderEvents() {
    if (lessonReaderClose) lessonReaderClose.addEventListener("click", () => closeLessonReader());
    if (lessonReaderBackdrop) lessonReaderBackdrop.addEventListener("click", () => closeLessonReader());
    if (lessonReaderPrev) lessonReaderPrev.addEventListener("click", () => goToAdjacentLesson(-1));
    if (lessonReaderNext) lessonReaderNext.addEventListener("click", () => goToAdjacentLesson(1));
    if (lessonReaderPractice) {
      lessonReaderPractice.addEventListener("click", () => {
        if (!currentLessonRef) return;
        const { domain, level } = currentLessonRef;
        closeLessonReader(false);
        domainSelect.value = domain;
        levelSelect.value = level;
        syncModuleActive();
        updateAvailableCount();
        persistSettings();
        switchTab("exercices");
        startSession();
      });
    }
    if (lessonReaderToggleRead) {
      lessonReaderToggleRead.addEventListener("click", () => {
        if (!currentLessonRef || !state.currentUser) return;
        const { domain, title } = currentLessonRef;
        const progress = getProgress(state.currentUser);
        const read = isLessonRead(progress, domain, title);
        setLessonRead(domain, title, !read);
        updateLessonReadButton(domain, title);
      });
    }
    if (lessonReaderFavBtn) {
      lessonReaderFavBtn.addEventListener("click", () => {
        if (!currentLessonRef || !state.currentUser) return;
        const { domain, title } = currentLessonRef;
        toggleLessonFavorite(lessonKey(domain, title));
        updateLessonFavoriteButton(domain, title);
        renderCourses();
      });
    }
    if (lessonNotesInput) {
      lessonNotesInput.addEventListener("input", () => {
        if (!currentLessonRef || !state.currentUser) return;
        const { domain, title } = currentLessonRef;
        const key = lessonKey(domain, title);
        const progress = getProgress(state.currentUser);
        progress.lessonNotes = progress.lessonNotes && typeof progress.lessonNotes === "object" ? progress.lessonNotes : {};
        const value = String(lessonNotesInput.value || "").slice(0, 2000);
        if (value.trim()) progress.lessonNotes[key] = value;
        else delete progress.lessonNotes[key];
        saveProgress(state.currentUser, progress);
        if (lessonNotesHint) lessonNotesHint.textContent = "Notes enregistrées ✓";
      });
    }
    // Piège de focus et touche Échap pour toutes les modales (lecteur, recherche, test, rapport, boutique).
    document.addEventListener("keydown", (e) => {
      const overlays = [
        lessonReader,
        document.getElementById("globalSearchModal"),
        document.getElementById("placementModal"),
        document.getElementById("reportModal"),
        document.getElementById("shopOrderModal"),
        document.getElementById("dossierModal"),
        document.getElementById("paywallModal"),
        document.getElementById("changelogModal"),
        document.getElementById("methodModal")
      ];
      const openOverlay = overlays.find((el) => el && !el.classList.contains("hidden"));
      if (!openOverlay) return;

      if (e.key === "Escape") {
        e.preventDefault();
        if (openOverlay === lessonReader) closeLessonReader();
        else closeOverlayGeneric(openOverlay);
        return;
      }
      if (e.key === "Tab") {
        const dialog = openOverlay.querySelector('[role="dialog"]') || openOverlay;
        const focusables = Array.from(
          dialog.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
        ).filter((el) => el.offsetParent !== null || el === document.activeElement);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (e.shiftKey) {
          if (active === first || !dialog.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialog.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  // ---------- Tabs / Courses ----------
  function switchTab(tab, persist = true) {
    state.activeTab = tab;
    tabButtons.forEach((btn) => {
      const isActive = btn.dataset.navTab === tab;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });
    headerNavButtons.forEach((btn) => {
      const isActive = btn.dataset.navTab === tab;
      btn.classList.toggle("active", isActive);
    });
    const mobileBottomTabs = document.querySelectorAll(".mobile-bottom-tab[data-nav-tab]");
    mobileBottomTabs.forEach((btn) => {
      const isActive = btn.dataset.navTab === tab;
      btn.classList.toggle("active", isActive);
    });

    tabPanels.forEach((panel) => {
      panel.classList.toggle("hidden", panel.id !== `tab-${tab}`);
    });
    if (tab === "scripts") renderScriptsTab();
    if (tab === "boutique") renderShopTab();
    if (persist) persistSettings();
  }

  function lessonMatchesQuery(lesson, query) {
    if (!normalizeText(query).trim()) return true;
    const parts = [lesson.title, lesson.objective, lesson.level, ...(lesson.tools || [])];
    (lesson.sections || []).forEach((sec) => {
      parts.push(sec.h || "");
      parts.push(...(sec.p || []));
      parts.push(...(sec.list || []));
    });
    parts.push(...(lesson.takeaways || []), ...(lesson.mistakes || []));
    if (lesson.exercise) parts.push(lesson.exercise.q || "", lesson.exercise.a || "");
    parts.push(...(lesson.content || []), ...(lesson.points || []));
    return matchesQuery(parts.join(" "), query);
  }

  function renderCourseLevelFilters() {
    if (!courseLevelFilters) return;
    const all = accessibleCourses();
    const pool = state.courseDomain === "all" ? all.flatMap((c) => c.lessons || []) : (all.find((c) => c.domain === state.courseDomain)?.lessons || []);
    const levels = ["Débutant", "Intermédiaire", "Avancé", "Expert", "Red Team"];
    const defs = [{ id: "all", label: "Tous niveaux" }, ...levels.map((l) => ({ id: l, label: l }))];
    courseLevelFilters.innerHTML = defs.map((def) => {
      const count = def.id === "all" ? pool.length : pool.filter((l) => l.level === def.id).length;
      const active = (state.courseLevel || "all") === def.id;
      return `<button class="chip-btn ${active ? "active" : ""}" type="button" data-course-level="${escapeHtml(def.id)}" aria-pressed="${active ? "true" : "false"}">${escapeHtml(def.label)} <span class="chip-count">${count}</span></button>`;
    }).join("");
  }

  function renderCourses() {
    if (!courseList) return;
    if (state.courseDomain !== "all" && !isDomainUnlocked(state.courseDomain)) state.courseDomain = "all";
    renderCourseLevelFilters();
    const all = accessibleCourses();
    const domainList = state.courseDomain === "all" ? all : all.filter((c) => c.domain === state.courseDomain);
    const progress = state.currentUser ? getProgress(state.currentUser) : null;
    const query = state.courseSearch || "";
    const levelFilter = state.courseLevel || "all";
    const favoriteLessons = new Set(progress ? getFavorites(progress).lessons : []);

    if (courseFavToggle) {
      courseFavToggle.setAttribute("aria-pressed", state.courseFavOnly ? "true" : "false");
      courseFavToggle.classList.toggle("active", state.courseFavOnly);
    }
    if (courseSearchClear) courseSearchClear.classList.toggle("hidden", !query.trim());

    let matchedLessons = 0;
    const blocks = [];
    const courseQuestions = accessibleQuestions();
    domainList.forEach((course) => {
      const questionCount = courseQuestions.filter((q) => q.domain === course.domain).length;
      const indexedLessons = (course.lessons || []).map((lesson, lessonIndex) => ({ lesson, lessonIndex }));
      const visibleLessons = indexedLessons
        .filter(({ lesson }) => (levelFilter === "all" || lesson.level === levelFilter)
          && lessonMatchesQuery(lesson, query)
          && (!state.courseFavOnly || favoriteLessons.has(lessonKey(course.domain, lesson.title))))
        .sort((a, b) => levelRank(a.lesson.level) - levelRank(b.lesson.level) || a.lessonIndex - b.lessonIndex);
      if (!visibleLessons.length) return;

      matchedLessons += visibleLessons.length;
      const lessonCount = visibleLessons.length;
      const readCount = visibleLessons.filter(({ lesson }) => isLessonRead(progress, course.domain, lesson.title)).length;

      const lessonsHtml = visibleLessons.map(({ lesson, lessonIndex }) => {
        const read = isLessonRead(progress, course.domain, lesson.title);
        return `
        <article class="lesson-card ${read ? "is-read" : ""}">
          <div class="lesson-top">
            <div class="lesson-meta">
              <span class="badge badge-domain">${escapeHtml(course.domain)}</span>
              <span class="badge badge-level">${escapeHtml(lesson.level)}</span>
              ${read ? '<span class="badge badge-done">Lue</span>' : ""}
            </div>
            <div class="lesson-actions">
              <button class="btn btn-ghost btn-small lesson-read-btn" type="button" data-read-domain="${escapeHtml(course.domain)}" data-read-index="${lessonIndex}">${read ? "Relire" : "Lire la leçon"}</button>
              <button class="btn btn-ghost btn-small lesson-practice-btn" type="button" data-practice-domain="${escapeHtml(course.domain)}" data-practice-level="${escapeHtml(lesson.level)}">S'entraîner</button>
            </div>
          </div>
          <h3 class="lesson-title">${escapeHtml(lesson.title)}</h3>
          <p class="lesson-objective"><strong>Objectif :</strong> ${escapeHtml(lesson.objective)}</p>
          <div class="lesson-tools">
            <span class="lesson-tools-label">Outils / notions liés :</span>
            <div class="tool-tags">
              ${(lesson.tools || []).map((t) => `<span class="tool-tag">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
        </article>
      `;
      }).join("");

      blocks.push(`
        <section class="panel course-block">
          <div class="course-block-head">
            <div>
              <p class="panel-kicker">${escapeHtml(course.domain)}</p>
              <h2>${escapeHtml(course.title)}</h2>
              <p class="course-intro">${escapeHtml(course.intro)}</p>
            </div>
            <div class="course-block-meta">
              <div class="course-block-badge">${lessonCount} leçon${lessonCount > 1 ? "s" : ""}</div>
              <div class="course-block-badge subtle">${readCount}/${lessonCount} lue${lessonCount > 1 ? "s" : ""}</div>
              <div class="course-block-badge subtle">${questionCount} exercices</div>
              <button class="btn btn-secondary btn-small course-start-btn" type="button" data-start-domain="${escapeHtml(course.domain)}">Commencer le module</button>
            </div>
          </div>
          <div class="lessons-grid">
            ${lessonsHtml}
          </div>
        </section>
      `);
    });

    if (courseSearchInfo) {
      const parts = [];
      if (query.trim()) parts.push(`${matchedLessons} leçon${matchedLessons > 1 ? "s" : ""} trouvée${matchedLessons > 1 ? "s" : ""} pour « ${query.trim()} »`);
      if (levelFilter !== "all") parts.push(`niveau ${levelFilter}`);
      courseSearchInfo.textContent = parts.length ? `${parts.join(" · ")}.` : "";
    }

    if (!blocks.length) {
      courseList.innerHTML = state.courseFavOnly
        ? `<div class="panel empty-search"><h3>Aucune leçon favorite</h3><p class="muted">Ouvre une leçon puis clique sur « ★ Favori » pour la retrouver ici.</p></div>`
        : `
        <div class="panel empty-search">
          <h3>Aucune leçon trouvée</h3>
          <p class="muted">Essaie un autre mot-clé (ex. DNS, image, ombre, OPSEC), change de niveau ou efface les filtres pour revoir tout le catalogue.</p>
        </div>
      `;
      return;
    }

    courseList.innerHTML = blocks.join("");

    courseList.querySelectorAll(".lesson-practice-btn[data-practice-domain]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const domain = btn.getAttribute("data-practice-domain") || "all";
        const level = btn.getAttribute("data-practice-level") || "all";
        domainSelect.value = domain;
        levelSelect.value = level;
        syncModuleActive();
        updateAvailableCount();
        persistSettings();
        switchTab("exercices");
        startSession();
      });
    });

    courseList.querySelectorAll(".lesson-read-btn[data-read-domain]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const domain = btn.getAttribute("data-read-domain") || "";
        const index = Number(btn.getAttribute("data-read-index"));
        if (!domain || Number.isNaN(index)) return;
        openLesson(domain, index, { returnFocus: btn });
      });
    });

    courseList.querySelectorAll(".course-start-btn[data-start-domain]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const domain = btn.getAttribute("data-start-domain") || "all";
        domainSelect.value = domain;
        levelSelect.value = "all";
        syncModuleActive();
        updateAvailableCount();
        persistSettings();
        switchTab("exercices");
        startSession();
      });
    });
  }

  // ---------- Case studies ----------
  function renderPracticeFilters() {
    if (!practiceFilters) return;
    const cases = accessibleCases();
    const defs = [
      { id: "all", label: "Tous les cas" },
      ...accessibleDomains().map((domain) => ({ id: domain, label: domain === "SOCIAL" ? "Ingénierie Sociale" : domain }))
    ];
    practiceFilters.innerHTML = defs.map((def) => {
      const count = def.id === "all" ? cases.length : cases.filter((c) => c.domain === def.id).length;
      const active = state.practiceFilter === def.id;
      return `<button class="chip-btn ${active ? "active" : ""}" type="button" data-practice-filter="${def.id}">${def.label} <span class="chip-count">${count}</span></button>`;
    }).join("");
  }

  function renderCaseStudies() {
    if (!caseList) return;
    if (state.practiceFilter !== "all" && !isDomainUnlocked(state.practiceFilter)) state.practiceFilter = "all";
    renderPracticeFilters();
    const domainRanks = { OSINT: 0, GEOINT: 1, OPSEC: 2, SOCMINT: 3, SOCIAL: 4 };
    const cases = accessibleCases()
      .filter((c) => state.practiceFilter === "all" || c.domain === state.practiceFilter)
      .slice()
      .sort((a, b) => {
        const domainDiff = (domainRanks[a.domain] ?? 9) - (domainRanks[b.domain] ?? 9);
        if (domainDiff !== 0) return domainDiff;
        return levelRank(a.level) - levelRank(b.level);
      });
    const progress = state.currentUser ? getProgress(state.currentUser) : null;
    if (practiceSummary) {
      const doneCount = cases.filter((c) => isCaseCompleted(progress, c.id)).length;
      practiceSummary.textContent = `${cases.length} cas affiché${cases.length > 1 ? "s" : ""} · ${doneCount} résolu${doneCount > 1 ? "s" : ""}. Ouvre la démarche pas à pas, puis compare avec la correction raisonnée.`;
    }

    if (!cases.length) {
      caseList.innerHTML = `<div class="panel empty-search"><h3>Aucun cas pratique dans ce domaine</h3><p class="muted">Change de filtre pour découvrir les autres cas.</p></div>`;
      return;
    }

    caseList.innerHTML = cases.map((c) => {
      const done = isCaseCompleted(progress, c.id);
      const open = state.openCaseIds.has(c.id);
      const showSolution = state.shownSolutions.has(c.id);
      const steps = Array.isArray(c.steps) ? c.steps : [];
      const hints = Array.isArray(c.hints) ? c.hints : [];
      const solution = Array.isArray(c.solution) ? c.solution : [];

      return `
        <article class="panel case-card ${done ? "is-done" : ""}" data-case-card="${escapeHtml(c.id)}">
          <div class="case-head">
            <div class="lesson-meta">
              <span class="badge badge-domain">${escapeHtml(c.domain)}</span>
              <span class="badge badge-level">${escapeHtml(c.level)}</span>
              ${done ? '<span class="badge badge-done">Résolu</span>' : ""}
            </div>
            <span class="case-tag">Cas guidé</span>
          </div>
          <h3 class="case-title">${escapeHtml(c.title)}</h3>
          <p class="case-brief">${escapeHtml(c.brief)}</p>
          <p class="case-goal"><strong>Objectif :</strong> ${escapeHtml(c.goal)}</p>
          <div class="case-actions">
            <button class="btn btn-secondary btn-small case-toggle-btn" type="button" data-case-toggle="${escapeHtml(c.id)}">${open ? "Refermer la démarche" : "Ouvrir la démarche"}</button>
            <button class="btn btn-ghost btn-small case-train-btn" type="button" data-case-train="${escapeHtml(c.id)}" data-train-domain="${escapeHtml(c.domain)}" data-train-level="${escapeHtml(c.level)}">S'entraîner sur ce niveau</button>
          </div>
          <div class="case-detail ${open ? "" : "hidden"}" id="case-detail-${escapeHtml(c.id)}">
            <div class="case-section">
              <h4>Démarche pas à pas</h4>
              <ol class="case-steps">${steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ol>
            </div>
            ${hints.length ? `
              <details class="case-hints">
                <summary>Indices (à ouvrir si tu bloques)</summary>
                <ul>${hints.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>
              </details>` : ""}
            <div class="case-solution-wrap">
              <button class="btn btn-secondary btn-small case-solution-btn" type="button" data-case-solution="${escapeHtml(c.id)}">${showSolution ? "Masquer la correction" : "Afficher la correction"}</button>
              <div class="case-solution ${showSolution ? "" : "hidden"}" id="case-solution-${escapeHtml(c.id)}">
                <h4>Correction raisonnée</h4>
                ${solution.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
              </div>
            </div>
            <div class="case-detail-actions">
              <button class="btn ${done ? "btn-ghost" : "btn-primary"} btn-small case-done-btn" type="button" data-case-done="${escapeHtml(c.id)}">${done ? "Marquer comme à refaire" : "Marquer comme résolu ✓"}</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // ---------- Tools catalogue ----------
  function renderTools() {
    if (!toolList) return;
    const tools = typeof TOOLS !== "undefined" ? TOOLS : [];
    const query = toolsSearch ? toolsSearch.value : "";
    const domain = toolsDomainFilter ? toolsDomainFilter.value : "all";
    const progress = state.currentUser ? getProgress(state.currentUser) : null;
    const favoriteTools = new Set(progress ? getFavorites(progress).tools : []);
    if (toolsFavToggle) {
      toolsFavToggle.setAttribute("aria-pressed", state.toolsFavOnly ? "true" : "false");
      toolsFavToggle.classList.toggle("active", state.toolsFavOnly);
    }
    const list = tools.filter((t) => {
      const domainOk = domain === "all" || t.domain === domain;
      const hay = [t.name, t.domain, t.category, t.description, t.level].join(" ");
      return domainOk && matchesQuery(hay, query) && (!state.toolsFavOnly || favoriteTools.has(t.name));
    });

    if (toolsCount) {
      toolsCount.textContent = `${list.length} outil${list.length > 1 ? "s" : ""} affiché${list.length > 1 ? "s" : ""} sur ${tools.length}.${query.trim() ? ` Recherche : « ${query.trim()} ».` : ""}`;
    }

    if (!list.length) {
      toolList.innerHTML = state.toolsFavOnly
        ? `<div class="panel empty-search"><h3>Aucun outil favori</h3><p class="muted">Clique sur « ☆ Favori » sur une fiche outil pour la retrouver ici.</p></div>`
        : `<div class="panel empty-search"><h3>Aucun outil trouvé</h3><p class="muted">Essaie un autre mot-clé ou change de domaine.</p></div>`;
      return;
    }

    toolList.innerHTML = list.map((t) => {
      const fav = favoriteTools.has(t.name);
      return `
      <article class="tool-card">
        <div class="tool-card-top">
          <span class="badge badge-domain">${escapeHtml(t.domain)}</span>
          <span class="badge badge-level">${escapeHtml(t.level)}</span>
          <button class="btn btn-ghost btn-small tool-fav-btn${fav ? " is-active" : ""}" type="button" data-tool-fav="${escapeHtml(t.name)}" aria-pressed="${fav ? "true" : "false"}" title="${fav ? "Retirer des favoris" : "Ajouter aux favoris"}">${fav ? "★ Favori" : "☆ Favori"}</button>
        </div>
        <h3 class="tool-name">${escapeHtml(t.name)}</h3>
        <p class="tool-category">${escapeHtml(t.category)}</p>
        <p class="tool-desc">${escapeHtml(t.description)}</p>
        ${t.url
          ? `<a class="tool-link" href="${escapeHtml(t.url)}" target="_blank" rel="noopener noreferrer">Ouvrir l'outil <span aria-hidden="true">↗</span></a>`
          : `<span class="tool-link tool-link-muted">Notion / méthode — pas d'outil dédié</span>`}
      </article>
    `;
    }).join("");
  }

  // ---------- Glossary ----------
  function renderGlossary() {
    if (!glossaryList) return;
    const terms = accessibleGlossary();
    const query = glossarySearch ? glossarySearch.value : "";
    const domain = glossaryDomainFilter ? glossaryDomainFilter.value : "all";
    const list = terms
      .filter((item) => {
        const domainOk = domain === "all" || item.domain === domain;
        return domainOk && matchesQuery([item.term, item.definition, item.domain].join(" "), query);
      })
      .slice()
      .sort((a, b) => a.term.localeCompare(b.term, "fr", { sensitivity: "base" }));

    if (glossaryCount) {
      glossaryCount.textContent = `${list.length} terme${list.length > 1 ? "s" : ""} affiché${list.length > 1 ? "s" : ""} sur ${terms.length}.${query.trim() ? ` Recherche : « ${query.trim()} ».` : ""}`;
    }

    if (!list.length) {
      glossaryList.innerHTML = `<div class="panel empty-search"><h3>Aucun terme trouvé</h3><p class="muted">Essaie un autre mot-clé ou change de domaine.</p></div>`;
      return;
    }

    glossaryList.innerHTML = list.map((item) => `
      <article class="glossary-card">
        <div class="glossary-card-top">
          <h3 class="glossary-term">${escapeHtml(item.term)}</h3>
          <span class="badge badge-domain">${escapeHtml(item.domain)}</span>
        </div>
        <p class="glossary-def">${escapeHtml(item.definition)}</p>
      </article>
    `).join("");
  }

  // ---------- Checklists cochables (sauvegardées localement) ----------
  function getChecklistState(checklistId) {
    const progress = state.currentUser ? getProgress(state.currentUser) : null;
    const saved = progress && progress.checklists && typeof progress.checklists === "object" ? progress.checklists : {};
    const arr = Array.isArray(saved[checklistId]) ? saved[checklistId] : [];
    const itemCount = (accessibleChecklists().find((c) => c.id === checklistId)?.items || []).length;
    return new Set(arr.map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n < itemCount));
  }

  function renderChecklists() {
    const grid = document.getElementById("checklistGrid");
    if (!grid) return;
    const checklists = accessibleChecklists();
    if (!checklists.length) {
      grid.innerHTML = `<div class="panel empty-search"><h3>Aucune checklist disponible</h3><p class="muted">Les checklists de ton grade apparaîtront ici.</p></div>`;
      return;
    }
    grid.innerHTML = checklists.map((cl) => {
      const items = Array.isArray(cl.items) ? cl.items : [];
      const checked = getChecklistState(cl.id);
      const desc = cl.intro || cl.description || "";
      return `
        <article class="panel checklist-card" data-checklist-id="${escapeHtml(cl.id)}">
          <div class="checklist-head">
            <div>
              <span class="badge badge-domain">${escapeHtml(cl.domain)}</span>
              <h3 class="checklist-title">${escapeHtml(cl.title)}</h3>
              ${desc ? `<p class="checklist-intro">${escapeHtml(desc)}</p>` : ""}
            </div>
            <div class="checklist-actions">
              <span class="checklist-progress" data-checklist-progress="${escapeHtml(cl.id)}">${checked.size}/${items.length}</span>
              <button class="btn btn-ghost btn-small checklist-print-btn" type="button" data-checklist-print="${escapeHtml(cl.id)}">Imprimer</button>
            </div>
          </div>
          <ul class="checklist-items">
            ${items.map((item, i) => `
              <li>
                <label class="checklist-item${checked.has(i) ? " is-checked" : ""}">
                  <input type="checkbox" data-checklist-item="${i}"${checked.has(i) ? " checked" : ""}>
                  <span>${escapeHtml(item)}</span>
                </label>
              </li>`).join("")}
          </ul>
        </article>`;
    }).join("");
  }

  function printChecklist(checklistId) {
    const cl = accessibleChecklists().find((c) => c.id === checklistId);
    if (!cl || !printReport) return;
    const items = Array.isArray(cl.items) ? cl.items : [];
    const checked = getChecklistState(cl.id);
    printReport.innerHTML = `
      <div class="print-report-inner">
        <header class="print-head">
          <div>
            <p class="print-kicker">IntelLearn · checklist ${escapeHtml(cl.domain)}</p>
            <h1>${escapeHtml(cl.title)}</h1>
            <p>${escapeHtml(cl.intro || cl.description || "")}</p>
          </div>
          <div class="print-score">
            <strong>${checked.size}/${items.length}</strong>
            <span>étapes cochées</span>
          </div>
        </header>
        <ul class="print-checklist">
          ${items.map((item, i) => `<li>${checked.has(i) ? "☑" : "☐"} ${escapeHtml(item)}</li>`).join("")}
        </ul>
        <footer class="print-foot">Document généré localement par IntelLearn. Aucune donnée n'a été envoyée à un serveur.</footer>
      </div>`;
    window.print();
  }

  // ---------- Explore tabs (search, cases, tools, glossary) ----------
  function bindExploreEvents() {
    if (courseFavToggle) {
      courseFavToggle.addEventListener("click", () => {
        state.courseFavOnly = !state.courseFavOnly;
        renderCourses();
      });
    }
    if (toolsFavToggle) {
      toolsFavToggle.addEventListener("click", () => {
        state.toolsFavOnly = !state.toolsFavOnly;
        renderTools();
      });
    }
    if (courseSearch) {
      courseSearch.addEventListener("input", () => {
        state.courseSearch = courseSearch.value;
        renderCourses();
      });
    }
    if (courseSearchClear) {
      courseSearchClear.addEventListener("click", () => {
        state.courseSearch = "";
        if (courseSearch) {
          courseSearch.value = "";
          courseSearch.focus();
        }
        renderCourses();
      });
    }

    if (courseLevelFilters) {
      courseLevelFilters.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-course-level]");
        if (!btn) return;
        state.courseLevel = btn.getAttribute("data-course-level") || "all";
        renderCourses();
        persistSettings();
      });
    }

    if (practiceFilters) {
      practiceFilters.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-practice-filter]");
        if (!btn) return;
        state.practiceFilter = btn.getAttribute("data-practice-filter") || "all";
        renderCaseStudies();
      });
    }

    if (caseList) {
      caseList.addEventListener("click", (e) => {
        const toggleBtn = e.target.closest("[data-case-toggle]");
        if (toggleBtn) {
          const id = toggleBtn.getAttribute("data-case-toggle");
          const detail = document.getElementById(`case-detail-${id}`);
          if (detail) {
            const isHidden = detail.classList.toggle("hidden");
            if (isHidden) state.openCaseIds.delete(id);
            else state.openCaseIds.add(id);
            toggleBtn.textContent = isHidden ? "Ouvrir la démarche" : "Refermer la démarche";
          }
          return;
        }

        const solutionBtn = e.target.closest("[data-case-solution]");
        if (solutionBtn) {
          const id = solutionBtn.getAttribute("data-case-solution");
          const solution = document.getElementById(`case-solution-${id}`);
          if (solution) {
            const isHidden = solution.classList.toggle("hidden");
            if (isHidden) state.shownSolutions.delete(id);
            else state.shownSolutions.add(id);
            solutionBtn.textContent = isHidden ? "Afficher la correction" : "Masquer la correction";
          }
          return;
        }

        const doneBtn = e.target.closest("[data-case-done]");
        if (doneBtn) {
          const id = doneBtn.getAttribute("data-case-done");
          if (!state.currentUser) return;
          const progress = getProgress(state.currentUser);
          setCaseCompleted(id, !isCaseCompleted(progress, id));
          return;
        }

        const trainBtn = e.target.closest("[data-case-train]");
        if (trainBtn) {
          const id = trainBtn.getAttribute("data-case-train");
          const item = (typeof CASE_STUDIES !== "undefined" ? CASE_STUDIES : []).find((c) => c.id === id);
          if (!item) return;
          if (!isDomainUnlocked(item.domain)) {
            showModulePaywall(item.domain);
            return;
          }
          domainSelect.value = item.domain;
          levelSelect.value = item.level;
          syncModuleActive();
          updateAvailableCount();
          persistSettings();
          switchTab("exercices");
          startSession();
        }
      });
    }

    const checklistGrid = document.getElementById("checklistGrid");
    if (checklistGrid) {
      checklistGrid.addEventListener("change", (e) => {
        const cb = e.target.closest("input[data-checklist-item]");
        if (!cb) return;
        const card = cb.closest("[data-checklist-id]");
        const id = card ? card.getAttribute("data-checklist-id") : "";
        if (!id) return;
        if (!state.currentUser) {
          cb.checked = false;
          return;
        }
        const progress = getProgress(state.currentUser);
        progress.checklists = progress.checklists && typeof progress.checklists === "object" ? progress.checklists : {};
        const next = new Set(getChecklistState(id));
        const index = Number(cb.getAttribute("data-checklist-item"));
        if (cb.checked) next.add(index);
        else next.delete(index);
        progress.checklists[id] = Array.from(next).sort((a, b) => a - b);
        saveProgress(state.currentUser, progress);
        cb.closest(".checklist-item")?.classList.toggle("is-checked", cb.checked);
        const total = card.querySelectorAll("input[data-checklist-item]").length;
        const countEl = card.querySelector("[data-checklist-progress]");
        if (countEl) countEl.textContent = `${next.size}/${total}`;
      });
      checklistGrid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-checklist-print]");
        if (btn) printChecklist(btn.getAttribute("data-checklist-print"));
      });
    }

    if (toolsSearch) toolsSearch.addEventListener("input", renderTools);
    if (toolsDomainFilter) toolsDomainFilter.addEventListener("change", renderTools);
    if (toolList) {
      toolList.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-tool-fav]");
        if (!btn || !state.currentUser) return;
        toggleToolFavorite(btn.getAttribute("data-tool-fav"));
        renderTools();
      });
    }
    if (glossarySearch) glossarySearch.addEventListener("input", renderGlossary);
    if (glossaryDomainFilter) glossaryDomainFilter.addEventListener("change", renderGlossary);

    if (reviewMistakesBtn) reviewMistakesBtn.addEventListener("click", startMistakeReview);
    if (reviewMistakesProgBtn) reviewMistakesProgBtn.addEventListener("click", startMistakeReview);
  }

  // ---------- Setup / bindings ----------
  function bindSetupEvents() {
    domainSelect.addEventListener("change", () => {
      const domain = domainSelect.value;
      if (domain !== "all" && !isDomainUnlocked(domain)) {
        domainSelect.value = "all";
        showModulePaywall(domain);
      }
      syncModuleActive();
      updateAvailableCount();
      persistSettings();
    });

    levelSelect.addEventListener("change", () => {
      updateAvailableCount();
      persistSettings();
    });

    document.querySelectorAll('input[name="mode"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        syncTimerControl();
        persistSettings();
      });
    });

    startBtn.addEventListener("click", () => {
      startSession();
    });

    shuffleBtn.addEventListener("click", () => {
      state.shuffle = !state.shuffle;
      syncShuffleButton();
      persistSettings();
      if (state.questions.length > 0 && !state.finished) {
        startSession();
      } else {
        updateAvailableCount();
        if (state.shuffle) {
          setupNote.textContent = "L'ordre sera mélangé au démarrage.";
          setupNote.classList.remove("error");
        }
      }
    });

    restartBtn.addEventListener("click", () => {
      resetResults();
      startSession();
    });

    moduleCards.forEach((card) => {
      card.addEventListener("click", () => {
        const domain = card.dataset.domain || "all";
        if (domain !== "all" && !isDomainUnlocked(domain)) {
          showModulePaywall(domain);
          return;
        }
        domainSelect.value = domain;
        syncModuleActive();
        updateAvailableCount();
        persistSettings();
        // small UX: scroll to setup controls on mobile
        document.querySelector(".setup-panel").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    courseModuleCards.forEach((card) => {
      card.addEventListener("click", () => {
        const domain = card.dataset.courseDomain || "all";
        if (domain !== "all" && !isDomainUnlocked(domain)) {
          showModulePaywall(domain);
          return;
        }
        state.courseDomain = domain;
        syncCourseModuleActive();
        renderCourses();
        persistSettings();
      });
    });

    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.tab;
        if (tab) switchTab(tab);
      });
    });

    document.querySelectorAll(".mobile-bottom-tab[data-nav-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.getAttribute("data-nav-tab");
        if (tab) switchTab(tab);
      });
    });

    headerNavButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.navTab;
        if (tab) {
          switchTab(tab);
          document.querySelector(".main-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    if (heroStartBtn) {
      heroStartBtn.addEventListener("click", () => {
        switchTab("exercices");
        document.querySelector(".setup-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    if (heroCoursesBtn) {
      heroCoursesBtn.addEventListener("click", () => {
        switchTab("cours");
        document.getElementById("tab-cours")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  function bindAuthEvents() {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      authError.textContent = "";

      const username = normalizeUsername(usernameInput.value);
      const password = passwordInput.value;

      if (!validUsername(username)) {
        authError.textContent = "Nom d'utilisateur invalide (2-24 caractères, lettres/chiffres/espace/._-).";
        return;
      }
      if (password.length < 4) {
        authError.textContent = "Mot de passe trop court (4 caractères minimum).";
        return;
      }

      const submitBtn = document.getElementById("loginSubmitBtn");
      if (submitBtn) submitBtn.disabled = true;
      try {
        const result = await loginOrCreate(username, password);
        if (!result.ok) {
          authError.textContent = result.message || "Connexion impossible.";
          return;
        }

        setCurrentUsername(username);
        showApp(username);
        showToast(getStoredLang() === "fr" ? `Ravi de vous revoir, ${username} !` : `Welcome back, ${username}!`, "success");
        // clear password field after login
        passwordInput.value = "";
      } catch (err) {
        authError.textContent = "Connexion impossible pour le moment. Réessaie.";
        console.error("IntelLearn — erreur de connexion locale:", err);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });

    logoutBtn.addEventListener("click", logout);
    const logoutBtnProfile = document.getElementById("logoutBtnProfile");
    if (logoutBtnProfile) logoutBtnProfile.addEventListener("click", logout);
    if (userProfileBtn) {
      userProfileBtn.addEventListener("click", () => {
        if (!state.currentUser) return;
        switchTab("profil");
        document.querySelector(".main-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    resetProgressBtn.addEventListener("click", resetCurrentUserProgress);
    if (exportProgressBtn) exportProgressBtn.addEventListener("click", exportProgress);
    if (importProgressBtn && importProgressInput) {
      importProgressBtn.addEventListener("click", () => {
        importProgressInput.value = "";
        importProgressInput.click();
      });
      importProgressInput.addEventListener("change", () => {
        const file = importProgressInput.files && importProgressInput.files[0];
        if (file) importProgressFile(file);
      });
    }

    brandHome.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }



  // ---------- Hint feature & Scripts rendering ----------
  function renderHintButton(q) {
    if (!q.hint) return "";
    return `<button type="button" class="btn btn-ghost btn-small" id="hintBtn" style="margin-top:10px;">💡 Afficher un indice</button><p id="hintText" class="hidden" style="margin-top:8px; color:var(--warn); font-size:0.9rem; font-style:italic;"></p>`;
  }

  function bindHintEvent(q) {
    const btn = document.getElementById("hintBtn");
    const txt = document.getElementById("hintText");
    if (btn && txt && q.hint) {
      btn.addEventListener("click", () => {
        txt.textContent = "Indice : " + q.hint;
        txt.classList.remove("hidden");
        btn.disabled = true;
      });
    }
  }

  function renderScriptsTab() {
    const container = document.getElementById("scriptsGrid");
    if (!container || typeof PREMIUM_RESOURCES === "undefined") return;
    if (!hasTierAtLeast("elite")) {
      const tier = tierById("elite");
      const price = tier ? tier.price : "9,90 €";
      container.innerHTML = `
        <div class="script-card script-locked">
          <span class="badge badge-domain">Grade Elite</span>
          <h3>Bibliothèque de scripts &amp; mémos</h3>
          <p>Les scripts d'automatisation OSINT et les mémos OPSEC (3 ressources à copier et télécharger) sont inclus dans le grade Elite (${escapeHtml(price)}).</p>
          <p class="field-hint">Démo locale : le déverrouillage se fait dans l'onglet Grades &amp; Soutien, sans paiement.</p>
          <button class="btn btn-primary btn-small" type="button" data-paywall-tier="elite" data-paywall-kicker="Bibliothèque Elite" data-paywall-title="Scripts &amp; mémos — inclus dans Elite" data-paywall-text="Les 3 scripts et mémos OSINT/OPSEC à copier et télécharger sont inclus dans le grade Elite.">Débloquer avec Elite</button>
        </div>`;
      return;
    }
    container.innerHTML = PREMIUM_RESOURCES.map((res, idx) => `
      <div class="script-card">
        <span class="badge badge-domain">${escapeHtml(res.category)}</span>
        <h3>${escapeHtml(res.title)}</h3>
        <p class="script-desc">${escapeHtml(res.description)}</p>
        <pre><code>${escapeHtml(res.code)}</code></pre>
        <div class="script-actions">
          <button type="button" class="btn btn-secondary btn-small copy-script-btn" data-idx="${idx}">Copier le code</button>
          <button type="button" class="btn btn-ghost btn-small download-script-btn" data-idx="${idx}">Télécharger</button>
        </div>
      </div>
    `).join("");

    container.querySelectorAll(".copy-script-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.getAttribute("data-idx"));
        const item = PREMIUM_RESOURCES[idx];
        if (!item) return;
        try {
          await navigator.clipboard.writeText(item.code);
          btn.textContent = "Copié ! ✓";
        } catch (err) {
          btn.textContent = "Copie impossible";
        }
        setTimeout(() => { btn.textContent = "Copier le code"; }, 2000);
      });
    });

    container.querySelectorAll(".download-script-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-idx"));
        const item = PREMIUM_RESOURCES[idx];
        if (!item) return;
        const slug = normalizeText(item.title || "script")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "")
          .slice(0, 50) || "script";
        const blob = new Blob([item.code], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${slug}.txt`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });
    });
  }

  function renderGeointImageVisual(q) {
    if (q.domain !== "GEOINT") return "";
    // Generate an SVG or stylized mini interactive imagery box simulating satellite/street view analysis
    return `
      <div class="geoint-visual-box" style="margin: 14px 0; padding: 16px; border-radius: 12px; border: 1px solid var(--border); background: linear-gradient(135deg, #0d1622 0%, #121d2a 100%); display: grid; gap: 10px; text-align: center;">
        <div style="font-family: var(--font-mono); font-size: 0.76rem; color: var(--accent); letter-spacing: 0.08em; text-transform: uppercase;">📸 Extrait Visuel / Imagerie GEOINT Analyste</div>
        <div style="padding: 24px 12px; border: 1px dashed rgba(255,255,255,0.2); border-radius: 8px; background: rgba(0,0,0,0.3); font-size: 0.9rem; color: #e2e8f0; line-height: 1.5;">
          📍 <em>[Analyse de scène : Coordonnées estimées / Repères visuels en cours de recoupement]</em><br>
          <strong style="color: #93c5fd;">Indice :</strong> Examinez la position des ombres, l'infrastructure et la signalisation.
        </div>
      </div>
    `;
  }


  // ---------- Boutique / Grades ----------
  let currentShopOrderMessage = "";
  let currentShopOrderId = "";

  function shopTranslation() {
    const lang = getStoredLang();
    return (typeof TRANSLATIONS !== "undefined" && TRANSLATIONS[lang]) ? TRANSLATIONS[lang] : {};
  }

  // Les arguments de vente sont traduits : { fr: [...], en: [...] }.
  function shopLoc(value) {
    if (!value) return [];
    if (typeof value === "string") return [value];
    const lang = getStoredLang();
    const picked = value[lang] || value.fr || value.en;
    return Array.isArray(picked) ? picked : [picked];
  }

  function tierRank(id) {
    const order = typeof SHOP_TIER_ORDER !== "undefined" ? SHOP_TIER_ORDER : [];
    const idx = order.indexOf(id);
    return idx === -1 ? 0 : idx;
  }

  function getCurrentTier() {
    if (!state.currentUser) return "free";
    const progress = getProgress(state.currentUser);
    return typeof progress.tier === "string" ? progress.tier : "free";
  }

  function tierById(id) {
    if (id === "free") return typeof SHOP_FREE !== "undefined" ? SHOP_FREE : null;
    return (typeof SHOP_TIERS !== "undefined" ? SHOP_TIERS : []).find((tier) => tier.id === id) || null;
  }

  function modulesUnlockedByTier(tierId) {
    const targetRank = tierRank(tierId);
    const modules = [];
    (typeof SHOP_TIERS !== "undefined" ? SHOP_TIERS : []).forEach((tier) => {
      if (tierRank(tier.id) <= targetRank && Array.isArray(tier.modules)) {
        tier.modules.forEach((mod) => { if (!modules.includes(mod)) modules.push(mod); });
      }
    });
    return modules;
  }

  // Une promotion n'est affichée que si une date de fin valide est fournie.
  function isPromoActive(config) {
    const raw = config && config.promoEnds;
    if (!raw) return false;
    const end = new Date(raw);
    return !Number.isNaN(end.getTime()) && end.getTime() > Date.now();
  }

  function renderShopBadgeChip(tier) {
    if (!tier || tier.id === "free") return "";
    return `<span class="tier-chip" style="--tier-color:${tier.color};--tier-bg:${tier.bg};">${escapeHtml(tier.name)}</span>`;
  }

  function renderShopTab() {
    const container = document.getElementById("shopGrid");
    if (!container || typeof SHOP_TIERS === "undefined") return;

    const t = shopTranslation();
    const config = typeof SHOP_CONFIG !== "undefined" ? SHOP_CONFIG : {};
    const currentTier = getCurrentTier();
    const currentRank = tierRank(currentTier);
    const promoActive = isPromoActive(config);

    const demoNote = document.getElementById("shopDemoNote");
    if (demoNote) demoNote.textContent = t.shopDemoNote || config.note || "";
    const billingNote = document.getElementById("shopBillingNote");
    if (billingNote) billingNote.textContent = `${t.shopBilling || config.billing || ""} · ${t.shopGuarantee || config.guarantee || ""}`;
    const supportNote = document.getElementById("shopSupportNote");
    if (supportNote) supportNote.textContent = t.shopSupportNote || config.supportNote || "";

    // Carte « Gratuit » : donne un point de comparaison au visiteur.
    const free = typeof SHOP_FREE !== "undefined" ? SHOP_FREE : null;
    const freeCard = free ? `
      <div class="shop-tier-card shop-tier-card--free">
        <div class="shop-tier-head">
          <span class="shop-tier-kicker">${escapeHtml(t.shopFreeTitle || "Ce que tout le monde a déjà")}</span>
          <h3 class="shop-tier-name">${escapeHtml(free.name)}</h3>
        </div>
        <div class="shop-tier-price">
          <span class="shop-tier-price-value">${escapeHtml(free.price)}</span>
          <span class="shop-tier-price-note">${escapeHtml(t.shopIncluded || "Déjà inclus")}</span>
        </div>
        <ul class="shop-tier-list">
          ${shopLoc(free.features).map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
        </ul>
        <span class="shop-tier-action shop-tier-action--muted">${escapeHtml(currentTier === "free" ? (t.shopCurrent || "Ton grade actuel") : (t.shopSmokeFree || "Contenu gratuit"))}</span>
      </div>
    ` : "";

    const cards = SHOP_TIERS.map((tier) => {
      const rank = tierRank(tier.id);
      const isCurrent = tier.id === currentTier;
      const isDowngrade = rank < currentRank;
      const tag = tier.tag ? `<span class="shop-tier-tag">${escapeHtml(tier.tag)}</span>` : "";
      const modules = modulesUnlockedByTier(tier.id);
      const modulesHtml = modules.length
        ? `<div class="shop-tier-modules">
            <span class="shop-tier-modules-label">${escapeHtml(t.shopModulesIncluded || "Modules inclus")}</span>
            ${modules.map((m) => `<span class="shop-module-chip">${escapeHtml(m === "SOCIAL" ? (t.social || "SOCIAL") : m)}</span>`).join("")}
          </div>`
        : "";
      const features = shopLoc(tier.features);
      const roadmap = shopLoc(tier.roadmap);
      // Ce que le grade ajoute par rapport au précédent.
      const gained = rank > 0 ? features.slice(1) : features;
      const price = isPromoActive(config) && tier.oldPrice
        ? `<span class="shop-tier-price-value">${escapeHtml(tier.price)}</span><span class="shop-tier-price-old">${escapeHtml(tier.oldPrice)}</span>`
        : `<span class="shop-tier-price-value">${escapeHtml(tier.price)}</span>`;
      const label = isCurrent
        ? (t.shopCurrent || "Ton grade actuel")
        : isDowngrade
          ? (t.shopContinue || "Choisir ce grade")
          : (t.shopUpgrade || "Passer à ce grade");

      return `
        <article class="shop-tier-card${isCurrent ? " is-current" : ""}" style="--tier-color:${tier.color};--tier-bg:${tier.bg};">
          ${tag}
          <div class="shop-tier-head">
            <span class="shop-tier-kicker">${escapeHtml(tier.name)}</span>
            ${isCurrent ? `<span class="shop-tier-current">${escapeHtml(t.shopCurrent || "Ton grade actuel")}</span>` : ""}
          </div>
          <div class="shop-tier-price">
            ${price}
            <span class="shop-tier-price-note">${escapeHtml(t.shopPriceNote || "Prix TTC, paiement unique")}</span>
          </div>
          ${modulesHtml}
          <ul class="shop-tier-list">
            ${gained.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
          </ul>
          ${roadmap.length ? `
            <div class="shop-upcoming">
              <span class="shop-upcoming-title">${escapeHtml(t.shopRoadmap || "Sur la roadmap")}</span>
              <ul>${roadmap.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
            </div>
          ` : ""}
          <button type="button" class="btn btn-primary btn-full buy-tier-btn" data-tier="${tier.id}" ${isCurrent ? "disabled" : ""} style="--tier-color:${tier.color};">${escapeHtml(label)}</button>
        </article>
      `;
    }).join("");

    container.innerHTML = freeCard + cards;

    container.querySelectorAll(".buy-tier-btn:not([disabled])").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tier = SHOP_TIERS.find((item) => item.id === btn.getAttribute("data-tier"));
        if (tier) openShopOrder(tier);
      });
    });

    renderShopFaq();
    syncShopBadges();
  }

  function renderShopFaq() {
    const holder = document.getElementById("shopFaq");
    if (!holder || typeof SHOP_FAQ === "undefined") return;
    const lang = getStoredLang();
    const t = shopTranslation();
    holder.innerHTML = `
      <h3 class="shop-faq-title">${escapeHtml(t.shopFaq || "Questions fréquentes")}</h3>
      ${SHOP_FAQ.map((item) => {
        const q = item.q && (item.q[lang] || item.q.fr) || "";
        const a = item.a && (item.a[lang] || item.a.fr) || "";
        return `<details class="shop-faq-item"><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`;
      }).join("")}
    `;
  }

  // Le grade courant se voit dans l'en-tête, sans surcharger le pseudo.
  function syncShopBadges() {
    const tier = tierById(getCurrentTier());
    if (userBadge) {
      const chip = userBadge.parentElement && userBadge.parentElement.querySelector(".user-tier-chip");
      const html = tier && tier.id !== "free" ? `<span class="user-tier-chip" style="--tier-color:${tier.color};">${escapeHtml(tier.name)}</span>` : "";
      if (chip) chip.remove();
      if (html) userBadge.insertAdjacentHTML("afterend", html);
    }
    document.querySelectorAll("[data-current-tier]").forEach((el) => {
      el.textContent = tier ? tier.name : "Gratuit";
    });
  }

  function openShopOrder(tier) {
    const modal = document.getElementById("shopOrderModal");
    if (!modal) return;
    const t = shopTranslation();
    const config = typeof SHOP_CONFIG !== "undefined" ? SHOP_CONFIG : {};
    const features = shopLoc(tier.features);
    const featuresText = features.length ? `\nAvantages :\n- ${features.join("\n- ")}` : "";
    const from = tierById(getCurrentTier());
    const fromName = from ? from.name : "Gratuit";

    currentShopOrderId = `IL-${String(tier.id).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
    currentShopOrderMessage = `Bonjour, je souhaite passer du grade [${fromName}] au grade [${tier.name}] (${tier.price}) sur IntelLearn.${featuresText}\nIdentifiant de commande : ${currentShopOrderId}\nNom d'utilisateur : ${state.currentUser || "(à préciser)"}`;

    const title = document.getElementById("shopOrderTitle");
    const price = document.getElementById("shopOrderPrice");
    const mods = document.getElementById("shopOrderModules");
    const note = document.getElementById("shopOrderNote");
    const orderId = document.getElementById("shopOrderId");
    if (title) title.textContent = `Grade ${tier.name}`;
    if (price) price.textContent = isPromoActive(config) && tier.oldPrice ? `${tier.price} (au lieu de ${tier.oldPrice})` : tier.price;
    if (mods) {
      const unlockedModules = modulesUnlockedByTier(tier.id);
      mods.textContent = `${t.shopOrderModules || "Modules"} : ${unlockedModules.join(", ") || "—"} · ${t.shopOrderFrom || "Depuis"} ${fromName}`;
      mods.classList.remove("hidden");
    }
    if (orderId) orderId.textContent = `${t.shopOrderId || "Identifiant de commande"} : ${currentShopOrderId}`;
    if (note) note.textContent = t.shopOrderNote || config.note || "";
    if (document.getElementById("shopOrderKicker")) document.getElementById("shopOrderKicker").textContent = config.orderLabel || "Commande";
    if (document.getElementById("shopOrderCopy")) document.getElementById("shopOrderCopy").textContent = t.shopOrderCopy || "Copier le message de commande";

    const checkout = config.checkoutUrl && typeof config.checkoutUrl === "object" ? config.checkoutUrl[tier.id] : "";
    const link = document.getElementById("shopOrderLink");
    if (link) {
      const url = checkout || config.orderUrl;
      if (url) {
        link.href = url;
        link.textContent = `${config.orderLabel || "Commander"} ↗`;
        link.classList.remove("hidden");
      } else {
        link.removeAttribute("href");
        link.classList.add("hidden");
      }
    }

    const discord = document.getElementById("shopOrderDiscord");
    if (discord) {
      if (config.discordUrl) {
        discord.href = config.discordUrl;
        discord.classList.remove("hidden");
      } else {
        discord.removeAttribute("href");
        discord.classList.add("hidden");
      }
    }

    // En mode démo, on autorise une activation locale explicite pour tester les badges.
    const activateBtn = document.getElementById("shopOrderActivate");
    if (activateBtn) {
      if (config.demoMode) {
        activateBtn.setAttribute("data-tier", tier.id);
        activateBtn.textContent = `Activer ${tier.name} (démo locale)`;
        activateBtn.classList.remove("hidden");
      } else {
        activateBtn.removeAttribute("data-tier");
        activateBtn.classList.add("hidden");
      }
    }

    openOverlayGeneric(modal, "button[data-close-shop-order]");
  }

  function closeShopOrder() {
    closeOverlayGeneric(document.getElementById("shopOrderModal"));
  }

  async function copyShopOrder() {
    const note = document.getElementById("shopOrderNote");
    const copyBtn = document.getElementById("shopOrderCopy");
    const t = shopTranslation();
    const done = (message, ok = true) => {
      if (note) note.textContent = message;
      if (copyBtn) {
        copyBtn.textContent = ok ? "✓" : (t.shopOrderCopy || "Copier le message de commande");
        setTimeout(() => { copyBtn.textContent = t.shopOrderCopy || "Copier le message de commande"; }, 1800);
      }
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(currentShopOrderMessage);
        done("Message copié dans le presse-papiers.");
      } else {
        const area = document.createElement("textarea");
        area.value = currentShopOrderMessage;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand("copy");
        area.remove();
        done(ok ? "Message copié dans le presse-papiers." : "Copie impossible : sélectionne le texte manuellement.", ok);
      }
    } catch (err) {
      done("Copie impossible : sélectionne le texte manuellement.", false);
    }
  }

  function setUserTier(id) {
    if (!state.currentUser) return;
    if (typeof SHOP_TIER_ORDER !== "undefined" && !SHOP_TIER_ORDER.includes(id)) return;
    const progress = getProgress(state.currentUser);
    progress.tier = id;
    progress.tierSince = id === "free" ? null : new Date().toISOString();
    saveProgress(state.currentUser, progress);
    refreshAccessUI();
    renderShopTab();
  }

  function bindShopOrderEvents() {
    const modal = document.getElementById("shopOrderModal");
    if (!modal) return;
    modal.querySelectorAll("[data-close-shop-order]").forEach((el) => {
      el.addEventListener("click", closeShopOrder);
    });
    const copyBtn = document.getElementById("shopOrderCopy");
    if (copyBtn) copyBtn.addEventListener("click", copyShopOrder);
    // Activation locale manuelle : la confiance est explicite, pas implicite.
    const activateBtn = document.getElementById("shopOrderActivate");
    if (activateBtn) {
      activateBtn.addEventListener("click", () => {
        const tierId = activateBtn.getAttribute("data-tier");
        if (!tierId) return;
        setUserTier(tierId);
        closeShopOrder();
      });
    }
  }


  function bindPaywallEvents() {
    const modal = document.getElementById("paywallModal");
    if (!modal) return;
    modal.querySelectorAll("[data-close-paywall]").forEach((el) => {
      el.addEventListener("click", () => closeOverlayGeneric(modal));
    });
    const shopBtn = document.getElementById("paywallShopBtn");
    if (shopBtn) {
      shopBtn.addEventListener("click", () => {
        closeOverlayGeneric(modal);
        switchTab("boutique");
        document.querySelector(".main-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    document.addEventListener("click", (e) => {
      if (!e.target || typeof e.target.closest !== "function") return;
      const trigger = e.target.closest("[data-paywall-tier]");
      if (!trigger || trigger.id === "paywallShopBtn") return;
      const tier = trigger.getAttribute("data-paywall-tier");
      if (!tier) return;
      showPaywall(tier, {
        kicker: trigger.getAttribute("data-paywall-kicker") || "Fonctionnalité premium",
        title: trigger.getAttribute("data-paywall-title") || undefined,
        text: trigger.getAttribute("data-paywall-text") || undefined
      });
    });
  }

  let globalSearchIndex = null;
  let placementSession = null;

  function buildGlobalSearchIndex() {
    if (globalSearchIndex) return globalSearchIndex;
    const index = [];
    const courses = accessibleCourses();
    courses.forEach((course) => {
      (course.lessons || []).forEach((lesson, i) => {
        index.push({
          type: "Leçon",
          title: lesson.title || "",
          meta: `${course.domain || ""} · ${lesson.level || ""}`,
          text: `${lesson.title || ""} ${course.domain || ""} ${lesson.objective || ""}`,
          action: () => { switchTab("cours"); openLesson(course.domain, i); }
        });
      });
    });
    accessibleQuestions().forEach((q) => {
      index.push({
        type: "Question",
        title: q.question || "",
        meta: `${q.domain || ""} · ${q.level || ""}`,
        text: `${q.question || ""} ${q.domain || ""} ${q.lesson || ""}`,
        action: () => {
          switchTab("exercices");
          const domainSelect = document.getElementById("domainSelect");
          const levelSelect = document.getElementById("levelSelect");
          if (domainSelect) domainSelect.value = q.domain || "all";
          if (levelSelect) levelSelect.value = q.level || "all";
          updateAvailableCount();
        }
      });
    });
    accessibleCases().forEach((c) => {
      index.push({
        type: "Cas pratique",
        title: c.title || "",
        meta: `${c.domain || ""} · ${c.level || ""}`,
        text: `${c.title || ""} ${c.brief || ""} ${c.goal || ""}`,
        action: () => {
          switchTab("pratique");
          const btn = document.querySelector(`[data-case-toggle="${c.id}"]`);
          if (btn) {
            btn.click();
            btn.closest(".case-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
      });
    });
    (typeof TOOLS !== "undefined" ? TOOLS : []).forEach((tool) => {
      index.push({
        type: "Outil",
        title: tool.name || "",
        meta: tool.domain || "",
        text: `${tool.name || ""} ${tool.description || ""} ${tool.domain || ""}`,
        action: () => {
          switchTab("outils");
          const input = document.getElementById("toolsSearch");
          if (input) {
            input.value = tool.name || "";
            input.dispatchEvent(new Event("input", { bubbles: true }));
          }
        }
      });
    });
    accessibleGlossary().forEach((item) => {
      index.push({
        type: "Lexique",
        title: item.term || "",
        meta: item.domain || "",
        text: `${item.term || ""} ${item.definition || ""}`,
        action: () => {
          switchTab("lexique");
          const input = document.getElementById("glossarySearch");
          if (input) {
            input.value = item.term || "";
            input.dispatchEvent(new Event("input", { bubbles: true }));
          }
        }
      });
    });
    if (hasTierAtLeast("elite") && typeof PREMIUM_RESOURCES !== "undefined") {
      PREMIUM_RESOURCES.forEach((res) => {
        index.push({
          type: "Script / mémo",
          title: res.title || "",
          meta: res.category || "",
          text: `${res.title || ""} ${res.description || ""} ${res.category || ""}`,
          action: () => switchTab("scripts")
        });
      });
    }
    globalSearchIndex = index;
    return index;
  }

  function runGlobalSearch(query) {
    const results = document.getElementById("globalSearchResults");
    if (!results) return;
    const q = normalizeText(query).trim();
    if (q.length < 2) {
      results.innerHTML = '<p class="field-hint">Tape au moins 2 caractères pour lancer la recherche.</p>';
      return;
    }
    const matches = buildGlobalSearchIndex()
      .filter((item) => matchesQuery(item.text, q))
      .slice(0, 12);
    if (!matches.length) {
      results.innerHTML = '<p class="field-hint">Aucun résultat pour cette recherche.</p>';
      return;
    }
    results.innerHTML = matches.map((item, i) => `
      <button type="button" class="global-search-result" data-search-index="${i}">
        <span class="result-type">${escapeHtml(item.type)}</span>
        <strong>${escapeHtml(item.title)}</strong>
        <small>${escapeHtml(item.meta)}</small>
      </button>
    `).join("");
    results.querySelectorAll("[data-search-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = matches[Number(btn.getAttribute("data-search-index"))];
        closeOverlayGeneric(document.getElementById("globalSearchModal"));
        if (item && typeof item.action === "function") item.action();
      });
    });
  }

  function openGlobalSearch() {
    const modal = document.getElementById("globalSearchModal");
    if (!modal) return;
    openOverlayGeneric(modal, "#globalSearchInput");
    const input = document.getElementById("globalSearchInput");
    if (input) {
      input.value = "";
      runGlobalSearch("");
      input.focus({ preventScroll: true });
    }
  }

  function placementQuestions() {
    const all = accessibleQuestions();
    const domains = accessibleDomains();
    const picked = [];
    domains.forEach((d) => {
      const pool = all.filter((q) => q.domain === d);
      const q = pool.find((item) => item.level === "Débutant") || pool[0];
      if (q) picked.push(q);
    });
    all.forEach((q) => { if (picked.length < 6 && !picked.includes(q)) picked.push(q); });
    return picked.slice(0, 6);
  }

  function openPlacement() {
    placementSession = { questions: placementQuestions(), index: 0, answers: [] };
    const modal = document.getElementById("placementModal");
    if (!modal) return;
    openOverlayGeneric(modal, "#placementBody button");
    renderPlacementStep();
  }

  function renderPlacementStep() {
    const body = document.getElementById("placementBody");
    if (!body || !placementSession) return;
    const s = placementSession;
    if (s.index >= s.questions.length) {
      finishPlacement();
      return;
    }
    const q = s.questions[s.index];
    body.innerHTML = `
      <p class="field-hint">Question ${s.index + 1}/${s.questions.length} · ${escapeHtml(q.domain || "")} · ${escapeHtml(q.level || "")}</p>
      <h3>${escapeHtml(q.question || "")}</h3>
      <div class="placement-choices">
        ${(q.choices || []).map((choice, i) => `<button type="button" class="btn btn-ghost btn-full placement-choice" data-choice="${i}">${escapeHtml(choice)}</button>`).join("")}
      </div>`;
    body.querySelectorAll("[data-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        s.answers.push({ question: q, selected: Number(btn.getAttribute("data-choice")) });
        s.index += 1;
        renderPlacementStep();
      });
    });
  }

  function finishPlacement() {
    const body = document.getElementById("placementBody");
    if (!body || !placementSession) return;
    const s = placementSession;
    const correct = s.answers.filter((a) => a.selected === a.question.answer).length;
    const score = pct(correct, s.answers.length);
    const byDomain = {};
    s.answers.forEach((a) => {
      const d = a.question.domain || "OSINT";
      const bucket = byDomain[d] || (byDomain[d] = { ok: 0, total: 0 });
      bucket.total += 1;
      if (a.selected === a.question.answer) bucket.ok += 1;
    });
    let recommendedDomain = Object.keys(byDomain)[0] || "all";
    Object.keys(byDomain).forEach((d) => {
      if (byDomain[d].ok / byDomain[d].total < byDomain[recommendedDomain].ok / byDomain[recommendedDomain].total) {
        recommendedDomain = d;
      }
    });
    const recommendedLevel = score >= 80 ? "Expert" : score >= 60 ? "Avancé" : score >= 35 ? "Intermédiaire" : "Débutant";

    if (state.currentUser) {
      const progress = getProgress(state.currentUser);
      progress.placement = {
        at: new Date().toISOString(),
        correct,
        total: s.answers.length,
        recommendedDomain,
        recommendedLevel
      };
      saveProgress(state.currentUser, progress);
    }

    body.innerHTML = `
      <p class="field-hint">Résultat : ${correct}/${s.answers.length} bonnes réponses (${score} %).</p>
      <h3>Point de départ suggéré</h3>
      <p>Domaine à travailler en priorité : <strong>${escapeHtml(recommendedDomain)}</strong><br>Niveau recommandé : <strong>${escapeHtml(recommendedLevel)}</strong></p>
      <div class="overlay-actions">
        <button type="button" class="btn btn-primary btn-small" id="placementApply">Appliquer ces filtres</button>
        <button type="button" class="btn btn-ghost btn-small" id="placementRestart">Recommencer</button>
      </div>`;
    const applyBtn = document.getElementById("placementApply");
    if (applyBtn) {
      applyBtn.addEventListener("click", () => {
        const domainSelect = document.getElementById("domainSelect");
        const levelSelect = document.getElementById("levelSelect");
        if (domainSelect) domainSelect.value = recommendedDomain;
        if (levelSelect) levelSelect.value = recommendedLevel;
        closeOverlayGeneric(document.getElementById("placementModal"));
        updateAvailableCount();
        switchTab("exercices");
      });
    }
    const restartBtn = document.getElementById("placementRestart");
    if (restartBtn) restartBtn.addEventListener("click", openPlacement);
  }

  function openReport() {
    const modal = document.getElementById("reportModal");
    if (!modal) return;
    if (lessonReader && !lessonReader.classList.contains("hidden")) closeLessonReader(false);
    const text = document.getElementById("reportText");
    if (text) {
      text.value = [
        "IntelLearn — rapport d'erreur",
        `Date : ${new Date().toISOString()}`,
        `Navigateur : ${navigator.userAgent}`,
        `Utilisateur : ${state.currentUser || "anonyme"}`,
        `Onglet actif : ${state.activeTab}`,
        currentLessonRef ? `Leçon : ${currentLessonRef.domain} / ${currentLessonRef.title}` : "",
        "",
        "Décris le problème rencontré :"
      ].filter(Boolean).join("\n");
    }
    const msg = document.getElementById("reportMessage");
    if (msg) msg.textContent = "";
    openOverlayGeneric(modal, "#reportText");
  }

  function bindUtilityOverlays() {
    const searchBtn = document.getElementById("globalSearchBtn");
    if (searchBtn) searchBtn.addEventListener("click", openGlobalSearch);
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && String(e.key || "").toLowerCase() === "k") {
        e.preventDefault();
        openGlobalSearch();
      }
    });
    const searchInput = document.getElementById("globalSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", () => runGlobalSearch(searchInput.value));
      searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const first = document.querySelector("#globalSearchResults [data-search-index]");
          if (first) first.click();
        }
      });
    }
    document.querySelectorAll("[data-close-global-search]").forEach((el) => {
      el.addEventListener("click", () => closeOverlayGeneric(document.getElementById("globalSearchModal")));
    });

    const placementBtn = document.getElementById("placementBtn");
    if (placementBtn) placementBtn.addEventListener("click", openPlacement);
    document.querySelectorAll("[data-close-placement]").forEach((el) => {
      el.addEventListener("click", () => closeOverlayGeneric(document.getElementById("placementModal")));
    });

    const reportBtn = document.getElementById("lessonReaderReportBtn");
    if (reportBtn) reportBtn.addEventListener("click", openReport);
    document.querySelectorAll("[data-close-report]").forEach((el) => {
      el.addEventListener("click", () => closeOverlayGeneric(document.getElementById("reportModal")));
    });
    const reportText = document.getElementById("reportText");
    const reportCopy = document.getElementById("reportCopyBtn");
    if (reportCopy && reportText) {
      reportCopy.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(reportText.value);
          const msg = document.getElementById("reportMessage");
          if (msg) msg.textContent = "Rapport copié dans le presse-papiers.";
        } catch (err) {
          reportText.select();
          const msg = document.getElementById("reportMessage");
          if (msg) msg.textContent = "Copie impossible : le rapport est sélectionné, copie-le manuellement.";
        }
      });
    }
    const reportDownload = document.getElementById("reportDownloadBtn");
    if (reportDownload && reportText) {
      reportDownload.addEventListener("click", () => {
        const blob = new Blob([reportText.value], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `intellearn-rapport-${new Date().toISOString().slice(0, 10)}.txt`;
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    const methodLink = document.getElementById("footerMethodLink");
    if (methodLink) {
      methodLink.addEventListener("click", () => {
        openOverlayGeneric(document.getElementById("methodModal"), "#methodModal button");
      });
    }
    document.querySelectorAll("[data-close-method]").forEach((el) => {
      el.addEventListener("click", () => closeOverlayGeneric(document.getElementById("methodModal")));
    });
  }

  // ---------- Progression : badges, activité, objectif, révisions ----------
  function todayActivityCount(progress) {
    return Number((progress && progress.activity && progress.activity[dateKey()]) || 0);
  }

  function renderProgressExtras(progressArg) {
    const progress = progressArg || (state.currentUser ? getProgress(state.currentUser) : null);
    if (!progress) return;

    const badges = computeAllBadges(progress);
    const earned = badges.filter((b) => b.earned);
    const streak = computeStreakDays(progress);
    const streakEl = document.getElementById("progressStreakSummary");
    if (streakEl) streakEl.textContent = `Série : ${streak} jour${streak > 1 ? "s" : ""}`;
    const badgesSummary = document.getElementById("badgesSummary");
    if (badgesSummary) {
      badgesSummary.textContent = `${earned.length} / ${badges.length} écusson${badges.length > 1 ? "s" : ""} débloqué${earned.length > 1 ? "s" : ""}. ${earned.length ? "Continue : chaque domaine complété en débloque d'autres." : "Lis une première leçon pour débloquer ton premier écusson."}`;
    }
    const badgesGrid = document.getElementById("progressBadges");
    if (badgesGrid) {
      badgesGrid.innerHTML = badges.map((b) => `
        <span class="badge-item ${b.earned ? "earned" : "locked"}" title="${escapeHtml(b.label)}">
          <span class="badge-icon" aria-hidden="true">${b.earned ? "✓" : "🔒"}</span>
          <span>${escapeHtml(b.label)}</span>
        </span>`).join("");
    }

    const goal = [5, 10, 20, 50].includes(Number(progress.dailyGoal)) ? Number(progress.dailyGoal) : 10;
    const today = todayActivityCount(progress);
    const goalPct = Math.min(100, Math.round((today / goal) * 100));
    if (dailyGoalSelect) dailyGoalSelect.value = String(goal);
    const goalText = document.getElementById("dailyGoalText");
    if (goalText) goalText.textContent = `${today} / ${goal} action${goal > 1 ? "s" : ""}${today >= goal ? " · objectif atteint 🎉" : ""}`;
    const goalFill = document.getElementById("dailyGoalFill");
    if (goalFill) goalFill.style.width = `${goalPct}%`;
    const goalBar = document.getElementById("dailyGoalBar");
    if (goalBar) goalBar.setAttribute("aria-valuenow", String(goalPct));

    const activityBox = document.getElementById("activityBox");
    const eliteUnlocked = hasTierAtLeast("elite");
    if (activityBox && !eliteUnlocked) {
      activityBox.innerHTML = `
        <div class="extras-head">
          <div>
            <p class="panel-kicker">Statistiques avancées</p>
            <h3>Calendrier d'activité — Elite</h3>
          </div>
          <span class="badge badge-domain">🔒 Elite</span>
        </div>
        <p class="extras-text">Le calendrier d'activité sur 12 semaines est inclus dans le grade Elite.</p>
        <button class="btn btn-secondary btn-small" type="button" data-paywall-tier="elite" data-paywall-kicker="Statistiques avancées" data-paywall-title="Calendrier d'activité — inclus dans Elite" data-paywall-text="Le calendrier d'activité sur 12 semaines est inclus dans le grade Elite.">Débloquer avec Elite</button>`;
    } else if (activityBox && eliteUnlocked && !document.getElementById("activityCalendar")) {
      activityBox.innerHTML = `
        <div class="extras-head">
          <div>
            <p class="panel-kicker">Activité</p>
            <h3>12 dernières semaines</h3>
          </div>
          <span class="activity-legend" aria-hidden="true">
            <span class="activity-cell lvl0"></span><span class="activity-cell lvl1"></span><span class="activity-cell lvl2"></span><span class="activity-cell lvl3"></span><span class="activity-cell lvl4"></span>
          </span>
        </div>
        <div class="activity-calendar" id="activityCalendar" role="img" aria-label="Calendrier d'activité des 12 dernières semaines"></div>
        <p class="extras-text" id="activitySummary"></p>`;
    }

    if (hasTierAtLeast("elite")) {
    const activity = progress.activity || {};
    const cells = [];
    let activeDays = 0;
    let totalActions = 0;
    const cursor = new Date();
    for (let i = 83; i >= 0; i--) {
      const d = new Date(cursor);
      d.setDate(d.getDate() - i);
      const key = dateKey(d);
      const count = Number(activity[key] || 0);
      if (count > 0) { activeDays += 1; totalActions += count; }
      const lvl = count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 9 ? 3 : 4;
      cells.push(`<span class="activity-cell lvl${lvl}" title="${key} · ${count} action${count > 1 ? "s" : ""}"></span>`);
    }
    const calendar = document.getElementById("activityCalendar");
    if (calendar) calendar.innerHTML = cells.join("");
    const activitySummary = document.getElementById("activitySummary");
    if (activitySummary) activitySummary.textContent = `${totalActions} action${totalActions > 1 ? "s" : ""} sur ${activeDays} jour${activeDays > 1 ? "s" : ""} actif${activeDays > 1 ? "s" : ""} (12 dernières semaines).`;

    }

    const due = getDueReviewQuestions(progress);
    if (startSpacedBtn) startSpacedBtn.disabled = due.length === 0;
    const spacedSummary = document.getElementById("spacedSummary");
    if (spacedSummary) {
      const next = getNextReviewDate(progress);
      if (due.length) spacedSummary.textContent = `${due.length} question${due.length > 1 ? "s" : ""} à réviser aujourd'hui. Session courte en mode entraînement.`;
      else if (next) spacedSummary.textContent = `Rien à réviser aujourd'hui. Prochaine échéance : ${next}.`;
      else spacedSummary.textContent = "Réponds à des questions pour programmer tes révisions espacées (J+1, J+3, J+7, J+14).";
    }

    updateDailyReviewUI(progress);
    renderPaths(progress);
  }

  function updateDailyReviewUI(progressArg) {
    const progress = progressArg || (state.currentUser ? getProgress(state.currentUser) : null);
    if (dailyReviewBtn) dailyReviewBtn.classList.toggle("hidden", !state.currentUser);
    if (dailyReviewCount) {
      const due = progress ? getDueReviewQuestions(progress).length : 0;
      dailyReviewCount.textContent = String(due);
      dailyReviewCount.classList.toggle("hidden", due === 0);
    }
  }

  function startDailyReview() {
    if (!state.currentUser) return;
    const progress = getProgress(state.currentUser);
    let questions = getDueReviewQuestions(progress);
    let label = "Révision du jour · répétition espacée";
    if (!questions.length) {
      questions = getMistakeQuestions(progress);
      label = "Révision du jour · erreurs";
    }
    const available = accessibleQuestions();
    if (!questions.length) {
      questions = available.filter((q) => !progress.bestByQuestionId[String(q.id)]);
      label = "Révision du jour · découverte";
    }
    if (!questions.length) {
      questions = available.slice();
      label = "Révision du jour · entraînement";
    }
    if (!questions.length) return;
    setSelectedMode("training");
    syncTimerControl();
    switchTab("exercices");
    startSession({ questions: questions.slice(0, 5), mode: "training", label, preserveSettings: true });
  }

  // ---------- Parcours guidés ----------
  function pathStepsFor(path) {
    const course = accessibleCourses().find((c) => c.domain === path.domain);
    const lessons = ((course && course.lessons) || [])
      .slice()
      .sort((a, b) => levelRank(a.level) - levelRank(b.level))
      .slice(0, path.lessons || 4);
    const steps = lessons.map((l) => ({
      kind: "lesson",
      key: lessonKey(path.domain, l.title),
      title: l.title,
      domain: path.domain,
      level: l.level
    }));
    const cases = accessibleCases()
      .filter((c) => c.domain === path.domain)
      .slice(0, path.cases || 2);
    cases.forEach((c) => steps.push({
      kind: "case",
      key: c.id,
      title: c.title,
      domain: c.domain,
      caseId: c.id
    }));
    const qs = accessibleQuestions()
      .filter((q) => q.domain === path.domain)
      .slice(0, path.quiz || 15);
    if (qs.length) {
      steps.push({
        kind: "quiz",
        key: `quiz:${path.id}`,
        title: `QCM ${path.domain} · ${qs.length} questions`,
        domain: path.domain,
        questionIds: qs.map((q) => q.id)
      });
    }
    return steps;
  }

  function isPathStepDone(step, progress) {
    if (!progress) return false;
    if (step.kind === "lesson") return isLessonRead(progress, step.domain, step.title);
    if (step.kind === "case") return isCaseCompleted(progress, step.caseId);
    if (step.kind === "quiz") {
      return (step.questionIds || []).every((id) => {
        const entry = progress.bestByQuestionId[String(id)];
        return entry && entry.correct;
      });
    }
    return false;
  }

  function renderPaths(progressArg) {
    if (!pathsList) return;
    const progress = progressArg || (state.currentUser ? getProgress(state.currentUser) : null);
    const visiblePaths = LEARNING_PATHS.filter((path) => isDomainUnlocked(path.domain));
    if (!visiblePaths.length) {
      pathsList.innerHTML = `<div class="panel empty-search"><h3>Aucun parcours disponible</h3><p class="muted">Les parcours guidés de ton grade apparaîtront ici.</p></div>`;
      return;
    }
    pathsList.innerHTML = visiblePaths.map((path) => {
      const steps = pathStepsFor(path);
      const done = steps.filter((step) => isPathStepDone(step, progress)).length;
      const pctDone = steps.length ? Math.round((done / steps.length) * 100) : 0;
      return `
        <article class="path-card">
          <div class="path-head">
            <div>
              <p class="panel-kicker">${escapeHtml(path.domain)}</p>
              <h3><span aria-hidden="true">${path.icon || "◆"}</span> ${escapeHtml(path.name)}</h3>
              <p class="path-desc">${escapeHtml(path.description)}</p>
            </div>
            <span class="path-progress-label">${done}/${steps.length} étapes</span>
          </div>
          <div class="path-bar" role="progressbar" aria-label="Progression du parcours ${escapeHtml(path.name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pctDone}">
            <div class="path-fill" style="width:${pctDone}%"></div>
          </div>
          <ol class="path-steps">
            ${steps.map((step, index) => {
              const stepDone = isPathStepDone(step, progress);
              const kindLabel = step.kind === "lesson" ? "Leçon" : step.kind === "case" ? "Cas pratique" : "QCM";
              return `<li class="path-step ${stepDone ? "done" : ""}">
                <button class="path-step-btn" type="button" data-path-id="${escapeHtml(path.id)}" data-step-index="${index}">
                  <span class="path-step-kind">${kindLabel}</span>
                  <span class="path-step-title">${escapeHtml(step.title)}</span>
                  <span class="path-step-state" aria-hidden="true">${stepDone ? "✓" : "→"}</span>
                </button>
              </li>`;
            }).join("")}
          </ol>
        </article>`;
    }).join("");
  }

  function openPathStep(pathId, index) {
    const path = LEARNING_PATHS.find((p) => p.id === pathId);
    if (!path) return;
    if (!isDomainUnlocked(path.domain)) {
      showModulePaywall(path.domain);
      return;
    }
    const step = pathStepsFor(path)[index];
    if (!step) return;
    if (step.kind === "lesson") {
      const course = accessibleCourses().find((c) => c.domain === step.domain);
      const lessonIndex = course ? (course.lessons || []).findIndex((l) => l.title === step.title) : -1;
      if (lessonIndex >= 0) openLesson(step.domain, lessonIndex);
      return;
    }
    if (step.kind === "case") {
      state.practiceFilter = "all";
      switchTab("pratique");
      renderCaseStudies();
      const card = document.querySelector(`[data-case-card="${step.caseId}"]`);
      if (card) {
        const toggle = card.querySelector("[data-case-toggle]");
        if (toggle && !state.openCaseIds.has(step.caseId)) toggle.click();
        card.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }
    if (step.kind === "quiz") {
      const questions = (step.questionIds || [])
        .map((id) => accessibleQuestions().find((q) => String(q.id) === String(id)))
        .filter(Boolean);
      if (!questions.length) return;
      setSelectedMode("training");
      syncTimerControl();
      switchTab("exercices");
      startSession({ questions, mode: "training", label: `Parcours ${path.name}`, preserveSettings: true });
    }
  }

  // ---------- Journal des nouveautés ----------
  function renderChangelog() {
    const body = document.getElementById("changelogBody");
    if (!body) return;
    body.innerHTML = CHANGELOG.map((entry) => `
      <article class="changelog-entry">
        <div class="changelog-head">
          <h3>${escapeHtml(entry.title)}</h3>
          <span class="changelog-version">v${escapeHtml(entry.version)} · ${escapeHtml(entry.date)}</span>
        </div>
        <ul class="changelog-list">${entry.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </article>`).join("");
  }

  function getSeenChangelogVersion() {
    try { return localStorage.getItem(CHANGELOG_SEEN_KEY) || ""; } catch (e) { return ""; }
  }

  function updateChangelogDot() {
    if (!changelogDot) return;
    const latest = CHANGELOG[0] ? CHANGELOG[0].version : "";
    changelogDot.classList.toggle("hidden", !latest || getSeenChangelogVersion() === latest);
  }

  function openChangelog() {
    renderChangelog();
    const latest = CHANGELOG[0] ? CHANGELOG[0].version : "";
    try { if (latest) localStorage.setItem(CHANGELOG_SEEN_KEY, latest); } catch (e) { /* stockage indisponible */ }
    updateChangelogDot();
    openOverlayGeneric(document.getElementById("changelogModal"), "[data-close-changelog]");
  }

  // ---------- Export PDF (impression) ----------
  function progressSnapshot(progress) {
    const courses = accessibleCourses();
    const totalLessons = courses.reduce((n, c) => n + (c.lessons || []).length, 0);
    const lessonsRead = getReadLessonCount(progress, "all");
    const caseStats = getCaseCounts(progress, "all");
    const questions = accessibleQuestions();
    const totalQuestions = questions.length;
    const mastered = questions.filter((q) => progress.bestByQuestionId[String(q.id)] && progress.bestByQuestionId[String(q.id)].correct).length;
    const attempted = questions.filter((q) => progress.bestByQuestionId[String(q.id)]).length;
    const accuracy = progress.totalAnswered ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100) : 0;
    const prepScore = Math.round(
      pct(lessonsRead, totalLessons) * 0.25 +
      pct(caseStats.done, caseStats.total) * 0.20 +
      pct(mastered, totalQuestions) * 0.55
    );
    return { totalLessons, lessonsRead, caseStats, totalQuestions, mastered, attempted, accuracy, prepScore };
  }

  function exportProgressPdf() {
    if (!state.currentUser || !printReport) return;
    const progress = getProgress(state.currentUser);
    const snap = progressSnapshot(progress);
    const badges = computeAllBadges(progress).filter((b) => b.earned);
    const domains = accessibleDomains();
    const domainRows = domains.map((domain) => {
      const s = computeDomainStats(domain);
      const c = getCaseCounts(progress, domain);
      return `<tr><td>${domain}</td><td>${s.mastered} / ${s.total}</td><td>${getReadLessonCount(progress, domain)}</td><td>${c.done} / ${c.total}</td></tr>`;
    }).join("");
    printReport.innerHTML = `
      <div class="print-report-inner">
        <header class="print-head">
          <div>
            <p class="print-kicker">IntelLearn · rapport de progression</p>
            <h1>@${escapeHtml(state.currentUser)}</h1>
            <p>Généré le ${new Date().toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" })}</p>
          </div>
          <div class="print-score">
            <strong>${snap.prepScore}%</strong>
            <span>préparation globale</span>
          </div>
        </header>
        <section class="print-grid">
          <div><strong>${snap.lessonsRead} / ${snap.totalLessons}</strong><span>leçons lues</span></div>
          <div><strong>${snap.caseStats.done} / ${snap.caseStats.total}</strong><span>cas résolus</span></div>
          <div><strong>${snap.mastered} / ${snap.totalQuestions}</strong><span>questions maîtrisées</span></div>
          <div><strong>${snap.accuracy}%</strong><span>précision (${progress.totalAnswered} réponses)</span></div>
          <div><strong>${progress.sessions}</strong><span>sessions terminées</span></div>
          <div><strong>${computeStreakDays(progress)}</strong><span>jours de série</span></div>
        </section>
        <section>
          <h2>Détail par domaine</h2>
          <table class="print-table">
            <thead><tr><th>Domaine</th><th>Questions maîtrisées</th><th>Leçons lues</th><th>Cas résolus</th></tr></thead>
            <tbody>${domainRows}</tbody>
          </table>
        </section>
        <section>
          <h2>Badges débloqués (${badges.length})</h2>
          <p>${badges.length ? badges.map((b) => escapeHtml(b.label)).join(" · ") : "Aucun badge pour le moment."}</p>
        </section>
        <footer class="print-foot">Document généré localement par IntelLearn. Aucune donnée n'a été envoyée à un serveur.</footer>
      </div>`;
    window.print();
  }

  // ---------- Carte de progression partageable (PNG) ----------
  function downloadShareCard() {
    if (!state.currentUser) return;
    const progress = getProgress(state.currentUser);
    const snap = progressSnapshot(progress);
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const bg = ctx.createLinearGradient(0, 0, 1200, 630);
    bg.addColorStop(0, "#0b0b12");
    bg.addColorStop(0.55, "#151024");
    bg.addColorStop(1, "#1d0f1a");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1200, 630);

    ctx.fillStyle = "rgba(155,49,142,0.28)";
    ctx.beginPath();
    ctx.arc(1030, 90, 220, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,117,24,0.18)";
    ctx.beginPath();
    ctx.arc(140, 560, 190, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#9B318E";
    ctx.fillRect(0, 0, 1200, 8);

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 30px system-ui, -apple-system, Segoe UI, sans-serif";
    ctx.fillText("IntelLearn", 60, 76);
    ctx.fillStyle = "#a9a9bd";
    ctx.font = "500 18px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText("CARTE DE PROGRESSION", 60, 106);

    ctx.fillStyle = "#ffffff";
    ctx.font = "800 52px system-ui, -apple-system, Segoe UI, sans-serif";
    ctx.fillText(`@${state.currentUser}`.slice(0, 28), 60, 188);

    ctx.fillStyle = "#FFD700";
    ctx.font = "800 112px system-ui, -apple-system, Segoe UI, sans-serif";
    ctx.fillText(`${snap.prepScore}%`, 60, 318);
    ctx.fillStyle = "#d8d8e6";
    ctx.font = "600 22px system-ui, -apple-system, Segoe UI, sans-serif";
    ctx.fillText("préparation globale", 62, 350);

    const stats = [
      [`${snap.lessonsRead}/${snap.totalLessons}`, "leçons lues"],
      [`${snap.caseStats.done}/${snap.caseStats.total}`, "cas résolus"],
      [`${snap.mastered}/${snap.totalQuestions}`, "questions maîtrisées"],
      [`${computeStreakDays(progress)} j`, "série d'activité"]
    ];
    stats.forEach(([value, label], i) => {
      const x = 60 + i * 270;
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 34px system-ui, -apple-system, Segoe UI, sans-serif";
      ctx.fillText(value, x, 438);
      ctx.fillStyle = "#a9a9bd";
      ctx.font = "500 17px system-ui, -apple-system, Segoe UI, sans-serif";
      ctx.fillText(label, x, 466);
    });

    const domains = accessibleDomains();
    const slot = Math.max(120, 1080 / Math.max(domains.length, 1));
    const barWidth = Math.min(176, Math.round(slot - 28));
    domains.forEach((domain, i) => {
      const s = computeDomainStats(domain);
      const value = s.total ? Math.round((s.mastered / s.total) * 100) : 0;
      const x = Math.round(60 + i * slot);
      const y = 530;
      ctx.fillStyle = "#2a2a3a";
      ctx.fillRect(x, y, barWidth, 10);
      ctx.fillStyle = "#9B318E";
      ctx.fillRect(x, y, Math.round(barWidth * (value / 100)), 10);
      ctx.fillStyle = "#d8d8e6";
      ctx.font = "600 15px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillText(`${domain} ${value}%`, x, y + 34);
    });

    const link = document.createElement("a");
    link.download = `intellearn-carte-${state.currentUser}-${dateKey()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  // ---------- Dossiers d'enquête chiffrés (local) ----------
  function getDossiers(progress) {
    return progress && progress.dossiers && typeof progress.dossiers === "object" && !Array.isArray(progress.dossiers)
      ? progress.dossiers
      : {};
  }

  function setDossierMessage(text, tone) {
    const el = document.getElementById("dossierMessage");
    if (!el) return;
    el.textContent = text || "";
    el.classList.toggle("error", tone === "error");
    el.classList.toggle("success", tone === "success");
  }

  function renderDossierList() {
    const list = document.getElementById("dossierList");
    if (!list) return;
    const progress = state.currentUser ? getProgress(state.currentUser) : null;
    const dossiers = progress ? getDossiers(progress) : {};
    const ids = Object.keys(dossiers).sort((a, b) => String(dossiers[b].updatedAt || "").localeCompare(String(dossiers[a].updatedAt || "")));
    if (!ids.length) {
      list.innerHTML = `<p class="dossier-empty">Aucun dossier pour l'instant. Crée le premier ci-dessous.</p>`;
      return;
    }
    list.innerHTML = ids.map((id) => {
      const d = dossiers[id] || {};
      return `<button class="dossier-item ${state.activeDossierId === id ? "active" : ""}" type="button" data-dossier-open="${escapeHtml(id)}">
        <span class="dossier-item-title">${escapeHtml(d.title || "Sans titre")}</span>
        <span class="dossier-item-meta">${escapeHtml(String(d.updatedAt || "").slice(0, 10))}</span>
      </button>`;
    }).join("");
  }

  function resetDossierForm() {
    state.activeDossierId = null;
    ["dossierTitleInput", "dossierPasswordInput", "dossierBodyInput"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });
    setDossierMessage("Nouveau dossier : saisis un titre, un mot de passe et le contenu, puis « Chiffrer et enregistrer ».", "");
    renderDossierList();
  }

  function openDossierModal() {
    if (!state.currentUser) return;
    if (!hasTierAtLeast("criminal")) {
      showPaywall("criminal", {
        kicker: "Fonctionnalité Criminal",
        title: "Dossiers chiffrés — inclus dans Criminal",
        text: "Les dossiers d'enquête privés chiffrés (PBKDF2 + AES-GCM, mot de passe local) sont inclus dans le grade Criminal et les grades supérieurs."
      });
      return;
    }
    const exportBtn = document.getElementById("dossierExportBtn");
    if (exportBtn) exportBtn.textContent = hasTierAtLeast("elite") ? "Exporter .md" : "Exporter .md 🔒 Elite";
    renderDossierList();
    if (!state.activeDossierId) resetDossierForm();
    openOverlayGeneric(document.getElementById("dossierModal"), "#dossierTitleInput");
  }

  function selectDossier(id) {
    if (!hasTierAtLeast("criminal")) return;
    const progress = state.currentUser ? getProgress(state.currentUser) : null;
    const entry = progress ? getDossiers(progress)[id] : null;
    if (!entry) return;
    state.activeDossierId = id;
    const title = document.getElementById("dossierTitleInput");
    const body = document.getElementById("dossierBodyInput");
    const password = document.getElementById("dossierPasswordInput");
    if (title) title.value = entry.title || "";
    if (body) body.value = "";
    if (password) password.value = "";
    setDossierMessage("Dossier verrouillé. Saisis son mot de passe puis clique sur « Déverrouiller ».", "");
    renderDossierList();
    if (password) password.focus();
  }

  async function deriveDossierKey(password, saltHex) {
    if (!canUseStrongHash()) throw new Error("crypto");
    const enc = new TextEncoder();
    const baseKey = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: hexToBytes(saltHex), iterations: 150000, hash: "SHA-256" },
      baseKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async function encryptDossierBody(body, key) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(body));
    return { iv: bytesToHex(iv), cipher: bytesToHex(cipher) };
  }

  async function decryptDossierBody(entry, key) {
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: hexToBytes(entry.iv) },
      key,
      hexToBytes(entry.cipher)
    );
    return new TextDecoder().decode(plain);
  }

  async function unlockDossier() {
    if (!state.currentUser) return;
    if (!hasTierAtLeast("criminal")) { setDossierMessage("Les dossiers chiffrés sont réservés au grade Criminal.", "error"); return; }
    const id = state.activeDossierId;
    if (!id) { setDossierMessage("Sélectionne d'abord un dossier dans la liste.", "error"); return; }
    const passwordEl = document.getElementById("dossierPasswordInput");
    const bodyEl = document.getElementById("dossierBodyInput");
    const password = passwordEl ? passwordEl.value : "";
    if (!password) { setDossierMessage("Saisis le mot de passe du dossier.", "error"); return; }
    const progress = getProgress(state.currentUser);
    const entry = getDossiers(progress)[id];
    if (!entry) { setDossierMessage("Dossier introuvable.", "error"); return; }
    try {
      const key = await deriveDossierKey(password, entry.salt);
      const text = await decryptDossierBody(entry, key);
      state.dossierKeys[id] = key;
      if (bodyEl) bodyEl.value = text;
      setDossierMessage("Dossier déverrouillé pour cette session. Tu peux le modifier puis l'enregistrer.", "success");
    } catch (err) {
      setDossierMessage("Mot de passe incorrect ou dossier corrompu.", "error");
    }
  }

  async function saveDossier() {
    if (!state.currentUser) return;
    if (!hasTierAtLeast("criminal")) { setDossierMessage("Les dossiers chiffrés sont réservés au grade Criminal.", "error"); return; }
    const titleEl = document.getElementById("dossierTitleInput");
    const passwordEl = document.getElementById("dossierPasswordInput");
    const bodyEl = document.getElementById("dossierBodyInput");
    const title = titleEl ? titleEl.value.trim() : "";
    const body = bodyEl ? bodyEl.value : "";
    const password = passwordEl ? passwordEl.value : "";
    if (!title) { setDossierMessage("Donne un titre au dossier.", "error"); return; }
    if (!body.trim()) { setDossierMessage("Le contenu est vide.", "error"); return; }
    if (!canUseStrongHash()) { setDossierMessage("Chiffrement indisponible : ouvre le site en HTTPS ou sur localhost.", "error"); return; }

    const progress = getProgress(state.currentUser);
    const dossiers = getDossiers(progress);
    const id = state.activeDossierId || `d-${Date.now().toString(36)}`;
    const existing = dossiers[id];
    let key = state.dossierKeys[id];
    let salt = existing ? existing.salt : "";
    try {
      if (!key) {
        if (!password) { setDossierMessage("Saisis un mot de passe pour chiffrer ce dossier.", "error"); return; }
        salt = bytesToHex(crypto.getRandomValues(new Uint8Array(16)));
        key = await deriveDossierKey(password, salt);
      }
      const encrypted = await encryptDossierBody(body, key);
      dossiers[id] = {
        id,
        title,
        salt,
        iv: encrypted.iv,
        cipher: encrypted.cipher,
        createdAt: existing ? existing.createdAt : new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      progress.dossiers = dossiers;
      state.dossierKeys[id] = key;
      state.activeDossierId = id;
      saveProgress(state.currentUser, progress);
      if (passwordEl) passwordEl.value = "";
      renderDossierList();
      setDossierMessage("Dossier chiffré et enregistré localement.", "success");
    } catch (err) {
      setDossierMessage("Chiffrement impossible dans ce navigateur.", "error");
    }
  }

  function exportDossierMarkdown() {
    if (!state.currentUser) return;
    if (!hasTierAtLeast("elite")) {
      setDossierMessage("L'export Markdown est réservé au grade Elite. Les dossiers chiffrés restent disponibles avec Criminal.", "error");
      return;
    }
    const id = state.activeDossierId;
    if (!id) { setDossierMessage("Sélectionne d'abord un dossier dans la liste.", "error"); return; }
    const progress = getProgress(state.currentUser);
    const entry = getDossiers(progress)[id];
    if (!entry) { setDossierMessage("Dossier introuvable.", "error"); return; }
    const bodyEl = document.getElementById("dossierBodyInput");
    const body = bodyEl ? bodyEl.value : "";
    if (!state.dossierKeys[id] || !body.trim()) {
      setDossierMessage("Déverrouille le dossier avant de l'exporter en Markdown.", "error");
      return;
    }
    const md = `# ${entry.title || "Dossier"}\n\n_Exporté depuis IntelLearn le ${new Date().toLocaleString("fr-FR")}_\n\n${body}\n`;
    const slug = String(entry.title || "dossier")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 50) || "dossier";
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDossierMessage("Dossier exporté en Markdown.", "success");
  }

  function deleteDossier() {
    if (!hasTierAtLeast("criminal")) return;
    if (!state.currentUser || !state.activeDossierId) {
      setDossierMessage("Sélectionne un dossier à supprimer.", "error");
      return;
    }
    const id = state.activeDossierId;
    const progress = getProgress(state.currentUser);
    const dossiers = getDossiers(progress);
    if (!dossiers[id]) return;
    if (!window.confirm(`Supprimer définitivement le dossier « ${dossiers[id].title || "Sans titre"} » ?`)) return;
    delete dossiers[id];
    delete state.dossierKeys[id];
    progress.dossiers = dossiers;
    saveProgress(state.currentUser, progress);
    resetDossierForm();
    setDossierMessage("Dossier supprimé.", "success");
  }

  function bindPremiumEvents() {
    if (dailyReviewBtn) dailyReviewBtn.addEventListener("click", startDailyReview);
    if (changelogBtn) changelogBtn.addEventListener("click", openChangelog);
    const footerChangelog = document.getElementById("footerChangelogLink");
    if (footerChangelog) footerChangelog.addEventListener("click", openChangelog);
    document.querySelectorAll("[data-close-changelog]").forEach((el) => {
      el.addEventListener("click", () => closeOverlayGeneric(document.getElementById("changelogModal")));
    });

    if (heroPathsBtn) {
      heroPathsBtn.addEventListener("click", () => {
        switchTab("cours");
        const panel = document.getElementById("pathsPanel");
        if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    if (pathsList) {
      pathsList.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-path-id]");
        if (!btn) return;
        openPathStep(btn.getAttribute("data-path-id"), Number(btn.getAttribute("data-step-index")));
      });
    }

    if (exportPdfBtn) exportPdfBtn.addEventListener("click", exportProgressPdf);
    if (startSpacedBtn) startSpacedBtn.addEventListener("click", startSpacedReview);
    const shareBtn = document.getElementById("profileShareCardBtn");
    if (shareBtn) shareBtn.addEventListener("click", downloadShareCard);

    if (dailyGoalSelect) {
      dailyGoalSelect.addEventListener("change", () => {
        if (!state.currentUser) return;
        const progress = getProgress(state.currentUser);
        progress.dailyGoal = [5, 10, 20, 50].includes(Number(dailyGoalSelect.value)) ? Number(dailyGoalSelect.value) : 10;
        saveProgress(state.currentUser, progress);
        renderProgressExtras(progress);
      });
    }

    if (dossierBtn) dossierBtn.addEventListener("click", openDossierModal);
    document.querySelectorAll("[data-close-dossier]").forEach((el) => {
      el.addEventListener("click", () => closeOverlayGeneric(document.getElementById("dossierModal")));
    });
    const dossierNew = document.getElementById("dossierNewBtn");
    if (dossierNew) dossierNew.addEventListener("click", resetDossierForm);
    const dossierUnlock = document.getElementById("dossierUnlockBtn");
    if (dossierUnlock) dossierUnlock.addEventListener("click", unlockDossier);
    const dossierSave = document.getElementById("dossierSaveBtn");
    if (dossierSave) dossierSave.addEventListener("click", saveDossier);
    const dossierExport = document.getElementById("dossierExportBtn");
    if (dossierExport) {
      dossierExport.addEventListener("click", () => {
        if (!hasTierAtLeast("elite")) {
          closeOverlayGeneric(document.getElementById("dossierModal"));
          showPaywall("elite", {
            kicker: "Fonctionnalité Elite",
            title: "Export Markdown — inclus dans Elite",
            text: "L'export Markdown des dossiers d'enquête déverrouillés est inclus dans le grade Elite. Les dossiers chiffrés restent disponibles avec Criminal."
          });
          return;
        }
        exportDossierMarkdown();
      });
    }
    const dossierDelete = document.getElementById("dossierDeleteBtn");
    if (dossierDelete) dossierDelete.addEventListener("click", deleteDossier);
    const dossierListEl = document.getElementById("dossierList");
    if (dossierListEl) {
      dossierListEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-dossier-open]");
        if (btn) selectDossier(btn.getAttribute("data-dossier-open"));
      });
    }
  }

  function init() {
    bindAuthEvents();
    bindSetupEvents();
    bindExploreEvents();
    bindLessonReaderEvents();
    bindShopOrderEvents();
    bindPaywallEvents();
    bindUtilityOverlays();
    bindPremiumEvents();
    enforceAccessibleFilters();
    syncDomainAccessUI();
    updateHeroStats();
    updateCategoryCounts();
    updateCourseCounts();
    syncShuffleButton();
    syncModuleActive();
    syncCourseModuleActive();
    syncTimerControl();
    updateAvailableCount();
    renderCourses();
    renderCaseStudies();
    renderTools();
    renderGlossary();
    renderChecklists();
    renderEmpty();
    renderScriptsTab();
    renderShopTab();
    renderPaths();
    updateChangelogDot();
    updateDailyReviewUI();

    const savedUser = getCurrentUsername();
    if (savedUser) {
      const users = getUsers();
      if (users[savedUser]) {
        showApp(savedUser);
        return;
      }
      setCurrentUsername(null);
    }
    showAuth("");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
