// @ts-check
// Exercise "fo1b-le-livre-d-or" (palier 1, training: the code with holes) — a message for the guestbook.
// Run: npx vitest run fo1b-le-livre-d-or.test.jsx
// See it: npx vite fo1b-le-livre-d-or   (add ?erreur to the address to see the failure)
//
// Five lines are missing: each "A ECRIRE" comment says what to write, on the line below it.
// Keep the comment; write the line under it.
// useState : la mémoire du composant
import { useState } from 'react';

/**
 * @typedef {object} GuestbookFormProps
 * @property {(message: string) => Promise<unknown>} onSend - Envoie le message.
 */

/**
 * Un message pour le livre d'or du musée.
 * @param {GuestbookFormProps} props
 */
export function GuestbookForm({ onSend }) {
  // L'état message : ce que contient la zone de texte
  const [message, setMessage] = useState('');
  // L'état messageError : le message d'erreur
  const [messageError, setMessageError] = useState('');
  // L'état status : idle, sending, success ou error
  const [status, setStatus] = useState('idle');

  // async : handleSubmit attend la réponse du serveur
  async function handleSubmit(event) {
    // A ECRIRE : la page ne se recharge pas (preventDefault)

    // Moins de 10 caractères : le message, puis on s'arrête
    if (message.trim().length < 10) {
      setMessageError('Écrivez au moins 10 caractères.');
      return;
    }
    // Un message assez long : plus d'erreur
    setMessageError('');
    // L'envoi commence : le bouton se désactive
    setStatus('sending');
    // try : l'envoi peut échouer, catch le rattrape
    try {
      // A ECRIRE : await, l'appel de onSend avec le message sans espaces autour

      // Réussi : l'état success, puis la zone vidée
      setStatus('success');
      setMessage('');
    } catch (error) {
      // Raté : le détail dans la console, l'état error
      console.error(error);
      setStatus('error');
    }
  }

  return (
    // onSubmit : le formulaire appelle handleSubmit
    <form className="carte" onSubmit={handleSubmit}>
      <label htmlFor="message">Votre message</label>
      {/* Une zone de texte contrôlée, comme un input */}
      <textarea
        id="message"
        rows={4}
        // A ECRIRE : la valeur vient de l'état message (value)

        // A ECRIRE : chaque frappe met l'état à jour (onChange)

        aria-invalid={messageError !== ''}
        aria-describedby={messageError !== '' ? 'message-error' : undefined}
      />
      {/* Le message d'erreur, ou rien */}
      {messageError !== '' && (
        <p id="message-error" className="erreur">{messageError}</p>
      )}
      {/* Pendant l'envoi : bouton désactivé, autre texte */}
      {/* A ECRIRE : ajoutez disabled={status === 'sending'} dans la balise button */}
      <button type="submit">
        {status === 'sending' ? 'Envoi en cours...' : 'Envoyer'}
      </button>
      {/* Réussi : role status ; raté : role alert */}
      {status === 'success' && <p role="status">Merci pour votre message.</p>}
      {status === 'error' && (
        <p role="alert">L'envoi a échoué. Réessayez.</p>
      )}
    </form>
  );
}
