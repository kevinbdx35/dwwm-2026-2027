// @ts-check
// Exercise "e1c-touche-echap" (palier 1, training: the instructions only) — a panel closed by the Escape key.
// Run: npx vitest run e1c-touche-echap.test.jsx
// See it: npx vite e1c-touche-echap
//
// Write the component MuseumPanel, with a comment above each line you write.
// Props, documented in JSDoc (@typedef MuseumPanelProps, then @param {MuseumPanelProps} props):
//   title (string), onClose (a function: {() => void}), children ({import('react').ReactNode}).
// It returns:
//   <aside aria-label="{title}">  <h2>{title}</h2>  {children}  <button>Fermer</button>  </aside>
//   A click on "Fermer" calls onClose.
// An effect listens to the keyboard: window.addEventListener('keydown', …); the Escape key
// (event.key === 'Escape') calls onClose. Its cleanup removes the SAME listener.

export function MuseumPanel(props) {
  return <p>A faire ({props.title})</p>;
}
