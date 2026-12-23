// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite u3-liste-des-musees
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MuseumList } from './MuseumList.jsx';
import { MUSEUMS } from './musees.js';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Les musées de Bretagne</h1>
      <MuseumList museums={MUSEUMS} />
      <h2>Une liste vide</h2>
      <MuseumList museums={[]} />
    </main>
  </StrictMode>,
);
