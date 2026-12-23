// Tests for m1-le-plateau/ - run them with: npx vitest run m1-le-plateau.test.jsx
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'm1-le-plateau');
const read = (file) => fs.readFileSync(path.join(dir, file), 'utf8');
const { default: Board } = await import(/* @vite-ignore */ path.join(dir, 'App.jsx'));

describe('Le plateau', () => {
  it('neuf cases, numérotées de 1 à 9', () => {
    render(<Board />);
    expect(screen.getAllByRole('button').map((button) => button.textContent)).toEqual(
      ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
    );
  });

  it('trois rangées de trois cases', () => {
    const { container } = render(<Board />);
    const rows = container.querySelectorAll('.board-row');
    expect(rows).toHaveLength(3);
    expect(rows[0].querySelectorAll('.square')).toHaveLength(3);
  });

  it('un composant Square, qui reçoit la prop value', () => {
    const source = read('App.jsx');
    expect(source).toMatch(/function Square\(\{ ?value ?\}\)/);
    expect(source.match(/<Square value=/g) ?? []).toHaveLength(9);
  });
});
