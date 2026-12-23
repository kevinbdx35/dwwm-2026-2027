// @ts-check

/**
 * @typedef {object} MuseumCardProps
 * @property {string} name - The official name of the museum.
 * @property {string} city - Its city.
 * @property {string} [phone] - Its phone number, if known.
 */

/**
 * The card of a museum. phone = 'non communiqué': the value when the prop is missing.
 * @param {MuseumCardProps} props
 */
export function MuseumCard({ name, city, phone = 'non communiqué' }) {
  // The JSX returned: the values come from the props
  return (
    // className, not class
    <article className="carte">
      {/* The name received in the props */}
      <h2>{name}</h2>
      {/* The city received in the props */}
      <p>Ville : {city}</p>
      {/* The phone, or the default value */}
      <p>Tél. {phone}</p>
    </article>
  );
}
