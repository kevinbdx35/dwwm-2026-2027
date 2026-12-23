// @ts-check
// useState et useEffect viennent de React
import { useEffect, useState } from 'react';

/**
 * @typedef {object} GuidedTourProps
 * @property {number} seconds - Les secondes avant le départ.
 */

/**
 * Le compte à rebours avant la visite guidée.
 * @param {GuidedTourProps} props
 */
export function GuidedTour({ seconds }) {
  // L'état : les secondes qui restent
  const [left, setLeft] = useState(seconds);
  // L'effet : une minuterie, relancée quand left change
  useEffect(() => {
    // Si left vaut 0 : plus de minuterie
    if (left <= 0) return;
    // Dans 1 seconde : une seconde de moins ; id la nomme
    const id = setTimeout(() => setLeft((value) => value - 1), 1000);
    // Le nettoyage : React l'appelle avant l'effet suivant
    return () => clearTimeout(id);
  }, [left]);
  return <p>La visite guidée commence dans {left} s</p>;
}
