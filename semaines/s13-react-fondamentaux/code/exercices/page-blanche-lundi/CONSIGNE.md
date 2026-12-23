# Page blanche - Attendre un musée

De mémoire, sans correction ouverte, sans IA, sans notes, sans vos anciens exercices. 10 minutes, seul.

1. Dans ce dossier, créez le fichier `ville.js` (en ligne de commande : `touch ville.js`).
2. En haut de `ville.js`, importez `loadMuseum` depuis `../data/museum-db.js`.
   `loadMuseum(id)` renvoie une promesse : le musée qui a cet identifiant, un peu plus tard.
3. Écrivez et exportez la fonction `async` `museumCity(id)` :
   - elle attend le musée avec `await` ;
   - elle renvoie sa ville (le champ `Ville`).
   Exemple : `await museumCity('M0194')` donne `'Dinan'`.
4. Depuis le dossier `s13-exercices`, lancez : `npx vitest run page-blanche-lundi.test.js`.
