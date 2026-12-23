// Tests for f4-ameliorer/ — run them with: npx vitest run f4-ameliorer.defi.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, act } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'f4-ameliorer', 'MuseumCount.jsx');
const { MuseumCount } = await import(/* @vite-ignore */ file);

// A fake loader: answers (or fails) when the test decides.
function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

const code = () => fs.readFileSync(file, 'utf8').replace(/\/\/.*$/gm, '');

describe('MuseumCount', () => {
  it('un seul état (un seul useState), et le comportement ne change pas : chargement, puis le nombre et les noms', async () => {
    expect(code().match(/useState\s*\(/g) ?? []).toHaveLength(1);
    const answer = deferred();
    render(<MuseumCount load={() => answer.promise} />);
    expect(screen.getByRole('status').textContent).toBe('Chargement...');
    await act(async () => answer.resolve([{ id: 'a', name: 'Musée de Dinan' }, { id: 'b', name: 'Musée breton' }]));
    expect(screen.getByText('2 musées')).toBeTruthy();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('le drapeau ignore, mis à true dans le nettoyage', () => {
    expect(code()).toMatch(/let ignore\s*=\s*false/);
    expect(code()).toMatch(/ignore\s*=\s*true/);
  });
});
