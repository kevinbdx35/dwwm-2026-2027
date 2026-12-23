// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite f1c-expositions
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ExhibitionList } from './ExhibitionList.jsx';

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
    { id: 'e1', title: 'Les bateaux de pêche' },
    { id: 'e2', title: 'Un siècle de costumes bretons' },
  ]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Les expositions du moment</h1>
      <div className="carte">
        <ExhibitionList load={load} />
      </div>
    </main>
  </StrictMode>,
);
