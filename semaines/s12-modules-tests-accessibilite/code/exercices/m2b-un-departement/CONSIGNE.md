# Palier 2 - Un département au choix

Le style est fourni (`style.css`). Vous écrivez `count.js`, `index.html` et `app.js`.

1. `count.js` : exportez `countInDepartment(museums, department)` (le nombre de musées du département) et
   `departmentText(museums, department)` (le texte `'Morbihan : 10 musées'`), chacune avec sa JSDoc en anglais.
   `departmentText` se sert de `countInDepartment`.
2. `index.html` : un titre `h1`, puis un `div` de classe `choix` avec un `label` et une liste déroulante
   `select` (`id="departement"`) des quatre départements, puis un paragraphe `id="resultat"` de classe `resultat`.
   En bas, le script `app.js`, de type `module`.
3. `app.js` : importez les musées (`../data/musees-bretagne.js`) et `departmentText` (`./count.js`) ; à chaque
   changement du choix (événement `change`), écrivez le texte dans `#resultat`.

Lancez les tests (depuis `s12-exercices`) : `npx vitest run m2b-un-departement.test.js`.
