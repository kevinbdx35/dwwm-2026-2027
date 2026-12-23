// Tests for f1c-expositions/ — run them with: npx vitest run f1c-expositions.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, act } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'f1c-expositions', 'ExhibitionList.jsx');
const { ExhibitionList } = await import(/* @vite-ignore */ file);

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

describe('ExhibitionList', () => {
  it('d\'abord le chargement, puis la liste', async () => {
    const answer = deferred();
    render(<ExhibitionList load={() => answer.promise} />);
    expect(screen.getByRole('status').textContent).toBe('Chargement des expositions...');
    await act(async () => answer.resolve([{ id: 'e1', title: 'Les bateaux de pêche' }, { id: 'e2', title: 'Costumes' }]));
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Les bateaux de pêche', 'Costumes']);
  });

  it('une réponse vide : un message, pas de liste', async () => {
    const answer = deferred();
    const { container } = render(<ExhibitionList load={() => answer.promise} />);
    await act(async () => answer.resolve([]));
    expect(screen.getByText('Aucune exposition en ce moment.')).toBeTruthy();
    expect(container.querySelector('ul')).toBeNull();
  });

  it('une erreur : un message pour l\'utilisateur, le détail pour le développeur', async () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const answer = deferred();
    render(<ExhibitionList load={() => answer.promise} />);
    await act(async () => answer.reject(new Error('Network error')));
    expect(screen.getByRole('alert').textContent).toBe('Impossible de charger les expositions.');
    expect(errors).toHaveBeenCalled();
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
