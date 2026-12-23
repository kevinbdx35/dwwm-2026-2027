// @ts-check
// Remédiation — niveau 2 : is the device connected? (an effect that listens to the browser)
// Check with: npx vitest run remediation-4
import { useState } from 'react';

// No props.
// State: online (boolean), navigator.onLine at first.
// The component returns:
//   <p role="status">En ligne</p>
//   or <p role="status">Hors ligne : les données affichées peuvent être anciennes.</p>
//
// Effect: the browser fires the "online" and "offline" events on window when the connection changes.
//   - listen to both, and update the state;
//   - in the cleanup, remove BOTH listeners (the same functions);
//   - the effect only needs to run once: which dependencies?

export function OnlineBadge() {
  // TODO
  const [online] = useState(true);
  return <p>{String(online)}</p>;
}
