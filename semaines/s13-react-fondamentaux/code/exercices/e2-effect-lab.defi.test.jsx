// Tests for e2-effect-lab/, cases 3 and 4 (palier 3) — run them with: npx vitest run e2-effect-lab.defi.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { Profiler } from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = (name) => path.resolve(dir, 'e2-effect-lab', name);
const { Stopwatch } = await import(/* @vite-ignore */ file('case-3-Stopwatch.jsx'));
const { SpotFilter } = await import(/* @vite-ignore */ file('case-4-SpotFilter.jsx'));

afterEach(() => {
  vi.useRealTimers();
});

function tick(seconds) {
  for (let i = 0; i < seconds; i += 1) {
    act(() => vi.advanceTimersByTime(1000));
  }
}

describe('cas 3 — Stopwatch', () => {
  const button = () => screen.getByRole('button');

  it('compte les secondes, et s\'arrête vraiment', () => {
    vi.useFakeTimers();
    render(<Stopwatch />);
    fireEvent.click(button());
    tick(3);
    expect(screen.getByText('Temps de navigation : 3 s')).toBeTruthy();
    fireEvent.click(button());
    expect(button().textContent).toBe('Démarrer');
    tick(3);
    expect(screen.getByText('Temps de navigation : 3 s')).toBeTruthy();
    expect(vi.getTimerCount()).toBe(0);
  });


  it('le composant retiré, plus aucune minuterie', () => {
    vi.useFakeTimers();
    const { unmount } = render(<Stopwatch />);
    fireEvent.click(button());
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe('cas 4 — SpotFilter', () => {
  const spots = ['La Torche', 'Guidel', 'La Palue', 'Pors Carn'];
  const items = () => screen.queryAllByRole('listitem').map((li) => li.textContent);

  it('un seul rendu par changement', () => {
    const onRender = vi.fn();
    const { rerender } = render(
      <Profiler id="filter" onRender={onRender}>
        <SpotFilter spots={spots} query="la" />
      </Profiler>,
    );
    expect(onRender).toHaveBeenCalledTimes(1);
    rerender(
      <Profiler id="filter" onRender={onRender}>
        <SpotFilter spots={spots} query="gui" />
      </Profiler>,
    );
    expect(onRender).toHaveBeenCalledTimes(2);
  });

  it('plus d\'effet ni d\'état : la liste se calcule pendant le rendu, sans tenir compte des majuscules', () => {
    const source = fs.readFileSync(file('case-4-SpotFilter.jsx'), 'utf8').replace(/\/\/.*$/gm, '');
    expect(source).not.toMatch(/useEffect|useState/);
    const { rerender } = render(<SpotFilter spots={spots} query="la" />);
    expect(items()).toEqual(['La Torche', 'La Palue']);
    rerender(<SpotFilter spots={spots} query="CARN" />);
    expect(items()).toEqual(['Pors Carn']);
  });
});
