// @ts-check
// useState vient de React
import { useState } from 'react';

// Le composant de la page
export function App() {
  // L'état : le nombre de favoris
  const [count, setCount] = useState(0);
  return (
    <main>
      <h1>Les musées</h1>
      <p>Favoris : {count}</p>
      <button type="button" onClick={() => setCount(count + 1)}>
        Ajouter un favori
      </button>
    </main>
  );
}
