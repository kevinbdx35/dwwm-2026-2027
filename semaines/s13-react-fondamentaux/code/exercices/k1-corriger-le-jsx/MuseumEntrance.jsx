// Consolidation - Palier 1 - Corriger : l'entree du musee.
// This component was copied from an HTML page: it has FOUR JSX mistakes. Find them and fix them.
// Read the message of the terminal or of the browser first: it gives the line.
// Then: npx vitest run k1-corriger-le-jsx.test.jsx
// See the page: npx vite k1-corriger-le-jsx

export function MuseumEntrance() {
  const museum = { name: 'musée de Bretagne', city: 'Rennes' };
  return (
    <section class="carte">
      <img src="musee.svg" alt="Pictogramme d'un musée" width="64" height="64">
      <h2>{museum.name}</h2>
      <p style="font-weight: bold">{museum.city}</p>
      <label for="date">Date de votre visite</label>
      <input id="date" type="date" />
    </section>
  );
}
