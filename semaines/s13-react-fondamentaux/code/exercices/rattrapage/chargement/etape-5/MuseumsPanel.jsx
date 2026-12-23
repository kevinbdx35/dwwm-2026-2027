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
    // ignore : faux tant que l'effet est actif
    let ignore = false;
    // La réponse arrive : l'état succès, avec les musées
    load()
      .then((museums) => {
        if (!ignore) setState({ status: 'success', museums });
      })
      // L'erreur : le détail pour vous, l'état erreur
      .catch((error) => {
        console.error(error);
        if (!ignore) setState({ status: 'error' });
      });
    // Le nettoyage : une réponse tardive sera ignorée
    return () => {
      ignore = true;
    };
    // Les dépendances : load
  }, [load]);
  // L'état chargement : un message
  if (state.status === 'loading') {
    return <p role="status">Chargement des musées...</p>;
  }
  // L'état erreur : un message simple pour l'utilisateur
  if (state.status === 'error') {
    return <p role="alert">Impossible de charger les musées.</p>;
  }
  // Une liste vide : un message, pas de liste vide
  if (state.museums.length === 0) return <p>Aucun musée.</p>;
  // L'état succès : la liste, une clé par musée
  return (
    <ul>
      {state.museums.map((museum) => (
        <li key={museum.id}>{museum.name}</li>
      ))}
    </ul>
  );
}
