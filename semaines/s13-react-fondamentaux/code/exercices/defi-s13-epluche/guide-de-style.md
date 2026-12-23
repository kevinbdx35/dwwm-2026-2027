# Guide de style : épluche, une carte de recettes de saison

Un magazine de cuisine : de grandes photos de plats, des légendes et un panneau de texte qui chevauchent les
photos, un très grand titre, des filets noirs, deux polices, une seule couleur vive (le rouge tomate) et un vert
feuille pour ce qui pousse.

## Couleurs

Les variables sont déjà écrites en haut de `src/style.css`.

| Variable | Valeur | Sert à |
|---|---|---|
| `--couleur-encre` | `#15171a` | le texte ; les filets ; le bord des boutons du filtre (palier 2) |
| `--couleur-discret` | `#595e66` | le texte discret : le type de plat, la phrase du haut, le nombre de recettes |
| `--couleur-papier` | `#fcfcfa` | le fond de la page (un blanc cassé froid) |
| `--couleur-blanc` | `#ffffff` | le texte des légendes ; le fond du panneau de la recette de la semaine |
| `--couleur-tomate` | `#c8371f` | l'accent : les légendes, les liens, le nom du magazine, le mot mis en valeur, le contour au focus, le bouton choisi (palier 3) |
| `--couleur-feuille` | `#2c6a37` | la mention « Végétarien » |
| `--couleur-feuille-fonce` | `#173a22` | le fond du pied de page |
| `--couleur-sur-feuille` | `#f4f6f1` | le texte du pied de page ; le contour au focus dans le pied de page |

Contrastes calculés (formule du WCAG 2.1) : l'encre sur le fond 17,5:1 ; le rouge tomate sur le fond 5,1:1 ; le
blanc sur le rouge tomate 5,2:1 ; le vert feuille sur le fond 6,3:1 ; le gris discret sur le fond 6,4:1 ; le texte
du pied de page sur le vert foncé 11,6:1. Tous dépassent 4,5:1 (niveau AA). Le rouge tomate sur le vert foncé
(2,4:1) est trop faible : dans le pied de page, le contour au focus est blanc cassé.

## Polices

Dans `public/fonts/`, avec leur licence ; les trois `@font-face` sont déjà écrits en haut de `src/style.css`.

- **EB Garamond** (`--police-titre`), une police à empattements, pour les titres (`h1`, `h2`, `h3`), graisse
  500. Son **italique** (un fichier à part, déjà déclaré) sert au nom du magazine, aux légendes des photos, au mot
  mis en valeur du titre et aux boutons du filtre (palier 2).
- **Manrope** (`--police-texte`), pour tout le reste ; graisse 700 pour le type de plat, « Végétarien », les liens
  et le menu.

## Tailles

| Élément | Téléphone | À partir de 64rem (1024 px) |
|---|---|---|
| texte | 1rem (16 px), interligne 1.6 | pareil |
| nom du magazine (palier 2) | 2.25rem ; 4.5rem dans le pied de page | pareil |
| titre de la page (`h1`, palier 2) | 3.5rem, interligne 1 | 6rem |
| titre d'une section (`h2`, palier 2) | 2.5rem | pareil |
| nom d'une recette (`h3`) | 2rem, interligne 1.05 | 3rem dans la recette de la semaine |
| légende de la photo | 1.25rem, italique | pareil |
| type de plat, « Végétarien », menu, pied de page | 0.875rem (14 px) | pareil |
| photo d'une carte | 18rem de haut ; 22rem pour la recette de la semaine | 32rem pour la recette de la semaine ; 46rem pour le velouté dans la galerie |

## Espaces et formes

- `--espace-petit` : 0.5rem ; `--espace-moyen` : 1rem ; `--espace-grand` : 2rem ; `--espace-tres-grand` : 4rem.
- Aucun coin arrondi : tout est à angles droits (photos, légendes, panneau, boutons).
- Contenu : 76rem de large au plus, centré ; au palier 1, la carte seule fait 26rem de large au plus.
- Carte : pas de bord ni d'ombre ; la photo, puis le texte.
- Légende de la photo : un pavé rouge tomate, texte blanc en italique, à 1rem du bord gauche de la photo, qui
  dépasse de 1.25rem sous elle (`position: absolute` dans un cadre en `position: relative`, R1).
- Lien « Voir la recette » : `--couleur-tomate`, en gras, souligné ; au survol, noir, en 150 ms (`ease-out`) ;
  au focus du clavier, un contour de 3px `--couleur-tomate`, à 3px du lien.
- En-tête (palier 2) : le nom du magazine à gauche, le menu à droite, un filet noir de 1px dessous ; le filet
  s'arrête aux mêmes bords que le contenu de la page (1rem du bord sur un téléphone, 76rem au plus, centré).
- Titre d'une section (palier 2) : un filet noir de 2px au-dessus, 4rem d'espace avant.
- La recette de la semaine (palier 2), à partir de 64rem : deux zones, `photo` (deux tiers) et `texte` (un
  tiers) ; le panneau de texte, fond blanc, filet rouge tomate de 6px en haut, avance de 6rem sur la photo.
- Toutes les recettes (palier 2) : une colonne ; deux à partir de 40rem ; 4rem entre les rangées, 2rem entre
  les colonnes ; à partir de 64rem, trois colonnes `1.3fr 1fr 1fr` et six zones :

  ```
  "veloute  risotto  risotto"
  "veloute  figues   agrumes"
  "tarte    tarte    champignons"
  ```

- Pied de page (palier 2) : un bloc vert foncé sur toute la largeur de la page ; dedans, le contenu fait 76rem
  de large au plus, centré, avec 4rem d'espace en haut et en bas.
- Boutons du filtre (palier 2) : rectangles au bord noir, texte en italique ; le bouton choisi : fond
  `--couleur-tomate`, texte blanc, même sous la souris ; au survol d'un autre bouton, son texte passe en
  `--couleur-tomate` ; à l'appui, `scale(0.97)` ; au focus du clavier, le contour rouge tomate des liens.
- Le nombre de recettes sous les boutons (palier 2) : 0.875rem, gras, `--couleur-discret`.
- Le nombre sur chaque bouton (palier 3) : après la saison, en Manrope droit, 0.875rem, gras, 0.5rem avant lui.

## Mouvements

- Couleur du lien, du menu et des boutons du filtre au survol : 150 ms, `ease-out` ; l'enfoncement du bouton : 150 ms (palier 2).
- Palier 3 : au changement de saison, les cartes apparaissent en fondu (opacité et 0.5rem de glissement vers
  le haut), en 200 ms, `ease-out`, la deuxième 50 ms après la première, la troisième 100 ms après.
- Sous `prefers-reduced-motion: reduce`, aucune transition, aucun fondu.
