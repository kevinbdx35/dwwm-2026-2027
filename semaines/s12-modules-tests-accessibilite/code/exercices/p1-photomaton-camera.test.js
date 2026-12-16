// Tests for p1-photomaton-camera — run them with: npx vitest run p1-photomaton-camera.test.js
// They check logic.js only: the camera itself is checked in the browser ("Vous devez voir").
import { test } from 'vitest';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Your folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.join(process.env.EXERCISES_DIR || import.meta.dirname, 'p1-photomaton-camera');
const { cameraMessage } = await import(pathToFileURL(path.join(dir, 'logic.js')).href);

test('NotAllowedError : le visiteur a refusé la caméra', () => {
  assert.equal(cameraMessage('NotAllowedError'), 'Vous avez refusé la caméra. Vous pouvez choisir une image à la place.');
});

test('NotFoundError : aucune caméra', () => {
  assert.equal(cameraMessage('NotFoundError'), 'Aucune caméra trouvée. Vous pouvez choisir une image à la place.');
});

test('NotReadableError : la caméra est prise par un autre logiciel', () => {
  assert.equal(
    cameraMessage('NotReadableError'),
    'La caméra est déjà utilisée par un autre logiciel. Fermez-le, puis réessayez.',
  );
});

test('NoMediaDevices : la page est ouverte par un double-clic', () => {
  assert.equal(
    cameraMessage('NoMediaDevices'),
    'Ouvrez la page avec Live Preview, dans le navigateur, pas par un double-clic.',
  );
});

test('une autre erreur, ou pas de nom du tout : le message général', () => {
  const general = 'La caméra ne démarre pas. Vous pouvez choisir une image à la place.';
  assert.equal(cameraMessage('AbortError'), general);
  assert.equal(cameraMessage(undefined), general);
});
