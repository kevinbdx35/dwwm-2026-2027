// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite e1c-touche-echap
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MuseumPanel } from './MuseumPanel.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Le musée de Dinan</h1>
      <MuseumPanel title="Plan d'accès" onClose={() => console.log('Fermer')}>
        <p>Gare de Dinan, puis 10 minutes à pied.</p>
      </MuseumPanel>
    </main>
  </StrictMode>,
);
