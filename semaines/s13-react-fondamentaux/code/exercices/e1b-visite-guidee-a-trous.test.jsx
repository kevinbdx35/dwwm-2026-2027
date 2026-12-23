// Tests for e1b-visite-guidee-a-trous/ — run them with: npx vitest run e1b-visite-guidee-a-trous.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import path from 'node:path';
import { render, screen, act } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'e1b-visite-guidee-a-trous', 'GuidedTour.jsx');
const { GuidedTour } = await import(/* @vite-ignore */ file);

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

// Moves the fake clock forward one second at a time, letting React render in between.
function tick(seconds) {
  for (let i = 0; i < seconds; i += 1) {
    act(() => vi.advanceTimersByTime(1000));
  }
}

describe('GuidedTour', () => {
  it('décompte une seconde à la fois, puis « La visite commence ! »', () => {
    vi.useFakeTimers();
    render(<GuidedTour seconds={3} />);
    expect(screen.getByText('La visite guidée commence dans 3 s')).toBeTruthy();
    tick(1);
    expect(screen.getByText('La visite guidée commence dans 2 s')).toBeTruthy();
    tick(2);
    expect(screen.getByText('La visite commence !')).toBeTruthy();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('une seule minuterie à la fois', () => {
    vi.useFakeTimers();
    render(<GuidedTour seconds={5} />);
    expect(vi.getTimerCount()).toBe(1);
    tick(2);
    expect(vi.getTimerCount()).toBe(1);
  });

  it('le composant retiré, sa minuterie est annulée (nettoyage)', () => {
    vi.useFakeTimers();
    const { unmount } = render(<GuidedTour seconds={10} />);
    expect(vi.getTimerCount()).toBe(1);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
