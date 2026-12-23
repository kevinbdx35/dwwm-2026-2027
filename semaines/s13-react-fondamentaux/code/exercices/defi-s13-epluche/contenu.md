# Contenu : épluche, une carte de recettes de saison

Tous les textes de la page. Copiez-les tels quels. Le magazine Épluche et ses recettes sont inventés.

Dans le code, le nom du magazine et les saisons s'écrivent en minuscules : `épluche`, `été`. C'est un choix de
mise en page (un nom en italique, des légendes en minuscules), et un É majuscule ne se tape pas directement au
clavier.

## La carte d'une recette (palier 1)

- Titre de la page (`h1`) : La carte de saison
- Sous-titre (`h2`) : Une recette
- La recette : « Velouté de potiron rôti » :
  - photo : `images/veloute.webp` (sans `/` au début : le chemin part de la page, il marche aussi en ligne, sur GitHub Pages) ;
  - texte alternatif : Un velouté orange dans un bol de terre cuite, avec des graines de courge et un trait de crème, entouré de petites courges et de feuilles mortes ;
  - saison : automne ; temps : 50 (minutes) ; type de plat : Entrée ;
  - phrase : Le potiron rôti avant d'être mixé dans un bouillon de volaille, avec des graines grillées.
- Légende de la photo : la saison, un tiret, le temps et « min » : automne - 50 min
- Lien : Voir la recette (il pointe vers `#recettes`, toutes les recettes du palier 2)

## Les six recettes (paliers 2 et 3)

Elles sont déjà écrites dans `src/recettes.js` (palier 2) et dans `public/recettes.json` (palier 3).
Chaque recette a : `id`, `name` (le nom), `course` (le type de plat), `season` et `seasonLabel` (la saison),
`minutes` (le temps), `text` (une phrase), `image` et `alt` (la photo et son texte alternatif), `vegetarian`
(végétarienne ou non), `focus` (palier 3).

1. Tarte fine aux tomates - Plat - été - 55 min - végétarienne
2. Velouté de potiron rôti - Entrée - automne - 50 min (au bouillon de volaille : pas de mention)
3. Risotto aux petits pois - Plat - printemps - 35 min - végétarienne
4. Figues rôties au miel - Dessert - automne - 25 min - végétarienne
5. Salade d'agrumes à la menthe - Dessert - hiver - 15 min - végétarienne
6. Poêlée de champignons - Plat - automne - 20 min - végétarienne

## L'en-tête (palier 2)

- Nom du magazine : épluche
- Menu : La recette de la semaine (`#semaine`), Toutes les recettes (`#recettes`)

## Le haut de la page (palier 2)

- Titre (`h1`) : Cuisiner ce que la saison donne. Le mot « saison » est mis en valeur : `<em>saison</em>`.
- Phrase : Six recettes simples, écrites pour une cuisine ordinaire, avec ce que l'on trouve au marché.

## La recette de la semaine (palier 2) : titre « La recette de la semaine »

- La grande carte : Tarte fine aux tomates (`tarte-tomates`), avec `size="large"`.

## Toutes les recettes (palier 2) : titre « Toutes les recettes »

- Les six cartes, dans l'ordre de `recettes.js`.
- Chaque `li` a la classe `galerie-` suivie de l'`id` de la recette (`galerie-tarte-tomates`...) : elle
  nomme sa zone dans la grille du magazine.
- Sous une recette végétarienne : la mention « Végétarien ».

## Le pied de page (palier 2)

- Le nom du magazine, en très grand : épluche
- Une carte de recettes de saison, renouvelée chaque mois.
- Magazine inventé pour le cours DWWM. Photos sur Unsplash :
  - [La tarte fine aux tomates](https://unsplash.com/photos/Ngy0B2YWalk), par [LUM3N](https://unsplash.com/@lum3n)
  - [Le velouté de potiron](https://unsplash.com/photos/81B2H64Ff54), par [Monika Borys](https://unsplash.com/@fotoinshadows)
  - [Le risotto aux petits pois](https://unsplash.com/photos/OfWUwFKw0BY), par [Neon Wang](https://unsplash.com/@neonwangphotography)
  - [Les figues rôties](https://unsplash.com/photos/TiM_MnLL3yo), par [phil cruz](https://unsplash.com/@bluzninja)
  - [La salade d'agrumes](https://unsplash.com/photos/vaGL6AJkUb4), par [Kristen Kaethler](https://unsplash.com/@mysweetmess)
  - [La poêlée de champignons](https://unsplash.com/photos/NAs5-bHR-JA), par [Sébastien Marchand](https://unsplash.com/@sebas_m04)
- Polices : [EB Garamond](https://github.com/google/fonts/tree/main/ofl/ebgaramond) et [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope), licence SIL Open Font License 1.1.

## Le filtre (palier 2 ; les nombres sur les boutons au palier 3)

- Boutons : toutes (`toutes`), printemps (`printemps`), été (`ete`), automne (`automne`), hiver (`hiver`).
  Nom du groupe pour les lecteurs d'écran (palier 3) : Filtrer par saison.
- Sous les boutons (palier 2) : Aucune recette, 1 recette, 2 recettes...
- Sur chaque bouton (palier 3) : après la saison, le nombre de ses recettes (toutes 6, printemps 1, été 1, automne 3, hiver 1).
- Pendant le chargement (palier 3) : Chargement des recettes...
- Si le chargement échoue (palier 3) : Impossible de charger les recettes. Rechargez la page.
