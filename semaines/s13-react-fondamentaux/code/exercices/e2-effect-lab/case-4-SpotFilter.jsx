// @ts-check
// Effect Lab — case 4. Symptom reported: "it works, but ESLint complains, and each search renders twice".
import { useEffect, useState } from 'react';

/**
 * @typedef {object} SpotFilterProps
 * @property {string[]} spots - All the names.
 * @property {string} query - The text searched.
 */

/** @param {SpotFilterProps} props */
export function SpotFilter({ spots, query }) {
  const [visible, setVisible] = useState(/** @type {string[]} */ ([]));

  useEffect(() => {
    setVisible(spots.filter((name) => name.toLowerCase().includes(query.toLowerCase())));
  }, [spots, query]);

  return (
    <ul>
      {visible.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
