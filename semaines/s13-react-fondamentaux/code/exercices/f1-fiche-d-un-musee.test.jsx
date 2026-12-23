// Tests for f1-fiche-d-un-musee/ — run them with: npx vitest run f1-fiche-d-un-musee.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, act } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'f1-fiche-d-un-musee', 'MuseumDetail.jsx');
const { MuseumDetail } = await import(/* @vite-ignore */ file);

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

describe('MuseumDetail', () => {
  it('d\'abord le chargement, puis la fiche du musée demandé', async () => {
    const answer = deferred();
    const load = vi.fn(() => answer.promise);
    render(<MuseumDetail id="M0194" load={load} />);
    expect(screen.getByRole('status').textContent).toBe('Chargement du musée...');
    expect(load).toHaveBeenCalledWith('M0194');
    await act(async () =>
      answer.resolve({ name: 'Musée de Dinan', city: 'Dinan', contact: { phone: '02 96 39 45 20' } }),
    );
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Musée de Dinan');
    expect(screen.getByText('Dinan')).toBeTruthy();
    expect(screen.getByText('02 96 39 45 20')).toBeTruthy();
  });

  it('des données incomplètes : sans contact, la fiche s\'affiche avec le texte de secours', async () => {
    const answer = deferred();
    render(<MuseumDetail id="M0194" load={() => answer.promise} />);
    await act(async () => answer.resolve({ name: 'Musée de Dinan', city: 'Dinan' }));
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Musée de Dinan');
    expect(screen.getByText('Téléphone non communiqué')).toBeTruthy();
  });

  it('une erreur : un message pour l\'utilisateur, le détail pour le développeur', async () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const answer = deferred();
    render(<MuseumDetail id="M0194" load={() => answer.promise} />);
    await act(async () => answer.reject(new Error('Network error')));
    expect(screen.getByRole('alert').textContent).toBe('Impossible de charger ce musée.');
    expect(errors).toHaveBeenCalled();
  });

  it('JSDoc, // @ts-check, et le drapeau ignore dans le nettoyage', () => {
    const source = fs.readFileSync(file, 'utf8');
    expect(source.startsWith('// @ts-check')).toBe(true);
    expect(source).toMatch(/@typedef \{object\} \w+Props/);
    expect(source).toMatch(/ignore\s*=\s*true/);
  });
});
