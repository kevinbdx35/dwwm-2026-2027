// @ts-check
// Le chargement simulé vient de son fichier
import { loadMuseums } from './api.js';
// Le panneau des musées vient de son fichier
import { MuseumsPanel } from './MuseumsPanel.jsx';

// Le composant de la page
export function App() {
  return (
    <main>
      <h1>Les musées</h1>
      <MuseumsPanel load={loadMuseums} />
    </main>
  );
}
