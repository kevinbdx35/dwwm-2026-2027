# Guide de style : Orion, trains de nuit

Une affiche de voyage moderne : des aplats francs de bleu cobalt et de jaune soleil, un très grand titre, des
photos en forme d'arche, comme une fenêtre de train. Les couleurs, les polices, les espaces et les coins sont déjà
écrits en haut de `style.css`.

## Couleurs

| Variable | Valeur | Sert à |
|---|---|---|
| `--couleur-cobalt` | `#1c2f8f` | le fond de l'en-tête, du grand en-tête, de la cabine mise en avant et du billet (palier 3) ; les prix ; le fond d'un bouton au survol |
| `--couleur-soleil` | `#ffc93c` | le fond des boutons, du lien « Réserver », du badge et de la section du formulaire ; le cadre de l'arche ; le mot « ailleurs. » et les liens sur le cobalt |
| `--couleur-encre` | `#0d1640` | le texte ; le bord des cartes, des boutons et du formulaire ; le texte des boutons jaunes ; le fond du pied de page |
| `--couleur-clair` | `#d4dcf7` | le texte secondaire sur le cobalt et sur l'encre (texte du grand en-tête, public de la cabine mise en avant, pied de page) |
| `--couleur-discret` | `#4a5480` | le texte discret : le public, l'aide d'un champ ; le bord des champs |
| `--couleur-bord` | `#c9cfe3` | le trait en tirets au-dessus de la liste d'une carte |
| `--couleur-gris` | `#eceef5` | le fond du bouton inactif (déjà écrit) |
| `--couleur-erreur` | `#b3261e` | les messages d'erreur et le bord d'un champ en erreur (palier 3) |
| blanc | `#ffffff` | le fond de la page, des cartes et du formulaire ; le texte sur le cobalt |

**Le texte d'un bouton jaune est couleur encre, jamais blanc** : le blanc sur le jaune ne se lit pas (1,5:1).

Contrastes vérifiés (WCAG, niveau AA : 4,5:1 au moins pour le texte) : encre sur jaune 11,3:1 ; encre sur blanc
17,4:1 ; blanc sur cobalt 11,3:1 ; jaune sur cobalt 7,4:1 ; cobalt sur blanc 11,3:1 ; `--couleur-clair` sur
cobalt 8,3:1 et sur encre 12,8:1 ; `--couleur-discret` sur blanc 7,3:1 et sur le gris du bouton inactif 6,3:1 ;
`--couleur-erreur` sur blanc 6,5:1. Le contour du clavier couleur encre sur le cobalt ne fait que 1,5:1 : sur la
cabine mise en avant, il devient blanc (11,3:1).

## Polices

Deux polices, dans le dossier `fonts/` ; les deux `@font-face` sont déjà écrits en haut de `style.css`.

- **Bricolage Grotesque** (nom dans le CSS : `"Bricolage"`) : les titres, le nom de la compagnie, les prix, le
  badge, les boutons, le total.
- **Nunito Sans** (nom dans le CSS : `"Nunito"`) : tout le reste du texte.
- Police de secours : `sans-serif`.

## Tailles

| Élément | Téléphone | À partir de 48rem (768 px) |
|---|---|---|
| texte | 1rem (16 px), interligne 1.5 | pareil |
| titres (`h1`, `h2`, `h3`) | interligne 1.05 | pareil |
| titre du grand en-tête (`h1`, palier 2) | 2.75rem (44 px), lettres serrées (`letter-spacing: -0.02em`) | 4rem (64 px) |
| texte du grand en-tête (palier 2) | 1.125rem (18 px) | pareil |
| titre d'une section (palier 2) | 2.25rem (36 px), lettres serrées | 3rem (48 px) |
| nom de la compagnie (palier 2) | 1.5rem (24 px), très gras (800) | pareil |
| nom d'une cabine | 1.375rem (22 px) | pareil |
| prix | 3.5rem (56 px), très gras (800), interligne 1, cobalt | pareil |
| bouton | 1.0625rem (17 px), en gras | pareil |
| badge, aide d'un champ | 0.875rem (14 px) | pareil |
| montant du total (palier 2) | 2.25rem (36 px), très gras (800), interligne 1, cobalt | pareil |
| photo du grand en-tête (palier 2) | toute la largeur de sa colonne, 22rem de haut, recadrée (`object-fit: cover`, R6) | 31rem de haut |
| photo de la fenêtre (palier 2) | 18rem de haut, recadrée | 32rem de haut, collée à 6rem du haut quand on fait défiler (`position: sticky`, R2) |

## Espaces et formes

- `--espace-petit` : 0.5rem (8 px) ; `--espace-moyen` : 1rem (16 px) ; `--espace-grand` : 2rem (32 px).
- **Une règle pour les coins** : `--rayon-carte` (20px) pour les cartes (les cabines, le formulaire, le billet du
  palier 3) ; `--rayon-champ` (12px) pour les champs ; `999px` (tout ronds) pour les pilules : les boutons, le
  lien « Réserver » et le badge ; `--rayon-arche` (20rem) pour le haut des deux photos, en forme d'arche.
- Carte d'une cabine : 20rem de large au plus, centrée ; fond blanc ; bord de 2px couleur encre ; les éléments en
  colonne, avec un écart de 0.75rem ; un trait de 2px en tirets au-dessus de la liste, comme sur un billet.
- Badge : pastille jaune, bord de 2px couleur encre, posée à cheval sur le haut de la carte, à 1.25rem du bord gauche.
- Bouton : fond jaune, texte couleur encre en gras, bord de 2px couleur encre ; au survol, fond cobalt et texte
  blanc ; au focus du clavier, un contour de 3px couleur encre, à 3px du bouton.
- Déjà écrits en haut de `style.css` : à l'appui, le bouton s'enfonce un peu (`scale(0.97)`) ; inactif, il est gris.
- Cabine mise en avant (palier 2) : fond cobalt, texte blanc, prix jaune, public et tirets en `--couleur-clair` ;
  son bouton passe au blanc (texte couleur encre) au survol, et son contour du clavier est blanc.
- Cabine mise en avant, comme une affiche (palier 2) : sa case est plus large (`flex: 1.4 1 17rem`) ; une ombre
  franche jaune soleil, décalée de 10px vers la droite et vers le bas, sans flou ; à partir de 48rem, les autres
  cases descendent de 1.5rem : elle dépasse de la rangée.
- Arche du grand en-tête (palier 2) : un cadre jaune de 0.75rem autour de la photo (en haut et sur les côtés),
  arrondi comme elle ; l'arche part du bas du grand en-tête (pas d'espace en dessous), ses coins du bas sont
  droits (0).
- Récapitulatif du total (palier 2) : le talon d'un billet ; fond `--couleur-gris`, bord de 2px **en tirets**
  couleur encre, coins `--rayon-champ` ; espace intérieur 1rem en haut et en bas, 1.25rem sur les côtés ; en
  Flexbox avec retour à la ligne : « Votre total » en gras à gauche, le montant à droite (alignés sur la ligne de
  base, `align-items: baseline`, écart 0.25rem et 1rem) ; la phrase dessous, sur toute la largeur
  (`flex-basis: 100%`), en `--couleur-discret`. Contrastes : cobalt sur le gris 9,8:1 ; discret sur le gris 6,3:1.
- Champs (palier 2) : au survol, le bord passe de `--couleur-discret` à `--couleur-encre`, en 150 ms (`ease`).
- Photo de la fenêtre (palier 2) : bord de 2px couleur encre ; le haut en arche, les coins du bas en
  `--rayon-carte`.

## Mouvements

- Le fond et le texte d'un bouton changent en 200 ms, l'enfoncement en 150 ms, toujours en `ease-out`.
- Le montant du total change d'un coup, sans animation : il change à chaque touche, une animation le ralentirait.
- Au palier 3, le billet apparaît en 240 ms : il monte de 12 px, grandit à peine et devient opaque.
- Si le visiteur a demandé moins d'animations (`prefers-reduced-motion`), tout est immédiat.

## La page (palier 2)

- En-tête cobalt, collé en haut ; puis le grand en-tête cobalt sur toute la largeur : à gauche, « Trains de nuit »,
  le titre, le texte, le lien jaune ; à droite, la photo en arche (sous le texte sur un téléphone) ; puis la
  section des cabines, sur fond blanc ; puis la section du formulaire, sur l'aplat jaune ; puis le pied de page
  couleur encre. Le contenu de chaque section : 72rem au plus.
- Le grand en-tête : Flexbox avec retour à la ligne ; le texte fait 28rem au moins, la photo 18rem au moins, puis
  ils grandissent ; ils sont alignés en bas.
- Les cabines : Flexbox avec retour à la ligne ; chaque carte fait 15rem au moins, puis grandit ; les boutons
  sont alignés en bas des cartes ; la cabine double est mise en avant (aplat cobalt, plus large, plus haute).
- Le formulaire et la photo de la fenêtre : Flexbox avec retour à la ligne, alignés en haut ; le formulaire fait
  20rem au moins, la photo 16rem au moins. Le formulaire : une carte blanche, bord de 2px couleur encre ; chaque
  étiquette en gras au-dessus de son champ ; les trois champs de places sur une ligne quand il y a la place
  (9rem au moins chacun) ; la liste des départs prend toute la largeur.
