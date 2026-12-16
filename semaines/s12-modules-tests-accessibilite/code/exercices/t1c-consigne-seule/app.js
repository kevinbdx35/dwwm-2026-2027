// Palier 1 : entraînement — La consigne seule : la page, déjà écrite.
import { toggleFavorite } from './logic.js';

const message = document.querySelector('#message');
let favorites = ['M0194'];
favorites = toggleFavorite(favorites, 'M0213');
favorites = toggleFavorite(favorites, 'M0194');
message.textContent = `Favoris : ${favorites.join(', ')}`;
