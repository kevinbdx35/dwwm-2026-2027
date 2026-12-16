# Page blanche — Garder des favoris

De mémoire, sans correction ouverte, sans IA, sans notes, sans vos anciens exercices. 10 minutes, seul.
Un favori est l'identifiant d'un musée, par exemple `'M0194'`.

1. Dans ce dossier, créez le fichier `favoris.js` (en ligne de commande : `touch favoris.js`).
2. Écrivez et exportez deux petites fonctions :
   - `addFavorite(favorites, id)` renvoie un **nouveau** tableau : les favoris, puis `id` à la fin ;
     si `id` y est déjà, une copie des favoris, sans doublon ; le tableau reçu ne change pas.
     Exemple : `addFavorite(['M0194'], 'M0213')` renvoie `['M0194', 'M0213']` ;
   - `readFavorites(text)` reçoit ce que renvoie `localStorage.getItem` : un texte JSON, ou `null`.
     Pour `null`, elle renvoie `[]` ; sinon, le tableau obtenu avec `JSON.parse(text)`.
3. Depuis le dossier `s12-exercices`, lancez : `npx vitest run page-blanche-jeudi.test.js`.

Réussi si : `Tests  4 passed`. Sinon, écrivez sur une feuille ce qui vous a bloqué.
