// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite uc2-la-plage
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { SpotStatus } from './SpotStatus.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Les plages du jour</h1>
      <section className="carte">
        <SpotStatus name="La Torche" open lifeguard />
      </section>
      <section className="carte">
        <SpotStatus name="Guidel" open={false} alerts={2} />
      </section>
      <section className="carte">
        <SpotStatus name="Pors Carn" open lifeguard alerts={1} />
      </section>
      {/* A hidden card: nothing appears below. */}
      <SpotStatus name="La Palue" open hidden />
    </main>
  </StrictMode>,
);
