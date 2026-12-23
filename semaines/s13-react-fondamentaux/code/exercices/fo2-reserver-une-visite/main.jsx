// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite fo2-reserver-une-visite
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BookingForm } from './BookingForm.jsx';

// A simulated server: the answer arrives after 1 second.
// Add ?erreur to the address of the page to see the failure.
function onBook(data) {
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
      <h1>Réserver une visite guidée</h1>
      <BookingForm onBook={onBook} />
    </main>
  </StrictMode>,
);
