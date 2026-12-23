// @ts-check
// Exercise "fo2-reserver-une-visite" (palier 2) — book a guided tour, with two fields.
// Run: npx vitest run fo2-reserver-une-visite.test.jsx
// See it: npx vite fo2-reserver-une-visite   (add ?erreur to the address to see the failure)
//
// You write two files: this one, and the rule .erreur at the end of style.css.
// validate.js is provided: validate(values) returns one message per invalid field.
//
// Props, documented in JSDoc (@typedef BookingFormProps, then @param {BookingFormProps} props):
//   onBook ((booking: { name: string, people: number }) => Promise<unknown>): sends the booking.
//
// States: values ({ name: '', people: '1' } at first), errors ({} at first: no message before
// the first submission), status ('idle' at first, then 'sending', 'success' or 'error').
//
// The component returns a form (className "carte", and the attribute noValidate: without it, the browser
// checks min and max itself and shows its own bubble, before your code) with:
//   <label htmlFor="name">Nom</label>                 <input id="name" />
//   <label htmlFor="people">Nombre de personnes</label> <input id="people" type="number" min="1" max="8" />
//   <button type="submit">Réserver</button>
// Both fields are CONTROLLED.
//
// On submit:
//   - no page reload; errors = validate(values);
//   - an error: each invalid field gets aria-invalid and aria-describedby="name-error" (or "people-error"),
//     its message follows it in <p id="name-error" className="erreur">; onBook is not called;
//   - no error: await onBook({ name: the name without the spaces around it, people: the number, as a number });
//     during the sending, the button is disabled and shows "Envoi en cours...";
//   - success: <p role="status">Visite réservée pour 3 personnes.</p> (the number sent; "1 personne" for 1),
//     and the fields are back to { name: '', people: '1' };
//   - failure: console.error(error), then <p role="alert">La réservation a échoué. Réessayez.</p>.

export function BookingForm(props) {
  return <p>A faire ({typeof props.onBook})</p>;
}
