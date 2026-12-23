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
  return <p>A construire</p>;
}
