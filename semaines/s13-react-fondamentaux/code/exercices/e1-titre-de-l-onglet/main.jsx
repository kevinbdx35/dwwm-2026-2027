// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite e1-titre-de-l-onglet
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MuseumTitle } from './MuseumTitle.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Mes favoris</h1>
      <MuseumTitle museumName="Musée de Dinan" />
    </main>
  </StrictMode>,
);
