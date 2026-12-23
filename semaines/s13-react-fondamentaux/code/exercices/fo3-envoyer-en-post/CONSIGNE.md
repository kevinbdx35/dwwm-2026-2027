# fo3 - Le vrai envoi : fetch en POST (palier 3, depuis un dossier vide)

Ce dossier ne contient que cette consigne. Jusqu'ici, la fonction d'envoi était simulée. Écrivez celle qui
enverrait vraiment la réservation à un serveur, avec `fetch` et la méthode `POST`.

Créez `bookings.js`, avec `// @ts-check` en première ligne et sa JSDoc. Écrivez et exportez la fonction
asynchrone `sendBooking(booking)` :

- elle envoie `booking` (un objet, par exemple `{ name: 'Camille Exemple', people: 3 }`) à l'adresse
  `https://api.kerzeval.example/bookings`, avec la méthode `POST` ;
- l'en-tête `Content-Type` vaut `application/json` ;
- le corps de la requête est l'objet `booking`, transformé en texte JSON ;
- si la réponse n'est pas « ok » (un statut en dehors de 200 à 299), elle lance une erreur dont le message
  contient le statut, par exemple `HTTP 500` ;
- sinon, elle renvoie les données JSON de la réponse.

Il n'y a pas de vrai serveur à cette adresse : les tests remplacent `fetch` par une fausse fonction, qui
répond comme un serveur. Cherchez dans la documentation de `fetch` comment donner une méthode, des en-têtes et
un corps à une requête.

Depuis le dossier `s13-exercices` : `npx vitest run fo3-envoyer-en-post.defi.test.js` (3 tests).

Pour aller plus loin : dans une copie de `fo2-reserver-une-visite`, donnez `sendBooking` au formulaire à la
place de la fonction simulée de `main.jsx`. La page affiche alors l'erreur : c'est normal, l'adresse n'existe
pas.
