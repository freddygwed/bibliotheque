# AI_LOG

Journal de l'usage de l'IA générative (Claude) dans le projet « Ma prochaine lecture ».

**Comment lire ce journal**

- Le code et les spécifications ont été rédigés par l'IA, étape par étape. J'ai choisi le sujet, demandé les évolutions, validé ou fait corriger chaque étape, récupéré les réponses de l'API que l'IA ne pouvait pas lire et déployé l'application.
- Chaque spécification a été écrite avant le code correspondant. Elles se trouvent aussi dans `docs/specifications/`. Chacune indique qui l'a rédigée.
- Les prompts sont recopiés tels quels, fautes comprises.
- Le journal a été assemblé en fin de projet par l'IA, à partir de la conversation.
- « Défaut vu aux tests » désigne une erreur de l'IA, repérée pendant ses tests puis corrigée. « Ma décision » désigne un choix que j'ai fait moi-même.

Avant la première entrée, la demande de départ était :

> je veux faire un projet de bibliothèque de livre mais j'aimerai qu'on le fasse étape par étape voici les règle du projet : […] *(suivi de l'énoncé du sujet)*

## Entrée 1 — Barre de navigation

### 1. Spécification (rédigée avant le code)

*Rédigée le 18 décembre 2026, avant le code, par l'IA (Claude) à la demande de l'étudiant.*

- **Objectif** : accéder à l'accueil et à la recherche depuis toutes les pages, et savoir sur quelle page on se trouve.
- **Comportement responsive** :
  - Petit écran : deux lignes, le nom du site puis les liens « Accueil » et « Recherche ». Pas de menu burger.
  - Moyen écran (à partir de `sm`, 640px) : une seule ligne, nom à gauche et liens à droite.
  - Grand écran : même disposition, dans la largeur du conteneur.
  - Justification des seuils : à 320px, il reste 288px une fois les marges déduites, trop peu pour le nom et les deux liens sur une ligne. À 640px, tout tient. Avec deux liens seulement, un menu burger ajouterait un clic et du JavaScript sans gagner de place utile.
- **Contraintes** :
  - Accessibilité : `<nav>` avec un nom accessible, `aria-current="page"` sur le lien actif, focus visible, cibles tactiles d'au moins 44px de haut. Le lien actif ne se distingue pas uniquement par la couleur.
  - Performance : seuls les liens sont un composant client, car ils lisent l'URL avec `usePathname`.
  - Sémantique : liste `<ul>` de liens `<Link>`.
  - Typage : aucune valeur `any`.
- **Critères d'acceptation** :
  - Aucun défilement horizontal à 320px, ni avec un agrandissement à 200 %.
  - Les liens sont tous accessibles au clavier, dans l'ordre visuel.
  - Le lien de la page courante est signalé visuellement et par `aria-current`.
  - `npm run lint` et `npm run build` s'exécutent sans erreur.

### 2. Prompt

> pour ça je te donne l'autorisation de le faire toi même *(réponse à la demande d'une spécification et de maquettes)*
>
> voici le resultat de la recherche 'dune ' et je suis d'accord pour la navbar

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Navigation sans menu burger | Conservé | Ma décision de valider : avec deux liens, un burger ajouterait un clic sans gagner de place |
| Frontière `<Suspense>` autour des liens | Conservé | Selon la documentation de Next.js, `usePathname` ferait échouer le build sur une route dynamique comme `/livre/[id]` |
| Liste de liens en `flex` sans retour à la ligne | Corrigé | Défaut vu aux tests : débordement à 320px avec le texte à 200 % ; ajout de `flex-wrap` |
| Titre des pages en `text-3xl` sur mobile | Corrigé | Défaut vu aux tests : débordement à 320px avec le texte à 200 % ; réduit à `text-2xl` |

### 4. Vérification (tests menés par l'IA)

- [x] Testé à 320px, 768px, 1280px
- [x] Testé au clavier
- [x] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur
- Autres : hauteur des liens de 44px ; route dynamique temporaire ajoutée puis supprimée pour vérifier le build.

## Entrée 2 — Page d'accueil : thèmes et grille de livres

### 1. Spécification (rédigée avant le code)

*Écrite le 18 décembre 2026, avant le code. Les nombres de colonnes et la question du grand nombre de thèmes viennent de l'étudiant ; le reste est proposé et rédigé par l'IA (Claude).*

- **Objectif** : choisir un thème et parcourir les livres correspondants.
- **Comportement responsive** :
  - Petit écran : une colonne de livres. Carte horizontale : couverture à gauche, texte à droite. Thèmes au-dessus, dans une liste repliée derrière un bouton « Thème : Fantasy ».
  - Moyen écran (à partir de `md`, 768px) : deux colonnes, mêmes cartes, liste des thèmes toujours repliée.
  - Grand écran (à partir de `lg`, 1024px) : quatre colonnes, cartes verticales. Thèmes toujours visibles dans une colonne à gauche.
  - Justification des seuils : à 768px, deux cartes horizontales disposent d'environ 360px chacune, assez pour la couverture et le texte. À 1024px, il reste environ 170px par livre une fois la colonne des thèmes placée : la carte devient verticale.
- **Contraintes** :
  - Lisibilité : une dizaine de thèmes choisis, pas la totalité des sujets de l'API.
  - Accessibilité : bouton `<button>` avec `aria-expanded` et `aria-controls`, thème actif signalé par `aria-current`, cibles tactiles d'au moins 44px.
  - Performance : seul le sélecteur de thèmes est un composant client.
  - Typage : aucune valeur `any`.
- **Critères d'acceptation** :
  - Les premiers livres sont visibles sans dérouler la liste des thèmes, quel que soit leur nombre.
  - La grille affiche 1, 2 puis 4 colonnes à 320, 768 et 1280px.
  - Aucun défilement horizontal à 320px, ni avec un agrandissement à 200 %.
  - Un livre sans couverture reste lisible.

### 2. Prompt

> j'aimerai que sur mobile le thèmes soit au dessus de 1 colonne de livre seulement pour que ça soit simple sur tablette 2 colonnes et sur grand écran 4 colonnes. Et aussi au niveau des thèmes ça ne sera pas illisib le si on a beaucoup de thèmes?

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Grille de 2 colonnes sur mobile et 5 sur grand écran (première maquette) | Corrigé | Ma décision : 1, 2 puis 4 colonnes, plus simple à lire |
| Tous les thèmes affichés en boutons sur mobile (première maquette) | Rejeté | Ma remarque : illisible avec beaucoup de thèmes ; remplacé par une liste repliée sous 1024px |
| Carte horizontale sur mobile et tablette | Conservé | Avec une seule colonne, une couverture en pleine largeur occuperait presque tout l'écran |
| Thème choisi dans l'URL (`?theme=`) | Conservé | Page partageable et bouton Retour fonctionnel, sans état à gérer |

### 4. Vérification (tests menés par l'IA)

- [x] Testé à 320px, 768px, 1280px
- [x] Testé au clavier
- [x] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur
- Autres : colonnes contrôlées de part et d'autre des seuils (767/768px et 1023/1024px) ; livre sans couverture ; thème inconnu dans l'URL.

## Entrée 3 — Types et données simulées

### 1. Spécification (rédigée avant le code)

*Écrite le 18 décembre 2026, avant le code, par l'IA (Claude) à la demande de l'étudiant. La réponse de `/search.json` a été récupérée par l'étudiant.*

- **Objectif** : fournir aux pages des données typées, d'abord simulées, sans qu'elles connaissent l'API.
- **Comportement responsive** : sans objet.
- **Contraintes** :
  - Typage : aucun `any`. Types établis à partir de réponses réelles, limités aux champs utilisés.
  - Les thèmes et la recherche n'ont pas les mêmes noms de champs (`cover_id` et `cover_i`, par exemple) : les deux sont convertis en un type commun, `BookSummary`.
  - Les fonctions simulées ont la signature des futures fonctions réelles.
- **Cas particuliers à gérer** :
  - couverture ou année absente ;
  - identifiant d'image `-1` ;
  - description ou biographie en chaîne ou en objet ;
  - livre avec de très nombreux auteurs ;
  - livre ou auteur inexistant (`null`).
- **Critères d'acceptation** :
  - Un seul composant de carte pourra afficher un livre, qu'il vienne d'un thème ou de la recherche.
  - Le branchement sur l'API ne modifiera ni les types publics ni les composants.
  - `npm run lint` et `npm run build` s'exécutent sans erreur.

### 2. Prompt

> ok c'est fait *(accord pour passer à l'étape proposée)*

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Interfaces limitées aux champs utilisés, sans `any` | Conservé | Établies à partir de réponses réelles de l'API, dont celle de la recherche « dune » que j'ai récupérée |
| Type commun `BookSummary` | Conservé | Les thèmes et la recherche nomment la couverture différemment (`cover_id` et `cover_i`) ; une seule carte suffit pour les deux |
| Auteurs limités à deux, suivis de « et N autres » | Conservé | L'API en renvoie une centaine pour *Pinocchio* |

### 4. Vérification (tests menés par l'IA)

- [ ] Testé à 320px, 768px, 1280px
- [ ] Testé au clavier
- [ ] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur
- Autres : sans objet pour le responsive ; fonctions exécutées avec un livre sans couverture, une recherche vide et un identifiant inconnu.

## Entrée 4 — Recherche par titre ou auteur

### 1. Spécification (rédigée avant le code)

*Écrite le 18 décembre 2026, avant le code, par l'IA (Claude) à la demande de l'étudiant.*

- **Objectif** : trouver un livre par son titre ou son auteur, depuis l'accueil ou la page `/recherche`.
- **Comportement responsive** :
  - Petit écran : champ sur toute la largeur, bouton en dessous.
  - Moyen écran (à partir de `sm`, 640px) : champ et bouton sur une ligne, largeur du formulaire limitée.
  - Grand écran : même formulaire.
  - Résultats : même grille que l'accueil (1, 2 puis 4 colonnes).
  - Justification des seuils : à 320px, le bouton à côté du champ laisserait trop peu de place pour relire sa saisie.
- **Contraintes** :
  - Accessibilité : `<label>` visible, validation avec Entrée, nombre de résultats annoncé (`role="status"`).
  - Performance : pas de composant client écrit pour le formulaire ; la recherche est dans l'URL (`?q=`).
  - Typage : aucune valeur `any`.
- **Critères d'acceptation** :
  - La recherche « dune » affiche trois livres (données simulées).
  - Les cas « aucune saisie » et « aucun résultat » affichent un message clair.
  - Le champ conserve la recherche en cours, y compris avec le bouton Retour.
  - Aucun défilement horizontal à 320px, ni avec un agrandissement à 200 %.

### 2. Prompt

> ok c'est fait *(accord pour passer à l'étape proposée)*

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Bouton à côté du champ sur mobile (maquette) | Corrigé | Trop peu de place à 320px pour relire sa saisie ; bouton placé en dessous |
| Composant `<Form>` de Next.js | Conservé | Place la recherche dans l'URL sans recharger la page, sans `useState` ni `onSubmit` |
| Réutilisation de `BookGrid` | Conservé | Même grille que l'accueil, donc même comportement responsive |

### 4. Vérification (tests menés par l'IA)

- [x] Testé à 320px, 768px, 1280px
- [x] Testé au clavier
- [x] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur
- Autres : recherche vide, sans résultat, avec caractères spéciaux ; bouton Retour.

## Entrée 5 — Fiches livre et auteur, chargement et erreurs

### 1. Spécification (rédigée avant le code)

*Écrite le 18 décembre 2026, avant le code, par l'IA (Claude) à la demande de l'étudiant.*

- **Objectif** : lire la description d'un livre, puis découvrir son auteur.
- **Comportement responsive** :
  - Petit écran : image au-dessus du texte, largeur limitée à 160px.
  - Moyen écran (à partir de `md`, 768px) : deux colonnes, image à gauche et texte à droite.
  - Grand écran (à partir de `lg`, 1024px) : image plus grande ; la longueur des lignes de texte reste limitée.
  - Justification des seuils : sous 768px, une image de 224px à côté du texte donnerait des lignes trop courtes.
- **Contraintes** :
  - Trois auteurs au maximum par fiche, car chaque nom demande un appel à l'API.
  - Lien vers la page d'origine sur Open Library, qui apprécie d'être citée.
  - Accessibilité : un seul `<h1>`, titre d'onglet propre à chaque fiche, chargement et erreur annoncés.
  - Performance : seul `error.tsx` est un composant client, comme l'impose Next.js.
  - Typage : aucune valeur `any`.
- **Critères d'acceptation** :
  - Un identifiant inconnu affiche la page 404.
  - Une erreur affiche un message et un bouton « Réessayer », sans faire disparaître la navbar.
  - Une fiche sans image, sans description ou sans auteur reste lisible.
  - Aucun défilement horizontal à 320px, ni avec un agrandissement à 200 %.

### 2. Prompt

> ok c'est bon *(accord pour passer à l'étape proposée)*
>
> donne moi un exemple d'erreur panne provoquée

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| `error.tsx` avec la prop `retry` | Conservé | Conforme à la documentation de la version installée ; beaucoup de tutoriels utilisent encore `reset` |
| Distinction entre `notFound()` et erreur | Conservé | Un livre inexistant affiche la page 404 ; une panne propose de réessayer |
| Image de largeur fixe (`w-40`) | Corrigé | Défaut vu aux tests : débordement à 320px avec le texte à 200 % ; ajout de `max-w-full` |

### 4. Vérification (tests menés par l'IA)

- [x] Testé à 320px, 768px, 1280px
- [ ] Testé au clavier
- [x] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur
- Autres : panne provoquée volontairement, puis bouton « Réessayer » ; identifiant inconnu.

## Entrée 6 — Branchement sur l'API Open Library

### 1. Spécification (rédigée avant le code)

*Écrite le 18 décembre 2026, avant le code, par l'IA (Claude) à la demande de l'étudiant.*

- **Objectif** : remplacer les données simulées par l'API réelle, sans changer la signature des fonctions de `lib/openlibrary.ts`.
- **Comportement responsive** : inchangé.
- **Contraintes** :
  - Appels uniquement côté serveur, identifiés par un en-tête `User-Agent` contenant un contact. Ce contact est lu dans une variable d'environnement, jamais écrit dans le code.
  - Mise en cache explicite : un jour pour les thèmes, les livres et les auteurs ; une heure pour les recherches.
  - Douze livres par thème et vingt résultats au maximum par recherche.
  - Attente limitée à 15 secondes par requête.
  - Typage : aucune valeur `any`.
- **Critères d'acceptation** :
  - Une fiche inexistante affiche la page 404 ; toute autre erreur de l'API affiche `error.tsx`.
  - Revenir sur une page déjà consultée ne rappelle pas l'API.
  - Le message de recherche ne laisse pas croire que les vingt livres affichés sont les seuls résultats.
  - `npm run lint` et `npm run build` s'exécutent sans erreur.

### 2. Prompt

> ok *(accord pour passer à l'étape proposée)*

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| `"use cache"` et `cacheLife()` | Conservé | Mise en cache explicite, adaptée au mode Cache Components ; limite les appels à l'API |
| Contact dans une variable d'environnement | Conservé | Adresse personnelle absente du code ; reste facultative, car l'API répond aussi sans elle |
| Vingt résultats de recherche au maximum | Rejeté | Ma décision : je voulais accéder à tous les livres ; remplacé par la pagination (entrée 7) |

### 4. Vérification (tests menés par l'IA)

- [ ] Testé à 320px, 768px, 1280px
- [ ] Testé au clavier
- [ ] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur
- Autres : réponses simulées d'abord (succès, 404, 503), car l'IA n'avait pas accès à l'API ; parcours complet vérifié ensuite sur le site en ligne.

## Entrée 7 — Pagination

### 1. Spécification (rédigée avant le code)

*Écrite le 18 décembre 2026, avant le code. La demande vient de l'étudiant (accéder à l'ensemble des livres, sur l'accueil et dans la recherche) ; le détail est proposé et rédigé par l'IA (Claude).*

- **Objectif** : parcourir tous les livres d'un thème ou d'une recherche, page par page.
- **Comportement responsive** :
  - Petit écran : boutons « Précédent » et « Suivant », avec « Page 2 sur 40 » entre les deux.
  - À partir de `sm` (640px) : numéros de pages en plus (première, voisines, dernière).
  - Justification du seuil : à 320px, des numéros de page de 44px de large ne tiendraient pas à côté des boutons.
- **Contraintes** :
  - Douze livres par page : ce nombre remplit des lignes entières de 1, 2 ou 4 colonnes.
  - Le numéro de page est dans l'URL (`&page=2`) : lien partageable, bouton Retour fonctionnel.
  - L'API échoue très loin dans les plus grandes listes : le nombre de pages accessibles est plafonné, et l'interface l'indique.
  - Accessibilité : `<nav>` nommée, `aria-current="page"`, cibles d'au moins 44px.
  - Performance : composant serveur, une seule requête par page, mise en cache.
- **Critères d'acceptation** :
  - Changer de page conserve le thème ou la recherche ; changer de thème revient à la page 1.
  - Un numéro de page invalide ou trop grand n'affiche pas d'erreur technique.
  - Aucune pagination quand tout tient sur une page.
  - Aucun défilement horizontal à 320px, ni avec un agrandissement à 200 %.

### 2. Prompt

> concercant mes recherches et ma pages d'accueil j'aimerai pas être bloqué à quelque livre seulement mais à l'ensemble avec un système de pagination par contre

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Numéro de page dans l'URL | Conservé | Lien partageable et bouton Retour fonctionnel |
| « Page 2 sur 40 » entre les deux boutons sur mobile | Corrigé | Défaut vu aux tests : « Suivant » passait à la ligne ; texte placé au-dessus des boutons |
| Ancienne liste affichée pendant le chargement | Corrigé | Défaut vu aux tests : rien n'indiquait le changement de page ; ajout d'un `<Suspense>` avec une `key` |
| Retour automatique au début de la liste | Corrigé | Défaut vu aux tests : la page, trop courte pendant le chargement, défilait au mauvais endroit ; ajout de `min-h-svh` |
| Plafond de 10 000 pages | Conservé | L'API renvoie une erreur très loin dans les plus grandes listes ; l'interface signale la limite |

### 4. Vérification (tests menés par l'IA)

- [x] Testé à 320px, 768px, 1280px
- [ ] Testé au clavier
- [x] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur
- Autres : première et dernière pages, numéro invalide ; page 4 000 de la recherche « dune » ouverte sur le site en ligne.

## Entrée 8 — Filtre par langue

### 1. Spécification (rédigée avant le code)

*Écrite le 18 décembre 2026, avant le code. L'idée vient de l'étudiant, qui a aussi récupéré les réponses réelles de l'API ; le détail est proposé et rédigé par l'IA (Claude).*

- **Objectif** : n'afficher que les livres qui existent dans la langue choisie, avec le titre et la couverture de cette édition.
- **Comportement responsive** :
  - Petit écran : menu « Langue » sur toute la largeur, bouton en dessous dans la recherche, à côté sur l'accueil.
  - À partir de `sm` (640px) : champ, menu et bouton de la recherche sur une ligne.
  - Justification du seuil : à 320px, trois éléments côte à côte seraient illisibles.
- **Contraintes** :
  - Langues : toutes (par défaut), français, anglais, espagnol, allemand, italien.
  - Le choix est dans l'URL (`&langue=fre`) et se conserve en changeant de thème ou de page.
  - `/subjects` ne filtre pas par langue : avec une langue, l'accueil passe par `/search.json`.
  - Accessibilité : `<select>` natif avec un `<label>` visible, validation par un bouton (pas de changement de page automatique).
  - Performance : aucun composant client supplémentaire.
- **Critères d'acceptation** :
  - Avec « Français », *Dune Messiah* s'affiche sous le titre « Le Messie de Dune ».
  - Une langue inconnue dans l'URL équivaut à « Toutes ».
  - Changer de langue revient à la page 1.
  - Aucun défilement horizontal à 320px, ni avec un agrandissement à 200 %.

### 2. Prompt

> est ce que c'est possible de choisir le filtre de ses livresen fonction de la langue aussi?
>
> *(J'ai ensuite fourni deux réponses réelles de l'API : la recherche « dune » en français et le thème Fantasy en français.)*

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Passage par `/search.json` quand une langue est choisie | Conservé | `/subjects` ne filtre pas par langue ; les réponses que j'ai récupérées ont confirmé que thème et langue se combinent |
| Titre et couverture de l'édition traduite | Conservé | « Le Messie de Dune » est plus utile à un lecteur francophone que *Dune Messiah* |
| Bouton « Filtrer » plutôt qu'un changement automatique | Conservé | La page ne change pas pendant qu'on parcourt le menu au clavier ; aucun composant client ajouté |

### 4. Vérification (tests menés par l'IA)

- [x] Testé à 320px, 768px, 1280px
- [ ] Testé au clavier
- [x] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur
- Autres : langue inconnue dans l'URL ; langue conservée en changeant de thème et de page ; 869 livres de fantasy en français sur le site en ligne.

## Entrée 9 — Fiche d'un livre dans la langue choisie

### 1. Spécification (rédigée avant le code)

*Écrite le 18 décembre 2026, avant le code, par l'IA (Claude). L'amélioration a été demandée par l'étudiant.*

- **Objectif** : garder sur la fiche le titre et la couverture vus dans la liste filtrée par langue.
- **Comportement responsive** : inchangé (image au-dessus du texte, puis à gauche à partir de `md`).
- **Contraintes** :
  - L'identifiant de l'édition est transmis dans l'URL (`?edition=OL8865577M`), puis lu avec l'endpoint `/books/{id}.json`.
  - L'édition doit appartenir au livre affiché ; sinon, elle est ignorée.
  - Sans édition, la fiche reste celle de l'œuvre.
  - Typage : aucune valeur `any`.
- **Critères d'acceptation** :
  - « Le Messie de Dune » ouvre une fiche portant ce titre, avec le titre original, l'éditeur, l'année et le nombre de pages.
  - Le titre original n'est pas répété s'il est identique.
  - Une édition inconnue ou invalide n'empêche pas d'afficher la fiche.

### 2. Prompt

> est ce possible d'améliorer ce point: Les fiches gardent le titre d'origine. Si tu cliques sur « Le Messie de Dune », la fiche affiche Dune Messiah, car elle décrit l'œuvre et non l'édition française. Je peux chercher à améliorer ça si tu veux. *(la fin reprend une phrase de l'IA)*
>
> je vex savoir si tu peux améliorer ce point: les fiches  en titre de la langue choisie

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Fiche limitée au titre d'origine | Rejeté | Ma décision : incohérent après avoir cliqué sur un titre français ; ajout de l'endpoint `/books/{id}.json` |
| Identifiant de l'édition dans l'URL | Conservé | La fiche traduite peut être partagée ; sans lui, la fiche de l'œuvre s'affiche |
| Contrôle que l'édition appartient bien au livre | Conservé | Sinon, une adresse modifiée afficherait un titre sans rapport |

### 4. Vérification (tests menés par l'IA)

- [x] Testé à 320px, 768px, 1280px
- [ ] Testé au clavier
- [x] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur
- Autres : édition inconnue, invalide ou d'un autre livre ; fiche « Le Messie de Dune » vérifiée sur le site en ligne.

## Entrée 10 — Débogage : erreur de cache en développement

### 1. Spécification

*Constat de départ, à la place d'une spécification, car il s'agit d'un débogage.*

- **Objectif** : comprendre l'erreur « A "use cache" function is awaiting a promise created outside it », apparue sur l'accueil avec `npm run dev`.
- **Comportement responsive** : sans objet.
- **Contraintes** : reproduire le problème avant de modifier le code.
- **Critères d'acceptation** : cause identifiée et reproduite.

### 2. Prompt

> *(capture d'écran de l'erreur)*
>
> laisse tomber le correctif vu que l'application sera en ligne

### 3. Analyse du résultat

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Explication donnée par le message : une `Map` partagée bloquerait la fonction | Rejeté | Aucune variable de ce type dans le projet ; le message est trompeur |
| Cause retenue : API trop lente | Conservé | Erreur reproduite à l'identique avec une API ralentie à 13 secondes : en développement, Next.js croit la fonction bloquée au bout de 10 secondes |
| Correctif : attente réduite de 15 à 9 secondes | Rejeté | Ma décision : cette alerte n'existe qu'en développement, pas sur le site en ligne |

### 4. Vérification (tests menés par l'IA)

- [ ] Testé à 320px, 768px, 1280px
- [ ] Testé au clavier
- [ ] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur
- Autres : API simulée à 5, 8 et 13 secondes de délai.

## Mes propres vérifications

| Vérification | Résultat |
| --- | --- |
| `npm run build` sur mon ordinateur | Sans erreur |
| Menu « Langue » | Absent au départ : des fichiers n'avaient pas été copiés. Visible après correction |
| Déploiement sur Vercel | Réussi : https://bibliotheque-zeta.vercel.app |
| Téléphone | Une colonne, pas de défilement horizontal, la liste des thèmes se referme après le choix  |
| Navigation au clavier (Tab, Entrée) | Contour visible sur chaque lien, recherche lancée avec Entrée  |
| Zoom du navigateur à 200 % |Textes lisibles, aucun débordement  |
