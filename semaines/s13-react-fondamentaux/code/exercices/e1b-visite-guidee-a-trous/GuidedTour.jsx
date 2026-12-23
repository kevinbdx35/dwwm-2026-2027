// @ts-check
// Exercise "e1b-visite-guidee-a-trous" (palier 1, training: the code with holes) — the countdown before the guided tour.
// Run: npx vitest run e1b-visite-guidee-a-trous.test.jsx
// See it: npx vite e1b-visite-guidee-a-trous
//
// Two lines are missing: each "A ECRIRE" comment says what to write, on the line below it.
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
  useEffect(() => {
    // Si left vaut 0 : plus de minuterie
    if (left <= 0) return;
    // A ECRIRE : const id = setTimeout(...), qui appelle
    // setLeft(left - 1) dans 1000 millisecondes

    // A ECRIRE : le nettoyage, une fonction qui appelle
    // clearTimeout(id)

  }, [left]);
  if (left <= 0) return <p>La visite commence !</p>;
  return <p>La visite guidée commence dans {left} s</p>;
}
