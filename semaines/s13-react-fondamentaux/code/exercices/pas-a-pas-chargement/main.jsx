// Shows the App component in the page: provided, do not change.
// From the s13-exercices folder: npx vite pas-a-pas-chargement
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
