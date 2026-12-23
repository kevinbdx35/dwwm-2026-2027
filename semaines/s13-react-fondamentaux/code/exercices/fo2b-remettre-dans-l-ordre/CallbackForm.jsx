// @ts-check
// Exercise "fo2b-remettre-dans-l-ordre" (palier 2, Remettre dans l'ordre) — the museum calls you back.
// Run: npx vitest run fo2b-remettre-dans-l-ordre.test.jsx
// See it: npx vite fo2b-remettre-dans-l-ordre   (add ?erreur to the address to see the failure)
//
// The function handleSubmit is empty. Its 14 lines are below, in the wrong order (one line = one line
// of code). Write them in the right order inside handleSubmit, with a comment above each line.
//
//       setStatus('error');
//     event.preventDefault();
//     } catch (error) {
//     setPhoneError('');
//       await onRequest(phone.trim());
//     if (phone.trim().length < 10) {
//     setStatus('sending');
//       console.error(error);
//       setStatus('success');
//     try {
//       setPhoneError('Indiquez un numéro de 10 chiffres.');
//       return;
//     }
//     }
// useState : la mémoire du composant
import { useState } from 'react';

/**
 * @typedef {object} CallbackFormProps
 * @property {(phone: string) => Promise<unknown>} onRequest - Envoie le numéro.
 */

/**
 * Une demande de rappel par l'accueil du musée.
 * @param {CallbackFormProps} props
 */
export function CallbackForm({ onRequest }) {
  // L'état phone : ce que contient le champ
  const [phone, setPhone] = useState('');
  // L'état phoneError : le message d'erreur
  const [phoneError, setPhoneError] = useState('');
  // L'état status : idle, sending, success ou error
  const [status, setStatus] = useState('idle');

  // async : handleSubmit attend la réponse du serveur
  async function handleSubmit(event) {
    // TODO: the 14 lines above, in the right order
  }
  return (
    <form className="carte" onSubmit={handleSubmit}>
      <label htmlFor="phone">Votre numéro de téléphone</label>
      <input
        id="phone"
        type="tel"
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
        aria-invalid={phoneError !== ''}
        aria-describedby={phoneError !== '' ? 'phone-error' : undefined}
      />
      {phoneError !== '' && (
        <p id="phone-error" className="erreur">{phoneError}</p>
      )}
      <button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Envoi en cours...' : 'Être rappelé'}
      </button>
      {status === 'success' && (
        <p role="status">Demande envoyée : nous vous rappelons dans la journée.</p>
      )}
      {status === 'error' && (
        <p role="alert">La demande a échoué. Réessayez.</p>
      )}
    </form>
  );
}
