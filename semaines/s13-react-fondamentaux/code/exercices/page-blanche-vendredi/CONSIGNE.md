# Page blanche - Le téléphone d'un musée

De mémoire, sans correction ouverte, sans IA, sans notes, sans vos anciens exercices. 10 minutes, seul.
C'est la fonction du palier 1 « Le téléphone d'un musée » de la semaine 10 (mardi après-midi), avec une
différence : la fonction qui charge un musée est donnée en paramètre.

1. Dans ce dossier, créez le fichier `telephone.js` (en ligne de commande : `touch telephone.js`).
2. Écrivez et exportez la fonction `phoneOf(id, loadMuseum)` :
   - `loadMuseum(id)` renvoie une **promesse** du musée demandé, un objet qui a les champs `Nom_officiel` et
     `Telephone` ;
   - `phoneOf` attend ce musée (`async`, `await`) et renvoie le texte « nom : téléphone ».
   Exemple : si `loadMuseum('M0194')` donne `{ Nom_officiel: 'musée de Dinan', Telephone: '02 96 39 45 20' }`,
   `await phoneOf('M0194', loadMuseum)` vaut `'musée de Dinan : 02 96 39 45 20'`.
3. Depuis le dossier `s13-exercices`, lancez : `npx vitest run page-blanche-vendredi.test.js`.

Réussi si : `Tests  3 passed`. Sinon, écrivez sur une feuille ce qui vous a bloqué.
