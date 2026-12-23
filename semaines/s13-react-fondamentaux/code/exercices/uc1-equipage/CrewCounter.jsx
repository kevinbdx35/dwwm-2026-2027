// @ts-check
// Exercise "uc1-equipage" — the crew of a boat: a counter with useState.
// Run: npx vitest run uc1-equipage.test.jsx
//
// Props, to document in JSDoc (@typedef CrewCounterProps, then @param {CrewCounterProps} props):
// max (number, required), initial (number, optional, 0 by default).
// The component shows:
//   <p>Équipage : 2 / 6</p>
//   <button>Retirer</button>  ← disabled at 0
//   <button>Ajouter</button>  ← disabled at max
//   <button>Vider</button>    ← back to 0
//
// This first version does not work: clicking changes `count`… but the screen never updates.
// Why? Fix it with useState (import it from 'react').

export function CrewCounter({ max, initial }) {
  let count = initial;

  return (
    <div>
      <p>
        Équipage : {count} / {max}
      </p>
      <button type="button" onClick={() => (count = count - 1)}>
        Retirer
      </button>
      <button type="button" onClick={() => (count = count + 1)}>
        Ajouter
      </button>
      <button type="button" onClick={() => (count = 0)}>
        Vider
      </button>
    </div>
  );
}
