# IntelLearn

Site statique d'entraînement OSINT / GEOINT / OPSEC / SOCMINT / ingénierie sociale.

## Lancer le site

Ouvre `index.html` via un serveur local (par exemple `python3 -m http.server`) puis va sur `http://localhost:8000`.

Le service worker n'est enregistré qu'en HTTPS ou sur `localhost` / `127.0.0.1`. Les comptes restent locaux (navigateur) tant que Supabase n'est pas configuré.

## Accès gratuit et grades (démo locale)

Le plan gratuit couvre uniquement **OSINT, GEOINT et OPSEC** : leçons, cas pratiques, QCM, lexique, checklists, parcours guidés, recherche, test de niveau et révision du jour n'incluent aucun contenu SOCMINT ou SOCIAL. Les compteurs, statistiques, favoris, notes et profil public respectent aussi ce périmètre.

Les grades payants sont cumulatifs et définis dans `shopData.js` :

| Grade | Prix | Modules débloqués | Avantages réellement implémentés |
| --- | --- | --- | --- |
| Gratuit | 0 € | OSINT, GEOINT, OPSEC | Catalogue, parcours, badges, série, objectif du jour, révision du jour, répétition espacée, recherche globale, test de niveau, PWA, progression locale, profil public, favoris, notes de leçon, export/import JSON, export PDF, carte PNG |
| VIP | 1,90 € | + SOCMINT | Tout le gratuit + module SOCMINT (11 leçons, 2 cas, 29 questions, lexique, checklists), parcours SOCMINT et suivi sur 4 domaines, cadre Violet et badge VIP |
| Criminal | 3,90 € | + SOCIAL (les 5 domaines) | Tout VIP + module ingénierie sociale (11 leçons, 2 cas, 29 questions, lexique, checklists), parcours SOCIAL, cadre Crimson et badge Criminal, dossiers d'enquête chiffrés (PBKDF2 + AES-GCM) |
| Elite | 9,90 € | SOCMINT + SOCIAL | Tout Criminal + cadre Elite animé et badge Elite, bibliothèque de 3 scripts/mémos (copier/télécharger), export Markdown des dossiers déverrouillés, calendrier d'activité sur 12 semaines |

Tout ce qui n'est pas encore codé est placé dans `roadmap` (« Sur la roadmap ») : rôles Discord, modèles de rapports, changements de nom d'utilisateur, accès anticipé, bio HTML, transferts/épinglage de fichiers, etc.

### Modifier la boutique

- `SHOP_TIERS` : grades, tarifs, modules inclus (`modules`), avantages implémentés (`features`) et éléments à venir (`roadmap`) ;
- `SHOP_FREE` : rappel du périmètre gratuit affiché sur la carte « Gratuit » ;
- `SHOP_CONFIG.orderUrl` / `checkoutUrl` : liens de commande à afficher dans la modale ; laisse vide pour n'afficher que la copie du message de commande ;
- `SHOP_CONFIG.demoMode` : active l'activation locale explicite « Activer (démo locale) » et rappelle l'absence de paiement ou de contrôle d'accès serveur.

Après modification, régénère les fichiers minifiés (voir ci-dessous).

## Build

Les pages chargent les versions `.min.js` des scripts. Les fichiers `.js` sont les sources et restent seuls à modifier.

```sh
./build.sh
```

`build.sh` nécessite `terser` (`npm install -g terser`).

## Profils publics (optionnel)

Renseigne `supabase-config.js` (URL + clé anon) puis exécute `supabase/schema.sql` dans l'éditeur SQL de Supabase. Sans configuration, le site fonctionne entièrement en local. Le snapshot publié est filtré selon le grade local (domaines et compteurs), et les cosmétiques (`tier`, `frame`) sont publiés dans `progress.cosmetics` sans changement de schéma.

## Sauvegarde

Onglet **Progression** → **Exporter** / **Importer** pour déplacer ta progression d'un appareil à l'autre. L'import ne modifie jamais le grade local (géré séparément dans l'onglet Grades).

## Fonctionnalités de progression

- **Parcours guidés** par domaine accessible (leçons → cas pratiques → QCM) avec suivi étape par étape.
- **Badges, série quotidienne, objectif du jour** configurable (5 / 10 / 20 / 50 actions) et calendrier d'activité sur 12 semaines (Elite).
- **Révision du jour** et répétition espacée (J+1, J+3, J+7, J+14), limitées aux questions accessibles.
- **Favoris** (leçons et outils) et **notes de leçon** enregistrés localement.
- **Checklists cochables et imprimables** (9 fiches : 5 gratuites, 2 SOCMINT, 2 SOCIAL) avec progression sauvegardée localement.
- **Dossiers d'enquête chiffrés localement** (PBKDF2 + AES-GCM, grade Criminal et supérieurs) : le mot de passe n'est jamais stocké et le contenu reste dans le navigateur. Nécessite HTTPS ou `localhost`.
- **Export PDF** (impression navigateur) et **carte de progression PNG** partageable.
- **Journal des nouveautés** accessible depuis l'en-tête et le pied de page.
- **Cosmétiques (démo locale)** : cadres d'avatar Violet (VIP), Crimson (Criminal) et Elite animé (Elite), plus badge de grade affiché sur l'aperçu, la page publique et l'annuaire.
- **Export Markdown** d'un dossier d'enquête déverrouillé (Elite), **scripts & mémos** à copier/télécharger (Elite).

## Limites de la version locale

Les grades sont une démonstration : il n'y a ni backend de paiement ni contrôle d'accès côté serveur. Le déverrouillage des modules et fonctionnalités premium est simulé dans le navigateur à partir du grade local (`demoMode: true`). Les avantages réellement disponibles sont listés dans `features`, ceux qui restent à venir dans `roadmap` (« Sur la roadmap »).
