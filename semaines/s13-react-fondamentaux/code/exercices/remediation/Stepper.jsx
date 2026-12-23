// @ts-check
// Remédiation — niveau 2 : un formulaire d'inscription en plusieurs étapes (l'affichage seulement).
// Run: npx vitest run remediation-2
//
// Props, to document in JSDoc (@typedef StepperProps, then @param {StepperProps} props):
// steps, an array of strings (["Identité", "Niveau", "Paiement"]; its type: {string[]}).
// The component shows the current step, starting with the first one:
//   <p>Étape 1 sur 3 : Identité</p>
//   <button>Précédent</button>  ← disabled on the first step
//   <button>Suivant</button>    ← disabled on the last step
// State: the index of the current step (a number). Read the step with steps[index].

export function Stepper(props) {
  // TODO: replace the line below with your code.
  return <p>À faire ({props.steps.length})</p>;
}
