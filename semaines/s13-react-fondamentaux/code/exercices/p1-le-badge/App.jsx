// Provided: the same component, three times, with different props.
import { Badge } from './Badge.jsx';

export function App() {
  return (
    <main>
      <h1>Visites de la semaine</h1>
      <p>
        <Badge label="Complet" tone="danger" /> <Badge label="Nouveau" /> <Badge label="8 places" tone="success" />
      </p>
    </main>
  );
}
