// @ts-check
// Exercise "ec1-onglet-du-spot" — the tab title follows the number of favorites.
// Run: npx vitest run ec1-onglet-du-spot.test.jsx
import { useState } from 'react';

// Props, to document in JSDoc (@typedef FavoritesTitleProps, then @param {FavoritesTitleProps} props):
// spotName: string
//
// State: the number of favorites, 0 at first.
// The component returns:
//   <p>La Torche : 0 favori</p>            "0 favori", "1 favori", "2 favoris"…
//   <button type="button">Ajouter aux favoris</button>   a click adds 1
//
// Effect: the title of the browser tab (document.title) is kept in sync:
//   - "(2) La Torche" when there are favorites;
//   - "La Torche" when there are none.
// The title changes when the count changes, but also when the spot changes: think about the dependencies.

export function FavoritesTitle(props) {
  // TODO: replace the lines below with your code.
  const [count] = useState(0);
  return <p>À faire ({props.spotName}, {count})</p>;
}
