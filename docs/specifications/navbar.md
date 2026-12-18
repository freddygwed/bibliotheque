# Spécification : barre de navigation

Rédigée le 18 décembre 2026, avant le code, par l'IA (Claude) à la demande de l'étudiant.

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
