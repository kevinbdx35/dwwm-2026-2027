// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite u1b-horaires-a-trous
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Disclosure } from './Disclosure.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Le musée de Dinan</h1>
      <div className="carte">
        <Disclosure title="Horaires">
          <p>Du mardi au dimanche, de 10 h à 18 h.</p>
        </Disclosure>
      </div>
    </main>
  </StrictMode>,
);
