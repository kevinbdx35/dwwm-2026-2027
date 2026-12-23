// Consolidation - Palier 2 - Les informations pratiques : from HTML to JSX.
// Turn this HTML into the JSX returned by PracticalInfo. Three new traps:
// - <br> must be closed;
// - tabindex is written tabIndex (camelCase), like onclick -> onClick;
// - aria-labelledby and aria-* attributes keep their dash (they are the exception).
// Then: npx vitest run k2-les-informations-pratiques.test.jsx
// See the page: npx vite k2-les-informations-pratiques
//
// <section class="carte" aria-labelledby="infos-titre">
//   <h2 id="infos-titre">Informations pratiques</h2>
//   <dl>
//     <dt>Adresse</dt>
//     <dd>3 rue des Marées<br>29900 Concarneau</dd>
//     <dt>Téléphone</dt>
//     <dd><a href="tel:0261911020">02 61 91 10 20</a></dd>
//   </dl>
//   <p class="note" tabindex="0">Accès possible en fauteuil roulant.</p>
// </section>

export function PracticalInfo() {
  // TODO: return the JSX of the section
  return null;
}
