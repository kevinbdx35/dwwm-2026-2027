// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite fo1b-le-livre-d-or
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { GuestbookForm } from './GuestbookForm.jsx';

// A simulated server: the answer arrives after 1 second.
// Add ?erreur to the address of the page to see the failure.
function onSend(data) {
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
      <h1>Le livre d'or du musée Kerzéval</h1>
      <GuestbookForm onSend={onSend} />
    </main>
  </StrictMode>,
);
