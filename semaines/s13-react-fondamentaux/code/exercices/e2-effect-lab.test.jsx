// Tests for e2-effect-lab/, cases 1 and 2 (palier 2) — run them with: npx vitest run e2-effect-lab.test.jsx
// Cases 3 and 4 (palier 3): npx vitest run e2-effect-lab.defi.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import path from 'node:path';
import { render, screen, act } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = (name) => path.resolve(dir, 'e2-effect-lab', name);
const { SpotsLoader } = await import(/* @vite-ignore */ file('case-1-SpotsLoader.jsx'));
const { SpotTitle } = await import(/* @vite-ignore */ file('case-2-SpotTitle.jsx'));

afterEach(() => {
  vi.useRealTimers();
});

describe('cas 1 — SpotsLoader', () => {
  it('charge la liste une seule fois', async () => {
    // Like a network call: the answer comes back a little later.
    const load = vi.fn(
      () => new Promise((resolve) => setTimeout(() => resolve(['La Torche', 'Guidel']), 1)),
    );
    render(<SpotsLoader load={load} />);
    expect(screen.getByText('Chargement…')).toBeTruthy();
    expect(await screen.findByText('Guidel')).toBeTruthy();
    // Let a few more renders happen, if the component loops.
    await act(() => new Promise((resolve) => setTimeout(resolve, 50)));
    expect(load).toHaveBeenCalledTimes(1);
  });
});

describe('cas 2 — SpotTitle', () => {
  it('le titre de l\'onglet suit le spot affiché', () => {
    const { rerender } = render(<SpotTitle spotName="La Torche" />);
    expect(document.title).toBe('La Torche — Marées');
    rerender(<SpotTitle spotName="Guidel" />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Guidel');
    expect(document.title).toBe('Guidel — Marées');
  });
});
