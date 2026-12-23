// @ts-check
// Exercise "ec3-panneau" — a panel that closes with the Escape key.

// Props, to document in JSDoc (@typedef InfoPanelProps, then @param {InfoPanelProps} props):
//   title: string; onClose: a function without parameter ({() => void});
//   children: the content ({import('react').ReactNode})
//
// The component returns:
//   <aside aria-label={title}>
//     <h2>{title}</h2>
//     {children}
//     <button type="button" onClick={onClose}>Fermer</button>
//   </aside>
//
// Effect: listen to the "keydown" event on window. If event.key is 'Escape', call onClose().
//   - window.addEventListener('keydown', handler) in the effect;
//   - window.removeEventListener('keydown', handler) in the cleanup: the SAME function.
//   - Dependencies: the effect uses onClose.
// Without the cleanup, a closed panel would keep reacting to Escape.

export function InfoPanel(props) {
  // TODO: replace the line below with your code.
  return <aside>{props.children}</aside>;
}
