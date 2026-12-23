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
  return (
    <form className="carte">
      <label htmlFor="name">Votre nom</label>
      {/* Champ contrôlé : value vient de l'état */}
      <input
        id="name"
        value={name}
        // onChange : chaque frappe met l'état à jour
        onChange={(event) => setName(event.target.value)}
      />
      {/* La preuve : le paragraphe suit l'état */}
      <p>Réservation au nom de : {name}</p>
      <button type="submit">Réserver</button>
    </form>
  );
}
