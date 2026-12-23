// Tests for m3-la-suite-du-morpion/ - run them with: npx vitest run m3-la-suite-du-morpion.defi.test.jsx
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'm3-la-suite-du-morpion');
const { default: Board } = await import(/* @vite-ignore */ path.join(dir, 'App.jsx'));

const play = (...indexes) => {
  const squares = screen.getAllByRole('button');
  for (const index of indexes) {
    fireEvent.click(squares[index]);
  }
  return squares;
};

describe('Le morpion', () => {
  it('X commence, puis O : les joueurs alternent', () => {
    render(<Board />);
    expect(screen.getByText('Next player: X')).toBeTruthy();
    const squares = play(0, 4);
    expect(squares[0].textContent).toBe('X');
    expect(squares[4].textContent).toBe('O');
    expect(screen.getByText('Next player: X')).toBeTruthy();
  });

  it('une case déjà jouée ne change plus', () => {
    render(<Board />);
    const squares = play(0, 0);
    expect(squares[0].textContent).toBe('X');
    expect(screen.getByText('Next player: O')).toBeTruthy();
  });

  it('trois X alignés : le gagnant est annoncé, et la partie s\'arrête', () => {
    render(<Board />);
    const squares = play(0, 3, 1, 4, 2, 5);
    expect(screen.getByText('Winner: X')).toBeTruthy();
    expect(squares[5].textContent).toBe('');
  });
});
