# Spécification : fiche d'un livre dans la langue choisie

Écrite le 18 décembre 2026, avant le code, par l'IA (Claude). L'amélioration a été demandée par l'étudiant.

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
