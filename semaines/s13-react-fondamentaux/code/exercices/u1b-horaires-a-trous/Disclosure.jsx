// @ts-check
// Exercise "u1b-horaires-a-trous" (palier 1, training: the code with holes) — show or hide the opening hours.
// Run: npx vitest run u1b-horaires-a-trous.test.jsx
// See it: npx vite u1b-horaires-a-trous
//
// Three lines are missing: each "A ECRIRE" comment says what to write, on the line below it.
// Keep the comment; write the line under it.
// useState pour l'état, useId pour un identifiant unique
import { useId, useState } from 'react';

/**
 * @typedef {object} DisclosureProps
 * @property {string} title - Le texte du bouton.
 * @property {import('react').ReactNode} children - Le contenu caché.
 */

/**
 * Un bouton qui montre ou cache un contenu.
 * @param {DisclosureProps} props
 */
export function Disclosure({ title, children }) {
  // A ECRIRE : l'état open, faux au départ (useState)

  // useId : un identifiant unique, pour aria-controls
  const id = useId();
  return (
    <section>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          // A ECRIRE : au clic, open devient son contraire (onClick)

        >
          {title}
        </button>
      </h3>
      {/* A ECRIRE : ajoutez hidden={!open} dans la balise div */}
      <div id={id}>
        {children}
      </div>
    </section>
  );
}
