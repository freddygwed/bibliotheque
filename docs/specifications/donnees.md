# Spécification : types et données simulées

Écrite le 18 décembre 2026, avant le code, par l'IA (Claude) à la demande de l'étudiant. La réponse de `/search.json` a été récupérée par l'étudiant.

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
