# Orion, la réservation d'un train de nuit

Défi d'intégration de la formation DWWM, maquette fournie.

La compagnie Orion, ses lignes et ses villes sont inventées pour la formation. La maquette, les textes, le guide
de style, les photos et les polices étaient fournis ; le code HTML, CSS et JavaScript est le mien.

<!-- Complétez ce modèle, puis publiez-le avec la page (il peut devenir le README.md du dépôt public).
     Aucune donnée personnelle : prénom ou pseudonyme, ni adresse e-mail, ni téléphone. -->

## Ce que j'ai réalisé

Cochez ce que vous avez fait (remplacez `[ ]` par `[x]`), supprimez le reste.

- [ ] L'intégration de la maquette en HTML et en CSS : la carte d'une cabine, puis la page de réservation.
- [ ] L'adaptation au téléphone (mobile first), vérifiée à 375 px et à 1280 px.
- [ ] Le JavaScript : le total de la réservation, qui suit chaque place ajoutée (logique testée avec Vitest).
- [ ] Le JavaScript : la validation du formulaire écrite à la main et le billet (logique testée avec Vitest).
- [ ] L'accessibilité : formulaire avec `fieldset`, `legend` et une étiquette par champ, messages d'erreur reliés
      aux champs (`aria-describedby`, `aria-invalid`), total annoncé (`aria-live`), focus visible au clavier,
      contrastes vérifiés avec WAVE et Lighthouse.

## Les techniques employées

Gardez celles que vous avez utilisées, supprimez les autres.

- HTML sémantique : `header`, `main`, `section`, `article`, `footer`, un formulaire accessible.
- CSS : Flexbox avec retour à la ligne (`flex-wrap`), mobile first (`@media`), `position` (badge à cheval,
  en-tête et photo collants), `object-fit`, `border-radius` en arche, polices hébergées (`@font-face`),
  variables CSS.
- États au survol, au focus et à l'appui, bouton inactif, transitions, `prefers-reduced-motion`.
- JavaScript : modules, DOM, événements `input` et `submit`, fonctions pures dans `logic.js`, tests avec Vitest.
- Animation `@keyframes` (l'apparition du billet), `focus()` sur le premier champ en erreur.

## Le site en ligne

Le site en ligne : <!-- collez ici l'adresse de GitHub Pages, par exemple https://pseudo.github.io/defi-orion/ -->

## Crédits

Ces crédits restent dans la version publiée.

- Photos (Licence Unsplash) : [un train arrive de face sur une voie unique, au crépuscule](https://unsplash.com/photos/train-on-rail-during-sunset-fcRVLXKikGY),
  par [Marissa Beletti](https://unsplash.com/@marissabeletti) ;
  [la mer et des collines, par la fenêtre d'un train](https://unsplash.com/photos/train-window-view-of-blue-mountains-oGYXrVjk2UA),
  par [alina ozerova](https://unsplash.com/@neutralin).
- Polices : Bricolage Grotesque (The Bricolage Grotesque Project Authors) et Nunito Sans (The Nunito Sans Project
  Authors), licence SIL Open Font License 1.1 (`fonts/OFL-Bricolage-Grotesque.txt`, `fonts/OFL-Nunito-Sans.txt`).
