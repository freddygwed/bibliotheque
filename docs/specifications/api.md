# Spécification : branchement sur l'API Open Library

Écrite le 18 décembre 2026, avant le code, par l'IA (Claude) à la demande de l'étudiant.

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
