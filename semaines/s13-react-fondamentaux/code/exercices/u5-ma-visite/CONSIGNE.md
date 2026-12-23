# u5 - Ma visite (palier 3, depuis un dossier vide)

Ce dossier ne contient que cette consigne. Créez vous-même `VisitPlan.jsx` (et, pour voir la page,
`index.html` et `main.jsx`, sur le modèle des autres exercices de la semaine).

Écrivez et exportez le composant `VisitPlan`, avec sa JSDoc et `// @ts-check` en première ligne :

- une prop `initialRooms` : un tableau de salles, chacune `{ id, name }` (l'identifiant est unique) ;
- un état : les salles qui restent à visiter, au départ `initialRooms` ;
- une liste `<ul>` : pour chaque salle, un `<li>` qui contient une case à cocher avec son étiquette (le nom de
  la salle), puis un bouton `Retirer` suivi du nom de la salle (par exemple « Retirer Salle des maquettes ») ;
- un clic sur « Retirer … » enlève cette salle de la liste, sans modifier le tableau reçu ;
- plus aucune salle : le paragraphe « Plus aucune salle à visiter. » à la place de la liste.

Le piège : cochez la deuxième salle, puis retirez la première. La case cochée doit rester sur la bonne salle.

Depuis le dossier `s13-exercices` : `npx vitest run u5-ma-visite.defi.test.jsx` (4 tests).
