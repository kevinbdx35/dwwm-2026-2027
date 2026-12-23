// Provided: the component Price, three times.
import { Price } from './Price.jsx';

export function App() {
  return (
    <main>
      <h1>Tarifs du musée de Dinan</h1>
      <Price label="Plein tarif" euros={5} />
      <Price label="Tarif réduit" euros={3} />
      <Price label="Moins de 18 ans" euros={0} />
    </main>
  );
}
