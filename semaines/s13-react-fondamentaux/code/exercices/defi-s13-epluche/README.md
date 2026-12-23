# Défi des semaines 13 et 15 : épluche, une carte de recettes de saison

Un défi d'intégration en React, en binôme, sur deux vendredis : vous recevez le contenu, les photos, les polices
et un guide de style ; vous reproduisez la maquette avec des composants React, puis vous la rendez interactive.
La maquette (les captures à 375 px et à 1280 px, le survol et le focus du clavier) est sur la page du cours :
semaine 13, vendredi 15/01 après-midi, section « Défi de la semaine ».

Épluche est un magazine de cuisine inventé pour le cours ; ses recettes aussi. Les photos montrent d'autres plats.

## Le dossier

- `contenu.md` : tous les textes, déjà écrits.
- `guide-de-style.md` : les couleurs, les polices, les tailles, les espaces, les formes et les mouvements.
- `public/images/` : les photos (Unsplash, voir `CREDITS.md`) ; `public/fonts/` : les polices et leurs licences
  (`OFL-*.txt`) ; `public/recettes.json` : les données du palier 3.
- `CREDITS.md` : d'où viennent les photos et les polices.
- `index.html`, `vite.config.js`, `src/main.jsx` : le projet Vite, déjà prêt.
- `src/App.jsx` et `src/style.css` : les fichiers de départ du palier 1.
- `src/recettes.js` : les données des six recettes (palier 2), à ne pas modifier.
- `src/logic.js` : les fonctions à écrire aux paliers 2 et 3 (filtrer, compter, trier).
- `PORTFOLIO.md` : la présentation du défi à compléter, si vous le publiez sur GitHub Pages (facultatif).

## Lancer le projet

Dans le terminal de VS Code, depuis le dossier du dépôt : `cd defi-s13-epluche`, puis `npx vite`.
Ouvrez l'adresse affichée (`http://localhost:5173/`). Pour arrêter : Ctrl+C dans le terminal.

## Les user stories

1. En tant que lecteur, je veux voir une recette sur une carte claire : sa photo, sa saison, son temps, son nom et le type de plat. (Palier 1)
2. En tant que lecteur, je veux toute la carte des recettes sur une page, lisible sur mon téléphone comme sur un ordinateur. (Palier 2)
3. En tant que lecteur, je veux choisir une saison et ne voir que ses recettes, et savoir combien il y en a. (Palier 2)
4. En tant que lecteur, je veux voir les recettes de la plus rapide à la plus longue, et le nombre de recettes de chaque saison sur son bouton. (Palier 3)
5. En tant que lecteur qui utilise le clavier, je veux voir où je suis quand j'appuie sur Tab. (Paliers 1 à 3)

## Les trois paliers

- **Palier 1 : la carte d'une recette** (guidé, vendredi 15/01). Le composant `RecipeCard` et ses props ;
  six étapes sur la page du cours.
- **Palier 2 : la page des recettes, puis filtrer par saison** (semi-guidé, vendredis 15/01 et 29/01). Vous
  créez `Header.jsx` et `Footer.jsx`, vous écrivez `App.jsx` et la suite de `style.css` ; puis
  `filterBySeason` et `countLabel` dans `src/logic.js`, et `SeasonFilter.jsx` : un bouton par saison
  (`useState`). Tests : depuis le dossier qui contient `defi-s13-epluche.test.js`,
  `npx vitest run defi-s13-epluche.test.js`.
- **Palier 3 : charger, trier, compter** (autonome, vendredi 29/01). `sortByTime` et `countBySeason` dans
  `src/logic.js` ; les données viennent de `public/recettes.json` (`useEffect`) ; les boutons annoncés aux
  lecteurs d'écran ; le cadrage des photos et le fondu des cartes. Tests :
  `npx vitest run defi-s13-epluche.defi.test.js`.

## En binôme

- Le formateur forme les binômes, à l'intérieur du groupe ; un trinôme si le groupe est impair.
- Un dépôt GitHub privé du défi, `defi-epluche`, créé par le premier pilote ; les autres membres y sont
  ajoutés comme collaborateurs, et le formateur aussi, dès le premier jour ; chaque membre le clone sur son
  poste ; le dossier `defi-s13-epluche` est copié à la racine du dépôt.
- Le pilote tape sur son poste ; le copilote lit la consigne, relit le code et vérifie la maquette ; dans un
  trinôme, le troisième membre vérifie (chronomètre, liste de contrôle), puis les rôles tournent.
- Avant chaque prise de clavier : `git pull`. À chaque échange des rôles (toutes les 20 minutes), celui qui
  vient de taper fait le commit et le push sur son poste.
- Chaque membre fait au moins un commit sur chaque palier.

## À rendre

- Mardi 19/01 : rien à rendre. Point d'étape de 15 h 30 à 17 h : vous montrez où vous en êtes.
- Mardi 02/02 avant 15 h 30 : le lien du dernier commit de votre dépôt commun, envoyé au formateur
  par chaque membre. Rendez ce que vous avez fait les deux vendredis : le travail à la maison n'est pas
  obligatoire. Mardi 02/02, de 15 h 30 à 17 h, on corrige ensemble.

## Publier le défi (facultatif)

Un défi bien fini peut entrer dans votre portfolio : la page du cours (vendredi 29/01, « Publier ce défi sur
GitHub Pages ») explique comment construire la page avec Vite et la publier dans un dépôt **public** à part
(jamais `dwwm-tp`, ni le dépôt privé du binôme). Complétez `PORTFOLIO.md` : il devient le `README.md` du
dépôt public. Les crédits des photos et des polices restent dans la page et dans `PORTFOLIO.md`.

## La liste de contrôle

Pour chaque palier, avant de dire « fini » :

1. **Vous devez voir** : votre page ressemble à la maquette, à 375 px et à 1280 px
   (outils du navigateur, mode appareil).
2. **La console du navigateur** (F12) : aucune erreur, aucun avertissement de React (`key`, `className`).
3. **Le validateur du W3C** : ouvrez la page, puis *Affichage du code source* ne suffit pas avec React :
   dans les outils du navigateur, clic droit sur `<html>`, *Copier* > *Copier l'élément*, puis collez dans
   l'onglet *Validate by Direct Input* : aucune erreur.
4. **WAVE** ou **Lighthouse**, catégorie *Accessibilité* : aucune erreur de contraste, 90 ou plus.
5. **Au clavier** : avec Tab, chaque lien et chaque bouton a un contour rouge tomate bien visible.
