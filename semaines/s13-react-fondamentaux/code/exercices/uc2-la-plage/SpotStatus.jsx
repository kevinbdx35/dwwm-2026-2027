// @ts-check
// Exercise "uc2-la-plage" — the status card of a beach.
// Run: npx vitest run uc2-la-plage.test.jsx
//
// Props, to document in JSDoc (@typedef SpotStatusProps, then @param {SpotStatusProps} props):
//   name: string            the name of the beach
//   open: boolean           is swimming allowed today?
//   [lifeguard]: boolean    is there a lifeguard post? (default: false)
//   [alerts]: number        number of current alerts (default: 0)
//   [hidden]: boolean       hide the card (default: false)
//
// The component returns:
//   - nothing at all (null) if hidden is true;
//   - otherwise:
//       <article>
//         <h3>{name}</h3>
//         <p>Baignade ouverte</p>            or <p>Baignade fermée</p>      (one or the other)
//         <p>Poste de secours surveillé</p>  only if lifeguard is true
//         <p role="alert">1 alerte en cours</p>, "2 alertes en cours"…  only if alerts > 0
//       </article>
// Careful: {alerts && <p>…</p>} displays "0" when alerts is 0. Write a real condition.

export function SpotStatus(props) {
  // TODO: replace the line below with your code.
  return <p>À faire ({props.name})</p>;
}
