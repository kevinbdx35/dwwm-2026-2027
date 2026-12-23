// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite fo1-la-lettre-du-musee
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { NewsletterForm } from './NewsletterForm.jsx';

// A simulated server: the answer arrives after 1 second.
// Add ?erreur to the address of the page to see the failure.
function onSubscribe(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (window.location.search.includes('erreur')) reject(new Error('Network error (simulated)'));
      else resolve({ id: 'K-0042', data });
    }, 1000);
  });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>La lettre du musée Kerzéval</h1>
      <NewsletterForm onSubscribe={onSubscribe} />
    </main>
  </StrictMode>,
);
