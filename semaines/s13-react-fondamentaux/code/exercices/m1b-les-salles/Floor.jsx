// Palier 1 : entrainement - Les salles du musee (a trous).
// The same idea as the board: a component Room, used six times, with a prop number.
// Replace each ___ (there are three), then: npx vitest run m1b-les-salles.test.jsx
// See the page: npx vite m1b-les-salles

// A room receives one prop: number
function Room({ ___ }) {
  // The text of the button: the word Salle, then the number
  return <button className="salle">Salle {___}</button>;
}

// The floor: two rows of three rooms
export function Floor() {
  return (
    <>
      <div className="rangee">
        <Room number="1" />
        <Room number="2" />
        <Room number="3" />
      </div>
      <div className="rangee">
        <Room number="4" />
        <Room number="5" />
        <Room ___="6" />
      </div>
    </>
  );
}
