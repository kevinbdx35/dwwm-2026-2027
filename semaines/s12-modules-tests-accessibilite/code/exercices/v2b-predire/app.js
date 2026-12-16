// Palier 2 — Prédire : la page, déjà écrite.
import { MUSEUMS } from '../data/musees-bretagne.js';
import { firstMuseumOfCity } from './logic.js';

const message = document.querySelector('#message');
const first = firstMuseumOfCity(MUSEUMS, 'Rennes');
message.textContent = `Premier musée de Rennes : ${first.Nom_officiel}`;
