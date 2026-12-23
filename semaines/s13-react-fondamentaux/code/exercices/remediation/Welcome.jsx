// @ts-check
// Remédiation — niveau 1 : un composant, des props documentées.
// Run: npx vitest run remediation-1
//
// Welcome returns a title <h2>:
//   <Welcome name="Ada" />                    → <h2>Bienvenue Ada</h2>
//   <Welcome name="Ada" club="Voile Horizon" /> → <h2>Bienvenue Ada au club Voile Horizon</h2>
// 1. Document the props in JSDoc: a @typedef WelcomeProps (name: string, required; club: string, optional),
//    then @param {WelcomeProps} props.
// 2. Write the JSX.

export function Welcome(props) {
  // TODO: replace the line below with your code.
  return <p>À faire ({props.name})</p>;
}
