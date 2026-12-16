// Consolidation — Corriger un fichier de tests : la page, déjà écrite.
import { museumCount } from './logic.js';

const message = document.querySelector('#message');
message.textContent = [0, 1, 3].map((count) => museumCount(count)).join(' / ');
