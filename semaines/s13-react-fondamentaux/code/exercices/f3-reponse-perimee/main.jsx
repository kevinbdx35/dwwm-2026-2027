// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite f3-reponse-perimee
import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { SpotWeather } from './SpotWeather.jsx';

// A simulated network. The answer for La Torche is SLOW (3 seconds), the one for Guidel fast (0.5 s):
// choose La Torche, then Guidel at once, and watch which weather stays on the screen.
// Add ?erreur to the address to see the error.
const WEATHER = { torche: { windKnots: 25, swellMeters: 2.5 }, guidel: { windKnots: 8, swellMeters: 0.8 } };
function fetchWeather(spotId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (window.location.search.includes('erreur')) reject(new Error('Network error (simulated)'));
      else resolve(WEATHER[spotId]);
    }, spotId === 'torche' ? 3000 : 500);
  });
}

function App() {
  const [spotId, setSpotId] = useState('guidel');
  return (
    <main>
      <h1>La météo du spot</h1>
      <label>
        Spot{' '}
        <select value={spotId} onChange={(event) => setSpotId(event.target.value)}>
          <option value="guidel">Guidel</option>
          <option value="torche">La Torche</option>
        </select>
      </label>
      <section className="carte">
        <SpotWeather spotId={spotId} fetchWeather={fetchWeather} />
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
