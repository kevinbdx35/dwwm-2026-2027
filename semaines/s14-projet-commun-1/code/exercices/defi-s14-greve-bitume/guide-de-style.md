# Guide de style : Grève et Bitume, la boutique

Un style **brutaliste** : une grille de 12 colonnes, des bordures noires épaisses, des ombres dures, des coins carrés,
des titres en capitales élargies et des prix énormes sur du jaune fluo.

## Couleurs

Les variables sont déjà écrites en haut de `src/style.css`.

| Variable | Valeur | Sert à |
|---|---|---|
| `--couleur-fond` | `#eeeeea` | le fond de la page (gris béton très clair) ; le fond du formulaire à partir de 48rem (sur un téléphone, pas de cadre ni de fond : un trait épais au-dessus) |
| `--couleur-blanc` | `#fbfbf9` | le fond des cartes ; le texte des boutons, de l'en-tête et du pied de page |
| `--couleur-noir` | `#111111` | le texte, les bordures, les ombres, l'en-tête, le pied de page, les boutons, les contours au focus |
| `--couleur-gris` | `#55554f` | le texte discret : la référence d'un article |
| `--couleur-fluo` | `#e2ff3d` | le seul accent : le bandeau, la bande du prix, l'étiquette du rayon (texte), le lien de la page en cours, le nom du site dans le pied de page |
| `--bordure` | `3px solid` quasi-noir | la bordure des cartes, des blocs, des champs et des boutons |
| `--ombre` | `6px 6px 0` quasi-noir | l'ombre dure des cartes et de la page d'un article |

Contrastes vérifiés (WCAG AA : 4,5:1 pour le texte, 3:1 pour les gros titres et les contours) :

| Texte | Fond | Contraste |
|---|---|---|
| quasi-noir | gris béton | 16,2:1 |
| quasi-noir | blanc | 18,2:1 |
| quasi-noir | jaune fluo | 16,7:1 |
| jaune fluo | quasi-noir | 16,7:1 |
| blanc | quasi-noir | 18,2:1 |
| gris | blanc | 7,2:1 |
| gris | gris béton | 6,5:1 |

Le jaune fluo n'est **jamais** posé sur le blanc ni sur le gris béton (1,1:1 : invisible) : ni en texte, ni en
contour. Sur un fond clair, le contour au focus est quasi-noir ; sur le noir de l'en-tête, il est jaune fluo.

## Polices

- **Archivo**, dans `public/fonts/` (police variable, graisses 100 à 900) : le texte.
- **Archivo Large** : le même fichier, déclaré une seconde fois dans un `@font-face` fourni, avec
  `font-stretch: 125%` : les lettres sont plus larges. C'est la police des titres, du nom des articles et du menu.
  Vous écrivez seulement `font-family: "Archivo Large", sans-serif;` (page MDN :
  [font-stretch](https://developer.mozilla.org/fr/docs/Web/CSS/Reference/Properties/font-stretch)).
- **JetBrains Mono**, dans `public/fonts/` (police à chasse fixe) : les prix, l'étiquette du rayon, le bandeau, la
  référence, les messages d'erreur (palier 3).
- Les trois `@font-face` sont déjà écrits (`font-display: swap`) ; polices de secours : `sans-serif` et `monospace`.
- Licences : `public/fonts/OFL-Archivo.txt` et `public/fonts/OFL-JetBrainsMono.txt`.

## Tailles

| Élément | Téléphone | À partir de 48rem (768 px) |
|---|---|---|
| texte | 1rem (16 px), interligne 1.5 | pareil |
| titre de la page (`h1`) | 2.75rem (44 px), Archivo Large, graisse 900, capitales, interligne 0.95 | 4.5rem (72 px) |
| nom d'un article (carte) | 1.75rem (28 px), Archivo Large, graisse 900, capitales, interligne 1 | pareil |
| prix (carte) | 2.5rem (40 px), JetBrains Mono, graisse 800 | 3rem (48 px) |
| étiquette du rayon | 0.875rem (14 px), JetBrains Mono, graisse 700, capitales | pareil |
| nom d'un article (sa page) | 2.25rem (36 px), Archivo Large, graisse 900, capitales | pareil |
| prix (sa page) | 2.5rem, JetBrains Mono, sur fond jaune fluo, encadré | pareil |
| nom du site (pied de page) | 2.5rem, Archivo Large, jaune fluo | 4.5rem |

Au palier 3, les titres et les prix deviennent fluides avec `clamp()` : `clamp(2.75rem, 1rem + 7vw, 7rem)` pour le
titre de la page.

## Grille, espaces et formes

- `--espace-petit` : 0.5rem (8 px) ; `--espace-moyen` : 1rem (16 px) ; `--espace-grand` : 2rem (32 px).
- Coins : **carrés partout** (aucun `border-radius`), pour les cartes, les blocs, les boutons et les champs.
- Contenu : 76rem de large au plus, centré.
- Carte : une grille de 12 colonnes (`repeat(12, 1fr)`), fond blanc, `--bordure` tout autour, `--ombre`. Sur un
  téléphone, la photo (14rem de haut, recadrée avec `object-fit: cover`, R6), le texte, puis la bande du prix,
  chacun sur les 12 colonnes, un trait épais entre chaque partie ; dans la bande, le prix à gauche, le bouton à
  droite. À partir de 48rem : la photo sur 4 colonnes (toute la hauteur de la carte, 15rem au moins), le texte sur 5,
  le prix sur 3, le prix au-dessus du bouton ; des traits verticaux entre les trois. Ainsi, les photos, les textes et
  les prix de toutes les cartes s'alignent.
- Étiquette du rayon : fond quasi-noir, texte jaune fluo, espace intérieur 0.125rem 0.5rem.
- Bouton « Voir l'article » : fond quasi-noir, texte blanc en gras et en capitales, `--bordure` ; au survol, il
  s'inverse (fond blanc, texte quasi-noir), **sans transition** ; au focus du clavier, un contour de 3px quasi-noir,
  à 3px.
- En-tête (palier 2) : le bandeau jaune fluo en haut (JetBrains Mono, 0.8125rem, capitales, centré), puis la barre
  quasi-noire : le nom du site en Archivo Large à gauche (1rem). Sur un téléphone, le bouton « Menu » ouvre la liste
  des liens (CSS déjà écrit : la seule animation de la page, un glissement de 8 px et un fondu en 200 ms ; en fondu
  seul si le mouvement est réduit) ; à partir de 48rem, les liens sont en ligne, à droite.
- Haut de la boutique (palier 2) : une grille de 12 colonnes, écart `--espace-moyen` : le titre sur les 12 ; sur un
  téléphone, la phrase puis la photo (14rem de haut, encadrée) sur les 12 ; à partir de 48rem, la phrase sur
  4 colonnes, calée en bas, et la photo sur 8 (20rem de haut).
- Le tri (palier 2), au-dessus du fil, `--espace-grand` dessous : sur un téléphone, une grille de 3 colonnes égales,
  écart `--espace-petit` ; « Trier les articles » sur les 3 colonnes (JetBrains Mono, 0.875rem, graisse 700,
  capitales), puis les trois boutons ; à partir de 48rem, tout sur une ligne (Flexbox, centré en hauteur), le texte à
  `--espace-petit` du premier bouton. Bouton : Archivo, 0.875rem, graisse 700, capitales, interligne 1.2, espace
  intérieur 0.5rem (0.5rem 1rem à partir de 48rem), texte quasi-noir sur fond blanc, `--bordure`, coins carrés ; au
  survol, fond jaune fluo (texte quasi-noir, 16,7:1), sans transition ; le bouton choisi (`aria-pressed="true"`) :
  fond quasi-noir, texte jaune fluo, une ombre dure grise `4px 4px 0` ; au focus du clavier, un contour de 3px
  quasi-noir, à 3px ; à l'appui, `transform: translate(2px, 2px)`, sans transition.
- Le fil des cartes : une liste sans puces, un écart de `--espace-grand` entre les cartes.
- Page d'un article (palier 3) : un bloc blanc encadré, avec `--ombre`, en grille de 12 colonnes. Sur un téléphone,
  la photo (20rem de haut, recadrée) puis le texte ; à partir de 48rem, la photo sur 7 colonnes (34rem de haut au
  moins), un trait vertical, le texte sur 5. Le prix dans un cadre jaune fluo ; Matière, Niveau et Tailles entre des
  traits épais.
- Pied de page (palier 2) : fond quasi-noir, texte blanc, 0.875rem ; le nom du site en très grand, jaune fluo.
- Palier 3, au choix : un bouton enfoncé de 2 px à l'appui (`:active`, `transform: translate(2px, 2px)`), sans
  transition.
