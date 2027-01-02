# Défi de la semaine 14 : Grève et Bitume, une boutique de skate et de surf

Un défi d'intégration **long**, en **binôme** (ou en trinôme), sur deux vendredis : vous recevez les données, les
textes, les photos, les polices et un guide de style ; vous construisez en React la boutique en ligne de Grève et
Bitume, une marque de skate et de surf : une carte, puis la page de la boutique et le tri des articles
par prix ; au palier 3, la page d'un article avec le routeur, et un formulaire de réservation. La maquette (les captures à 375 px et à 1280 px, le survol et le focus du clavier) est sur la page du
cours : vendredi 22/01 et vendredi 05/02 après-midi, section « Défi de la semaine ».

La marque, les articles et les prix sont inventés pour le cours. Les photos ne montrent aucun produit de la marque.

## Le dossier

- `contenu.md` : les textes des pages qui ne sont pas dans `src/data.js`. Copiez-les.
- `guide-de-style.md` : les couleurs, les polices, les tailles et les espaces.
- `src/data.js` : les six articles, déjà écrits, dans l'ordre de la page d'accueil.
- `src/style.css` : les polices, les couleurs, la bordure, l'ombre et le menu du téléphone sont déjà écrits en haut.
- `src/App.jsx` et `src/main.jsx` : le point de départ de l'application.
- `src/logic.js` : les fonctions du palier 2 (`sortProducts`) et du palier 3, à écrire.
- `PORTFOLIO.md` : la présentation du défi, à compléter si vous le publiez sur GitHub Pages (facultatif).
- `public/fonts/` : les polices Archivo et JetBrains Mono, et leurs licences.
- `public/images/` : les sept photos (Unsplash) ; `CREDITS.md` : d'où viennent les photos et les polices.

Lancer l'application, depuis le dossier `defi-s14-greve-bitume` : `npm install` (une fois par poste), puis
`npm run dev`, et ouvrez l'adresse affichée (`http://localhost:5173`). Les tests, depuis le même dossier : palier 2,
`npx vitest run defi-s14-greve-bitume.test.js` ; palier 3, `npx vitest run defi-s14-greve-bitume.defi.test.jsx`. Ce terminal reste occupé par `npm run dev` : pour Git, ouvrez un second terminal, depuis le dossier du
dépôt.

## Les user stories

1. En tant que client, je veux voir un article sur une carte claire : sa photo, son rayon, son prix. (Palier 1)
2. En tant que client, je veux voir tous les articles de la boutique, sur mon téléphone comme sur un ordinateur.
   (Palier 2)
3. En tant que client, je veux trier les articles du moins cher au plus cher, ou l'inverse. (Palier 2)
4. En tant que client, je veux ouvrir la page d'un article pour lire sa description, sa matière et ses tailles.
   (Palier 3)
5. En tant que client sur téléphone, je veux ouvrir et fermer le menu, au doigt comme au clavier. (Palier 2)
6. En tant que client, je veux voir les articles rangés par rayon, et réserver un article à l'atelier. (Palier 3)
7. En tant que client qui utilise le clavier, je veux voir où je suis quand j'appuie sur Tab. (Paliers 1 à 3)

## Les trois paliers

- **Palier 1 : la carte d'un article** (guidé, vendredi 22/01). Le composant `ProductCard`, dans
  `src/ProductCard.jsx`, et son style ; étapes sur la page du cours.
- **Palier 2 : la boutique, le tri et le menu** (semi-guidé, vendredi 22/01, puis vendredi 05/02). La liste,
  le tri par prix (`sortProducts` dans `src/logic.js`, tests : `npx vitest run defi-s14-greve-bitume.test.js`), le
  menu du téléphone, sur une seule page.
- **Palier 3 : la page d'un article, par rayon, la réservation** (autonome, vendredi 05/02). Le routeur et la page
  d'un article, `src/logic.js` et ses tests, la page « Par rayon », le formulaire, les titres fluides. Tests : `npx vitest run defi-s14-greve-bitume.defi.test.jsx`, depuis `defi-s14-greve-bitume`.

## En binôme

- Le formateur forme les binômes dans le groupe (un trinôme si le groupe est impair).
- Le pilote tape, sur son poste ; le copilote lit la consigne et compare avec la maquette ; dans un trinôme, le
  troisième membre vérifie (chronomètre, liste de contrôle). Les rôles tournent toutes les 20 minutes.
- Un dépôt GitHub **privé** par binôme, `defi-greve-bitume`, avec le dossier `defi-s14-greve-bitume` et les fichiers
  `defi-s14-greve-bitume.test.js` et `defi-s14-greve-bitume.defi.test.jsx` à sa racine, le formateur en collaborateur dès le premier jour : l'étape
  guidée « Inviter un collaborateur sur GitHub et cloner le dépôt partagé » est sur la page du vendredi 22/01.
- Avant chaque prise de clavier : `git pull`. À chaque échange des rôles, celui qui vient de taper fait le commit
  et le push, sur son poste : chaque membre commite avec son nom, sur chaque partie.

## À rendre

- **Mardi 26/01, point d'étape** : montrez où vous en êtes ; on débloque, sans correction.
- **Mardi 09/02** : le lien du dernier commit du dépôt `defi-greve-bitume` (page du commit sur GitHub), envoyé au
  formateur par chaque membre. Rendez ce que vous avez fait les deux vendredis : le travail à la maison n'est pas
  obligatoire. Mardi 09/02, de 15 h 30 à 17 h, on corrige ensemble.

## La liste de contrôle

Pour chaque palier, avant de dire « fini » :

1. **Vous devez voir** : votre page ressemble à la maquette, à 375 px et à 1280 px (outils du navigateur, mode appareil).
2. **Le validateur du W3C** (validator.w3.org, en anglais) : React écrit le HTML dans le navigateur. Ouvrez les
   outils (F12), onglet *Éléments*, clic droit sur `<html>`, *Copier* > *Copier l'élément externe* ; sur le validateur,
   onglet *Validate by Direct Input*, collez puis *Check* : aucune erreur.
3. **WAVE** (extension du navigateur) : aucune erreur, aucune erreur de contraste.
4. **Lighthouse**, catégorie *Accessibilité* : 90 ou plus.
5. **Au clavier** : avec Tab, chaque lien et chaque bouton a un contour bien visible.
6. **La console** (F12) : aucune erreur, aucun avertissement de clé (`key`).

## Publier (facultatif)

Un défi bien fini peut entrer dans votre portfolio : l'étape « Publier ce défi sur GitHub Pages », à la fin de la
page du cours du vendredi, le publie dans un dépôt **public** à part (`greve-bitume`), jamais dans `defi-greve-bitume`
ni dans `dwwm-tp`, qui restent privés. `PORTFOLIO.md` devient son `README.md`. Les crédits des photos et des polices
restent dans la version publiée.
