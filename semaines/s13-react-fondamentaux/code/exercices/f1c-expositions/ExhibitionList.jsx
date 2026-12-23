// @ts-check
// Exercise "f1c-expositions" (palier 1, training: the instructions only) — load the exhibitions of the moment.
// Run: npx vitest run f1c-expositions.test.jsx
// See it: npx vite f1c-expositions   (add ?erreur to the address to see the error)
//
// Write the component ExhibitionList, with a comment above each line you write.
// Props, documented in JSDoc (@typedef ExhibitionListProps, then @param {ExhibitionListProps} props):
//   load: {() => Promise<Exhibition[]>}, an Exhibition is { id, title }.
// One state, which starts with { status: 'loading' }; an effect calls load() when the component appears,
// with the flag ignore and its cleanup (as in MuseumDetail, palier 1). It shows:
//   loading   <p role="status">Chargement des expositions...</p>
//   error     <p role="alert">Impossible de charger les expositions.</p>   (and console.error)
//   empty     <p>Aucune exposition en ce moment.</p>
//   success   <ul>, one <li key={id}>{title}</li> per exhibition

export function ExhibitionList(props) {
  return <p>A faire ({typeof props.load})</p>;
}
