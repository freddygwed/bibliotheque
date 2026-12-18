# Spécification : page d'accueil (thèmes et grille de livres)

Écrite le 18 décembre 2026, avant le code. Les nombres de colonnes et la question du grand nombre de thèmes viennent de l'étudiant ; le reste est proposé et rédigé par l'IA (Claude).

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
