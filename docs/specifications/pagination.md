# Spécification : pagination

Écrite le 18 décembre 2026, avant le code. La demande vient de l'étudiant (accéder à l'ensemble des livres, sur l'accueil et dans la recherche) ; le détail est proposé et rédigé par l'IA (Claude).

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
