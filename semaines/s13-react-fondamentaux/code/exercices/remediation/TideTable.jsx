// @ts-check
// Remédiation — niveau 1 : the tide table of the day (conditional rendering and lists).
// Check with: npx vitest run remediation-3
//
// Types, to write in JSDoc:
//   @typedef {object} Tide  with time (string), kind ('high' | 'low'), height (number);
//   @typedef {object} TideTableProps  with tides ({Tide[]}); then @param {TideTableProps} props.
//
// The component returns:
//   - if tides is empty: <p>Pas de marée connue pour ce jour.</p>
//   - otherwise a table:
//       <table>
//         <caption>Marées du jour</caption>
//         <thead><tr><th>Heure</th><th>Marée</th><th>Hauteur</th></tr></thead>
//         <tbody>
//           one <tr> per tide (key: the time), for example:
//           <tr><td>06:12</td><td>Pleine mer</td><td>5,4 m</td></tr>
//         </tbody>
//       </table>
//   "Pleine mer" when kind is 'high', "Basse mer" when kind is 'low'.
//   The height is written the French way: height.toLocaleString('fr-FR') gives "5,4".

export function TideTable(props) {
  // TODO: replace the line below with your code.
  return <p>À faire ({props.tides.length})</p>;
}
