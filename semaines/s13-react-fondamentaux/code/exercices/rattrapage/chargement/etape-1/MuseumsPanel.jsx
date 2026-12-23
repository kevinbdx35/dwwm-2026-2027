// @ts-check
// useState et useEffect viennent de React
import { useEffect, useState } from 'react';

/**
 * @typedef {{ status: 'loading' } | { status: 'error' }
 *   | { status: 'success', museums: import('./api.js').Museum[] }} PanelState
 */

/**
 * @typedef {object} MuseumsPanelProps
 * @property {() => Promise<import('./api.js').Museum[]>} load - Charge les musées.
 */

/**
 * La liste des musées, chargée à l'apparition du composant.
 * @param {MuseumsPanelProps} props
 */
export function MuseumsPanel({ load }) {
  // Un seul état, qui commence par le chargement
  const [state, setState] = useState(
    /** @type {PanelState} */ ({ status: 'loading' }),
  );
  // L'état chargement : un message
  if (state.status === 'loading') {
    return <p role="status">Chargement des musées...</p>;
  }
  return <p>Les musées sont arrivés</p>;
}
