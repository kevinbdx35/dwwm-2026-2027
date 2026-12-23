// @ts-check
// Exercise "f3-reponse-perimee" — the weather of the selected spot, without mixing up the answers.
// Run: npx vitest run f3-reponse-perimee.defi.test.jsx
// See it: npx vite f3-reponse-perimee   (two spots; add ?erreur to the address to see the error)
//
// Props, to document in JSDoc (@typedef SpotWeatherProps, then @param {SpotWeatherProps} props):
//   spotId: string                                    the spot chosen by the user
//   fetchWeather: {(spotId: string) => Promise<import('./types.js').Weather>}
//
// What the component shows:
//   - as long as the weather of the CURRENT spotId is not known:
//       <p role="status">Chargement de la météo...</p>
//   - then: <p>Vent : 12 noeuds - Houle : 1,5 m</p>   (swellMeters.toLocaleString('fr-FR'))
//   - if fetchWeather fails: <p role="alert">Météo indisponible.</p>
//
// The tests: loading, then the weather; loading again when the spot changes; the stale answer;
// the error; the JSDoc.
//
// The trap (a "race"): the user picks spot A, then quickly spot B. The answer for A may arrive
// AFTER the answer for B. It must then be ignored: the screen shows the weather of B.
//   → the `ignore` flag, set to true in the cleanup of the effect.
//
// ESLint warns against setState directly in the body of an effect: so how do you show "loading" again
// when the spot changes? Store the answer WITH the spotId it belongs to:
//   { spotId: 'torche', weather: {…} }   or   { spotId: 'torche', error: true }
//   const [result, setResult] = useState(null);
//   const loading = result === null || result.spotId !== spotId;   // computed during rendering

export function SpotWeather(props) {
  // TODO: replace the line below with your code.
  return <p>À faire ({props.spotId})</p>;
}
