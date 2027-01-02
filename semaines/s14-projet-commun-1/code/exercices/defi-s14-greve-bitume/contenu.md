# Contenu : Grève et Bitume, la boutique

Les textes des pages. Les articles (noms, rayons, références, prix, phrases, descriptions, matières, niveaux,
tailles, photos) sont déjà dans `src/data.js`. La marque, les articles et les prix sont inventés pour le cours.

## La carte (palier 1)

- Titre de la page (`h1`) : Grève et Bitume
- Le prix : le nombre `price`, une espace, puis le signe €
- Lien de la carte : Voir l'article (il pointe vers `/produits/` suivi de l'identifiant de l'article ; la page d'un article est au palier 3)

## L'en-tête (palier 2)

- Bandeau, tout en haut : Livraison offerte dès 80 euros. Retrait gratuit à l'atelier.
- Nom du site (lien vers `/`) : Grève et Bitume
- Bouton du menu (téléphone) : Menu ; quand le menu est ouvert : Fermer
- Menu : Boutique (`/`) ; au palier 3, Par rayon (`/rayons`)

## La boutique (palier 2), adresse `/`

- Titre (`h1`) : Du bitume à la grève
- Texte : Six pièces choisies à l'atelier : de quoi monter un skate pour la rue, et des planches pour la grève.
- Photo : `/images/hero.webp`, texte alternatif : Le creux d'un bowl de skatepark en béton, vide, avec ses courbes
  lisses et ses arêtes nettes.
- Le tri, au-dessus des cartes : le texte « Trier les articles », puis trois boutons : Sélection (l'ordre de
  `data.js`, choisi au départ), Moins cher, Plus cher.
- Puis les six cartes, dans une liste numérotée, dans l'ordre du tri choisi : au départ, l'ordre de `data.js`, le
  skate d'abord, puis le surf.

## La page d'un article (palier 3), adresse `/produits/` suivi de l'identifiant

- Lien de retour (vers `/`) : Retour à la boutique
- La photo (`image` et `alt` de `data.js`), le rayon, le nom (`h1`), la référence (« Réf. » puis `ref`), le prix,
  la description, puis trois lignes : Matière, Niveau, Tailles (les tailles séparées par une virgule).
- Adresse inconnue : titre « Pas en rayon », texte « Cet article n'est pas dans la boutique. », puis le lien
  de retour.

## Le pied de page (palier 2)

- Grève et Bitume (en très grand)
- Skate et surf, du bitume à la grève. Retrait à l'atelier du mardi au samedi.
- Marque, articles et prix inventés pour le cours DWWM. Photos : Hansel Ong, Alexey Demidov, Thomas Fux, Pict4life,
  Chris Rosiak, Kamilla Isalieva et Gilley Aguilar, sur Unsplash. Polices Archivo et JetBrains Mono (SIL OFL 1.1).

## Par rayon (palier 3), adresse `/rayons`

- Titre (`h1`) : Par rayon
- Texte : Les mêmes six pièces, rangées par rayon, de la moins chère à la plus chère.
- Pour chaque rayon : son nom en `h2` (par exemple « Skate »), avec le nombre d'articles (« 3 articles »,
  ou « 1 article » s'il n'y en a qu'un), puis ses cartes ; le nom de chaque carte devient un `h3`.

## La réservation à l'atelier (palier 3), sur la page d'un article

- Bouton : Réserver à l'atelier (il fait apparaître le formulaire)
- Titre du formulaire (`h2`) : Réserver à l'atelier
- Champs : Taille (une liste : « Choisir une taille », puis les tailles de l'article) ; Quantité (1 à 5), 1 au
  départ ; Votre adresse e-mail
- Bouton : Réserver
- Messages d'erreur : ceux de `src/logic.js`
- Message de réussite : C'est noté : (la quantité) x (le nom de l'article), taille (la taille). Nous écrivons à
  (l'adresse) quand c'est prêt à l'atelier.
