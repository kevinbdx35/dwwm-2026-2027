// @ts-check
// Above: VS Code checks the props given to MuseumCard
// MuseumCard comes from the file MuseumCard.jsx
import { MuseumCard } from './MuseumCard.jsx';
// The style of the cards
import './App.css';

// The first component of the page: App
export default function App() {
  // One parent: the fragment
  return (
    <>
      {/* The title of the page */}
      <h1>Les musées de Bretagne</h1>
      {/* The same component, three times, with other props */}
      <MuseumCard name="musée de Dinan" city="Dinan" />
      <MuseumCard name="Maison des marées" city="Concarneau" phone="02 61 91 10 20" />
      <MuseumCard name="musée de Bretagne" city="Rennes" />
    </>
  );
}
