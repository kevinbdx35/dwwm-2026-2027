// Tests for f2-reessayer/ — run them with: npx vitest run f2-reessayer.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'f2-reessayer', 'SessionsPanel.jsx');
const { SessionsPanel } = await import(/* @vite-ignore */ file);

const sessions = [
  { id: 1, title: 'Initiation catamaran', date: '2027-06-05' },
  { id: 4, title: 'Navigation côtière', date: '2027-07-03' },
];

afterEach(() => {
  vi.restoreAllMocks();
});

describe('SessionsPanel', () => {
  it('d\'abord le chargement, puis la liste', async () => {
    const load = vi.fn(() => Promise.resolve(sessions));
    render(<SessionsPanel load={load} />);
    expect(screen.getByRole('status').textContent).toBe('Chargement des stages...');
    expect(await screen.findByText('Initiation catamaran - 2027-06-05')).toBeTruthy();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.queryByRole('status')).toBeNull();
    expect(load).toHaveBeenCalledTimes(1);
  });

  it('une réponse vide : un message, pas de liste', async () => {
    render(<SessionsPanel load={() => Promise.resolve([])} />);
    expect(await screen.findByText('Aucun stage programmé pour l\'instant.')).toBeTruthy();
    expect(screen.queryByRole('list')).toBeNull();
  });

  it('une erreur : un message pour l\'utilisateur, le détail pour le développeur', async () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const failure = new TypeError('Failed to fetch');
    render(<SessionsPanel load={() => Promise.reject(failure)} />);
    expect((await screen.findByRole('alert')).textContent).toBe('Impossible de charger les stages.');
    expect(errors).toHaveBeenCalledWith(failure);
    expect(screen.queryByText('Failed to fetch')).toBeNull();
  });

  it('« Réessayer » relance le chargement', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const load = vi
      .fn()
      .mockImplementationOnce(() => Promise.reject(new Error('503')))
      .mockImplementationOnce(() => Promise.resolve(sessions));
    render(<SessionsPanel load={load} />);
    fireEvent.click(await screen.findByRole('button', { name: 'Réessayer' }));
    expect(screen.getByRole('status').textContent).toBe('Chargement des stages...');
    expect(await screen.findByText('Navigation côtière - 2027-07-03')).toBeTruthy();
    expect(load).toHaveBeenCalledTimes(2);
  });
});

describe('la documentation', () => {
  it('les props sont décrites en JSDoc (@typedef, @param), fichier vérifié par // @ts-check', () => {
    for (const name of [file]) {
      const source = fs.readFileSync(name, 'utf8');
      expect(source.startsWith('// @ts-check')).toBe(true);
      expect(source).toMatch(/@typedef \{object\} \w+Props/);
      expect(source).toMatch(/@param \{\w+Props\} props/);
    }
  });
});
