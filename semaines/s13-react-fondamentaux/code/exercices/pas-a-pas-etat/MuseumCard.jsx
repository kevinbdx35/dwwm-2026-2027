// @ts-check

/**
 * @typedef {object} MuseumCardProps
 * @property {string} name - Le nom du musée.
 * @property {string} city - La ville.
 * @property {boolean} [freeSunday] - Gratuit le premier dimanche.
 */

/**
 * La carte d'un musée.
 * @param {MuseumCardProps} props
 */
export function MuseumCard({ name, city, freeSunday = false }) {
  return (
    <article className="carte">
      <h2>{name}</h2>
      <p>{city}</p>
    </article>
  );
}
