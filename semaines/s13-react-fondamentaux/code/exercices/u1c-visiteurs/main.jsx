// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite u1c-visiteurs
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { VisitorCounter } from './VisitorCounter.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>La salle des maquettes</h1>
      <div className="carte">
        <VisitorCounter max={12} />
      </div>
    </main>
  </StrictMode>,
);
