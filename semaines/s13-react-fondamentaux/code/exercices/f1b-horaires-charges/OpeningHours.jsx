// @ts-check
// Exercise "f1b-horaires-charges" (palier 1, training: the code with holes) — load the opening hours.
// Run: npx vitest run f1b-horaires-charges.test.jsx
// See it: npx vite f1b-horaires-charges   (add ?erreur to the address to see the error)
//
// Three places to complete: each "A ECRIRE" comment says what to write, below it.
import { useEffect, useState } from 'react';

/**
 * @typedef {{ status: 'loading' } | { status: 'error' }
 *   | { status: 'success', hours: string[] }} HoursState
 */

/**
 * @typedef {object} OpeningHoursProps
 * @property {() => Promise<string[]>} load - Charge les horaires.
 */

/**
 * Les horaires de la semaine, chargés à l'apparition.
 * @param {OpeningHoursProps} props
 */
export function OpeningHours({ load }) {
  const [state, setState] = useState(
    /** @type {HoursState} */ ({ status: 'loading' }),
  );
  useEffect(() => {
    let ignore = false;
    load()
      // A ECRIRE : .then, qui reçoit hours ; si ignore est
      // faux : setState({ status: 'success', hours })

      // A ECRIRE : .catch, qui reçoit error ; console.error,
      // puis, si ignore est faux, l'état 'error'
      ;
    // A ECRIRE : le nettoyage, une fonction qui met ignore
    // à true

  }, [load]);
  if (state.status === 'loading') return <p role="status">Chargement des horaires...</p>;
  if (state.status === 'error') return <p role="alert">Horaires indisponibles.</p>;
  return (
    <ul>
      {state.hours.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}
