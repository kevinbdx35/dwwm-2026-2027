// @ts-check
// Effect Lab — case 3. Symptom reported: "I stopped the stopwatch, but the time keeps going up…
// and when I start it again, it goes twice as fast".
import { useEffect, useState } from 'react';

export function Stopwatch() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!running) {
      return;
    }
    setInterval(() => setElapsed((seconds) => seconds + 1), 1000);
  }, [running]);

  return (
    <>
      <p>Temps de navigation : {elapsed} s</p>
      <button type="button" onClick={() => setRunning(!running)}>
        {running ? 'Arrêter' : 'Démarrer'}
      </button>
    </>
  );
}
