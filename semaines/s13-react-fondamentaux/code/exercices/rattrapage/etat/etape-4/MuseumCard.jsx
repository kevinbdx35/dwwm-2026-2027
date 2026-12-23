// @ts-check
// useState : la mémoire d'un composant
import { useState } from 'react';

/**
 * @typedef {object} MuseumCardProps
 * @property {string} name - Le nom du musée.
 * @property {string} city - La ville.
 * @property {boolean} [freeSunday] - Gratuit le premier dimanche.
 */

/**
 * La carte d'un musée.
 * @param {MuseumCardProps} props
 */
export function MuseumCard({ name, city, freeSunday = false }) {
  // L'état favorite, faux au départ, et sa fonction
  const [favorite, setFavorite] = useState(false);
  return (
    <article className="carte">
      <h2>{name}</h2>
      <p>{city}</p>
      {/* Rendu conditionnel : ce paragraphe, ou rien */}
      {freeSunday && <p>Gratuit le premier dimanche</p>}
      {/* Au clic : une fonction fléchée change l'état */}
      <button
        type="button"
        aria-pressed={favorite}
        onClick={() => setFavorite(!favorite)}
      >
        {favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
      </button>
    </article>
  );
}
