// @ts-check
// Provided for "u4-filtre-par-domaine": do not change.

/**
 * @typedef {object} MuseumListProps
 * @property {import('./musees.js').Museum[]} museums - Les musees a afficher.
 */

/**
 * La liste des musées : un li par musée.
 * @param {MuseumListProps} props
 */
export function MuseumList({ museums }) {
  // Aucun musée : un message, pas de liste vide
  if (museums.length === 0) return <p>Aucun musée à afficher.</p>;
  return (
    <ul>
      {/* map : un li par musée */}
      {museums.map((museum) => (
        // key : l'identifiant du musée, unique et stable
        <li key={museum.id}>
          <strong>{museum.name}</strong> - {museum.city}
        </li>
      ))}
    </ul>
  );
}
