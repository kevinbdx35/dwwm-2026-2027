// @ts-check
// Exercise "u2b-predire" (palier 2, predict) — do not run it before writing your answers in REPONSE.md.
// Then see it: npx vite u2b-predire

import { useState } from 'react';

// Component 1: a state, and a condition written with &&
export function Visits() {
  const [count, setCount] = useState(0);
  return (
    <section className="carte">
      <p>Visites : {count}</p>
      {count && <p>Merci de votre visite</p>}
      <button type="button" onClick={() => setCount(count + 1)}>
        Visiter
      </button>
    </section>
  );
}

// Component 2: an ordinary variable, changed by a click
export function Tickets() {
  let tickets = 0;
  return (
    <section className="carte">
      <p>Billets : {tickets}</p>
      <button type="button" onClick={() => (tickets = tickets + 1)}>
        Acheter un billet
      </button>
    </section>
  );
}

// Component 3: a list, with keys
const ROOMS = [
  { id: 'r1', name: 'Salle des maquettes' },
  { id: 'r2', name: 'Salle des peintures' },
];
export function Rooms() {
  return (
    <ul>
      {ROOMS.map((room) => (
        <li key={room.id}>{room.name.toUpperCase()}</li>
      ))}
    </ul>
  );
}
