// Tests for ec1-onglet-du-spot/ (consolidation) — run them with: npx vitest run ec1-onglet-du-spot.test.jsx
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'ec1-onglet-du-spot', 'FavoritesTitle.jsx');
const { FavoritesTitle } = await import(/* @vite-ignore */ file);

describe('FavoritesTitle', () => {
  it('le titre de l\'onglet suit le compteur', () => {
    render(<FavoritesTitle spotName="La Torche" />);
    expect(screen.getByText('La Torche : 0 favori')).toBeTruthy();
    expect(document.title).toBe('La Torche');
    fireEvent.click(screen.getByRole('button', { name: 'Ajouter aux favoris' }));
    expect(screen.getByText('La Torche : 1 favori')).toBeTruthy();
    expect(document.title).toBe('(1) La Torche');
    fireEvent.click(screen.getByRole('button', { name: 'Ajouter aux favoris' }));
    expect(screen.getByText('La Torche : 2 favoris')).toBeTruthy();
    expect(document.title).toBe('(2) La Torche');
  });

  it('le titre suit aussi le changement de spot (dépendances)', () => {
    const { rerender } = render(<FavoritesTitle spotName="La Torche" />);
    fireEvent.click(screen.getByRole('button', { name: 'Ajouter aux favoris' }));
    rerender(<FavoritesTitle spotName="Guidel" />);
    expect(document.title).toBe('(1) Guidel');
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
