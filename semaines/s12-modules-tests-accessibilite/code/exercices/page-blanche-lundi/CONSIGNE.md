# Page blanche - Charger les musées avec fetch

De mémoire, sans correction ouverte, sans IA, sans notes, sans vos anciens exercices. 10 minutes, seul.

1. Dans ce dossier, créez le fichier `musees.js` (en ligne de commande : `touch musees.js`).
2. Écrivez et exportez la fonction `async` `loadMuseums(url)` :
   - elle demande l'adresse `url` avec `fetch`, et attend la réponse (`await`) ;
   - si la réponse n'est pas ok (`response.ok` vaut `false`), elle renvoie `null`, sans lire la réponse ;
   - sinon, elle lit la réponse avec `response.json()` (`await`) et renvoie le tableau `data` qu'elle contient.
   Exemple : la réponse `{ data: [ ... ], meta: { ... } }` donne le tableau `[ ... ]`.
3. Depuis le dossier `s12-exercices`, lancez : `npx vitest run page-blanche-lundi.test.js`.

Les tests n'utilisent pas le réseau : ils remplacent `fetch` par un faux `fetch`, déjà écrit.
