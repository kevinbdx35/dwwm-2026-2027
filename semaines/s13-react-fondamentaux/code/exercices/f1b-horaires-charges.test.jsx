// Tests for f1b-horaires-charges/ — run them with: npx vitest run f1b-horaires-charges.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, act } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'f1b-horaires-charges', 'OpeningHours.jsx');
const { OpeningHours } = await import(/* @vite-ignore */ file);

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

describe('OpeningHours', () => {
  it('d\'abord le chargement, puis les horaires', async () => {
    const answer = deferred();
    render(<OpeningHours load={() => answer.promise} />);
    expect(screen.getByRole('status').textContent).toBe('Chargement des horaires...');
    await act(async () => answer.resolve(['lundi : fermé', 'mardi : 10 h - 18 h']));
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['lundi : fermé', 'mardi : 10 h - 18 h']);
  });

  it('une erreur : « Horaires indisponibles. », et le détail dans la console', async () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const answer = deferred();
    render(<OpeningHours load={() => answer.promise} />);
    await act(async () => answer.reject(new Error('Network error')));
    expect(screen.getByRole('alert').textContent).toBe('Horaires indisponibles.');
    expect(errors).toHaveBeenCalled();
  });

  it('le composant retiré avant la réponse : la réponse est ignorée', async () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const answer = deferred();
    const { unmount } = render(<OpeningHours load={() => answer.promise} />);
    unmount();
    await act(async () => answer.resolve(['lundi : fermé']));
    expect(errors).not.toHaveBeenCalled();
    expect(fs.readFileSync(file, 'utf8')).toMatch(/ignore\s*=\s*true/);
  });
});
