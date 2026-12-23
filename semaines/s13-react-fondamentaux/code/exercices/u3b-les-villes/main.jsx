// Shows the exercise in the page: provided, do not change.
// From the s13-exercices folder: npx vite u3b-les-villes
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CityList } from './CityList.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <h1>Les villes qui ont un musée</h1>
      <CityList cities={['Brest', 'Concarneau', 'Dinan', 'Quimper', 'Rennes']} />
    </main>
  </StrictMode>,
);
