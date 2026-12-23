// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite e1b-visite-guidee-a-trous
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { GuidedTour } from './GuidedTour.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>La visite guidée</h1>
      <div className="carte">
        <GuidedTour seconds={10} />
      </div>
    </main>
  </StrictMode>,
);
