// Fourni : le point de départ de l'application.
// Palier 3 : vous ajouterez ici le routeur, autour de App.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './style.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
