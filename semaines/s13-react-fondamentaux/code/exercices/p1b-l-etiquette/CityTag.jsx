// Palier 1 : entrainement - L'etiquette de la ville (a trous).
// CityTag receives two props: city, and department ('Bretagne' when it is missing).
// It returns: <span className="etiquette">Concarneau (Finistère)</span>
// Replace each ___ (there are three), then: npx vitest run p1b-l-etiquette.test.jsx
// See the page: npx vite p1b-l-etiquette

// One object of props, destructured, with a default value
export function CityTag({ ___, department = ___ }) {
  // The city, then the department between brackets
  return <span className="etiquette">{city} ({___})</span>;
}
