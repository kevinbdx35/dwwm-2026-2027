// Palier 1 — Mes premiers tests : la page, déjà écrite.
import { MUSEUMS } from '../data/musees-bretagne.js';
import { countInCity } from './logic.js';

const message = document.querySelector('#message');
message.textContent = `${countInCity(MUSEUMS, 'Rennes')} musées à Rennes`;
