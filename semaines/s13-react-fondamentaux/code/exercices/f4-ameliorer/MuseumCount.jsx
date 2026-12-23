// @ts-check
// Exercise "f4-ameliorer" (palier 3, improve) — this component WORKS, but it is badly written.
// Run: npx vitest run f4-ameliorer.defi.test.jsx
// See it: npx vite f4-ameliorer
//
// Improve it without changing what it shows:
//   - one state instead of three ({ status: 'loading' } | { status: 'error' } | { status: 'success', museums });
//   - no setState directly in the body of the effect (ESLint: react-hooks/set-state-in-effect);
//   - the flag ignore and its cleanup, for an answer that arrives too late.
import { useEffect, useState } from 'react';

/**
 * @typedef {object} Museum
 * @property {string} id - Identifiant unique.
 * @property {string} name - Le nom du musée.
 */

/**
 * @typedef {object} MuseumCountProps
 * @property {() => Promise<Museum[]>} load - Charge les musées.
 */

/**
 * Le nombre de musées, puis leurs noms.
 * @param {MuseumCountProps} props
 */
export function MuseumCount({ load }) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [museums, setMuseums] = useState(/** @type {Museum[]} */ ([]));
  useEffect(() => {
    setIsLoading(true);
    load()
      .then((data) => {
        setMuseums(data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setHasError(true);
        setIsLoading(false);
      });
  }, [load]);
  if (isLoading) return <p role="status">Chargement...</p>;
  if (hasError) return <p role="alert">Impossible de compter les musées.</p>;
  return (
    <section>
      <p>{museums.length} musées</p>
      <ul>
        {museums.map((museum) => (
          <li key={museum.id}>{museum.name}</li>
        ))}
      </ul>
    </section>
  );
}
