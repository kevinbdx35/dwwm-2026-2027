// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite ec1-onglet-du-spot
import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { FavoritesTitle } from './FavoritesTitle.jsx';

// Changes the spot, to check that the title of the tab follows.
function Demo() {
  const [spot, setSpot] = useState('La Torche');
  return (
    <>
      <p>
        <button type="button" onClick={() => setSpot('La Torche')}>La Torche</button>{' '}
        <button type="button" onClick={() => setSpot('Guidel')}>Guidel</button>
      </p>
      <section className="carte">
        <FavoritesTitle spotName={spot} />
      </section>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Mes spots favoris</h1>
      <p>Regardez le titre de l'onglet du navigateur.</p>
      <Demo />
    </main>
  </StrictMode>,
);
