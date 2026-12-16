# Contenu : Orion, trains de nuit

Tous les textes de la page. Copiez-les tels quels. La compagnie Orion, ses lignes et ses villes (Castelmer,
Hautebrune, Sorlac, Vireval) sont inventées.

## La carte d'une cabine (palier 1)

- Titre de la page : Une cabine Orion
- Badge : Le plus choisi
- Nom de la cabine : Cabine double
- Prix : 149 € (le signe euro : AltGr + E)
- Public : Pour 2 personnes, rien que pour vous.
- Ce que la cabine comprend : Deux vrais lits, draps compris ; Une porte qui ferme à clé ; Le petit-déjeuner à l'arrivée
- Bouton : Choisir

## L'en-tête (palier 2)

- Nom de la compagnie : Orion
- Menu : Les cabines (`#cabines`), Réserver (`#reserver`)

## Le grand en-tête (palier 2)

- Au-dessus du titre : Trains de nuit
- Titre (`h1`) : Le soir ici, le matin ailleurs. (le dernier mot, « ailleurs. », dans un `span` de classe
  `hero-accent`, en jaune)
- Texte : Deux lignes de nuit, de la mer à la montagne. Vous dormez, le train roule, le café vous attend à l'arrivée.
- Lien vers le formulaire (`#reserver`) : Réserver
- Image : `images/train.webp` (une photo, 1024 x 1280 px)
- Texte alternatif : Un train arrive de face sur une voie unique au crépuscule, ses trois phares allumés, entre les herbes hautes

## Les cabines (palier 2) : titre « Choisissez votre nuit »

Quatre cartes, comme au palier 1, dans une liste. Leur nom devient un `h3`. Seule la cabine double a le badge.

1. Siège inclinable - 39 € - Par personne, en voiture calme. - Un siège qui s'incline presque à plat ; Une
   couverture et un oreiller - bouton « Choisir ».
2. Couchette - 59 € - Par personne, dans une cabine de 4. - Un vrai lit, draps compris ; Un casier qui ferme à
   clé - bouton « Choisir ».
3. Cabine double, **mise en avant**, avec le badge « Le plus choisi » - 149 € - Pour 2 personnes, rien que pour
   vous. - Deux vrais lits, draps compris ; Une porte qui ferme à clé ; Le petit-déjeuner à l'arrivée - bouton
   « Choisir ».
4. Cabine Grand Ciel - 229 € - Pour 2 personnes, avec une douche. - Une douche rien que pour vous ; Un toit vitré
   pour voir les étoiles - bouton « Complet », **inactif** (attribut `disabled`).

## Le formulaire (palier 2) : titre « Réserver votre voyage »

- Premier groupe de champs, légende « Vos places » : trois champs nombre, de 0 à 10, valeur 0 au départ :
  - Siège inclinable (identifiant `siege`)
  - Couchette (identifiant `couchette`)
  - Cabine double (identifiant `cabine`)
- Second groupe, légende « Votre voyage » :
  - Le départ (liste, identifiant `depart`) : Choisissez un départ (valeur vide) ;
    vendredi 15/01, Castelmer - Hautebrune, 21 h 40 (`ven-castelmer`) ;
    samedi 16/01, Sorlac - Vireval, 22 h 15 (`sam-sorlac`) ;
    dimanche 17/01, Hautebrune - Castelmer, 21 h 05 (`dim-hautebrune`)
  - Adresse e-mail (identifiant `email`), avec l'aide : Votre billet arrive à cette adresse.
- Sous les champs, le récapitulatif (un `div` de classe `recap`, avec `aria-live="polite"`) : « Votre total »
  (classe `recap-titre`) ; « 0 € » (identifiant `total`, classe `total`) ; « Aucune place choisie pour l'instant. »
  (identifiant `total-detail`, classe `recap-detail`).
- Bouton d'envoi : Confirmer
- À côté du formulaire, la photo `images/fenetre.webp` (1024 x 1280 px), classe `reserver-photo`, texte
  alternatif : Par la fenêtre d'un train, au store à moitié baissé, la mer bleue et des collines au loin, sous un ciel clair

## Le pied de page (palier 2)

- Orion, trains de nuit, tous les soirs de l'année.
- Compagnie, lignes et villes inventées pour le cours DWWM. Photos : Marissa Beletti et alina ozerova, sur
  Unsplash. (Les deux noms sont des liens vers les photos :
  https://unsplash.com/photos/train-on-rail-during-sunset-fcRVLXKikGY et
  https://unsplash.com/photos/train-window-view-of-blue-mountains-oGYXrVjk2UA.)
- Polices : Bricolage Grotesque et Nunito Sans, licence SIL Open Font License 1.1. (Les deux noms sont des
  liens vers la page de la police :
  https://github.com/google/fonts/tree/main/ofl/bricolagegrotesque et
  https://github.com/google/fonts/tree/main/ofl/nunitosans.)

## Le total (palier 2, en JavaScript)

Écrits dans `logic.js` (les tests les vérifient mot pour mot) : le montant s'écrit « 137 € » ; la phrase dessous :

- aucune place : Aucune place choisie pour l'instant.
- une place : Pour 1 place.
- plusieurs : Pour 3 places. (le nombre de places)

## Les messages (palier 3)

Ils sont écrits dans `logic.js` (les tests les vérifient mot pour mot) :

- Veuillez écrire un nombre entier de places.
- Veuillez choisir au moins une place.
- Pas plus de 10 places par réservation.
- Veuillez choisir un départ.
- Veuillez écrire une adresse e-mail valide.

Après l'envoi, si tout est bon, le billet apparaît sous le bouton :

- Titre (`h3`) : C'est réservé. Bon voyage !
- Une ligne par place choisie : 1 x Couchette : 59 € ; 1 x Cabine double : 149 €
- Puis : Départ : samedi 16/01, Sorlac - Vireval, 22 h 15 (le texte du départ choisi)
- Total : 208 €
- Votre billet part à voyage@exemple.fr. (l'adresse écrite)
