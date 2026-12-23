// @ts-check
// Exercise "u4-filtre-par-domaine" (palier 2), file 2 of 2 — filter the museums by domain.
// Run: npx vitest run u4-filtre-par-domaine.test.jsx
// See it: npx vite u4-filtre-par-domaine
//
// MuseumList.jsx and musees.js are provided: do not change them. Write DomainSelect.jsx first.
// Then write MuseumBrowser({ museums }), with its JSDoc (@typedef MuseumBrowserProps, @param):
//   <DomainSelect domain={domain} onChange={setDomain} />   the menu, your file 1;
//   <p aria-live="polite">5 musées</p>   the number of visible museums: "1 musée", "0 musée", "2 musées";
//   <MuseumList museums={visible} />     reuse the provided component.
// Only ONE state, here: the chosen domain ('tous' at the start). The visible list is computed, not stored.
import { MuseumList } from './MuseumList.jsx';

export function MuseumBrowser(props) {
  return <MuseumList museums={props.museums.slice(0, 0)} />;
}
