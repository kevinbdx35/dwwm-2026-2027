// Tests for u1-bouton-favori/ — run them with: npx vitest run u1-bouton-favori.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'u1-bouton-favori', 'FavoriteButton.jsx');
const { FavoriteButton } = await import(/* @vite-ignore */ file);

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('FavoriteButton', () => {
  it('bascule entre ajouter et retirer, avec aria-pressed', () => {
    render(<FavoriteButton museumName="le musée de Dinan" />);
    const button = screen.getByRole('button');
    expect(button.textContent).toBe('Ajouter le musée de Dinan aux favoris');
    expect(button.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(button);
    expect(screen.getByRole('button').textContent).toBe('Retirer le musée de Dinan des favoris');
    expect(screen.getByRole('button').getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('button').getAttribute('aria-pressed')).toBe('false');
  });

  it('peut commencer en favori (initialFavorite)', () => {
    render(<FavoriteButton museumName="le musée breton" initialFavorite />);
    expect(screen.getByRole('button').textContent).toBe('Retirer le musée breton des favoris');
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
