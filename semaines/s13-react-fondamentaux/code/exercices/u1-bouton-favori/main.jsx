// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite u1-bouton-favori
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { FavoriteButton } from './FavoriteButton.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Mes musées favoris</h1>
      <p className="carte">
        <FavoriteButton museumName="le musée de Dinan" />
      </p>
    </main>
  </StrictMode>,
);
