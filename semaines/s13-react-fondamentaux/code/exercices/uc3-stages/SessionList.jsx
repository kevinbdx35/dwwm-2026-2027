// @ts-check
// Exercise "uc3-stages" — the list of sailing sessions.
// Run: npx vitest run uc3-stages.test.jsx
//
// Props, to document in JSDoc (@typedef SessionListProps, then @param {SessionListProps} props):
// sessions, an array of sessions. Its type comes from sessions.js: {import('./sessions.js').Session[]}
//
// The component returns:
//   - if the array is empty: <p>Aucun stage à afficher.</p>
//   - otherwise a <ul>, with one <li> per session, built with .map():
//       <li><strong>Initiation catamaran</strong> - 2027-06-05 - 4 places</li>
//     The end of the line depends on seatsLeft: "4 places", "1 place", or "Complet" when it is 0.
// Each <li> needs a key: use the id of the session (never the index, see the "keys" exercise).

export function SessionList(props) {
  // TODO: replace the line below with your code.
  return <p>À faire ({props.sessions.length})</p>;
}
