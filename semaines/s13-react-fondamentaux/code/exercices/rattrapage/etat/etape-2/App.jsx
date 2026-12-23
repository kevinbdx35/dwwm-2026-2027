// @ts-check
// La carte d'un musée vient de son fichier
import { MuseumCard } from './MuseumCard.jsx';

// Le composant de la page
export function App() {
  return (
    <main>
      <h1>Les musées de Bretagne</h1>
      <MuseumCard name="Musée de Dinan" city="Dinan" freeSunday />
    </main>
  );
}
