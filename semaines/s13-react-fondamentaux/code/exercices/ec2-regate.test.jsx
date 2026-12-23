// Tests for ec2-regate/ (consolidation) — run them with: npx vitest run ec2-regate.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, act } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'ec2-regate', 'Countdown.jsx');
const { Countdown } = await import(/* @vite-ignore */ file);

afterEach(() => {
  vi.useRealTimers();
});

// Moves the fake clock forward one second at a time, letting React render in between.
function tick(seconds) {
  for (let i = 0; i < seconds; i += 1) {
    act(() => vi.advanceTimersByTime(1000));
  }
}

describe('Countdown', () => {
  it('décompte une seconde à la fois, puis « Départ ! »', () => {
    vi.useFakeTimers();
    render(<Countdown seconds={3} />);
    expect(screen.getByText('Départ dans 3 s')).toBeTruthy();
    tick(1);
    expect(screen.getByText('Départ dans 2 s')).toBeTruthy();
    tick(2);
    expect(screen.getByText('Départ !')).toBeTruthy();
  });

  it('à zéro, plus aucune minuterie', () => {
    vi.useFakeTimers();
    render(<Countdown seconds={2} />);
    tick(5);
    expect(screen.getByText('Départ !')).toBeTruthy();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('le composant retiré, sa minuterie est annulée (nettoyage)', () => {
    vi.useFakeTimers();
    const { unmount } = render(<Countdown seconds={10} />);
    expect(vi.getTimerCount()).toBe(1);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe('la documentation', () => {
  it('les props sont décrites en JSDoc (@typedef, @param), fichier vérifié par // @ts-check', () => {
    const source = fs.readFileSync(file, 'utf8');
    expect(source.startsWith('// @ts-check')).toBe(true);
    expect(source).toMatch(/@typedef \{object\} \w+Props/);
    expect(source).toMatch(/@param \{\w+Props\} props/);
  });
});
