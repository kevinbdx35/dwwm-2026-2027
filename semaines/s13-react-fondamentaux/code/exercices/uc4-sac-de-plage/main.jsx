// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite uc4-sac-de-plage
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { PackingList } from './PackingList.jsx';

// The list at the start: check a line, then remove a line above it.
const bag = [
  { id: 'eau', label: "Bouteille d'eau" },
  { id: 'combi', label: 'Combinaison' },
  { id: 'creme', label: 'Crème solaire' },
  { id: 'gilet', label: 'Gilet de sauvetage' },
];

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Le sac de plage</h1>
      <section className="carte">
        <PackingList initialItems={bag} />
      </section>
    </main>
  </StrictMode>,
);
