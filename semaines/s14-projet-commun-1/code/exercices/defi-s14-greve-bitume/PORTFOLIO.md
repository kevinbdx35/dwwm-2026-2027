# Grève et Bitume, une boutique de skate et de surf

Défi d'intégration de la formation DWWM, maquette fournie.

La marque Grève et Bitume, ses six articles et leurs prix sont inventés pour la formation. La maquette, les
textes, le guide de style, les photos et les polices étaient fournis ; le code React (JSX), CSS et JavaScript est
le nôtre, écrit en binôme.

<!-- Complétez ce modèle, puis publiez-le avec la page (il peut devenir le README.md du dépôt public).
     Aucune donnée personnelle : prénom ou pseudonyme, ni adresse e-mail, ni téléphone. -->

## Ce que j'ai réalisé

Cochez ce que vous avez fait (remplacez `[ ]` par `[x]`), supprimez le reste.

- [ ] L'intégration de la maquette en React et en CSS : le composant `ProductCard`, puis la boutique ;
      au palier 3, la page d'un article, reliée par React Router.
- [ ] L'adaptation au téléphone (mobile first), vérifiée à 375 px et à 1280 px, avec le menu du téléphone.
- [ ] Le JavaScript : trier les articles par prix (`useState`, logique testée avec Vitest).
- [ ] Le JavaScript : ranger les articles par rayon et valider le formulaire de réservation (formulaire
      contrôlé, logique testée avec Vitest).
- [ ] L'accessibilité : textes alternatifs des photos, menu annoncé (`aria-expanded`, fermeture par Échap),
      boutons du tri annoncés (`aria-pressed`), erreurs du formulaire reliées à leur champ (`aria-describedby`,
      `aria-invalid`), focus visible au clavier, contrastes vérifiés avec WAVE et Lighthouse.

## Les techniques employées

Gardez celles que vous avez utilisées, supprimez les autres.

- React : composants, props, listes et clés, rendu conditionnel, `useState`, formulaire contrôlé ; React Router
  (`Routes`, `Route`, `Link`, `NavLink`, `useParams`) ; Vite.
- CSS : une grille de 12 colonnes (`repeat`, `grid-column: span`), Flexbox, mobile first (`@media`),
  `object-fit`, bordures épaisses et ombres dures (`box-shadow`), polices hébergées (`@font-face`,
  `font-stretch`), variables CSS, tailles fluides (`clamp()`).
- États au survol, à l'appui et au focus ; l'ouverture du menu (`transform`, `opacity`, `transition`),
  `prefers-reduced-motion`.
- JavaScript : fonctions pures dans `logic.js` (`toSorted`, le *spread*, `find`, `localeCompare`), tests avec
  Vitest.

## Le site en ligne

Le site en ligne : <!-- collez ici l'adresse de GitHub Pages, par exemple https://pseudo.github.io/greve-bitume/ -->

## Le binôme

Le binôme : <!-- vos prénoms ou pseudonymes, rien d'autre -->

## Crédits

Ces crédits restent dans la version publiée.

- Photos (Licence Unsplash) :
  [le bowl de skatepark en béton](https://unsplash.com/photos/empty-concrete-skatepark-with-ramps-and-curves-0n5FXdHcuGs), par [Hansel Ong](https://unsplash.com/@onghansel) ;
  [le plateau de skate au grip noir](https://unsplash.com/photos/a-close-up-of-a-skateboard-on-a-wooden-floor-BCZAJwa_luU), par [Alexey Demidov](https://unsplash.com/@alexeydemidov) ;
  [la roue vert fluo](https://unsplash.com/photos/a-close-up-of-a-skateboard-on-a-table-aZHUI1GLMyc), par [Thomas Fux](https://unsplash.com/@tommcfox) ;
  [le truck et ses roues](https://unsplash.com/photos/close-up-of-skateboard-wheels-and-trucks-EbW2IOY7BE8), par [Pict4life](https://unsplash.com/@pict4life) ;
  [les longboards dans un râtelier](https://unsplash.com/photos/a-bunch-of-surfboards-lined-up-against-a-wall-T0CycUM6x_o), par [Chris Rosiak](https://unsplash.com/@oserone) ;
  [les combinaisons suspendues](https://unsplash.com/photos/wetsuits-hanging-on-outdoor-rack-g3TPmtb0JVE), par [Kamilla Isalieva](https://unsplash.com/@kamillaisalieva) ;
  [les planches dans un rack](https://unsplash.com/photos/surfboards-lined-up-on-a-rack-outdoors-tJqfmBub2HM), par [Gilley Aguilar](https://unsplash.com/@gilleyaguilar).
- Polices : Archivo, The Archivo Project Authors (Omnibus-Type) ; JetBrains Mono, The JetBrains Mono Project
  Authors ; licence SIL Open Font License 1.1 (`public/fonts/OFL-Archivo.txt`, `public/fonts/OFL-JetBrainsMono.txt`).
