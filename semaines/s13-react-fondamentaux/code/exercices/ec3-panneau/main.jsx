// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite ec3-panneau
import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { InfoPanel } from './InfoPanel.jsx';

// Opens the panel; the button "Fermer" and the Escape key close it.
function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <p>
        <button type="button" onClick={() => setOpen(true)} disabled={open}>
          Voir les consignes
        </button>
      </p>
      {open && (
        <InfoPanel title="Consignes" onClose={() => setOpen(false)}>
          <p>Portez votre gilet de sauvetage.</p>
        </InfoPanel>
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Avant de partir en mer</h1>
      <Demo />
    </main>
  </StrictMode>,
);
