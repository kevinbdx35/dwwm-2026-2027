// Palier 2 - Predire : que va afficher chaque composant ?
// Do NOT run anything before writing your four answers in REPONSE.md.
// Then: npx vitest run m2b-predire-les-props.test.jsx (it reads your answers),
// and npx vite m2b-predire-les-props to see the page.

// Case 1 and case 2
function Hello({ name }) {
  return <p>Bonjour {name}</p>;
}

// Case 3
function Count({ total = 0 }) {
  return <p>{total} musées</p>;
}

// Case 4
function Label({ text }) {
  return <p>text</p>;
}

export function Predictions() {
  return (
    <>
      <h2>Cas 1</h2>
      <Hello name="Dinan" />
      <h2>Cas 2</h2>
      <Hello />
      <h2>Cas 3</h2>
      <Count />
      <h2>Cas 4</h2>
      <Label text="Vannes" />
    </>
  );
}
