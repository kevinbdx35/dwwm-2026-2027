// @ts-check
// useState et useEffect viennent de React
import { useEffect, useState } from 'react';
// Le compte à rebours vient de son fichier
import { GuidedTour } from './GuidedTour.jsx';

// Le composant de la page
export function App() {
  // L'état : le nombre de favoris
  const [count, setCount] = useState(0);
  // L'effet : après l'affichage, le titre de l'onglet
  useEffect(() => {
    // document.title : le texte de l'onglet
    document.title = `(${count}) Les musées`;
    // Les dépendances : l'effet repart si count change
  }, [count]);
  return (
    <main>
      <h1>Les musées</h1>
      <p>Favoris : {count}</p>
      <button type="button" onClick={() => setCount(count + 1)}>
        Ajouter un favori
      </button>
      <GuidedTour seconds={10} />
    </main>
  );
}
