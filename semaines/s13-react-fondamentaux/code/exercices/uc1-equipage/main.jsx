// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite uc1-equipage
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CrewCounter } from './CrewCounter.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>L'équipage du catamaran</h1>
      <section className="carte">
        <CrewCounter max={6} />
      </section>
      <section className="carte">
        <CrewCounter max={4} initial={3} />
      </section>
    </main>
  </StrictMode>,
);
