// Palier 2 - Réserver pour un groupe : l'affichage.
import { bookingErrors } from './logic.js';

const form = document.querySelector('#reservation');
const group = document.querySelector('#groupe');
const count = document.querySelector('#nombre');
const groupError = document.querySelector('#erreur-groupe');
const countError = document.querySelector('#erreur-nombre');
const message = document.querySelector('#message');

/**
 * Affiche l'erreur d'un champ (ou l'efface) et met à jour aria-invalid.
 * @param {HTMLInputElement} field
 * @param {HTMLElement} place - le paragraphe de l'erreur
 * @param {string} text - le message, ou ''
 */
function showError(field, place, text) {
  // A vous : le texte de l'erreur, puis aria-invalid (setAttribute ou removeAttribute)
}

// A vous : l'écoute de submit sur le formulaire (voir la consigne)
