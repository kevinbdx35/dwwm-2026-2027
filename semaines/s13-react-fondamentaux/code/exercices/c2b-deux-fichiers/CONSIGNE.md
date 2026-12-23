# Palier 2 - Deux fichiers sur trois : la page d'un musée

`index.html`, `main.jsx` et `style.css` sont fournis. Vous écrivez **deux fichiers** : `Visit.jsx` et `App.jsx`.

1. `Visit.jsx` exporte le composant `Visit`. Il renvoie une `section` de classe `carte` qui contient :
   - un titre `h2` : « Préparer sa visite » ;
   - un paragraphe : « Plein tarif : 5 € » (le prix vient de l'objet `prices` ci-dessous) ;
   - un paragraphe : « Tarif réduit : 3 € » ;
   - un bouton de type `button` : « Réserver ».

   ```js
   const prices = { full: 5, reduced: 3 };
   ```

2. `App.jsx` exporte le composant `App`. Il renvoie, avec un seul parent (un fragment `<>…</>`) :
   - un titre `h1` : « musée de Dinan » ;
   - un paragraphe de classe `intro` : « Archéologie, beaux-arts, ethnologie et histoire. » ;
   - le composant `Visit`, importé de `./Visit.jsx`.

3. Depuis `s13-exercices` : `npx vitest run c2b-deux-fichiers.test.jsx`, puis `npx vite c2b-deux-fichiers`.

**Réussi si** : `Tests  4 passed`, et la page affiche le titre, l'introduction, puis la carte des tarifs.
