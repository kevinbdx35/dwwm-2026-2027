// @ts-check
// Effect Lab — case 2. Symptom reported: "I chose another spot, but the tab still shows the first one".
import { useEffect } from 'react';

/**
 * @typedef {object} SpotTitleProps
 * @property {string} spotName - The name of the spot.
 */

/** @param {SpotTitleProps} props */
export function SpotTitle({ spotName }) {
  useEffect(() => {
    document.title = `${spotName} — Marées`;
  }, []);

  return <h1>{spotName}</h1>;
}
