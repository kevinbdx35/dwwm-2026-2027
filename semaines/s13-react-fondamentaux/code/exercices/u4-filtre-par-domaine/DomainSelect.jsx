// @ts-check
// Exercise "u4-filtre-par-domaine" (palier 2), file 1 of 2 — the menu of the domains.
// Run: npx vitest run u4-filtre-par-domaine.test.jsx
//
// Write DomainSelect({ domain, onChange }), with its JSDoc (@typedef DomainSelectProps, @param):
//   domain (string): the chosen domain; onChange: a function, {(domain: string) => void}.
// It returns:
//   <label>Domaine <select value={domain}>…</select></label>
//   the options: tous, Histoire, Beaux-Arts, Sciences (written once in an array, shown with map and a key);
//   when the user picks an option, it calls onChange with the new value (event.target.value).
// DomainSelect has NO state: its parent, MuseumBrowser, keeps the chosen domain.

export function DomainSelect(props) {
  return <p>A faire ({props.domain})</p>;
}
