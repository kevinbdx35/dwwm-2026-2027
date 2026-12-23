// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite ec2-regate
import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Countdown } from './Countdown.jsx';

// Shows or removes the countdown, to check the cleanup (no timer left behind).
function Demo() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <p>
        <button type="button" onClick={() => setShown(!shown)}>
          {shown ? 'Retirer le compte à rebours' : 'Afficher le compte à rebours'}
        </button>
      </p>
      <section className="carte">{shown && <Countdown seconds={10} />}</section>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Départ de la régate</h1>
      <Demo />
    </main>
  </StrictMode>,
);
