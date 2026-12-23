// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite uc3-stages
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { SessionBrowser } from './SessionBrowser.jsx';
import { sessions } from './sessions.js';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Les stages du club</h1>
      <section className="carte">
        <SessionBrowser sessions={sessions} />
      </section>
    </main>
  </StrictMode>,
);
