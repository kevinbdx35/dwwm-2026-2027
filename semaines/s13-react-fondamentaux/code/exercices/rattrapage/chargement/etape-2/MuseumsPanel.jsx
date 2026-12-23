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
  // L'effet : après le premier affichage, on charge
  useEffect(() => {
    // La réponse arrive : l'état succès, avec les musées
    load().then((museums) => {
      setState({ status: 'success', museums });
    });
    // Les dépendances : load
  }, [load]);
  // L'état chargement : un message
  if (state.status === 'loading') {
    return <p role="status">Chargement des musées...</p>;
  }
  // L'erreur : rien pour l'instant (étape 3)
  if (state.status === 'error') return null;
  // L'état succès : la liste, une clé par musée
  return (
    <ul>
      {state.museums.map((museum) => (
        <li key={museum.id}>{museum.name}</li>
      ))}
    </ul>
  );
}
