// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite u2b-predire
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Rooms, Tickets, Visits } from './Predire.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Prédire</h1>
      <Visits />
      <Tickets />
      <Rooms />
    </main>
  </StrictMode>,
);
