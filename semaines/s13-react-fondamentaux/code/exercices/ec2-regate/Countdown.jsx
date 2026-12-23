// @ts-check
// Exercise "ec2-regate" — the countdown before the start of the regatta.
import { useState } from 'react';

// Props, to document in JSDoc (@typedef CountdownProps, then @param {CountdownProps} props):
// seconds: number (the starting value)
//
// State: the seconds left, `seconds` at first.
// The component returns:
//   <p>Départ dans 10 s</p>, then "Départ dans 9 s"… and <p>Départ !</p> at 0.
//
// Effect: while there are seconds left, start ONE timer of 1 second, which removes one second.
//   - setTimeout(callback, 1000) returns an id; clearTimeout(id) cancels it.
//   - The cleanup function (returned by the effect) cancels the timer.
//   - At 0, no new timer. And when the component disappears, no timer must remain.

export function Countdown(props) {
  // TODO: replace the lines below with your code.
  const [left] = useState(0);
  return <p>À faire ({props.seconds}, {left})</p>;
}
