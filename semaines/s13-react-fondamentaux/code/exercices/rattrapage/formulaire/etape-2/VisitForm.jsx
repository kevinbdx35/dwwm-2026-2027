// @ts-check
// useState : la mémoire du composant
import { useState } from 'react';

/**
 * Le formulaire de réservation de la visite guidée.
 * Complété pendant le pas à pas (jeudi matin).
 */
export function VisitForm() {
  // L'état name : ce que contient le champ
  const [name, setName] = useState('');
  // L'état nameError : le message, vide au départ
  const [nameError, setNameError] = useState('');

  // handleSubmit : appelée quand on envoie le formulaire
  function handleSubmit(event) {
    // preventDefault : la page ne se recharge pas
    event.preventDefault();
    // Un nom vide : le message, puis on s'arrête
    if (name.trim() === '') {
      setNameError('Indiquez votre nom.');
      return;
    }
    // Un nom rempli : plus de message
    setNameError('');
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
      <button type="submit">Réserver</button>
    </form>
  );
}
