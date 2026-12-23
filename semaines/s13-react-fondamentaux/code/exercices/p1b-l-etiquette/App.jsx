// Provided: the component CityTag, three times.
import { CityTag } from './CityTag.jsx';

export function App() {
  return (
    <main>
      <h1>Trois villes, trois musées</h1>
      <p>
        <CityTag city="Concarneau" department="Finistère" /> <CityTag city="Vannes" department="Morbihan" />{' '}
        <CityTag city="Dinan" />
      </p>
    </main>
  );
}
