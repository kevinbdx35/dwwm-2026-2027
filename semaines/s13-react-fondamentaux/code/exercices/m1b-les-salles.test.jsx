// Tests for m1b-les-salles/ - run them with: npx vitest run m1b-les-salles.test.jsx
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'm1b-les-salles');
const read = (file) => fs.readFileSync(path.join(dir, file), 'utf8');
const { Floor } = await import(/* @vite-ignore */ path.join(dir, 'Floor.jsx'));

describe('Floor', () => {
  it('six salles, de Salle 1 à Salle 6, en deux rangées de trois', () => {
    const { container } = render(<Floor />);
    expect(screen.getAllByRole('button').map((button) => button.textContent)).toEqual(
      ['Salle 1', 'Salle 2', 'Salle 3', 'Salle 4', 'Salle 5', 'Salle 6'],
    );
    const rows = container.querySelectorAll('.rangee');
    expect(rows).toHaveLength(2);
    expect(rows[1].querySelectorAll('.salle')).toHaveLength(3);
  });

  it('Room reçoit la prop number', () => {
    expect(read('Floor.jsx')).toMatch(/function Room\(\{ ?number ?\}\)/);
  });
});
