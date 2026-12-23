// @ts-check
// Exercise "u3b-les-villes" (palier 1, training: the instructions only) — the cities that have a museum.
// Run: npx vitest run u3b-les-villes.test.jsx
// See it: npx vite u3b-les-villes
//
// Write the component CityList, with a comment above each line you write.
// Props, documented in JSDoc (@typedef CityListProps, then @param {CityListProps} props):
//   cities (an array of strings): each city appears only once.
// The component returns an ordered list: <ol>, then one <li> per city, in the order of the array.
// Each <li> has a key: the city itself (it is unique).

export function CityList(props) {
  return <p>A faire ({props.cities.length})</p>;
}
