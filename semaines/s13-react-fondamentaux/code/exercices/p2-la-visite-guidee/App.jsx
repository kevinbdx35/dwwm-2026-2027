// Provided: three guided tours of the musée de Dinan.
import { VisitCard } from './VisitCard.jsx';

export function App() {
  return (
    <main>
      <h1>Les visites guidées</h1>
      <VisitCard title="Les gisants de granit" date="2027-01-16" seatsLeft={8} place="Salle des gisants" />
      <VisitCard title="Coiffes et costumes" date="2027-01-20" seatsLeft={1}>
        <p>Visite en langue des signes.</p>
      </VisitCard>
      <VisitCard title="Les métiers d'autrefois" date="2027-01-23" seatsLeft={0} />
    </main>
  );
}
