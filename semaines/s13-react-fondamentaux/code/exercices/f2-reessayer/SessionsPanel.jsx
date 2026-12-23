// @ts-check
// Exercise "f2-reessayer" — load the sessions and show every state of the interface.
// Run: npx vitest run f2-reessayer.test.jsx
// See it: npx vite f2-reessayer   (add ?erreur or ?vide to the address)
//
// Props, to document in JSDoc (@typedef SessionsPanelProps, then @param {SessionsPanelProps} props):
//   load: a function that returns a promise of sessions: {() => Promise<import('./types.js').Session[]>}
//   The loading function is given by the parent: a simulated API today, the real one in week 18.
//
// State: one value, which is always one of these three shapes:
//   { status: 'loading' }   or   { status: 'error' }   or   { status: 'success', sessions: [...] }
// It starts with { status: 'loading' }.
//
// What the component shows, for each state:
//   loading            <p role="status">Chargement des stages...</p>
//   error              <p role="alert">Impossible de charger les stages.</p>
//                      <button type="button">Réessayer</button>
//   success, empty     <p>Aucun stage programmé pour l'instant.</p>
//   success            <ul> with <li key={id}>Initiation catamaran - 2027-06-05</li>
//
// Effect: call load() when the component appears.
//   - .then(sessions => …) sets the success state; .catch(error => …) logs console.error(error)
//     for the developer and sets the error state.
//   - Cleanup: a flag `ignore`, so that an answer arriving after the cleanup is not used.
//   - No setState directly in the body of the effect (only in .then / .catch).
// "Réessayer": the click puts the state back to loading AND asks the effect to run again.
//   Tip: a second state, attempt (a number), in the dependencies of the effect; the click adds 1.

export function SessionsPanel(props) {
  // TODO: replace the line below with your code.
  return <p>À faire ({typeof props.load})</p>;
}
