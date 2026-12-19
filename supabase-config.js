// updated: 2026-12-16
/**
 * IntelLearn — configuration Supabase
 *
 * Colle ici l'URL de ton projet Supabase et la clé « anon public » :
 *   Supabase Dashboard → Project Settings → API
 *
 * Ces deux valeurs sont publiques par conception (elles sont envoyées au navigateur).
 * La sécurité des profils repose sur :
 *   - les règles RLS (lecture seule des profils publics),
 *   - les fonctions SQL `upsert_public_profile` / `delete_public_profile`
 *     qui exigent le code secret du profil (stocké haché côté serveur).
 *
 * Laisse les deux champs vides pour rester en mode 100 % local.
 * Tu peux aussi renseigner ces valeurs directement dans l'onglet « Profil » du site
 * (elles seront alors enregistrées dans le navigateur).
 */
window.INTEL_SUPABASE_CONFIG = {
  url: "",
  anonKey: ""
};
