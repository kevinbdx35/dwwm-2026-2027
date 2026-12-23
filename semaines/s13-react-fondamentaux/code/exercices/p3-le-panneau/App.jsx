// Provided: two panels on the same page.
import { Panel } from './Panel.jsx';

export function App() {
  return (
    <main>
      <h1>musée de la pêche</h1>
      <Panel title="Horaires">
        <p>Tous les jours, de 10 h à 18 h.</p>
      </Panel>
      <Panel title="Accès">
        <p>Ville Close, à pied depuis le port.</p>
      </Panel>
    </main>
  );
}
