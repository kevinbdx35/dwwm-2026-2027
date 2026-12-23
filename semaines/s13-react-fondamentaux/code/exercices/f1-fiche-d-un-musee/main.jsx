// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite f1-fiche-d-un-musee
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MuseumDetail } from './MuseumDetail.jsx';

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

const MUSEUMS = { M0194: { name: 'Musée de Dinan', city: 'Dinan', contact: { phone: '02 96 39 45 20' } } };

// Add ?incomplet to the address: the museum arrives without its contact,
// like some records of the open data.
function museumFor(id) {
  const { name, city, contact } = MUSEUMS[id];
  if (window.location.search.includes('incomplet')) return { name, city };
  return { name, city, contact };
}
const load = (id) => delay(museumFor(id));

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>La fiche du jour</h1>
      <MuseumDetail id="M0194" load={load} />
    </main>
  </StrictMode>,
);
