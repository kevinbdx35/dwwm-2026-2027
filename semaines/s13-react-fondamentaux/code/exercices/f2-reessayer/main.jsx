// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite f2-reessayer
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { SessionsPanel } from './SessionsPanel.jsx';

// A simulated network: the answer arrives after 1 second.
// Add ?erreur to the address to see the error, ?vide to receive an empty list.
// With ?erreur, the requests of the first 2 seconds fail; then try the button "Réessayer".
const start = Date.now();
function loadSessions() {
  const early = Date.now() - start < 2000;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const search = window.location.search;
      if (search.includes('erreur') && early) reject(new Error('Network error (simulated)'));
      else if (search.includes('vide')) resolve([]);
      else
        resolve([
          { id: 1, title: 'Initiation catamaran', date: '2027-06-05' },
          { id: 2, title: 'Perfectionnement planche à voile', date: '2027-06-12' },
          { id: 3, title: 'Croisière côtière', date: '2027-06-19' },
        ]);
    }, 1000);
  });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Les stages du club</h1>
      <section className="carte">
        <SessionsPanel load={loadSessions} />
      </section>
    </main>
  </StrictMode>,
);
