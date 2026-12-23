// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite u4-filtre-par-domaine
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MuseumBrowser } from './MuseumBrowser.jsx';
import { MUSEUMS } from './musees.js';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Les musées de Bretagne</h1>
      <MuseumBrowser museums={MUSEUMS} />
    </main>
  </StrictMode>,
);
