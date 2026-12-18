# Spécification : filtre par langue

Écrite le 18 décembre 2026, avant le code. L'idée vient de l'étudiant, qui a aussi récupéré les réponses réelles de l'API ; le détail est proposé et rédigé par l'IA (Claude).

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
