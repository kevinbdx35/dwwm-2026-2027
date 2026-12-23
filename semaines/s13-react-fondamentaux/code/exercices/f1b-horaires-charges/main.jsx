// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite f1b-horaires-charges
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { OpeningHours } from './OpeningHours.jsx';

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

const load = () => delay(['lundi : fermé', 'du mardi au dimanche : 10 h - 18 h']);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Les horaires du musée</h1>
      <div className="carte">
        <OpeningHours load={load} />
      </div>
    </main>
  </StrictMode>,
);
