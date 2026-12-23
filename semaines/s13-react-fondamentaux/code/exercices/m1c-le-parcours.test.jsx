// Tests for m1c-le-parcours/ - run them with: npx vitest run m1c-le-parcours.test.jsx
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'm1c-le-parcours');
const read = (file) => fs.readFileSync(path.join(dir, file), 'utf8');
const { Route } = await import(/* @vite-ignore */ path.join(dir, 'Route.jsx'));

describe('Route', () => {
  it('une liste numérotée de classe parcours, avec trois étapes', () => {
    const { container } = render(<Route />);
    expect(container.querySelector('ol.parcours')).not.toBeNull();
    expect(container.querySelectorAll('li.etape')).toHaveLength(3);
  });

  it('chaque étape : son numéro, puis son texte', () => {
    const { container } = render(<Route />);
    const steps = [...container.querySelectorAll('li.etape')];
    expect(steps.map((li) => li.querySelector('span.numero').textContent)).toEqual(['1', '2', '3']);
    expect(steps[1].textContent).toBe('2 La salle des gisants');
  });

  it('un composant Step, qui reçoit number et text', () => {
    expect(read('Route.jsx')).toMatch(/function Step\(\{ ?(number, text|text, number) ?\}\)/);
  });
});
