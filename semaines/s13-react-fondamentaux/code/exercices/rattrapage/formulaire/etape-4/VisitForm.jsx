// @ts-check
// useState : la mémoire du composant
import { useState } from 'react';
// bookVisit : envoie la réservation au serveur simulé
import { bookVisit } from './api.js';

/**
 * Le formulaire de réservation de la visite guidée.
 * Complété pendant le pas à pas (jeudi matin).
 */
export function VisitForm() {
  // L'état name : ce que contient le champ
  const [name, setName] = useState('');
  // L'état nameError : le message, vide au départ
  const [nameError, setNameError] = useState('');
  // L'état status : idle, sending, success ou error
  const [status, setStatus] = useState('idle');

  // async : handleSubmit attend la réponse du serveur
  async function handleSubmit(event) {
    // preventDefault : la page ne se recharge pas
    event.preventDefault();
    // Un nom vide : le message, puis on s'arrête
    if (name.trim() === '') {
      setNameError('Indiquez votre nom.');
      return;
    }
    // Un nom rempli : plus de message
    setNameError('');
    // L'envoi commence : le bouton se désactive
    setStatus('sending');
    // try : l'envoi peut échouer, catch le rattrape
    try {
      // await : on attend la réponse du serveur
      await bookVisit({ name: name.trim() });
      // Réussi : l'état success
      setStatus('success');
      // Puis le champ est vidé
      setName('');
    } catch (error) {
      // Le détail de l'erreur, pour vous (console)
      console.error(error);
      // L'état error : le message pour le visiteur
      setStatus('error');
    }
  }

  return (
    // onSubmit : le formulaire appelle handleSubmit
    <form className="carte" onSubmit={handleSubmit}>
      <label htmlFor="name">Votre nom</label>
      {/* Champ contrôlé : value vient de l'état */}
      <input
        id="name"
        value={name}
        // onChange : chaque frappe met l'état à jour
        onChange={(event) => setName(event.target.value)}
        // aria-invalid : le champ est signalé en erreur
        aria-invalid={nameError !== ''}
        // aria-describedby : l'id du message à lire
        aria-describedby={nameError !== '' ? 'name-error' : undefined}
      />
      {/* Le message d'erreur, ou rien */}
      {nameError !== '' && (
        <p id="name-error" className="erreur">{nameError}</p>
      )}
      {/* Pendant l'envoi : bouton désactivé, autre texte */}
      <button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Envoi en cours...' : 'Réserver'}
      </button>
      {/* Réussi : role status, annoncé sans interrompre */}
      {status === 'success' && (
        <p role="status">Réservation envoyée.</p>
      )}
      {/* Raté : role alert, annoncé tout de suite */}
      {status === 'error' && (
        <p role="alert">L'envoi a échoué. Réessayez.</p>
      )}
    </form>
  );
}
