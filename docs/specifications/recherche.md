# Spécification : recherche

Écrite le 18 décembre 2026, avant le code, par l'IA (Claude) à la demande de l'étudiant.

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
