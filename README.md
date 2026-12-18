# Ma prochaine lecture

> Trouver son prochain livre, par thème, par titre ou par auteur, dans la langue de son choix.

**Application en ligne :** https://bibliotheque-zeta.vercel.app

## Présentation

- **Objet :** une application web qui explore le catalogue d'Open Library.
- **Finalité :** aider un lecteur à choisir son prochain livre, en explorant un thème ou en recherchant un titre ou un auteur.
- **Public visé :** les lecteurs qui ne savent pas quoi lire ensuite, sur mobile comme sur ordinateur.

**Parcours principal**

1. Le lecteur choisit un thème sur l'accueil, ou saisit un titre ou un auteur.
2. Il filtre par langue s'il le souhaite, puis parcourt les pages de résultats.
3. Il ouvre la fiche d'un livre pour lire sa description.
4. Il consulte la fiche de l'auteur, puis cherche ses autres livres.

**Maquettes réalisées avant le développement :** [mobile](docs/maquettes/accueil-mobile.svg), [tablette](docs/maquettes/accueil-tablette.svg), [grand écran](docs/maquettes/accueil-grand-ecran.svg).

## Stack technique

- **Next.js 16** (App Router), **React 19**, **TypeScript**
- **Framework CSS : Tailwind CSS v4.** Justification :
  - la mise en page repose sur une grille de couvertures, qui s'écrit directement avec les classes `grid-cols-*` ;
  - l'interface utilise peu de composants préconstruits, principal atout de Bootstrap ;
  - seules les classes utilisées sont générées, ce qui limite le poids du CSS.
- **Hébergement :** Vercel

## Lancement du projet

Open Library ne demande **aucune clé d'API**. Elle invite seulement les applications à s'identifier avec un contact, ce qui augmente le nombre de requêtes autorisées.

1. Installer les dépendances : `npm install`
2. Copier `.env.example` en `.env.local`, puis renseigner `OPEN_LIBRARY_CONTACT` avec une adresse e-mail (facultatif)
3. Lancer `npm run dev`, puis ouvrir http://localhost:3000

| Commande | Rôle |
| --- | --- |
| `npm run build` | Compilation de production |
| `npm run start` | Exécution de la version compilée |
| `npm run lint` | Analyse du code |

## Architecture

| Route | Contenu | Particularités |
| --- | --- | --- |
| `/` | Livres par thème | Thème, langue et page dans l'URL |
| `/recherche` | Résultats de recherche | Recherche, langue et page dans l'URL |
| `/livre/[id]` | Fiche d'un livre | Route dynamique, `loading.tsx` |
| `/auteur/[id]` | Fiche d'un auteur | Route dynamique, `loading.tsx` |

`app/error.tsx` gère les pannes de l'API et `app/not-found.tsx` les pages inexistantes.

- `components/` :
  - navigation : `Navbar`, `NavLinks`, `ThemePicker`, `Pagination`
  - formulaires : `SearchForm`, `LanguageSelect`
  - livres et fiches : `BookGrid`, `BookCard`, `Cover`, `DetailLayout`, `Loading`
- `lib/` :
  - `openlibrary.ts` : appels à l'API, types des réponses et types utilisés par les pages (`BookSummary`, `Book`, `Edition`, `Author`)
  - `themes.ts`, `languages.ts` : listes des thèmes et des langues
  - `pagination.ts` : calculs liés aux pages
- `docs/` : maquettes, spécifications et captures d'écran

**Composants serveur et client.** Les composants sont rendus sur le serveur par défaut. Trois seulement sont des composants client : `NavLinks` (lit l'URL courante), `ThemePicker` (ouvre et ferme la liste) et `error.tsx` (imposé par Next.js).

**Mise en cache.** Les fonctions de `lib/openlibrary.ts` utilisent `"use cache"` : profil `days` pour les thèmes et les fiches, `hours` pour les recherches.

## API

[Open Library](https://openlibrary.org/developers/api), API publique et gratuite.

| Endpoint | Usage | Documentation |
| --- | --- | --- |
| `/subjects/{theme}.json` | Livres d'un thème, toutes langues | [Subjects](https://openlibrary.org/dev/docs/api/subjects) |
| `/search.json` | Recherche, et thèmes filtrés par langue | [Search](https://openlibrary.org/dev/docs/api/search) |
| `/works/{id}.json` | Description et sujets d'un livre | [Work & Edition](https://openlibrary.org/dev/docs/api/books) |
| `/books/{id}.json` | Édition dans la langue choisie | [Work & Edition](https://openlibrary.org/dev/docs/api/books) |
| `/authors/{id}.json` | Nom, dates et biographie d'un auteur | [Authors](https://openlibrary.org/dev/docs/api/authors) |

Les images proviennent de l'[API Covers](https://openlibrary.org/dev/docs/api/covers).

**Limites connues**

- Les descriptions et les biographies sont souvent en anglais, même avec le filtre « Français ».
- Les plus grandes listes s'arrêtent à 10 000 pages, car l'API renvoie une erreur au-delà d'un certain point.

## Responsive

Les styles de base visent le petit écran (*mobile-first*), puis s'enrichissent à partir de trois seuils.

| Point de rupture | Changement de mise en page | Justification |
| --- | --- | --- |
| Base (dès 320px) | Navbar sur deux lignes, formulaire empilé, 1 colonne de livres, thèmes dans une liste repliée, image au-dessus du texte dans les fiches | À 320px, il reste 288px utiles : trop peu pour le nom du site et les liens sur une ligne |
| `sm` (640px) | Navbar et formulaire sur une ligne, numéros de pages affichés | Le nom et les deux liens tiennent côte à côte, ainsi que le champ, la langue et le bouton |
| `md` (768px) | 2 colonnes de livres, image à gauche du texte dans les fiches | Chaque carte dispose d'environ 360px, assez pour la couverture et le texte |
| `lg` (1024px) | 4 colonnes de livres, carte verticale, thèmes toujours visibles à gauche | Il y a la place pour une colonne de thèmes et quatre livres d'environ 170px |

**Pas de menu burger :** avec deux liens, il ajouterait un clic sans gagner de place.

## Captures d'écran

| Mobile | Tablette | Desktop | Score ecoindex
| --- | --- | --- | --- |
| ![Accueil sur petit écran : une colonne](docs/mobile.jpg) | ![Accueil sur tablette : deux colonnes](docs/tablette.jpg) | ![Accueil sur grand écran : quatre colonnes et thèmes à gauche](docs/desktop.jpg) |![score ecoindex](docs/ecoindex.png) |

## Usage de l'IA

L'usage de l'IA générative est documenté dans [`AI_LOG.md`](AI_LOG.md).
