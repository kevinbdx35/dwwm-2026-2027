// A component that receives props: one object, destructured
// phone = 'non communiqué': the value when the prop is missing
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
