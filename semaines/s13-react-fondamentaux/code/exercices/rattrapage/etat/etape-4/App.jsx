// @ts-check
// La carte d'un musée vient de son fichier
import { MuseumCard } from './MuseumCard.jsx';

// Les données : un tableau d'objets, un id chacun
const MUSEUMS = [
  // Dinan : gratuit le premier dimanche
  { id: 'M0194', name: 'Musée de Dinan', city: 'Dinan', free: true },
  // Quimper : payant tous les jours
  { id: 'M0213', name: 'Musée breton', city: 'Quimper', free: false },
  // Concarneau : gratuit le premier dimanche
  { id: 'M0251', name: 'Musée de la pêche', city: 'Concarneau', free: true },
];

// Le composant de la page
export function App() {
  return (
    <main>
      <h1>Les musées de Bretagne</h1>
      <ul>
        {/* map : un li par musée */}
        {MUSEUMS.map((museum) => (
          // key : l'identifiant, unique et stable
          <li key={museum.id}>
            <MuseumCard
              name={museum.name}
              city={museum.city}
              freeSunday={museum.free}
            />
          </li>
        ))}
      </ul>
    </main>
  );
}
