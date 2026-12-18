# Ma prochaine lecture

## Fiche de cadrage

### Objectif

Aider un lecteur à trouver son prochain livre, en explorant un thème ou en recherchant un titre ou un auteur.

### Public visé

Les lecteurs occasionnels ou réguliers qui ne savent pas quoi lire ensuite et veulent repérer rapidement un livre, sur mobile comme sur ordinateur.

### API et endpoints

Les données proviennent d'[Open Library](https://openlibrary.org/developers/api), une API publique utilisable sans clé.

| Endpoint | Utilisation | Page |
| --- | --- | --- |
| `/subjects/{theme}.json` | Livres d'un thème | `/` |
| `/search.json` | Recherche par titre ou auteur, filtre par langue | `/recherche?q=` et `/?langue=` |
| `/works/{id}.json` | Description et sujets d'un livre | `/livre/[id]` |
| `/books/{id}.json` | Édition dans la langue choisie | `/livre/[id]?edition=` |
| `/authors/{id}.json` | Nom et biographie d'un auteur | `/auteur/[id]` |

### Parcours utilisateur principal

1. Le lecteur arrive sur l'accueil et choisit un thème, ou saisit un titre ou un auteur.
2. Il parcourt la grille de couvertures.
3. Il ouvre la fiche d'un livre pour lire sa description.
4. Il consulte la fiche de l'auteur, ou revient à la liste.

### Maquettes

Petit écran (320 px) : une colonne de livres, liste des thèmes repliée.

![Maquette de l'accueil sur petit écran](docs/maquettes/accueil-mobile.svg)

Tablette (768 px) : deux colonnes de livres, liste des thèmes repliée.

![Maquette de l'accueil sur tablette](docs/maquettes/accueil-tablette.svg)

Grand écran (1280 px) : quatre colonnes de livres, thèmes toujours visibles à gauche.

![Maquette de l'accueil sur grand écran](docs/maquettes/accueil-grand-ecran.svg)

### Framework CSS : Tailwind CSS v4

- La mise en page repose surtout sur une grille de couvertures, qui s'écrit directement avec les classes `grid-cols-*`.
- L'interface utilise peu de composants préconstruits, principal atout de Bootstrap.
- Seules les classes utilisées sont générées, ce qui limite le poids du CSS.

## Lancer le projet

```bash
npm install
cp .env.example .env.local
npm run dev
```

Dans `.env.local`, renseigner `OPEN_LIBRARY_CONTACT` avec une adresse e-mail : Open Library demande aux applications de s'identifier. Cette variable est lue uniquement par le serveur.

L'application est disponible sur http://localhost:3000. La commande `npm run build` vérifie la compilation de production.
