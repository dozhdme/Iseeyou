# Profils publics IntelLearn — mise en route Supabase

Les profils publics (photo, bannière, bio, liens, progression agrégée) et
l'annuaire `#/profils` s'appuient sur un projet Supabase **gratuit**. Sans
configuration, le site reste 100 % local : rien n'est envoyé sur Internet.

## 1. Créer le projet

1. Crée un projet sur <https://supabase.com/dashboard> (région au choix, proche
   de tes utilisateurs idéalement).
2. Ouvre **SQL Editor → New query**, colle tout le contenu de
   [`schema.sql`](./schema.sql), puis clique sur **Run**.
   Le script est ré-exécutable sans risque (`if not exists`, `create or replace`,
   `drop policy if exists`).

## 2. Récupérer les deux valeurs publiques

Dans **Project Settings → API** :

- **Project URL** → `https://<ton-projet>.supabase.co`
- **anon public** (ou « publishable key ») → la longue clé commençant par `eyJ…` ou `sb_publishable_…`

> La clé `service_role` / `secret` ne doit **jamais** être utilisée côté site.

## 3. Renseigner le site

Deux possibilités (la seconde est prioritaire) :

- **Fichier** : ouvre `supabase-config.js` et colle `url` et `anonKey`.
  C'est la méthode recommandée pour que tous les visiteurs voient les mêmes
  profils et l'annuaire.
- **Navigateur** : onglet **Profil → Configuration Supabase**, colle les deux
  valeurs, clique sur **Tester la connexion**, puis **Enregistrer la
  configuration**. Pratique pour tester localement ; cette configuration reste
  propre au navigateur courant.

## 4. publier un profil

1. Connecte-toi à l'application (compte local), ouvre l'onglet **Profil**.
2. Renseigne nom affiché, identifiant public (`#/u/<identifiant>`), bio (400
   caractères max), jusqu'à 3 liens, photo de profil (format carré), bannière
   (format 2,5:1), visibilité et affichage de la progression.
3. Clique sur **Publier / mettre à jour**.

La progression publique est **agrégée** (score de préparation, leçons lues, cas
résolus, questions maîtrisées, précision, sessions, détail par domaine) :
aucune réponse individuelle n'est publiée. Après chaque modification de la
progression locale, le profil publié est resynchronisé automatiquement (environ
1 s de délai).

## Sécurité — à savoir

- **Lecture** : RLS n'autorise que les lignes `visibility = 'public'`. Les
  droits de colonne excluent `edit_token_hash` : l'API ne peut jamais le lire.
- **Écriture** : aucune écriture directe possible pour `anon`. Seuls les RPC
  `upsert_public_profile` et `delete_public_profile` écrivent, et uniquement si
  le code secret d'édition (généré dans le navigateur du créateur, stocké
  haché en SHA-256 côté serveur) correspond.
- **Code secret** : il reste dans le `localStorage` du navigateur qui a créé le
  profil. Sans lui (autre appareil, navigation privée, stockage effacé), le
  profil ne peut plus être modifié ni supprimé : l'identifiant est bloqué.
  Choisis donc un identifiant auquel tu tiens, et publie depuis un navigateur
  que tu conserves.
- **Images** : recadrées et recompressées en JPEG dans le navigateur avant
  envoi (avatar ≤ 380 000 caractères, bannière ≤ 850 000 caractères de data
  URL), ce qui garde le projet Supabase dans les limites du plan gratuit.
- **Contenu** : le site échappe tout contenu utilisateur (bio, noms, liens) et
  n'accepte que des URL `http(s)` pour les liens et les images distantes.

## Vérifier

- `#/profils` : annuaire public avec recherche.
- `#/u/<identifiant>` : page publique d'un profil, accessible sans compte.
- Un profil passé en **privé** disparaît de l'annuaire et sa page publique
  renvoie « Profil introuvable ».
- **Supprimer mon profil public** retire la ligne côté serveur ; le compte
  local et la progression restent dans le navigateur.

## Si l'application est déployée sur un autre domaine

Les profils s'affichent via des paramètres d'URL (`#/u/…`). Aucune configuration
CORS supplémentaire n'est nécessaire : Supabase autorise les appels REST avec
la clé anon. Les liens publics copiés depuis l'onglet Profil pointent vers
l'adresse depuis laquelle le profil a été publié.
