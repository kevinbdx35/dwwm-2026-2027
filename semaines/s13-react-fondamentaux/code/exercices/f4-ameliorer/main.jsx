// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite f4-ameliorer
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MuseumCount } from './MuseumCount.jsx';

// A simulated network: the answer arrives after 1 second.
// Add ?erreur to the address of the page to see the error.
function delay(value) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (window.location.search.includes('erreur')) reject(new Error('Network error (simulated)'));
      else resolve(value);
    }, 1000);
  });
}

const load = () =>
  delay([
    { id: 'M0194', name: 'Musée de Dinan' },
    { id: 'M0213', name: 'Musée breton' },
  ]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Les musées</h1>
      <MuseumCount load={load} />
    </main>
  </StrictMode>,
);
