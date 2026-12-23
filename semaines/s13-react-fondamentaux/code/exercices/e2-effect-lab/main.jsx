// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite e2-effect-lab
import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { SpotsLoader } from './case-1-SpotsLoader.jsx';
import { SpotTitle } from './case-2-SpotTitle.jsx';
import { Stopwatch } from './case-3-Stopwatch.jsx';
import { SpotFilter } from './case-4-SpotFilter.jsx';

const spots = ['La Torche', 'Guidel', 'La Palue', 'Pors Carn'];

// A simulated network, without internet: the answer arrives after 1 second.
function loadSpots() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(spots), 1000);
  });
}

// Case 2: changes the spot, to check that the title of the tab follows.
function TitleDemo() {
  const [spot, setSpot] = useState('La Torche');
  return (
    <>
      <p>
        <button type="button" onClick={() => setSpot('La Torche')}>La Torche</button>{' '}
        <button type="button" onClick={() => setSpot('Guidel')}>Guidel</button>
      </p>
      <SpotTitle spotName={spot} />
    </>
  );
}

// Case 4: the text typed in the field is the query.
function FilterDemo() {
  const [query, setQuery] = useState('');
  return (
    <>
      <label>
        Chercher un spot{' '}
        <input value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <SpotFilter spots={spots} query={query} />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Effect Lab</h1>
      <section className="carte" aria-labelledby="cas-1">
        <h2 id="cas-1">Cas 1 - Charger les spots</h2>
        <SpotsLoader load={loadSpots} />
      </section>
      <section className="carte" aria-labelledby="cas-2">
        <h2 id="cas-2">Cas 2 - Le titre de l'onglet</h2>
        <TitleDemo />
      </section>
      <section className="carte" aria-labelledby="cas-3">
        <h2 id="cas-3">Cas 3 - Le chronomètre</h2>
        <Stopwatch />
      </section>
      <section className="carte" aria-labelledby="cas-4">
        <h2 id="cas-4">Cas 4 - Filtrer les spots</h2>
        <FilterDemo />
      </section>
    </main>
  </StrictMode>,
);
