// @ts-check
// Exercise "u2-ouvert-ou-ferme" (palier 2) — the status card of a museum, for today.
// Run: npx vitest run u2-ouvert-ou-ferme.test.jsx
// See it: npx vite u2-ouvert-ou-ferme
//
// Props, to document in JSDoc (@typedef MuseumStatusProps, then @param {MuseumStatusProps} props):
//   name (string): the name of the museum;
//   open (boolean): open today or not;
//   works (number, optional, 0 by default): the number of rooms closed for works.
// The component returns:
//   <article class="carte">
//     <h3>Musée de Dinan</h3>
//     <p>Ouvert aujourd'hui</p>                       or <p>Fermé aujourd'hui</p>
//     <p class="alerte">2 salles fermées pour travaux</p>   only if works > 0
//   </article>
//   With works = 1: "1 salle fermée pour travaux" (singular).
//   With an empty name (''): nothing at all.
// Then, in style.css, write the rule of the class "alerte": red text (#9b1c1c), in bold.

export function MuseumStatus(props) {
  return <p>A faire ({props.name})</p>;
}
