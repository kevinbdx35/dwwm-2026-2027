// Tests for e1-titre-de-l-onglet/ — run them with: npx vitest run e1-titre-de-l-onglet.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'e1-titre-de-l-onglet', 'MuseumTitle.jsx');
const { MuseumTitle } = await import(/* @vite-ignore */ file);

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

const add = () => fireEvent.click(screen.getByRole('button', { name: 'Ajouter aux favoris' }));

describe('MuseumTitle', () => {
  it('le titre de l\'onglet suit le compteur', () => {
    render(<MuseumTitle museumName="Musée de Dinan" />);
    expect(screen.getByText('Musée de Dinan : 0 favori')).toBeTruthy();
    expect(document.title).toBe('Musée de Dinan');
    add();
    expect(screen.getByText('Musée de Dinan : 1 favori')).toBeTruthy();
    expect(document.title).toBe('(1) Musée de Dinan');
    add();
    expect(screen.getByText('Musée de Dinan : 2 favoris')).toBeTruthy();
    expect(document.title).toBe('(2) Musée de Dinan');
  });

  it('le titre suit aussi le changement de musée (les dépendances)', () => {
    const { rerender } = render(<MuseumTitle museumName="Musée de Dinan" />);
    add();
    rerender(<MuseumTitle museumName="Musée breton" />);
    expect(document.title).toBe('(1) Musée breton');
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
