# épluche, une carte de recettes de saison

Défi d'intégration de la formation DWWM, maquette fournie.

Le magazine épluche et ses six recettes sont inventés pour la formation. La maquette, les textes, le guide de
style, les photos et les polices étaient fournis ; le code React (JSX), CSS et JavaScript est le nôtre, écrit en
binôme.

<!-- Complétez ce modèle, puis publiez-le avec la page (il peut devenir le README.md du dépôt public).
     Aucune donnée personnelle : prénom ou pseudonyme, ni adresse e-mail, ni téléphone. -->

## Ce que j'ai réalisé

Cochez ce que vous avez fait (remplacez `[ ]` par `[x]`), supprimez le reste.

- [ ] L'intégration de la maquette en React et en CSS : le composant `RecipeCard`, puis la page en composants
      (`Header`, `RecipeCard`, `Footer`).
- [ ] L'adaptation au téléphone (mobile first), vérifiée à 375 px et à 1280 px.
- [ ] Le JavaScript : filtrer les recettes par saison (`useState`, logique testée avec Vitest).
- [ ] Le JavaScript : charger les recettes depuis un fichier JSON (`useEffect`, `fetch`, chargement et
      erreur), les trier par temps et compter celles de chaque saison (logique testée avec Vitest).
- [ ] L'accessibilité : textes alternatifs des photos, menu nommé (`aria-label`), boutons du filtre
      annoncés (`role="group"`, `aria-pressed`, `aria-live`), focus visible au clavier, contrastes vérifiés
      avec WAVE et Lighthouse.

## Les techniques employées

Gardez celles que vous avez utilisées, supprimez les autres.

- React : composants, props, listes et clés, rendu conditionnel, `useState`, `useEffect` ; Vite.
- CSS : Grid et zones nommées (`grid-template-areas`), Flexbox, mobile first (`@media`), chevauchements
  (`position`, marge négative), `object-fit` et `object-position`, polices hébergées (`@font-face`),
  variables CSS.
- États au survol, à l'appui et au focus, transitions, fondu des cartes (`@keyframes`, `animation-delay`),
  `prefers-reduced-motion`.
- JavaScript : fonctions pures dans `logic.js` (`filter`, `toSorted`), tests avec Vitest.

## Le site en ligne

Le site en ligne : <!-- collez ici l'adresse de GitHub Pages, par exemple https://pseudo.github.io/epluche/ -->

## Le binôme

Le binôme : <!-- vos prénoms ou pseudonymes, rien d'autre -->

## Crédits

Ces crédits restent dans la version publiée.

- Photos (Licence Unsplash) :
  [la tarte fine aux tomates](https://unsplash.com/photos/Ngy0B2YWalk), par [LUM3N](https://unsplash.com/@lum3n) ;
  [le velouté de potiron](https://unsplash.com/photos/81B2H64Ff54), par [Monika Borys](https://unsplash.com/@fotoinshadows) ;
  [le risotto aux petits pois](https://unsplash.com/photos/OfWUwFKw0BY), par [Neon Wang](https://unsplash.com/@neonwangphotography) ;
  [les figues rôties](https://unsplash.com/photos/TiM_MnLL3yo), par [phil cruz](https://unsplash.com/@bluzninja) ;
  [la salade d'agrumes](https://unsplash.com/photos/vaGL6AJkUb4), par [Kristen Kaethler](https://unsplash.com/@mysweetmess) ;
  [la poêlée de champignons](https://unsplash.com/photos/NAs5-bHR-JA), par [Sébastien Marchand](https://unsplash.com/@sebas_m04).
- Polices : EB Garamond et EB Garamond Italic, The EB Garamond Project Authors ; Manrope, The Manrope Project
  Authors ; licence SIL Open Font License 1.1 (`public/fonts/OFL-EBGaramond.txt`, `public/fonts/OFL-Manrope.txt`).
