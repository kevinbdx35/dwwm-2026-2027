# Page blanche - Chercher par nom

De mémoire, sans correction ouverte, sans IA, sans notes, sans vos anciens exercices. 10 minutes, seul.
C'est la fonction du palier 1 « Chercher par nom » de la semaine 10 (lundi matin).

1. Dans ce dossier, créez le fichier `recherche.js` (en ligne de commande : `touch recherche.js`).
2. Écrivez et exportez la fonction `filterByName(museums, wanted)` : elle renvoie un **nouveau** tableau, les
   musées dont le nom (champ `name`), en minuscules, contient `wanted` en minuscules.
   Exemple : avec `[{ name: 'Musée de Dinan', city: 'Dinan' }, { name: 'Musée breton', city: 'Quimper' }]`,
   `filterByName(museums, 'BRET')` renvoie `[{ name: 'Musée breton', city: 'Quimper' }]`.
3. Depuis le dossier `s13-exercices`, lancez : `npx vitest run page-blanche-jeudi.test.js`.

Réussi si : `Tests  3 passed`. Sinon, écrivez sur une feuille ce qui vous a bloqué.
