// @ts-check
// Effect Lab — case 1. Symptom reported: "the network tab of the browser never stops".
// The component loads the list of spots once, when it appears. Or so it should.
import { useEffect, useState } from 'react';

/**
 * @typedef {object} SpotsLoaderProps
 * @property {() => Promise<string[]>} load - Loads the names of the spots.
 */

/** @param {SpotsLoaderProps} props */
export function SpotsLoader({ load }) {
  const [spots, setSpots] = useState(/** @type {string[] | null} */ (null));

  useEffect(() => {
    load().then((names) => setSpots(names));
  });

  if (spots === null) {
    return <p>Chargement…</p>;
  }
  return (
    <ul>
      {spots.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
