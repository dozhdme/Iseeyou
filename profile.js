// updated: 2026-12-18
/**
 * IntelLearn — profils publics, annuaire & pages publiques
 * ----------------------------------------------------------------------------
 * - Aucune dépendance : appels REST directs à Supabase (projet + clé anon).
 * - Les profils publics sont lisibles via #/u/<identifiant> et #/profils.
 * - L'écriture passe uniquement par les fonctions SQL `upsert_public_profile`
 *   et `delete_public_profile` (voir supabase/schema.sql), protégées par un
 *   code secret stocké dans ce navigateur.
 * - Tant que Supabase n'est pas configuré, le site reste 100 % local.
 */
(() => {
  "use strict";

  // ---------- Constantes ----------
  const SESSION_KEY = "intel-learn-current-user";
  const PROGRESS_PREFIX = "intel-learn-progress:";
  const PROFILE_PREFIX = "intel-learn-profile:";
  const CONFIG_OVERRIDE_KEY = "intel-learn-supabase-config";
  const SYNC_DEBOUNCE_MS = 1200;
  const MAX_LINKS = 3;
  const MAX_AVATAR_CHARS = 380000;
  const MAX_BANNER_CHARS = 850000;
  const PUBLIC_SELECT = "username,display_name,bio,avatar_url,banner_url,links,show_progress,progress,created_at,updated_at";
  const DOMAINS = ["OSINT", "GEOINT", "OPSEC", "SOCMINT", "SOCIAL"];
  const PREP_LABELS = ["Niveau opérationnel", "Niveau confirmé", "En progression", "Début du parcours"];
  const TIER_ORDER = ["free", "vip", "criminal", "elite"];
  const TIER_LABELS = { vip: "VIP", criminal: "Criminal", elite: "Elite" };
  const FRAME_OPTIONS = [
    { id: "violet", label: "Violet", tier: "vip" },
    { id: "crimson", label: "Crimson", tier: "criminal" },
    { id: "elite", label: "Elite", tier: "elite" }
  ];
  const VALID_FRAMES = ["none"].concat(FRAME_OPTIONS.map((f) => f.id));

  const state = {
    username: null,
    profile: null,
    editorLinks: [],
    syncTimer: null,
    routeToken: 0,
    route: null,
    directory: [],
    directoryLoaded: false,
    directoryLoading: false,
    directoryError: null,
    communitySearch: "",
    publicDirectory: [],
    publicDirectoryQuery: "",
    baseTitle: ""
  };

  const els = {};

  // ---------- Utilitaires ----------
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function setMsg(el, text, tone) {
    if (!el) return;
    el.textContent = text || "";
    el.classList.toggle("is-error", tone === "error");
    el.classList.toggle("is-success", tone === "success");
  }

  function setBusy(btn, busy, busyLabel) {
    if (!btn) return;
    if (busy) {
      if (!btn.dataset.originalLabel) btn.dataset.originalLabel = btn.textContent;
      btn.disabled = true;
      if (busyLabel) btn.textContent = busyLabel;
    } else {
      btn.disabled = false;
      if (busyLabel) btn.textContent = busyLabel;
    }
  }

  function clampPct(n) {
    const v = Math.round(Number(n) || 0);
    return Math.min(100, Math.max(0, v));
  }

  function numOrZero(v) {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  }

  function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    try {
      return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", year: "numeric" }).format(d);
    } catch (e) {
      return d.toISOString().slice(0, 10);
    }
  }

  function plural(count, singular, pluralForm) {
    return count > 1 ? (pluralForm || singular + "s") : singular;
  }

  // ---------- URL / slug / images ----------
  function validSlug(s) {
    return /^[a-z0-9][a-z0-9._-]{1,23}$/.test(String(s || ""));
  }

  function slugify(name) {
    let s = normalizeText(name)
      .replace(/[^a-z0-9._-]+/g, "-")
      .replace(/^[^a-z0-9]+/, "")
      .replace(/-+/g, "-")
      .replace(/-+$/, "")
      .slice(0, 24);
    if (s.length < 2) s = ("analyste" + Math.floor(100 + Math.random() * 900)).slice(0, 24);
    return s;
  }

  function normalizeUrl(raw) {
    let v = String(raw || "").trim();
    if (!v) return "";
    if (!/^[a-z][a-z0-9+.-]*:/i.test(v)) v = "https://" + v;
    try {
      const u = new URL(v);
      if (u.protocol !== "http:" && u.protocol !== "https:") return "";
      return u.href;
    } catch (e) {
      return "";
    }
  }

  function isSafeUrl(u) {
    if (typeof u !== "string" || !u) return false;
    try {
      const parsed = new URL(u);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch (e) {
      return false;
    }
  }

  function isSafeImageSrc(src) {
    if (typeof src !== "string" || !src) return false;
    if (/^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=\s]+$/i.test(src)) return true;
    return isSafeUrl(src);
  }

  function publicUrlFor(slug) {
    return location.href.split("#")[0] + "#/u/" + encodeURIComponent(slug);
  }

  function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("not_image"));
      reader.readAsDataURL(file);
    });
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("not_image"));
      img.src = src;
    });
  }

  function processImageFile(file, opts) {
    if (!file) return Promise.reject(new Error("not_image"));
    if (!/^image\//i.test(file.type || "")) return Promise.reject(new Error("not_image"));
    if (file.size > 8 * 1024 * 1024) return Promise.reject(new Error("too_big_file"));
    return readFileAsDataURL(file).then(loadImage).then((img) => {
      const sw = img.naturalWidth || img.width || 0;
      const sh = img.naturalHeight || img.height || 0;
      if (!sw || !sh) throw new Error("not_image");
      let cropW = sw;
      let cropH = Math.round(sw / opts.aspect);
      if (cropH > sh) {
        cropH = sh;
        cropW = Math.round(sh * opts.aspect);
      }
      if (cropW > sw) {
        cropW = sw;
        cropH = Math.round(sw / opts.aspect);
      }
      const sx = Math.max(0, Math.round((sw - cropW) / 2));
      const sy = Math.max(0, Math.round((sh - cropH) / 2));
      let outW = Math.min(opts.maxWidth, cropW);
      let outH = Math.max(1, Math.round(outW / opts.aspect));
      if (outH > opts.maxHeight) {
        outH = opts.maxHeight;
        outW = Math.round(outH * opts.aspect);
      }
      const render = (w, h, quality) => {
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#0b0c10";
        ctx.fillRect(0, 0, w, h);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, sx, sy, cropW, cropH, 0, 0, w, h);
        return canvas.toDataURL("image/jpeg", quality);
      };
      const qualities = [opts.quality, 0.72, 0.6, 0.48, 0.36, 0.28];
      let result = "";
      for (const q of qualities) {
        result = render(outW, outH, q);
        if (result.length <= opts.maxChars) return result;
      }
      for (const scale of [0.75, 0.55, 0.4]) {
        const w = Math.max(64, Math.round(outW * scale));
        const h = Math.max(1, Math.round(w / opts.aspect));
        result = render(w, h, 0.6);
        if (result.length <= opts.maxChars) return result;
      }
      throw new Error("image_too_large");
    });
  }

  function imageErrorMessage(err) {
    const code = err && err.message;
    if (code === "not_image") return "Fichier non reconnu comme une image (JPG, PNG, WebP ou GIF).";
    if (code === "too_big_file") return "Image trop lourde : 8 Mo maximum.";
    if (code === "image_too_large") return "Impossible d'optimiser cette image : essaie une image plus simple ou plus petite.";
    return "Impossible de lire cette image. Réessaie avec un autre fichier.";
  }

  // ---------- Profil local ----------
  function generateToken() {
    try {
      const arr = new Uint8Array(32);
      crypto.getRandomValues(arr);
      let s = "";
      arr.forEach((b) => { s += String.fromCharCode(b); });
      return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    } catch (e) {
      let s = "";
      for (let i = 0; i < 64; i++) s += "abcdefghijklmnopqrstuvwxyz0123456789".charAt(Math.floor(Math.random() * 36));
      return s;
    }
  }

  function defaultProfile(username) {
    return {
      username: username,
      slug: slugify(username),
      displayName: username,
      bio: "",
      links: [],
      avatar: "",
      banner: "",
      frame: "",
      visibility: "public",
      showProgress: true,
      token: "",
      published: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastSyncAt: "",
      lastSentSig: ""
    };
  }

  // ---------- Cosmétiques VIP (démo locale) ----------
  function tierRank(tier) {
    const idx = TIER_ORDER.indexOf(tier);
    return idx === -1 ? 0 : idx;
  }

  const DOMAIN_TIERS = { OSINT: "free", GEOINT: "free", OPSEC: "free", SOCMINT: "vip", SOCIAL: "criminal" };

  function domainsForTier(tier) {
    const rank = tierRank(tier || "free");
    return DOMAINS.filter((d) => rank >= tierRank(DOMAIN_TIERS[d] || "free"));
  }

  function getUserTier(username) {
    const p = readProgress(username || state.username);
    if (p.tier === "rich") return "elite";
    return TIER_ORDER.indexOf(p.tier) !== -1 ? p.tier : "free";
  }

  function defaultFrameForTier(tier) {
    const frame = FRAME_OPTIONS.find((f) => f.tier === tier);
    return frame ? frame.id : "";
  }

  function frameUnlocked(frameId, tier) {
    const frame = FRAME_OPTIONS.find((f) => f.id === frameId);
    return Boolean(frame) && tierRank(tier) >= tierRank(frame.tier);
  }

  function resolveFrame(rawFrame, tier) {
    if (rawFrame === "none") return "";
    if (rawFrame && frameUnlocked(rawFrame, tier)) return rawFrame;
    return defaultFrameForTier(tier);
  }

  function tierBadgeMarkup(tier) {
    const label = TIER_LABELS[tier];
    if (!label) return "";
    return `<span class="profile-tier-badge tier-${tier}">${escapeHtml(label)}</span>`;
  }

  function normalizeStoredLink(l) {
    if (!l || typeof l !== "object") return null;
    const url = normalizeUrl(l.url);
    if (!url) return null;
    return { label: String(l.label || "").trim().slice(0, 24), url: url };
  }

  function getProfile(username) {
    const raw = loadJSON(PROFILE_PREFIX + username, null);
    const base = defaultProfile(username);
    const src = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    const merged = Object.assign({}, base, src);
    merged.links = Array.isArray(src.links) ? src.links.slice(0, MAX_LINKS).map(normalizeStoredLink).filter(Boolean) : [];
    merged.displayName = String(src.displayName || "").slice(0, 60);
    merged.bio = String(src.bio || "").slice(0, 400);
    merged.slug = validSlug(src.slug) ? src.slug : base.slug;
    merged.visibility = src.visibility === "private" ? "private" : "public";
    merged.showProgress = src.showProgress !== false;
    merged.avatar = isSafeImageSrc(src.avatar) ? src.avatar : "";
    merged.banner = isSafeImageSrc(src.banner) ? src.banner : "";
    merged.frame = (src.frame === "none" || FRAME_OPTIONS.some((f) => f.id === src.frame)) ? src.frame : "";
    merged.published = src.published === true;
    merged.token = typeof src.token === "string" && src.token.length >= 24 ? src.token : generateToken();
    merged.lastSentSig = typeof src.lastSentSig === "string" ? src.lastSentSig : "";
    return merged;
  }

  function saveProfile(username, profile) {
    saveJSON(PROFILE_PREFIX + username, profile);
  }

  // ---------- Progression agrégée (snapshot public) ----------
  function readProgress(username) {
    return loadJSON(PROGRESS_PREFIX + username, null) || {};
  }

  function buildProgressSnapshot(username) {
    const p = readProgress(username);
    const best = p.bestByQuestionId && typeof p.bestByQuestionId === "object" ? p.bestByQuestionId : {};
    const readMap = p.readLessons && typeof p.readLessons === "object" ? p.readLessons : {};
    const doneMap = p.completedCases && typeof p.completedCases === "object" ? p.completedCases : {};
    const tier = getUserTier(username);
    const allowedDomains = domainsForTier(tier);
    const isAllowed = (domain) => allowedDomains.indexOf(domain) !== -1;
    const courses = (typeof COURSES !== "undefined" && Array.isArray(COURSES) ? COURSES : []).filter((c) => isAllowed(c.domain));
    const cases = (typeof CASE_STUDIES !== "undefined" && Array.isArray(CASE_STUDIES) ? CASE_STUDIES : []).filter((c) => isAllowed(c.domain));
    const questions = (typeof QUESTIONS !== "undefined" && Array.isArray(QUESTIONS) ? QUESTIONS : []).filter((q) => isAllowed(q.domain));

    const lessons = [];
    courses.forEach((c) => (c.lessons || []).forEach((l) => lessons.push({ key: c.domain + "::" + l.title, domain: c.domain })));

    const domains = {};
    allowedDomains.forEach((d) => {
      domains[d] = { mastered: 0, attempted: 0, total: 0, lessonsRead: 0, lessonsTotal: 0, casesDone: 0, casesTotal: 0 };
    });
    const domainBucket = (d) => domains[d] || (domains[d] = { mastered: 0, attempted: 0, total: 0, lessonsRead: 0, lessonsTotal: 0, casesDone: 0, casesTotal: 0 });

    let mastered = 0;
    let attempted = 0;
    questions.forEach((q) => {
      const bucket = domainBucket(q.domain);
      bucket.total += 1;
      const entry = best[String(q.id)];
      if (entry) {
        attempted += 1;
        bucket.attempted += 1;
        if (entry.correct) {
          mastered += 1;
          bucket.mastered += 1;
        }
      }
    });
    let lessonsRead = 0;
    lessons.forEach((l) => {
      const bucket = domainBucket(l.domain);
      bucket.lessonsTotal += 1;
      if (readMap[l.key]) {
        lessonsRead += 1;
        bucket.lessonsRead += 1;
      }
    });
    let casesDone = 0;
    cases.forEach((c) => {
      const bucket = domainBucket(c.domain);
      bucket.casesTotal += 1;
      if (doneMap[c.id]) {
        casesDone += 1;
        bucket.casesDone += 1;
      }
    });

    const totalAnswered = numOrZero(p.totalAnswered);
    const totalCorrect = Math.min(totalAnswered, numOrZero(p.totalCorrect));
    const accuracy = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
    const prepScore = Math.round(
      (lessons.length ? (lessonsRead / lessons.length) * 100 : 0) * 0.25 +
      (cases.length ? (casesDone / cases.length) * 100 : 0) * 0.20 +
      (questions.length ? (mastered / questions.length) * 100 : 0) * 0.55
    );
    const prepLabel = prepScore >= 85 ? "Niveau opérationnel" : prepScore >= 60 ? "Niveau confirmé" : prepScore >= 30 ? "En progression" : "Début du parcours";
    const localProfile = getProfile(username);
    const cosmeticFrame = localProfile.frame === "none" ? "none" : resolveFrame(localProfile.frame, tier);

    return {
      prepScore: prepScore,
      prepLabel: prepLabel,
      sessions: numOrZero(p.sessions),
      accuracy: accuracy,
      totalAnswered: totalAnswered,
      totalCorrect: totalCorrect,
      mastered: mastered,
      attempted: attempted,
      questionsTotal: questions.length,
      lessonsRead: lessonsRead,
      lessonsTotal: lessons.length,
      casesDone: casesDone,
      casesTotal: cases.length,
      domains: domains,
      cosmetics: {
        tier: tier,
        frame: cosmeticFrame || "none"
      }
    };
  }

  // ---------- Configuration & client Supabase (REST) ----------
  function getRawConfig() {
    const base = window.INTEL_SUPABASE_CONFIG || {};
    const override = loadJSON(CONFIG_OVERRIDE_KEY, {}) || {};
    const useOverride = Boolean(override && (override.url || override.anonKey));
    return {
      url: String(useOverride ? override.url || "" : base.url || "").trim(),
      anonKey: String(useOverride ? override.anonKey || "" : base.anonKey || "").trim(),
      source: useOverride ? "local" : "fichier"
    };
  }

  function normalizeSupabaseUrl(url) {
    return String(url || "").trim().replace(/\/+$/, "");
  }

  function getSupabaseConfig() {
    const raw = getRawConfig();
    const url = normalizeSupabaseUrl(raw.url);
    const anonKey = raw.anonKey;
    let valid = false;
    try {
      const u = new URL(url);
      valid = (u.protocol === "https:" || u.protocol === "http:") &&
        anonKey.length >= 20 && !/\s/.test(anonKey) && !/^https?:\/\//i.test(anonKey);
    } catch (e) {
      valid = false;
    }
    return { url: url, anonKey: anonKey, configured: valid, source: raw.source };
  }

  function requestHeaders(cfg, hasBody) {
    const headers = {
      apikey: cfg.anonKey,
      Authorization: "Bearer " + cfg.anonKey,
      Accept: "application/json"
    };
    if (hasBody) headers["Content-Type"] = "application/json";
    return headers;
  }

  async function supabaseFetchWith(cfg, path, options) {
    const opts = options || {};
    const hasBody = opts.body !== undefined && opts.body !== null;
    let res;
    try {
      res = await fetch(cfg.url + path, {
        method: opts.method || "GET",
        headers: requestHeaders(cfg, hasBody),
        body: hasBody ? opts.body : undefined,
        cache: "no-store"
      });
    } catch (e) {
      const err = new Error("network");
      err.network = true;
      throw err;
    }
    let text = "";
    try { text = await res.text(); } catch (e) { text = ""; }
    let payload = null;
    if (text) {
      try { payload = JSON.parse(text); } catch (e) { payload = text; }
    }
    if (!res.ok) {
      const rawMsg = payload && typeof payload === "object"
        ? (payload.message || payload.error_description || payload.hint || payload.msg || "")
        : (typeof payload === "string" ? payload : "");
      const err = new Error(String(rawMsg || ("http_" + res.status)));
      err.status = res.status;
      if (payload && typeof payload === "object" && payload.code) err.code = payload.code;
      throw err;
    }
    return payload;
  }

  async function supabaseRequest(path, options) {
    const cfg = getSupabaseConfig();
    if (!cfg.configured) {
      const err = new Error("not_configured");
      err.code = "not_configured";
      throw err;
    }
    return supabaseFetchWith(cfg, path, options);
  }

  function describeSupabaseError(err) {
    if (!err) return "Erreur inconnue.";
    const msg = String(err.message || err || "");
    const low = msg.toLowerCase();
    if (err.network || low === "network") return "Impossible de joindre Supabase : vérifie l'URL du projet et ta connexion Internet.";
    if (err.code === "not_configured" || low === "not_configured") return "Supabase n'est pas configuré : renseigne l'URL du projet et la clé anon.";
    if (low.includes("slug_taken")) return "Cet identifiant public est déjà utilisé. Choisis un autre identifiant.";
    if (low.includes("invalid_username")) return "Identifiant public invalide (2 à 24 caractères : minuscules, chiffres, point, tiret, underscore).";
    if (low.includes("invalid_token")) return "Code secret d'édition refusé : ce profil public a été créé ou modifié depuis un autre navigateur.";
    if (low.includes("image_too_large")) return "Image trop lourde pour le serveur : choisis une image plus légère.";
    if (low.includes("could not find the function") || low.includes("pgrst202") || low.includes("upsert_public_profile") || low.includes("delete_public_profile")) {
      return "Fonction SQL introuvable : exécute le script supabase/schema.sql dans Supabase (SQL Editor).";
    }
    if (low.includes("could not find the table") || low.includes("pgrst205") || low.includes("does not exist") || low.includes("schema cache") || err.status === 404) {
      return "Table public_profiles introuvable : exécute le script supabase/schema.sql dans Supabase (SQL Editor).";
    }
    if (err.status === 401 || err.status === 403 || low.includes("permission denied") || low.includes("row-level security") || low.includes("jwt")) {
      return "Accès refusé par Supabase : vérifie la clé anon et les règles SQL (schema.sql).";
    }
    if (err.status === 429) return "Trop de requêtes vers Supabase : réessaie dans quelques instants.";
    return "Erreur Supabase : " + (msg || "inconnue");
  }

  async function fetchPublicProfiles() {
    const rows = await supabaseRequest(`/rest/v1/public_profiles?select=${PUBLIC_SELECT}&order=updated_at.desc&limit=60`);
    return Array.isArray(rows) ? rows.map(normalizeRemoteProfile).filter(Boolean) : [];
  }

  async function rpcUpsert(profile, snapshot) {
    const body = {
      p_username: profile.slug,
      p_token: profile.token,
      p_display_name: profile.displayName || "",
      p_bio: profile.bio || "",
      p_avatar: profile.avatar || null,
      p_banner: profile.banner || null,
      p_links: (profile.links || []).map((l) => ({ label: l.label || "", url: l.url })),
      p_visibility: profile.visibility === "private" ? "private" : "public",
      p_show_progress: profile.showProgress !== false,
      p_progress: profile.showProgress !== false ? snapshot : { cosmetics: snapshot.cosmetics || {} }
    };
    const res = await supabaseRequest("/rest/v1/rpc/upsert_public_profile", { method: "POST", body: JSON.stringify(body) });
    return typeof res === "string" && validSlug(res) ? res : profile.slug;
  }

  async function rpcDelete(profile) {
    const res = await supabaseRequest("/rest/v1/rpc/delete_public_profile", {
      method: "POST",
      body: JSON.stringify({ p_username: profile.slug, p_token: profile.token })
    });
    return res === true || res === "true";
  }

  // ---------- Modèles distants ----------
  function normalizeRemoteProfile(row) {
    if (!row || typeof row !== "object") return null;
    const slug = String(row.username || "").toLowerCase();
    if (!validSlug(slug)) return null;
    const remoteProgress = row.progress && typeof row.progress === "object" && !Array.isArray(row.progress) ? row.progress : {};
    const cosmetics = remoteProgress.cosmetics && typeof remoteProgress.cosmetics === "object" && !Array.isArray(remoteProgress.cosmetics) ? remoteProgress.cosmetics : {};
    const rawTier = cosmetics.tier === "rich" ? "elite" : cosmetics.tier;
    const tier = TIER_ORDER.indexOf(rawTier) !== -1 ? rawTier : "free";
    const frame = VALID_FRAMES.indexOf(cosmetics.frame) !== -1 ? cosmetics.frame : "";
    return {
      slug: slug,
      displayName: String(row.display_name || row.username || "").slice(0, 80),
      bio: String(row.bio || "").slice(0, 600),
      avatar: isSafeImageSrc(row.avatar_url) ? row.avatar_url : "",
      banner: isSafeImageSrc(row.banner_url) ? row.banner_url : "",
      frame: frame,
      tier: tier,
      links: Array.isArray(row.links)
        ? row.links.slice(0, MAX_LINKS).map((l) => ({ label: String((l && l.label) || "").slice(0, 24), url: String((l && l.url) || "") })).filter((l) => isSafeUrl(l.url))
        : [],
      showProgress: row.show_progress !== false,
      progress: remoteProgress,
      createdAt: typeof row.created_at === "string" ? row.created_at : "",
      updatedAt: typeof row.updated_at === "string" ? row.updated_at : ""
    };
  }

  function prepLabelFor(score) {
    return score >= 85 ? "Niveau opérationnel" : score >= 60 ? "Niveau confirmé" : score >= 30 ? "En progression" : "Début du parcours";
  }

  function normalizeRemoteProgress(raw) {
    const src = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    const prepScore = clampPct(src.prepScore);
    const cosmetics = src.cosmetics && typeof src.cosmetics === "object" && !Array.isArray(src.cosmetics) ? src.cosmetics : {};
    const rawTier = cosmetics.tier === "rich" ? "elite" : cosmetics.tier;
    const tier = TIER_ORDER.indexOf(rawTier) !== -1 ? rawTier : "free";
    const allowedDomains = domainsForTier(tier);
    const domains = {};
    allowedDomains.forEach((d) => {
      const r = src.domains && src.domains[d] && typeof src.domains[d] === "object" ? src.domains[d] : {};
      domains[d] = {
        mastered: numOrZero(r.mastered),
        attempted: numOrZero(r.attempted),
        total: numOrZero(r.total),
        lessonsRead: numOrZero(r.lessonsRead),
        lessonsTotal: numOrZero(r.lessonsTotal),
        casesDone: numOrZero(r.casesDone),
        casesTotal: numOrZero(r.casesTotal)
      };
    });
    return {
      tier: tier,
      domainsOrder: allowedDomains,
      prepScore: prepScore,
      prepLabel: PREP_LABELS.indexOf(src.prepLabel) !== -1 ? src.prepLabel : prepLabelFor(prepScore),
      sessions: numOrZero(src.sessions),
      accuracy: clampPct(src.accuracy),
      totalAnswered: numOrZero(src.totalAnswered),
      totalCorrect: numOrZero(src.totalCorrect),
      mastered: numOrZero(src.mastered),
      attempted: numOrZero(src.attempted),
      questionsTotal: numOrZero(src.questionsTotal),
      lessonsRead: numOrZero(src.lessonsRead),
      lessonsTotal: numOrZero(src.lessonsTotal),
      casesDone: numOrZero(src.casesDone),
      casesTotal: numOrZero(src.casesTotal),
      domains: domains
    };
  }

  // ---------- Markup partagé ----------
  function initialsOf(name) {
    const parts = normalizeText(name).split(/[\s._-]+/).filter(Boolean);
    if (!parts.length) return "?";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
  }

  function avatarMarkup(profile, sizeClass) {
    const name = String((profile && (profile.displayName || profile.slug)) || "membre").trim() || "membre";
    const src = profile && profile.avatar ? profile.avatar : "";
    const tier = profile && TIER_ORDER.indexOf(profile.tier) !== -1 ? profile.tier : (state.username ? getUserTier(state.username) : "free");
    const rawFrame = profile && profile.frame !== undefined ? profile.frame : "";
    const frame = resolveFrame(rawFrame, tier);
    const frameClass = frame ? ` avatar-frame frame-${frame}` : "";
    if (isSafeImageSrc(src)) {
      return `<img class="profile-avatar ${sizeClass || ""}${frameClass}" src="${escapeHtml(src)}" alt="Photo de profil de ${escapeHtml(name)}" loading="lazy" decoding="async">`;
    }
    return `<span class="profile-avatar avatar-fallback ${sizeClass || ""}${frameClass}" aria-hidden="true">${escapeHtml(initialsOf(name))}</span>`;
  }

  function bannerMarkup(profile, extraClass) {
    const src = profile && profile.banner ? profile.banner : "";
    if (isSafeImageSrc(src)) {
      return `<div class="profile-banner ${extraClass || ""}"><img src="${escapeHtml(src)}" alt="" loading="lazy" decoding="async"></div>`;
    }
    return `<div class="profile-banner profile-banner-fallback ${extraClass || ""}" aria-hidden="true"></div>`;
  }

  function linksMarkup(links) {
    const items = (Array.isArray(links) ? links : [])
      .filter((l) => l && isSafeUrl(l.url))
      .slice(0, MAX_LINKS)
      .map((l) => {
        let label = String(l.label || "").trim();
        if (!label) {
          try { label = new URL(l.url).hostname.replace(/^www\./, ""); } catch (e) { label = l.url; }
        }
        return `<a class="profile-link-chip" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer nofollow">${escapeHtml(label.slice(0, 28))} <span aria-hidden="true">↗</span></a>`;
      });
    return items.length ? `<div class="profile-links-view">${items.join("")}</div>` : "";
  }

  function renderPublicProgress(progress, updatedAt) {
    const s = normalizeRemoteProgress(progress);
    const domainsHtml = s.domainsOrder.map((d) => {
      const dm = s.domains[d];
      const pctVal = dm.total ? clampPct(Math.round((dm.mastered / dm.total) * 100)) : 0;
      return `
        <div class="public-domain-card">
          <div class="public-domain-head">
            <span class="domain-name">${d}</span>
            <span class="public-domain-score">${dm.mastered}/${dm.total} maîtrisées</span>
          </div>
          <div class="domain-bar" aria-hidden="true"><div class="domain-bar-fill" style="width:${pctVal}%"></div></div>
          <div class="public-domain-meta">
            <span>${dm.lessonsRead}/${dm.lessonsTotal} leçons lues</span>
            <span>${dm.casesDone}/${dm.casesTotal} cas résolus</span>
          </div>
        </div>`;
    }).join("");

    return `
      <section class="public-progress" aria-label="Progression publique">
        <div class="public-progress-head">
          <div>
            <p class="panel-kicker">Progression publique</p>
            <h2>Préparation globale</h2>
          </div>
          <div class="prep-score">
            <span class="prep-score-value">${s.prepScore}%</span>
            <span class="prep-score-label">${escapeHtml(s.prepLabel)}</span>
          </div>
        </div>
        <div class="prep-bar" role="img" aria-label="Préparation globale : ${s.prepScore}%">
          <div class="prep-bar-fill" style="width:${s.prepScore}%"></div>
        </div>
        <div class="public-stat-grid">
          <div class="public-stat"><span class="public-stat-label">Leçons lues</span><span class="public-stat-value">${s.lessonsRead} / ${s.lessonsTotal}</span></div>
          <div class="public-stat"><span class="public-stat-label">Cas résolus</span><span class="public-stat-value">${s.casesDone} / ${s.casesTotal}</span></div>
          <div class="public-stat"><span class="public-stat-label">Questions maîtrisées</span><span class="public-stat-value">${s.mastered} / ${s.questionsTotal}</span></div>
          <div class="public-stat"><span class="public-stat-label">Précision globale</span><span class="public-stat-value">${s.accuracy}%</span></div>
          <div class="public-stat"><span class="public-stat-label">Sessions terminées</span><span class="public-stat-value">${s.sessions}</span></div>
          <div class="public-stat"><span class="public-stat-label">Questions tentées</span><span class="public-stat-value">${s.attempted} / ${s.questionsTotal}</span></div>
        </div>
        <div class="public-domain-grid">${domainsHtml}</div>
        <p class="public-progress-note">
          Progression agrégée et publiée par l'utilisateur·rice (aucune réponse individuelle n'est exposée).${updatedAt ? ` Dernière mise à jour : ${escapeHtml(formatDate(updatedAt))}.` : ""}
        </p>
      </section>`;
  }

  function renderPublicProfilePage(profile) {
    const name = profile.displayName || ("@" + profile.slug);
    const progressHtml = profile.showProgress
      ? renderPublicProgress(profile.progress, profile.updatedAt)
      : `<section class="public-progress public-progress-muted"><p class="public-progress-note">Cet utilisateur·rice a choisi de ne pas afficher sa progression.</p></section>`;
    return `
      <article class="public-profile">
        ${bannerMarkup(profile, "profile-banner-xl")}
        <div class="public-profile-body">
          <div class="public-profile-head">
            ${avatarMarkup(profile, "avatar-xl")}
            <div class="public-profile-id">
              <p class="panel-kicker">Profil public</p>
              <h1>${escapeHtml(name)}</h1>
              <p class="public-handle">@${escapeHtml(profile.slug)}</p>
              <div class="public-meta">
                <span class="badge badge-domain">IntelLearn</span>
                ${tierBadgeMarkup(profile.tier)}
                ${profile.createdAt ? `<span>Membre depuis le ${escapeHtml(formatDate(profile.createdAt))}</span>` : ""}
                ${profile.updatedAt ? `<span>· Mis à jour le ${escapeHtml(formatDate(profile.updatedAt))}</span>` : ""}
              </div>
            </div>
          </div>
          ${profile.bio ? `<p class="public-bio">${escapeHtml(profile.bio)}</p>` : ""}
          ${linksMarkup(profile.links)}
        </div>
        ${progressHtml}
        <div class="public-cta">
          <div>
            <p class="panel-kicker">Apprendre par la pratique</p>
            <h2>Suis ta progression en OSINT, GEOINT &amp; OPSEC</h2>
            <p>Cours, cas pratiques guidés, QCM et catalogue d'outils — puis publie ta propre carte de progression.</p>
          </div>
          <a class="btn btn-primary js-open-app" href="#">Ouvrir IntelLearn</a>
        </div>
      </article>`;
  }

  function sortProfiles(profiles, sortMode = "score") {
    const arr = profiles.slice();
    if (sortMode === "recent") {
      return arr.sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0));
    }
    if (sortMode === "name") {
      return arr.sort((a, b) => (a.displayName || a.slug).localeCompare(b.displayName || b.slug, "fr"));
    }
    return arr.sort((a, b) => {
      const snapA = normalizeRemoteProgress(a.progress);
      const snapB = normalizeRemoteProgress(b.progress);
      if (snapB.prepScore !== snapA.prepScore) return snapB.prepScore - snapA.prepScore;
      return new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0);
    });
  }

  function communityCardHtml(p, rankIndex) {
    const snap = normalizeRemoteProgress(p.progress);
    const bioShort = p.bio ? escapeHtml(p.bio.length > 110 ? p.bio.slice(0, 107).trim() + "…" : p.bio) : "";
    const stats = p.showProgress
      ? `<div class="community-stats">
          <span class="community-score">${snap.prepScore}% <small>préparation</small></span>
          <span>${snap.lessonsRead}/${snap.lessonsTotal} leçons</span>
          <span>${snap.casesDone}/${snap.casesTotal} cas</span>
          <span>${snap.mastered}/${snap.questionsTotal} questions</span>
        </div>`
      : `<p class="community-hidden-progress">Progression non affichée</p>`;

    let rankBadge = "";
    if (typeof rankIndex === "number" && rankIndex >= 0 && p.showProgress) {
      const symbol = rankIndex === 0 ? "🥇 #1" : rankIndex === 1 ? "🥈 #2" : rankIndex === 2 ? "🥉 #3" : `#${rankIndex + 1}`;
      const cls = rankIndex === 0 ? "rank-1" : rankIndex === 1 ? "rank-2" : rankIndex === 2 ? "rank-3" : "rank-other";
      rankBadge = `<span class="leaderboard-rank ${cls}">${symbol}</span>`;
    }

    return `
      <a class="community-card" href="#/u/${encodeURIComponent(p.slug)}">
        ${bannerMarkup(p, "community-banner")}
        <div class="community-card-body">
          <div class="community-card-top">
            ${avatarMarkup(p, "avatar-md")}
            <div>
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <h3>${escapeHtml(p.displayName || ("@" + p.slug))}</h3>
                ${tierBadgeMarkup(p.tier)}
                ${rankBadge}
              </div>
              <p class="community-handle">@${escapeHtml(p.slug)}</p>
            </div>
          </div>
          ${bioShort ? `<p class="community-bio">${bioShort}</p>` : ""}
          ${stats}
          <p class="community-updated">Mis à jour le ${escapeHtml(formatDate(p.updatedAt))}</p>
        </div>
      </a>`;
  }

  function filterProfiles(profiles, query) {
    const tokens = normalizeText(query).trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) return profiles;
    return profiles.filter((p) => {
      const hay = normalizeText(`${p.slug} ${p.displayName} ${p.bio}`);
      return tokens.every((t) => hay.indexOf(t) !== -1);
    });
  }

  function publicMessageHtml(kicker, title, text, actionsHtml) {
    return `
      <section class="panel public-message">
        <p class="panel-kicker">${escapeHtml(kicker)}</p>
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(text)}</p>
        <div class="public-message-actions">${actionsHtml || ""}</div>
      </section>`;
  }

  // ---------- Éditeur de profil ----------
  function renderLinksEditor() {
    state.editorLinks = ((state.profile && state.profile.links) || []).slice(0, MAX_LINKS).map((l) => ({ label: l.label || "", url: l.url || "" }));
    redrawLinksEditor();
  }

  function redrawLinksEditor() {
    if (!els.profileLinks) return;
    const rows = state.editorLinks.map((l, i) => `
      <div class="profile-link-row">
        <input class="input profile-link-label" data-link-index="${i}" data-link-field="label" type="text" maxlength="24" placeholder="Libellé (optionnel)" aria-label="Libellé du lien ${i + 1}" value="${escapeHtml(l.label || "")}">
        <input class="input profile-link-url" data-link-index="${i}" data-link-field="url" type="url" inputmode="url" placeholder="https://..." aria-label="URL du lien ${i + 1}" value="${escapeHtml(l.url || "")}">
        <button class="btn btn-ghost btn-small profile-link-remove" type="button" data-link-remove="${i}" aria-label="Retirer le lien ${i + 1}">Retirer</button>
      </div>`).join("");
    els.profileLinks.innerHTML = state.editorLinks.length ? rows : `<p class="field-hint">Aucun lien pour l'instant (site, GitHub, LinkedIn…).</p>`;
    if (els.profileAddLinkBtn) els.profileAddLinkBtn.disabled = state.editorLinks.length >= MAX_LINKS;
  }

  function collectEditorLinks() {
    const links = [];
    let invalid = 0;
    state.editorLinks.forEach((l, i) => {
      const raw = String(l.url || "").trim();
      if (!raw) return;
      const url = normalizeUrl(raw);
      if (!url) {
        if (!invalid) invalid = i + 1;
        return;
      }
      let label = String(l.label || "").trim().slice(0, 24);
      if (!label) {
        try { label = new URL(url).hostname.replace(/^www\./, ""); } catch (e) { label = ""; }
      }
      links.push({ label: label.slice(0, 24), url: url });
    });
    return { links: links.slice(0, MAX_LINKS), invalid: invalid };
  }

  function renderFrameOptions() {
    const holder = els.profileFrameOptions;
    if (!holder || !state.profile) return;
    const tier = getUserTier(state.username);
    const tierLabel = TIER_ORDER.indexOf(tier) !== -1 ? tier : "free";
    const selected = state.profile.frame === "none"
      ? "none"
      : (state.profile.frame && frameUnlocked(state.profile.frame, tierLabel) ? state.profile.frame : "");
    if (els.profileTierStatus) {
      els.profileTierStatus.textContent = tierLabel === "free"
        ? "Grade actuel : Gratuit — passe VIP pour débloquer un cadre (démo locale)."
        : `Grade actuel : ${TIER_LABELS[tierLabel] || tierLabel} — cadre et badge publiés avec ton profil.`;
    }
    const autoFrame = FRAME_OPTIONS.find((f) => f.tier === tierLabel);
    const items = [
      { id: "", label: autoFrame ? `Automatique (${autoFrame.label})` : "Automatique", unlocked: true, req: "" },
      { id: "none", label: "Aucun cadre", unlocked: true, req: "" }
    ].concat(FRAME_OPTIONS.map((f) => ({
      id: f.id,
      label: f.label,
      unlocked: tierRank(tierLabel) >= tierRank(f.tier),
      req: TIER_LABELS[f.tier] || f.tier
    })));
    holder.innerHTML = items.map((item) => {
      const active = selected === item.id;
      const swatch = item.id && item.id !== "none" ? `<span class="frame-swatch frame-swatch-${item.id}" aria-hidden="true"></span>` : "";
      const lock = item.unlocked ? "" : `<span class="frame-lock">🔒 ${escapeHtml(item.req)}</span>`;
      return `<button type="button" class="frame-option${active ? " is-active" : ""}${item.unlocked ? "" : " is-locked"}" data-frame-choice="${escapeHtml(item.id)}" aria-pressed="${active ? "true" : "false"}"${item.unlocked ? "" : " disabled"}>${swatch}<span>${escapeHtml(item.label)}</span>${lock}</button>`;
    }).join("");
  }

  function renderMedia() {
    if (!state.profile) return;
    if (els.profileAvatarPreview) els.profileAvatarPreview.innerHTML = avatarMarkup(state.profile, "avatar-lg");
    if (els.bannerPreview) els.bannerPreview.innerHTML = bannerMarkup(state.profile, "profile-banner-md");
  }

  function renderProfileStatus() {
    const p = state.profile;
    if (els.profileStatusBadge) {
      els.profileStatusBadge.textContent = !p ? "—" : !p.published ? "Brouillon local" : p.visibility === "private" ? "Publié · privé" : "Publié · public";
      els.profileStatusBadge.classList.toggle("is-live", Boolean(p && p.published));
    }
    if (els.profileDeleteBtn) els.profileDeleteBtn.disabled = !(p && p.published);
    if (els.profileCopyLinkBtn) els.profileCopyLinkBtn.disabled = !(p && p.published);
    if (els.profileViewPublicBtn) {
      els.profileViewPublicBtn.href = p && p.published && p.slug ? `#/u/${encodeURIComponent(p.slug)}` : "#/profils";
      els.profileViewPublicBtn.textContent = p && p.published ? "Voir ma page publique ↗" : "Voir les profils publics ↗";
    }
    if (els.profileTokenHint) {
      els.profileTokenHint.textContent = p && p.published
        ? "Ton profil public est protégé par un code secret stocké uniquement dans ce navigateur. Sans lui (autre appareil, navigation privée), toute modification de ce profil sera refusée."
        : "Le code secret qui protège la modification de ton profil public reste stocké uniquement dans ce navigateur.";
    }
  }

  function renderProfileEditor() {
    const p = state.profile;
    if (!p) return;
    if (els.profileDisplayName) els.profileDisplayName.value = p.displayName || "";
    if (els.profileSlugInput) els.profileSlugInput.value = p.slug || "";
    if (els.profileBio) els.profileBio.value = p.bio || "";
    if (els.profileBioCount) els.profileBioCount.textContent = `${(p.bio || "").length} / 400`;
    if (els.profileVisibility) els.profileVisibility.value = p.visibility === "private" ? "private" : "public";
    if (els.profileShowProgress) els.profileShowProgress.checked = p.showProgress !== false;
    renderLinksEditor();
    renderFrameOptions();
    renderMedia();
    renderProfileStatus();
    renderPreview();
  }

  function renderLoggedOutState() {
    if (els.profileStatusBadge) {
      els.profileStatusBadge.textContent = "—";
      els.profileStatusBadge.classList.remove("is-live");
    }
    if (els.profilePreview) els.profilePreview.innerHTML = `<p class="field-hint">Connecte-toi pour configurer ton profil.</p>`;
    if (els.profileDeleteBtn) els.profileDeleteBtn.disabled = true;
    if (els.profileCopyLinkBtn) els.profileCopyLinkBtn.disabled = true;
  }

  function renderPreview() {
    if (!els.profilePreview) return;
    if (!state.profile || !state.username) {
      els.profilePreview.innerHTML = `<p class="field-hint">Connecte-toi pour configurer ton profil.</p>`;
      return;
    }
    const p = state.profile;
    const slugRaw = String(els.profileSlugInput ? els.profileSlugInput.value : "").trim().toLowerCase();
    const draft = {
      displayName: String(els.profileDisplayName ? els.profileDisplayName.value : "").trim().replace(/\s+/g, " ").slice(0, 60) || state.username,
      slug: validSlug(slugRaw) ? slugRaw : p.slug,
      bio: String(els.profileBio ? els.profileBio.value : "").trim().slice(0, 400),
      links: collectEditorLinks().links,
      avatar: p.avatar,
      banner: p.banner,
      frame: p.frame,
      tier: getUserTier(state.username),
      visibility: els.profileVisibility && els.profileVisibility.value === "private" ? "private" : "public",
      showProgress: els.profileShowProgress ? Boolean(els.profileShowProgress.checked) : true
    };
    const snap = normalizeRemoteProgress(buildProgressSnapshot(state.username));
    els.profilePreview.innerHTML = `
      <article class="preview-card">
        ${bannerMarkup(draft, "profile-banner-md")}
        <div class="preview-card-body">
          <div class="preview-head">
            ${avatarMarkup(draft, "avatar-lg")}
            <div>
              <h3>${escapeHtml(draft.displayName)} ${tierBadgeMarkup(draft.tier)}</h3>
              <p class="public-handle">@${escapeHtml(draft.slug)}</p>
            </div>
          </div>
          ${draft.bio ? `<p class="preview-bio">${escapeHtml(draft.bio)}</p>` : `<p class="preview-bio preview-empty">Ta bio apparaîtra ici.</p>`}
          ${linksMarkup(draft.links)}
          ${draft.showProgress
            ? `<div class="preview-progress">
                <div class="preview-progress-top"><span>Préparation globale</span><strong>${snap.prepScore}% · ${escapeHtml(snap.prepLabel)}</strong></div>
                <div class="prep-bar" aria-hidden="true"><div class="prep-bar-fill" style="width:${snap.prepScore}%"></div></div>
                <div class="preview-stats"><span>${snap.lessonsRead}/${snap.lessonsTotal} leçons</span><span>${snap.casesDone}/${snap.casesTotal} cas</span><span>${snap.mastered}/${snap.questionsTotal} questions</span><span>${snap.accuracy}% précision</span></div>
              </div>`
            : `<p class="preview-hidden">Progression masquée sur le profil public.</p>`}
          <p class="preview-foot">${draft.visibility === "private" ? "Visibilité : privée (masqué du public et de l'annuaire)" : "Visibilité : publique"} · ${p.published ? "Profil publié — publie à nouveau pour appliquer tes modifications" : "Aperçu — clique sur « Publier » pour créer ta page publique"}</p>
        </div>
      </article>`;
  }

  function readEditorDraft() {
    const slugRaw = String(els.profileSlugInput ? els.profileSlugInput.value : "").trim().toLowerCase();
    const displayName = String(els.profileDisplayName ? els.profileDisplayName.value : "").trim().replace(/\s+/g, " ").slice(0, 60);
    const bio = String(els.profileBio ? els.profileBio.value : "").trim().slice(0, 400);
    return {
      displayName: displayName || (state.username || ""),
      slug: slugRaw,
      bio: bio,
      frame: state.profile ? state.profile.frame : "",
      visibility: els.profileVisibility && els.profileVisibility.value === "private" ? "private" : "public",
      showProgress: els.profileShowProgress ? Boolean(els.profileShowProgress.checked) : true
    };
  }

  async function handlePublish(e) {
    if (e) e.preventDefault();
    if (!state.username || !state.profile) return;
    const username = state.username;
    const p = state.profile;
    const draft = readEditorDraft();
    if (!validSlug(draft.slug)) {
      setMsg(els.profileMessage, "Identifiant public invalide : 2 à 24 caractères, minuscules, chiffres, point, tiret ou underscore, commençant par une lettre ou un chiffre.", "error");
      if (els.profileSlugInput) els.profileSlugInput.focus();
      return;
    }
    const collected = collectEditorLinks();
    if (collected.invalid) {
      setMsg(els.profileMessage, `Le lien n°${collected.invalid} n'est pas une URL http(s) valide.`, "error");
      return;
    }
    const cfg = getSupabaseConfig();
    if (!cfg.configured) {
      setMsg(els.profileMessage, "Configure d'abord Supabase (URL du projet + clé anon) dans « Configuration Supabase » ci-dessous, puis réessaie.", "error");
      if (els.profileConfigBox) els.profileConfigBox.open = true;
      if (els.supabaseUrlInput) els.supabaseUrlInput.focus();
      return;
    }
    const next = Object.assign({}, p, draft, {
      links: collected.links,
      token: p.token || generateToken()
    });
    const snapshot = buildProgressSnapshot(username);
    saveProfile(username, next);
    state.profile = next;
    if (els.profileSaveBtn) {
      els.profileSaveBtn.disabled = true;
      els.profileSaveBtn.textContent = "Publication…";
    }
    setMsg(els.profileMessage, "Publication en cours…", "");
    try {
      const slug = await rpcUpsert(next, snapshot);
      const now = new Date().toISOString();
      const saved = Object.assign({}, next, {
        slug: validSlug(slug) ? slug : next.slug,
        published: true,
        updatedAt: now,
        lastSyncAt: now,
        lastSentSig: JSON.stringify(snapshot)
      });
      saveProfile(username, saved);
      if (state.username === username) {
        state.profile = saved;
        renderProfileEditor();
        if (state.directoryLoaded) loadCommunity(true);
      }
      setMsg(
        els.profileMessage,
        saved.visibility === "private"
          ? "Profil enregistré en mode privé : il est masqué du public et de l'annuaire."
          : "Profil publié ! Ta page publique est à jour et visible dans l'annuaire.",
        "success"
      );
    } catch (err) {
      if (state.username === username) {
        state.profile = next;
        renderProfileStatus();
        renderPreview();
      }
      setMsg(els.profileMessage, describeSupabaseError(err), "error");
    } finally {
      if (els.profileSaveBtn) {
        els.profileSaveBtn.disabled = false;
        els.profileSaveBtn.textContent = "Publier / mettre à jour";
      }
    }
  }

  async function copyPublicLink() {
    const p = state.profile;
    if (!p || !p.published) {
      setMsg(els.profileMessage, "Publie d'abord ton profil pour obtenir un lien public.", "error");
      return;
    }
    const url = publicUrlFor(p.slug);
    try {
      await navigator.clipboard.writeText(url);
      setMsg(els.profileMessage, "Lien public copié : " + url, "success");
    } catch (err) {
      try {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        if (!ok) throw new Error("copy");
        setMsg(els.profileMessage, "Lien public copié : " + url, "success");
      } catch (err2) {
        setMsg(els.profileMessage, "Copie automatique impossible ici — voici ton lien : " + url, "");
      }
    }
  }

  async function handleDeleteProfile() {
    const p = state.profile;
    if (!p || !state.username) return;
    if (!p.published) {
      setMsg(els.profileMessage, "Aucun profil public à supprimer.", "error");
      return;
    }
    const ok = window.confirm(`Supprimer définitivement ton profil public @${p.slug} ?\n\nTa page publique, ta bannière, ta photo et tes statistiques publiées seront retirées du serveur. Ton compte local et ta progression restent intacts.`);
    if (!ok) return;
    if (!getSupabaseConfig().configured) {
      setMsg(els.profileMessage, "Supabase n'est pas configuré : impossible de supprimer le profil distant.", "error");
      return;
    }
    const username = state.username;
    if (els.profileDeleteBtn) {
      els.profileDeleteBtn.disabled = true;
      els.profileDeleteBtn.textContent = "Suppression…";
    }
    setMsg(els.profileMessage, "Suppression du profil public…", "");
    try {
      await rpcDelete(p);
      const saved = Object.assign({}, p, { published: false, lastSyncAt: "", lastSentSig: "" });
      saveProfile(username, saved);
      if (state.username === username) {
        state.profile = saved;
        renderProfileStatus();
        renderPreview();
        if (state.directoryLoaded) loadCommunity(true);
      }
      setMsg(els.profileMessage, "Profil public supprimé du serveur. Tes données locales et ta progression sont conservées.", "success");
    } catch (err) {
      setMsg(els.profileMessage, describeSupabaseError(err), "error");
    } finally {
      if (els.profileDeleteBtn) {
        els.profileDeleteBtn.textContent = "Supprimer mon profil public";
        els.profileDeleteBtn.disabled = !(state.profile && state.profile.published);
      }
    }
  }

  async function handleImagePick(kind) {
    const input = kind === "avatar" ? els.avatarInput : els.bannerInput;
    if (!input) return;
    const file = input.files && input.files[0];
    if (!file) return;
    const opts = kind === "avatar"
      ? { aspect: 1, maxWidth: 384, maxHeight: 384, maxChars: MAX_AVATAR_CHARS, quality: 0.85 }
      : { aspect: 2.5, maxWidth: 1400, maxHeight: 560, maxChars: MAX_BANNER_CHARS, quality: 0.8 };
    setMsg(els.profileMessage, kind === "avatar" ? "Optimisation de la photo de profil…" : "Optimisation de la bannière…", "");
    try {
      const dataUrl = await processImageFile(file, opts);
      if (!state.profile) return;
      state.profile[kind] = dataUrl;
      renderMedia();
      if (kind === "avatar") updateMiniAvatar();
      renderPreview();
      setMsg(els.profileMessage, kind === "avatar"
        ? "Photo de profil prête. Clique sur « Publier / mettre à jour » pour l'enregistrer."
        : "Bannière prête. Clique sur « Publier / mettre à jour » pour l'enregistrer.", "success");
    } catch (err) {
      setMsg(els.profileMessage, imageErrorMessage(err), "error");
    } finally {
      input.value = "";
    }
  }

  function removeImage(kind) {
    if (!state.profile) return;
    state.profile[kind] = "";
    renderMedia();
    if (kind === "avatar") updateMiniAvatar();
    renderPreview();
    setMsg(els.profileMessage, kind === "avatar" ? "Photo de profil retirée (publie pour enregistrer)." : "Bannière retirée (publie pour enregistrer).", "");
  }

  function updateMiniAvatar() {
    const img = els.userAvatarMini;
    if (!img) return;
    const src = state.profile && isSafeImageSrc(state.profile.avatar) ? state.profile.avatar : "";
    if (src) {
      img.src = src;
      img.alt = "Photo de profil";
      img.classList.remove("hidden");
    } else {
      img.removeAttribute("src");
      img.alt = "";
      img.classList.add("hidden");
    }
  }

  // ---------- Synchronisation automatique de la progression publiée ----------
  function scheduleAutoSync() {
    if (state.syncTimer) {
      clearTimeout(state.syncTimer);
      state.syncTimer = null;
    }
    const p = state.profile;
    if (!p || !p.published || !state.username || !getSupabaseConfig().configured) return;
    state.syncTimer = setTimeout(() => {
      state.syncTimer = null;
      autoSyncProfile();
    }, SYNC_DEBOUNCE_MS);
  }

  async function autoSyncProfile() {
    const username = state.username;
    if (!username || !getSupabaseConfig().configured) return;
    const p = getProfile(username);
    if (!p.published) return;
    const snapshot = buildProgressSnapshot(username);
    const sig = JSON.stringify(snapshot);
    if (sig === p.lastSentSig) return;
    try {
      const slug = await rpcUpsert(p, snapshot);
      const fresh = getProfile(username);
      if (!fresh.published || fresh.token !== p.token) return;
      fresh.slug = validSlug(slug) ? slug : fresh.slug;
      fresh.lastSentSig = sig;
      fresh.lastSyncAt = new Date().toISOString();
      saveProfile(username, fresh);
      if (state.username === username) {
        state.profile = fresh;
        if (els.profileStatusBadge && fresh.published) {
          els.profileStatusBadge.textContent = fresh.visibility === "private" ? "Publié · privé" : "Publié · public";
        }
        if (state.directoryLoaded) loadCommunity(true);
      }
    } catch (err) {
      // Synchronisation silencieuse : on réessaiera à la prochaine modification.
    }
  }

  // ---------- Configuration Supabase (UI) ----------
  function renderConfigSummary() {
    const cfg = getSupabaseConfig();
    if (els.profileConfigState) {
      els.profileConfigState.textContent = cfg.configured
        ? (cfg.source === "local" ? "Configuré (navigateur)" : "Configuré (fichier)")
        : "Non configuré";
      els.profileConfigState.classList.toggle("is-ok", cfg.configured);
    }
    const raw = getRawConfig();
    const active = document.activeElement;
    if (els.supabaseUrlInput && active !== els.supabaseUrlInput) els.supabaseUrlInput.value = raw.url || "";
    if (els.supabaseAnonInput && active !== els.supabaseAnonInput) els.supabaseAnonInput.value = raw.anonKey || "";
  }

  function readConfigForm() {
    return {
      url: normalizeSupabaseUrl(els.supabaseUrlInput ? els.supabaseUrlInput.value : ""),
      anonKey: String(els.supabaseAnonInput ? els.supabaseAnonInput.value : "").trim()
    };
  }

  function validateConfigInputs(cfg) {
    if (!/^https?:\/\/[^\s/]+/i.test(cfg.url)) return "URL Supabase invalide (ex. https://xxxxx.supabase.co).";
    try {
      const u = new URL(cfg.url);
      if (u.protocol !== "https:" && u.protocol !== "http:") return "URL Supabase invalide (http ou https attendu).";
    } catch (e) {
      return "URL Supabase invalide (ex. https://xxxxx.supabase.co).";
    }
    if (cfg.anonKey.length < 20 || /\s/.test(cfg.anonKey) || /^https?:\/\//i.test(cfg.anonKey)) {
      return "Clé anon invalide : colle la clé « anon public » complète du projet Supabase.";
    }
    return "";
  }

  function handleSaveConfig(e) {
    if (e) e.preventDefault();
    const cfg = readConfigForm();
    const problem = validateConfigInputs(cfg);
    if (problem) {
      setMsg(els.supabaseConfigMessage, problem, "error");
      return;
    }
    saveJSON(CONFIG_OVERRIDE_KEY, cfg);
    state.directoryLoaded = false;
    state.directoryError = null;
    renderConfigSummary();
    renderPreview();
    setMsg(els.supabaseConfigMessage, "Configuration enregistrée dans ce navigateur. Tu peux maintenant publier ton profil.", "success");
    setMsg(els.profileMessage, "Supabase est configuré : publie ton profil pour générer ta page publique.", "success");
    if (state.username) loadCommunity(true);
  }

  async function handleTestConfig() {
    const cfg = readConfigForm();
    const problem = validateConfigInputs(cfg);
    if (problem) {
      setMsg(els.supabaseConfigMessage, problem, "error");
      return;
    }
    if (els.supabaseTestBtn) {
      els.supabaseTestBtn.disabled = true;
      els.supabaseTestBtn.textContent = "Test…";
    }
    setMsg(els.supabaseConfigMessage, "Test de connexion à Supabase…", "");
    try {
      await supabaseFetchWith(cfg, "/rest/v1/public_profiles?select=username&limit=1", { method: "GET" });
      setMsg(els.supabaseConfigMessage, "Connexion Supabase OK — la table public_profiles est accessible.", "success");
    } catch (err) {
      setMsg(els.supabaseConfigMessage, describeSupabaseError(err), "error");
    } finally {
      if (els.supabaseTestBtn) {
        els.supabaseTestBtn.disabled = false;
        els.supabaseTestBtn.textContent = "Tester la connexion";
      }
    }
  }

  function handleClearConfig() {
    try { localStorage.removeItem(CONFIG_OVERRIDE_KEY); } catch (e) { /* ignore */ }
    const raw = getRawConfig();
    if (els.supabaseUrlInput) els.supabaseUrlInput.value = raw.url || "";
    if (els.supabaseAnonInput) els.supabaseAnonInput.value = raw.anonKey || "";
    state.directoryLoaded = false;
    state.directoryError = null;
    renderConfigSummary();
    const stillConfigured = getSupabaseConfig().configured;
    setMsg(els.supabaseConfigMessage, "Configuration du navigateur effacée." + (stillConfigured ? " La configuration de supabase-config.js reste active." : ""), stillConfigured ? "success" : "");
    if (state.username) loadCommunity(true);
  }

  // ---------- Annuaire (dans l'onglet Profil) ----------
  function renderCommunity() {
    const listEl = els.communityList;
    const info = els.communityInfo;
    if (!listEl) return;
    const cfg = getSupabaseConfig();
    if (!cfg.configured) {
      if (info) info.textContent = "";
      listEl.innerHTML = `<div class="panel empty-state community-empty"><h3>Profils publics non configurés</h3><p>Ajoute l'URL et la clé anon de ton projet Supabase dans « Configuration Supabase » ci-dessus pour publier ton profil et découvrir ceux des autres apprenants.</p></div>`;
      return;
    }
    if (state.directoryLoading) {
      if (info) info.textContent = "Chargement des profils publics…";
      listEl.innerHTML = "";
      return;
    }
    if (state.directoryError) {
      if (info) info.textContent = "";
      listEl.innerHTML = `<div class="panel empty-state community-empty"><h3>Impossible de charger l'annuaire</h3><p>${escapeHtml(describeSupabaseError(state.directoryError))}</p></div>`;
      return;
    }
    const q = state.communitySearch || "";
    const sortMode = state.communitySort || "score";
    const sorted = sortProfiles(state.directory, sortMode);
    const filtered = filterProfiles(sorted, q);
    if (info) {
      info.textContent = state.directory.length
        ? (filtered.length ? `${filtered.length} ${plural(filtered.length, "profil")} sur ${state.directory.length}` : `Aucun profil ne correspond à « ${q.trim()} »`)
        : "";
    }
    if (!filtered.length) {
      listEl.innerHTML = `<div class="panel empty-state community-empty"><h3>${state.directory.length ? "Aucun résultat" : "Aucun profil public pour l'instant"}</h3><p>${state.directory.length ? "Essaie avec un autre pseudo, un autre nom ou une autre bio." : "Sois le premier à publier ta carte de progression : configure ton profil ci-dessus puis clique sur « Publier »."}</p></div>`;
      return;
    }
    listEl.innerHTML = filtered.map((p, idx) => communityCardHtml(p, sortMode === "score" ? idx : -1)).join("");
  }

  async function loadCommunity(force) {
    if (!getSupabaseConfig().configured) {
      state.directory = [];
      state.directoryLoaded = false;
      state.directoryError = null;
      renderCommunity();
      return;
    }
    if (state.directoryLoading) return;
    if (state.directoryLoaded && !force) {
      renderCommunity();
      return;
    }
    state.directoryLoading = true;
    state.directoryError = null;
    renderCommunity();
    try {
      state.directory = await fetchPublicProfiles();
      state.directoryLoaded = true;
    } catch (err) {
      state.directoryError = err;
      state.directoryLoaded = false;
    }
    state.directoryLoading = false;
    renderCommunity();
  }

  // ---------- Pages publiques (#/u/<slug> et #/profils) ----------
  function parseRoute() {
    const hash = location.hash || "";
    const m = hash.match(/^#\/u\/([^/?#]+)/);
    if (m) {
      let slug = "";
      try { slug = decodeURIComponent(m[1]).toLowerCase(); } catch (e) { slug = m[1].toLowerCase(); }
      return { type: "profile", slug: slug };
    }
    if (hash === "#/profils" || hash.indexOf("#/profils?") === 0) return { type: "directory" };
    return null;
  }

  function handleRoute() {
    const route = parseRoute();
    state.route = route;
    if (route) {
      document.body.classList.add("is-public-view");
      if (els.publicView) {
        els.publicView.classList.remove("hidden");
        els.publicView.setAttribute("aria-hidden", "false");
      }
      window.scrollTo(0, 0);
      if (route.type === "profile") routeProfile(route.slug);
      else routeDirectory();
    } else {
      hidePublicView();
    }
  }

  function hidePublicView() {
    state.routeToken += 1;
    state.route = null;
    document.body.classList.remove("is-public-view");
    if (els.publicView) {
      els.publicView.classList.add("hidden");
      els.publicView.setAttribute("aria-hidden", "true");
    }
    if (els.publicMain) els.publicMain.innerHTML = "";
    document.title = state.baseTitle;
  }

  function closePublicView() {
    hidePublicView();
    if (location.hash && location.hash !== "#") {
      try {
        history.replaceState(null, "", location.pathname + location.search);
      } catch (e) {
        location.hash = "";
      }
    }
    window.scrollTo(0, 0);
  }

  function focusPublicMain() {
    if (!els.publicMain) return;
    try { els.publicMain.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }

  async function routeProfile(slug) {
    const token = ++state.routeToken;
    document.title = "Profil — IntelLearn";
    if (!els.publicMain) return;
    els.publicMain.innerHTML = `<p class="public-loading" role="status">Chargement du profil…</p>`;
    focusPublicMain();
    if (!validSlug(slug)) {
      document.title = "Profil introuvable — IntelLearn";
      els.publicMain.innerHTML = publicMessageHtml(
        "Profil introuvable",
        "Ce profil n'existe pas ou n'est pas public.",
        "L'identifiant demandé est inconnu, a été supprimé ou a été passé en privé.",
        `<a class="btn btn-secondary" href="#/profils">Voir les profils publics</a> <a class="btn btn-primary js-open-app" href="#">Ouvrir l'application</a>`
      );
      return;
    }
    if (!getSupabaseConfig().configured) {
      els.publicMain.innerHTML = publicMessageHtml(
        "Profils publics",
        "Base de profils non configurée",
        "Ce site n'a pas encore connecté son espace de profils publics à Supabase. Reviens plus tard !",
        `<a class="btn btn-secondary js-open-app" href="#">Ouvrir l'application</a>`
      );
      return;
    }
    try {
      const rows = await supabaseRequest(`/rest/v1/public_profiles?username=eq.${encodeURIComponent(slug)}&select=${PUBLIC_SELECT}&limit=1`);
      if (token !== state.routeToken) return;
      const profile = Array.isArray(rows) ? normalizeRemoteProfile(rows[0]) : null;
      if (!profile) {
        document.title = "Profil introuvable — IntelLearn";
        els.publicMain.innerHTML = publicMessageHtml(
          "Profil introuvable",
          "Ce profil n'existe pas ou n'est pas public.",
          "L'identifiant demandé est inconnu, a été supprimé ou a été passé en privé.",
          `<a class="btn btn-secondary" href="#/profils">Voir les profils publics</a> <a class="btn btn-primary js-open-app" href="#">Ouvrir l'application</a>`
        );
        return;
      }
      document.title = `${profile.displayName || "@" + profile.slug} — Profil IntelLearn`;
      els.publicMain.innerHTML = renderPublicProfilePage(profile);
    } catch (err) {
      if (token !== state.routeToken) return;
      document.title = "Profil — IntelLearn";
      els.publicMain.innerHTML = publicMessageHtml(
        "Profils publics",
        "Impossible de charger ce profil",
        describeSupabaseError(err),
        `<button class="btn btn-secondary js-public-retry" type="button">Réessayer</button> <a class="btn btn-ghost js-open-app" href="#">Ouvrir l'application</a>`
      );
    }
  }

  function renderPublicDirectoryShell() {
    const currentSort = state.publicDirectorySort || "score";
    return `
      <section class="public-directory-head">
        <p class="eyebrow">Communauté</p>
        <h1>Profils publics &amp; progression</h1>
        <p class="hero-lead">Découvre où en sont les autres apprenants : leçons lues, cas pratiques résolus et questions maîtrisées.</p>
        <div class="public-directory-tools">
          <label class="search-box" for="publicDirSearch">
            <span class="search-icon" aria-hidden="true">⌕</span>
            <input id="publicDirSearch" class="input search-input" type="search" placeholder="Rechercher un pseudo, un nom, une bio..." autocomplete="off">
          </label>
          <select id="publicDirSort" class="input" aria-label="Trier les profils">
            <option value="score"${currentSort === "score" ? " selected" : ""}>Classement (score)</option>
            <option value="recent"${currentSort === "recent" ? " selected" : ""}>Plus récents</option>
            <option value="name"${currentSort === "name" ? " selected" : ""}>Nom / pseudo</option>
          </select>
          <button class="btn btn-ghost btn-small" type="button" id="publicDirRefresh">Actualiser</button>
        </div>
        <p class="search-info" id="publicDirInfo" aria-live="polite"></p>
      </section>
      <div id="publicDirList" class="community-grid"></div>`;
  }

  function renderPublicDirectoryList() {
    const listEl = byId("publicDirList");
    const info = byId("publicDirInfo");
    if (!listEl) return;
    const q = state.publicDirectoryQuery || "";
    const sortMode = state.publicDirectorySort || "score";
    const sorted = sortProfiles(state.publicDirectory, sortMode);
    const filtered = filterProfiles(sorted, q);
    if (info) {
      info.textContent = state.publicDirectory.length
        ? (filtered.length ? `${filtered.length} ${plural(filtered.length, "profil")} public${filtered.length > 1 ? "s" : ""} affiché${filtered.length > 1 ? "s" : ""}` : "Aucun profil ne correspond à cette recherche.")
        : "";
    }
    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="panel empty-state community-empty">
          <h3>${state.publicDirectory.length ? "Aucun résultat" : "Aucun profil public pour l'instant"}</h3>
          <p>${state.publicDirectory.length ? "Essaie avec un autre pseudo, un autre nom ou une autre bio." : "Sois le premier à publier ta carte de progression depuis l'application."}</p>
          <a class="btn btn-primary js-open-app" href="#">Ouvrir l'application</a>
        </div>`;
      return;
    }
    listEl.innerHTML = filtered.map((p, idx) => communityCardHtml(p, sortMode === "score" ? idx : -1)).join("");
  }

  async function loadPublicDirectory(token) {
    const info = byId("publicDirInfo");
    const listEl = byId("publicDirList");
    if (!info || !listEl) return;
    if (!getSupabaseConfig().configured) {
      info.textContent = "";
      listEl.innerHTML = `<div class="panel empty-state community-empty"><h3>Profils publics non configurés</h3><p>L'espace de profils publics n'est pas encore connecté à Supabase sur ce site.</p></div>`;
      return;
    }
    info.textContent = "Chargement des profils…";
    listEl.innerHTML = "";
    try {
      const profiles = await fetchPublicProfiles();
      if (token !== state.routeToken) return;
      state.publicDirectory = profiles;
      const input = byId("publicDirSearch");
      state.publicDirectoryQuery = input ? (input.value || "") : "";
      renderPublicDirectoryList();
    } catch (err) {
      if (token !== state.routeToken) return;
      info.textContent = "";
      listEl.innerHTML = `<div class="panel empty-state community-empty"><h3>Impossible de charger l'annuaire</h3><p>${escapeHtml(describeSupabaseError(err))}</p><button class="btn btn-secondary js-public-retry" type="button">Réessayer</button></div>`;
    }
  }

  async function routeDirectory() {
    const token = ++state.routeToken;
    document.title = "Profils publics — IntelLearn";
    if (!els.publicMain) return;
    state.publicDirectory = [];
    state.publicDirectoryQuery = "";
    els.publicMain.innerHTML = renderPublicDirectoryShell();
    focusPublicMain();
    await loadPublicDirectory(token);
  }

  // ---------- Initialisation & événements ----------
  function cacheEls() {
    [
      "publicView", "publicMain", "publicBrandHome", "publicOpenAppBtn", "publicDirectoryLink",
      "userAvatarMini",
      "profileForm", "profileMessage", "profileStatusBadge", "profilePreview",
      "profileAvatarPreview", "bannerPreview", "avatarInput", "bannerInput", "avatarRemoveBtn", "bannerRemoveBtn",
      "profileDisplayName", "profileSlugInput", "profileBio", "profileBioCount", "profileLinks", "profileAddLinkBtn",
      "profileFrameOptions", "profileTierStatus",
      "profileVisibility", "profileShowProgress", "profileSaveBtn", "profileViewPublicBtn", "profileCopyLinkBtn",
      "profileDeleteBtn", "profileTokenHint",
      "profileConfigBox", "profileConfigState", "profileConfigForm", "supabaseUrlInput", "supabaseAnonInput",
      "supabaseTestBtn", "supabaseSaveBtn", "supabaseClearBtn", "supabaseConfigMessage",
      "communityList", "communityInfo", "communitySearch", "communityRefreshBtn"
    ].forEach((id) => { els[id] = byId(id); });
  }

  function bindProfileEvents() {
    if (els.profileForm) {
      els.profileForm.addEventListener("submit", handlePublish);
      ["input", "change"].forEach((evt) => {
        els.profileForm.addEventListener(evt, (e) => {
          if (e.target === els.profileBio && els.profileBioCount) {
            els.profileBioCount.textContent = `${els.profileBio.value.length} / 400`;
          }
          if (e.target === els.profileSlugInput && els.profileSlugInput) {
            const cleaned = els.profileSlugInput.value.toLowerCase().replace(/[^a-z0-9._-]/g, "").slice(0, 24);
            if (cleaned !== els.profileSlugInput.value) els.profileSlugInput.value = cleaned;
          }
          renderPreview();
        });
      });
    }
    if (els.profileSlugInput) {
      els.profileSlugInput.addEventListener("blur", () => {
        if (!els.profileSlugInput) return;
        els.profileSlugInput.value = els.profileSlugInput.value.toLowerCase().replace(/^[^a-z0-9]+/, "").slice(0, 24);
        renderPreview();
      });
    }
    if (els.profileLinks) {
      els.profileLinks.addEventListener("input", (e) => {
        const t = e.target;
        if (!t || !t.dataset || t.dataset.linkIndex === undefined) return;
        const i = Number(t.dataset.linkIndex);
        if (!state.editorLinks[i]) return;
        if (t.dataset.linkField === "label" || t.dataset.linkField === "url") {
          state.editorLinks[i][t.dataset.linkField] = t.value;
        }
        renderPreview();
      });
      els.profileLinks.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-link-remove]");
        if (!btn) return;
        const i = Number(btn.dataset.linkRemove);
        state.editorLinks.splice(i, 1);
        redrawLinksEditor();
        renderPreview();
        const addBtn = els.profileAddLinkBtn;
        if (addBtn && !addBtn.disabled) addBtn.focus();
      });
    }
    if (els.profileAddLinkBtn) {
      els.profileAddLinkBtn.addEventListener("click", () => {
        if (state.editorLinks.length >= MAX_LINKS) return;
        state.editorLinks.push({ label: "", url: "" });
        redrawLinksEditor();
        renderPreview();
        const urls = els.profileLinks ? els.profileLinks.querySelectorAll(".profile-link-url") : [];
        if (urls.length) urls[urls.length - 1].focus();
      });
    }
    if (els.profileFrameOptions) {
      els.profileFrameOptions.addEventListener("click", (e) => {
        const btn = e.target && e.target.closest ? e.target.closest("[data-frame-choice]") : null;
        if (!btn || btn.disabled || !state.profile || !state.username) return;
        const choice = btn.getAttribute("data-frame-choice") || "";
        if (choice !== "" && choice !== "none" && !frameUnlocked(choice, getUserTier(state.username))) return;
        state.profile.frame = choice;
        saveProfile(state.username, state.profile);
        renderFrameOptions();
        renderMedia();
        updateMiniAvatar();
        renderPreview();
        setMsg(els.profileMessage, "Cadre enregistré localement. Publie ton profil pour l'afficher publiquement.", "success");
        if (state.profile.published) scheduleAutoSync();
      });
    }
    if (els.avatarInput) els.avatarInput.addEventListener("change", () => { handleImagePick("avatar"); });
    if (els.bannerInput) els.bannerInput.addEventListener("change", () => { handleImagePick("banner"); });
    if (els.avatarRemoveBtn) els.avatarRemoveBtn.addEventListener("click", () => { removeImage("avatar"); });
    if (els.bannerRemoveBtn) els.bannerRemoveBtn.addEventListener("click", () => { removeImage("banner"); });
    if (els.profileCopyLinkBtn) els.profileCopyLinkBtn.addEventListener("click", copyPublicLink);
    if (els.profileDeleteBtn) els.profileDeleteBtn.addEventListener("click", handleDeleteProfile);

    ["#tab-profil-tab", '[data-nav-tab="profil"]', "#userProfileBtn"].forEach((selector) => {
      const el = document.querySelector(selector);
      if (!el) return;
      el.addEventListener("click", () => {
        if (!state.username) return;
        setTimeout(() => { loadCommunity(false); }, 0);
      });
    });
  }

  function bindConfigEvents() {
    if (els.profileConfigForm) els.profileConfigForm.addEventListener("submit", handleSaveConfig);
    if (els.supabaseTestBtn) els.supabaseTestBtn.addEventListener("click", handleTestConfig);
    if (els.supabaseClearBtn) els.supabaseClearBtn.addEventListener("click", handleClearConfig);
  }

  function bindCommunityEvents() {
    if (els.communitySearch) {
      els.communitySearch.addEventListener("input", () => {
        state.communitySearch = els.communitySearch.value || "";
        renderCommunity();
      });
    }
    if (els.communityRefreshBtn) {
      els.communityRefreshBtn.addEventListener("click", () => { loadCommunity(true); });
    }
  }

  function bindPublicEvents() {
    [els.publicBrandHome, els.publicOpenAppBtn].forEach((el) => {
      if (!el) return;
      el.addEventListener("click", (e) => {
        e.preventDefault();
        closePublicView();
      });
    });
    if (els.publicMain) {
      els.publicMain.addEventListener("click", (e) => {
        if (!e.target || !e.target.closest) return;
        const open = e.target.closest(".js-open-app");
        if (open) {
          e.preventDefault();
          closePublicView();
          return;
        }
        const retry = e.target.closest(".js-public-retry");
        if (retry) {
          if (state.route && state.route.type === "profile") routeProfile(state.route.slug);
          else routeDirectory();
          return;
        }
        const refresh = e.target.closest("#publicDirRefresh");
        if (refresh) {
          const input = byId("publicDirSearch");
          const q = input ? input.value : "";
          routeDirectory().then(() => {
            const newInput = byId("publicDirSearch");
            if (newInput && q) {
              newInput.value = q;
              state.publicDirectoryQuery = q;
              renderPublicDirectoryList();
            }
          });
        }
      });
      els.publicMain.addEventListener("change", (e) => {
        if (e.target && e.target.id === "publicDirSort") {
          state.publicDirectorySort = e.target.value || "score";
          renderPublicDirectoryList();
        }
      });
      els.publicMain.addEventListener("input", (e) => {
        if (e.target && e.target.id === "publicDirSearch") {
          state.publicDirectoryQuery = e.target.value || "";
          renderPublicDirectoryList();
        }
      });
    }
  }

  function init() {
    cacheEls();
    state.baseTitle = document.title;
    bindProfileEvents();
    bindConfigEvents();
    bindCommunityEvents();
    bindPublicEvents();

    let savedUser = null;
    try { savedUser = localStorage.getItem(SESSION_KEY); } catch (e) { savedUser = null; }
    if (savedUser) {
      state.username = savedUser;
      state.profile = getProfile(savedUser);
      saveProfile(savedUser, state.profile);
      renderProfileEditor();
      renderConfigSummary();
    } else {
      renderConfigSummary();
      renderLoggedOutState();
    }
    updateMiniAvatar();
    handleRoute();
  }

  // Événements émis par app.js (scripts chargés avant/app.js après) : écoute dès l'analyse.
  document.addEventListener("intel:login", (e) => {
    const username = e && e.detail && e.detail.username;
    if (!username) return;
    state.username = username;
    state.profile = getProfile(username);
    saveProfile(username, state.profile);
    setMsg(els.profileMessage, "", "");
    renderProfileEditor();
    updateMiniAvatar();
    setTimeout(() => {
      const panel = byId("tab-profil");
      if (panel && !panel.classList.contains("hidden")) loadCommunity(false);
    }, 0);
  });

  document.addEventListener("intel:logout", () => {
    state.username = null;
    state.profile = null;
    if (state.syncTimer) {
      clearTimeout(state.syncTimer);
      state.syncTimer = null;
    }
    setMsg(els.profileMessage, "", "");
    renderLoggedOutState();
    updateMiniAvatar();
  });

  document.addEventListener("intel:progress-changed", (e) => {
    if (!state.username) return;
    if (e && e.detail && e.detail.username !== state.username) return;
    if (state.profile) renderFrameOptions();
    renderMedia();
    renderPreview();
    scheduleAutoSync();
  });

  window.addEventListener("hashchange", handleRoute);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Petit point d'entrée public (débogage / intégrations).
  window.IntelProfile = {
    version: "1.0",
    getConfig: getSupabaseConfig,
    buildProgressSnapshot: buildProgressSnapshot,
    openPublicProfile: function (slug) { location.hash = "#/u/" + encodeURIComponent(String(slug || "")); },
    refreshDirectory: function () { return loadCommunity(true); }
  };
})();
