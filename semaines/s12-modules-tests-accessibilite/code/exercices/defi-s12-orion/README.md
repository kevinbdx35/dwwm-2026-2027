# Défi de la semaine 12 : Orion, la réservation d'un train de nuit

Un défi d'intégration : vous recevez le contenu, les photos, les polices et un guide de style ;
vous reproduisez la maquette en HTML et en CSS, puis vous la rendez interactive en JavaScript.
La maquette (les captures à 375 px et à 1280 px, le bouton au survol et au focus du clavier) est sur la page
du cours : semaine 12, vendredi 08/01 après-midi, section « Défi de la semaine ».

La compagnie Orion, ses lignes et ses villes sont inventées pour le cours. Ce défi se fait seul, sans React.

## Le dossier

- `contenu.md` : tous les textes de la page, déjà écrits. Copiez-les.
- `guide-de-style.md` : les couleurs, les polices, les tailles, les espaces et les formes.
- `images/` : les deux photos (Unsplash, crédits dans `CREDITS.md`) ; `fonts/` : les deux polices et leurs licences.
- `CREDITS.md` : d'où viennent les photos et les polices.
- `etape.html` et `style.css` : les fichiers de départ du palier 1.
- `tarifs.js` (les prix, déjà écrit) et `logic.js` : les fichiers de départ du JavaScript (paliers 2 et 3).
- `PORTFOLIO.md` : la présentation du défi, à compléter si vous le publiez sur GitHub Pages (facultatif).

## Les user stories

1. En tant que voyageur, je veux voir la cabine la plus choisie sur une carte claire, avec un bouton qui réagit
   quand je le survole, l'atteins au clavier ou appuie dessus. (Palier 1)
2. En tant que voyageur, je veux comparer les places du train et remplir un formulaire de réservation, sur mon
   téléphone comme sur un ordinateur. (Palier 2)
3. En tant que voyageur, je veux voir le total de ma réservation changer à chaque place ajoutée. (Palier 2)
4. En tant que voyageur, je veux un message clair sous chaque champ mal rempli, puis mon billet. (Palier 3)
5. En tant que voyageur qui utilise le clavier, je veux voir où je suis quand j'appuie sur Tab. (Paliers 1 à 3)

## Les trois paliers

- **Palier 1 : la carte d'une cabine** (guidé, 45 min). Fichiers `etape.html` et `style.css`, étapes sur la page
  du cours.
- **Palier 2 : la page de réservation, puis le total** (semi-guidé, 1 h 15, puis 40 min). Vous créez `index.html`
  et vous complétez `style.css` ; puis la partie « Palier 2 » de `logic.js` et `app.js`, que vous créez.
  Tests : depuis `s12-exercices`, `npx vitest run defi-s12-orion.test.js`.
- **Palier 3 : la validation et le billet** (autonome, 1 h). La partie « Palier 3 » de `logic.js`, puis la suite
  d'`app.js`. Tests : depuis `s12-exercices`, `npx vitest run defi-s12-orion.defi.test.js`.

## À rendre

Pour le mardi 12/01 : le lien de votre commit dans `dwwm-tp` (page du commit sur GitHub), envoyé au formateur.
Rendez ce que vous avez fait vendredi : le travail à la maison n'est pas obligatoire.
Mardi 12/01, de 15 h 30 à 17 h, on corrige ensemble.

## La liste de contrôle

Pour chaque palier, avant de dire « fini » :

1. **Vous devez voir** : votre page ressemble à la maquette, à 375 px et à 1280 px
   (outils du navigateur, mode appareil).
2. **Le validateur du W3C** : collez votre HTML dans l'onglet *Validate by Direct Input* : aucune erreur.
3. **WAVE** (extension du navigateur) : aucune erreur, aucune erreur de contraste.
4. **Lighthouse**, catégorie *Accessibilité* : 90 ou plus.
5. **Au clavier** : avec Tab, chaque lien, chaque bouton et chaque champ a un contour bien visible ; le bouton
   « Complet » est sauté.
