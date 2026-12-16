// Palier 3 — Tester une fonction async : la page, déjà écrite.
import { museumCity } from './logic.js';

const message = document.querySelector('#message');
message.textContent = 'Chargement...';
message.textContent = `M0194 : ${await museumCity('M0194')} ; M9999 : ${await museumCity('M9999')}`;
