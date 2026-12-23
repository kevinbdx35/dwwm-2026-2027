// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite u2-ouvert-ou-ferme
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MuseumStatus } from './MuseumStatus.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Les musées aujourd'hui</h1>
      <MuseumStatus name="Musée de Dinan" open works={2} />
      <MuseumStatus name="Musée breton" open={false} />
      <MuseumStatus name="Musée de la pêche" open works={0} />
      <MuseumStatus name="" open />
    </main>
  </StrictMode>,
);
