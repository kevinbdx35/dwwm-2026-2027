// Fourni : les six articles de la boutique Grève et Bitume.
// La marque, les produits et les prix sont inventés pour le cours.
// Dans ce fichier, les articles sont déjà dans l'ordre de la page d'accueil :
// le skate d'abord, puis le surf.
// price : le prix en euros, un nombre (il sert au palier 3).
// sizes : les tailles proposées (elles servent au formulaire du palier 3).
export const PRODUCTS = [
  {
    id: 'bitume',
    name: 'Plateau Bitume',
    category: 'Skate',
    ref: 'GB-204',
    price: 69,
    summary: "Sept plis d'érable et un creux moyen, prêt pour la rue.",
    description:
      "Un plateau en érable pressé à froid, recouvert d'un grip noir à grain fin. Le creux moyen tient le pied dans les virages sans fatiguer les chevilles. Vendu seul, sans roues ni trucks.",
    material: "Sept plis d'érable",
    level: 'Tous niveaux',
    sizes: ['8.0', '8.25', '8.5'],
    image: '/images/bitume.webp',
    alt: "Le dessus d'un plateau de skate, recouvert d'un grip noir, posé sur un parquet sombre.",
  },
  {
    id: 'galet',
    name: 'Roues Galet',
    category: 'Skate',
    ref: 'GB-221',
    price: 45,
    summary: 'Le jeu de quatre roues tendres, qui avalent les graviers.',
    description:
      'Une gomme tendre qui roule sans bruit sur le bitume abîmé et garde son adhérence sous la pluie. Roulements non compris.',
    material: 'Uréthane tendre',
    level: 'Tous niveaux',
    sizes: ['52 mm', '54 mm', '56 mm'],
    image: '/images/galet.webp',
    alt: 'Une roue de skate vert fluo, en gros plan.',
  },
  {
    id: 'pave',
    name: 'Trucks Pavé',
    category: 'Skate',
    ref: 'GB-236',
    price: 54,
    summary: 'Une paire de trucks bas et solides, pour les trottoirs et les marches.',
    description:
      "Un corps en aluminium, un axe en acier et des gommes de direction moyennes. Les trucks Pavé tournent sans flotter et encaissent les descentes de trottoir. Vendus par paire, sans visserie.",
    material: 'Aluminium et acier',
    level: 'Tous niveaux',
    sizes: ['129 mm', '139 mm', '149 mm'],
    image: '/images/pave.webp',
    alt: "Le dessous d'un skate en gros plan : un truck noir et deux roues crème, sur un fond flou.",
  },
  {
    id: 'maree-basse',
    name: 'Marée basse',
    category: 'Surf',
    ref: 'GB-101',
    price: 489,
    summary: 'Un longboard large et stable, pour les petites vagues du matin.',
    description:
      "Neuf pieds de mousse et de fibre de verre, une seule dérive centrale. Marée basse rame vite et pardonne les erreurs : la planche des premières saisons, et des sessions tranquilles qui suivent.",
    material: 'Mousse et fibre de verre',
    level: 'Débutant à confirmé',
    sizes: ["8'6", "9'0", "9'4"],
    image: '/images/maree-basse.webp',
    alt: "Des longboards bleu pâle et vert d'eau rangés debout dans un râtelier, contre un mur blanc.",
  },
  {
    id: 'eau-froide',
    name: 'Eau froide 4/3',
    category: 'Surf',
    ref: 'GB-312',
    price: 239,
    summary: "Quatre millimètres sur le torse, trois aux bras : l'hiver sans grelotter.",
    description:
      "Un néoprène souple, des coutures collées et une fermeture dans le dos. Eau froide garde la chaleur de novembre à avril, quand l'eau descend sous 14 degrés.",
    material: 'Néoprène 4/3 mm',
    level: 'Tous niveaux',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/eau-froide.webp',
    alt: 'Des combinaisons de surf rose, orange et grise suspendues côte à côte.',
  },
  {
    id: 'vent-de-terre',
    name: 'Vent de terre',
    category: 'Surf',
    ref: 'GB-118',
    price: 559,
    summary: 'Un fish court à deux dérives, vif dans les vagues creuses.',
    description:
      "Une planche courte et large, taillée pour les jours où le vent souffle de la terre et creuse les vagues. Deux dérives, un arrière en queue d'hirondelle : elle tourne vite et accélère tôt.",
    material: 'Mousse et résine époxy',
    level: 'Confirmé',
    sizes: ["5'8", "5'10", "6'0"],
    image: '/images/vent-de-terre.webp',
    alt: 'Des planches de surf orange et jaune rangées debout dans un rack, sous un ciel nuageux.',
  },
];
