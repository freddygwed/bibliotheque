<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Ma prochaine lecture : consignes du projet

Les blocs ci-dessus sont gérés par Next.js : ne pas les modifier. Les consignes propres au projet commencent ici.

## Contexte

Projet étudiant (module Responsive Web Design). L'application aide les lecteurs qui ne savent pas quoi lire ensuite à trouver un livre par thème, titre ou auteur, puis à consulter sa fiche et celle de son auteur.

L'étudiant doit pouvoir expliquer chaque choix en soutenance : préférer un code simple à un code astucieux.

## Façon de travailler

- Répondre en français. Interface et commentaires en français ; noms de variables, fonctions et composants en anglais.
- Avancer **une étape à la fois** et attendre la validation de l'étudiant avant la suivante.
- Ne pas ajouter de dépendance sans demander.
- Avant d'utiliser une API de Next.js, lire la page correspondante dans `node_modules/next/dist/docs/`.
- Terminer chaque étape par `npm run lint` et `npm run build` sans erreur, puis proposer un message de commit en français.

## Stack imposée

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4 uniquement : ni Bootstrap, ni autre framework CSS
- `fetch()` natif pour les données
- Hébergement : Vercel

## Routes et endpoints

API : Open Library (`https://openlibrary.org`), sans clé.

| Route | Contenu | Endpoint |
| --- | --- | --- |
| `/` | Livres par thème | `/subjects/{theme}.json` |
| `/recherche?q=` | Résultats de recherche | `/search.json` |
| `/livre/[id]` | Fiche d'un livre | `/works/{id}.json` |
| `/auteur/[id]` | Fiche d'un auteur | `/authors/{id}.json` |

## Organisation du code

- `app/` : pages, layouts, `loading.tsx`, `error.tsx`, `not-found.tsx`
- `components/` : composants réutilisables
- `lib/` : types et appels d'API. Aucun composant ne contient d'URL de l'API.

## Règles Next.js

- Composants serveur par défaut. `"use client"` uniquement pour l'interactif (menu, `error.tsx`).
- Le mode Cache Components est activé : mettre en cache avec `"use cache"` et `cacheLife()`. Ne pas utiliser `fetch(url, { next: { revalidate } })`.
- `params` et `searchParams` sont des promesses : les lire avec `await`, dans une frontière `<Suspense>` ou une route dotée d'un `loading.tsx`.
- `error.tsx` reçoit les props `error` (type `unknown`) et `retry`, et non `reset`.
- Images : `<Image>` avec un `sizes` cohérent avec la grille. `fetchPriority="high"` pour l'image principale ; `priority` est dépréciée.

## Règles API et typage

- Aucun `any`. Les interfaces sont établies à partir de réponses réelles et limitées aux champs utilisés.
- Les champs absents de certaines réponses (couverture, description, auteur…) sont facultatifs dans les types et gérés à l'affichage.
- Particularités constatées : la couverture s'appelle `cover_id` dans `/subjects` ; `covers` et `photos` peuvent contenir `-1` (à ignorer) ; `description` et `bio` sont soit une chaîne, soit un objet `{ type, value }` ; `/works` donne l'identifiant de l'auteur, pas son nom.
- Construire les paramètres avec `URLSearchParams` et tester `res.ok`.
- Envoyer un en-tête `User-Agent` avec le nom de l'application et un contact. Limite : 3 requêtes par seconde avec cet en-tête, 1 sans.
- Demander à `/search.json` uniquement les champs utiles, avec `fields`.
- Charger les couvertures par identifiant de couverture, jamais par ISBN (accès limité).
- Construire d'abord avec des données simulées, puis brancher l'API réelle sans changer la signature des fonctions. Faire des commits séparés.

## Responsive et accessibilité

- Mobile-first : styles de base pour petit écran, puis `sm:`, `md:`, `lg:`.
- La mise en page change réellement de structure entre petit et grand écran.
- Choisir les points de rupture selon le contenu et noter la raison, à reprendre dans le `README.md`.
- Ne jamais masquer un débordement avec `overflow-x: hidden` : corriger sa cause.
- Utiliser `min-h-svh` plutôt que `min-h-screen`.
- HTML sémantique : `<button>` pour une action, `<Link>` pour une navigation, un `<label>` par champ.
- Cibles tactiles d'environ 44 px, focus visible, `alt` pertinent, animations sous `motion-safe:`.
- Vérifier à 320, 768 et 1280 px, au clavier et avec un agrandissement à 200 %.

## Git et sécurité

- Petits commits réguliers, un sujet par commit.
- Ne jamais versionner `.env.local`, `node_modules` ni de secret.

## Journal `AI_LOG.md`

- Le fichier est assemblé en fin de projet, avec au moins trois entrées : spécification, prompt, analyse, vérification.
- Avant de coder un composant important, écrire sa spécification dans `docs/specifications/` et la faire valider par l'étudiant. Indiquer qui l'a rédigée (l'étudiant, ou l'IA à sa demande) et ne pas la réécrire après coup.
- Reprendre les prompts réellement envoyés.
- Ne rien inventer : une décision ou un test n'y figure que s'il a eu lieu. Laisser vide ce qui manque et le signaler.
