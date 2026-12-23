// @ts-check
// Exercise "uc4-sac-de-plage" — the bag for a kayak trip. This component works… almost.
//
// Each line has its own state (checked or not) and a button to remove it.
// Try it in your head, then check with the tests (npx vitest run keys):
//   1. tick "Combinaison" (the 2nd line);
//   2. remove "Bouteille d'eau" (the 1st line).
// Which line is ticked now? Which one should be?
//
// Find the cause, fix it (one line), then answer in a comment at the end of this file:
// why does the index of an element not identify it, in a list that changes?
import { useState } from 'react';

/**
 * @typedef {object} Item
 * @property {string} id
 * @property {string} label
 */

/**
 * One line of the bag, with its own state: ticked or not.
 * @param {{ label: string, onRemove: () => void }} props
 */
function PackingItem({ label, onRemove }) {
  const [checked, setChecked] = useState(false);

  return (
    <li>
      <label>
        <input type="checkbox" checked={checked} onChange={() => setChecked(!checked)} />
        {label}
      </label>
      <button type="button" aria-label={`Retirer ${label}`} onClick={onRemove}>
        ✕
      </button>
    </li>
  );
}

/**
 * The bag for a kayak trip.
 * @param {{ initialItems: Item[] }} props
 */
export function PackingList({ initialItems }) {
  const [items, setItems] = useState(initialItems);

  /** @param {string} id */
  function remove(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  return (
    <ul>
      {items.map((item, index) => (
        <PackingItem key={index} label={item.label} onRemove={() => remove(item.id)} />
      ))}
    </ul>
  );
}
