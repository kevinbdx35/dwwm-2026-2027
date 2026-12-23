// @ts-check
// Exercise "u3-liste-des-musees" (palier 1, the code with holes) — the list of the museums.
// Run: npx vitest run u3-liste-des-musees.test.jsx
// See it: npx vite u3-liste-des-musees
//
// Two places to complete: each "A ECRIRE" comment says what to write.

/**
 * @typedef {object} MuseumListProps
 * @property {import('./musees.js').Museum[]} museums - Les musees a afficher.
 */

/**
 * La liste des musées : un li par musée.
 * @param {MuseumListProps} props
 */
export function MuseumList({ museums }) {
  // A ECRIRE : aucun musée, return du paragraphe
  // <p>Aucun musée à afficher.</p>

  return (
    <ul>
      {/* A ECRIRE : museums.map, un li par musée, avec */}
      {/* key={museum.id} et le texte : */}
      {/* <strong>Musée de Dinan</strong> - Dinan */}
    </ul>
  );
}
