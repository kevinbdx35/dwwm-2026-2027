// @ts-check
// Exercise "u1c-visiteurs" (palier 1, training: the instructions only) — count the visitors of a room.
// Run: npx vitest run u1c-visiteurs.test.jsx
// See it: npx vite u1c-visiteurs
//
// Write the component VisitorCounter, with a comment above each line you write.
// Props, documented in JSDoc (@typedef VisitorCounterProps, then @param {VisitorCounterProps} props):
//   max (number): the number of visitors allowed in the room.
// The component shows:
//   <p>Visiteurs : 0 / 12</p>
//   <button>Sortir</button>   removes 1; disabled at 0
//   <button>Entrer</button>   adds 1; disabled at max
// The number of visitors is a state (useState), 0 at the start.

export function VisitorCounter(props) {
  return <p>A faire ({props.max})</p>;
}
