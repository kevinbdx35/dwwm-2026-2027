// MuseumCard comes from the file MuseumCard.jsx
import { MuseumCard } from './MuseumCard.jsx';
// The style of the cards
import './App.css';

// The first component of the page: App
export default function App() {
  // One parent: the fragment <> ... </> adds no tag
  return (
    <>
      {/* The title of the page */}
      <h1>Les musées de Bretagne</h1>
      {/* The same component, twice */}
      <MuseumCard />
      <MuseumCard />
    </>
  );
}
