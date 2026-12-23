// A component that receives props: one object, destructured
export function MuseumCard({ name, city }) {
  // The JSX returned: the values come from the props
  return (
    // className, not class
    <article className="carte">
      {/* The name received in the props */}
      <h2>{name}</h2>
      {/* The city received in the props */}
      <p>Ville : {city}</p>
    </article>
  );
}
