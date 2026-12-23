// Tests for m2b-predire-les-props/ - run them with: npx vitest run m2b-predire-les-props.test.jsx
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'm2b-predire-les-props');
const read = (file) => fs.readFileSync(path.join(dir, file), 'utf8');
const { Predictions } = await import(/* @vite-ignore */ path.join(dir, 'Predictions.jsx'));

// Your answers: the text after "1 :", "2 :"... in REPONSE.md
const answers = Object.fromEntries(
  read('REPONSE.md')
    .split('\n')
    .map((line) => line.match(/^([1-4]) ?: ?(.*)$/))
    .filter(Boolean)
    .map((match) => [match[1], match[2].trim().replace(/^"|"$/g, '')]),
);

describe('Prédire', () => {
  it('vos réponses 1 et 2 (une prop, puis une prop absente)', () => {
    expect(answers['1']).toBe('Bonjour Dinan');
    expect(answers['2']).toBe('Bonjour');
  });

  it('vos réponses 3 et 4 (valeur par défaut, accolades oubliées), et la page affiche bien ces quatre paragraphes', () => {
    expect(answers['3']).toBe('0 musées');
    expect(answers['4']).toBe('text');
    const { container } = render(<Predictions />);
    expect([...container.querySelectorAll('p')].map((p) => p.textContent.trim())).toEqual(
      ['Bonjour Dinan', 'Bonjour', '0 musées', 'text'],
    );
  });
});
