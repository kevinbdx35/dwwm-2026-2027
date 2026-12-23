// A component: a function, its name starts with a capital letter
export function MuseumCard() {
  // A JavaScript object: the data of one museum
  const museum = { name: 'musée de Dinan', city: 'Dinan' };
  // The JSX returned: one parent element
  return (
    // className, not class: class is a JavaScript word
    <article className="carte">
      {/* Between braces: a JavaScript expression */}
      <h2>{museum.name}</h2>
      {/* Text and expression on the same line */}
      <p>Ville : {museum.city}</p>
    </article>
  );
}
