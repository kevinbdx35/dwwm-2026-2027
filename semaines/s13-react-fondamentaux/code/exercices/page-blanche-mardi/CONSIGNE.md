# Page blanche - Un module de plus

De mémoire, sans correction ouverte, sans IA, sans notes, sans vos anciens exercices. 7 minutes, seul.

1. Dans ce dossier, créez deux fichiers (en ligne de commande : `touch format.js liste.js`).
2. Dans `format.js`, écrivez et exportez la fonction `placeLabel(museum)` :
   elle renvoie la ville, puis le département entre parenthèses.
   Exemple : pour un musée de Vannes, dans le Morbihan, `'Vannes (Morbihan)'`.
3. Dans `liste.js`, importez `MUSEUMS` depuis `../data/musees-bretagne.js`, et `placeLabel` depuis `./format.js`.
4. Toujours dans `liste.js`, écrivez et exportez la fonction `labelsOf(department)` :
   elle renvoie, pour chaque musée de ce département, le texte de `placeLabel`.
   Exemple : `labelsOf('Morbihan')` donne 10 textes, le premier est `'Vannes (Morbihan)'`.
5. Depuis le dossier `s13-exercices`, lancez : `npx vitest run page-blanche-mardi.test.js`.
