# Spécification : fiches livre et auteur, chargement et erreurs

Écrite le 18 décembre 2026, avant le code, par l'IA (Claude) à la demande de l'étudiant.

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
