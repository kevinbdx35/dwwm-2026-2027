// @ts-check
// Exercise "uc3-stages" — filter the sessions by level.
//
// Props, to document in JSDoc (@typedef SessionBrowserProps, then @param {SessionBrowserProps} props):
// sessions, an array of sessions ({import('./sessions.js').Session[]}).
//
// State: the selected filter, 'tous' at first.
// The component returns:
//   <label htmlFor="level">Niveau</label>
//   <select id="level" value={…} onChange={…}>
//     four <option>s, whose value is their text: tous, débutant, intermédiaire, confirmé
//   </select>
//   <p>3 stages</p>          the number of sessions shown: "0 stage", "1 stage", "2 stages"…
//   <SessionList sessions={…} />   only the sessions of the selected level (all of them for 'tous')
//
// The filtered list is COMPUTED during rendering (const visible = …filter(…)):
// one state only, the filter. A second state holding the filtered list would be a copy to keep in sync.

export function SessionBrowser(props) {
  // TODO: replace the line below with your code.
  return <p>À faire ({props.sessions.length})</p>;
}
