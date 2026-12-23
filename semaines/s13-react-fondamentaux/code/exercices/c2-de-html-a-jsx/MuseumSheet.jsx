// @ts-check
// Palier 2 - De HTML a JSX : la fiche d'un musee.
// The HTML below is the card of a museum. Turn it into JSX, returned by the component MuseumSheet.
// JSX rules: class -> className, for -> htmlFor; every tag is closed (<img />);
// style is an object: style={{ color: '#0b5394', fontWeight: 'bold' }}; {...} inserts a JavaScript expression.
// Use the object museum below instead of writing the values by hand.
// Then: npx vitest run c2-de-html-a-jsx.test.jsx
// See the page: npx vite c2-de-html-a-jsx
//
// <article class="carte">
//   <img src="musee.svg" alt="Pictogramme d'un musée" width="64" height="64">
//   <h2>musée des beaux-arts</h2>                                 <- museum.name
//   <p class="ville" style="color: #0b5394; font-weight: bold">Quimper (Finistère)</p>
//                                                                 <- museum.city, museum.department
//   <p>Domaines : Arts décoratifs, Art moderne et contemporain, Beaux-arts</p>
//                                                                 <- museum.domains, with ', ' between them
//   <label for="avis">Votre avis sur ce musée</label>
//   <textarea id="avis" rows="3"></textarea>
//   <a href="https://www.openstreetmap.org/?mlat=47.996188&mlon=-4.101963">Voir sur la carte</a>
//                                                                 <- museum.lat and museum.lon
// </article>

export const museum = {
  name: 'musée des beaux-arts',
  city: 'Quimper',
  department: 'Finistère',
  domains: ['Arts décoratifs', 'Art moderne et contemporain', 'Beaux-arts'],
  lat: 47.996188,
  lon: -4.101963,
};

export function MuseumSheet() {
  // TODO: return the JSX of the card
  return null;
}
