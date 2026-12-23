// Tests for u1c-visiteurs/ — run them with: npx vitest run u1c-visiteurs.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'u1c-visiteurs', 'VisitorCounter.jsx');
const { VisitorCounter } = await import(/* @vite-ignore */ file);

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

const button = (name) => screen.getByRole('button', { name });

describe('VisitorCounter', () => {
  it('commence à 0, et l\'écran suit les clics', () => {
    render(<VisitorCounter max={12} />);
    expect(screen.getByText('Visiteurs : 0 / 12')).toBeTruthy();
    fireEvent.click(button('Entrer'));
    fireEvent.click(button('Entrer'));
    expect(screen.getByText('Visiteurs : 2 / 12')).toBeTruthy();
    fireEvent.click(button('Sortir'));
    expect(screen.getByText('Visiteurs : 1 / 12')).toBeTruthy();
  });

  it('les boutons sont désactivés aux limites', () => {
    render(<VisitorCounter max={1} />);
    expect(button('Sortir').disabled).toBe(true);
    fireEvent.click(button('Entrer'));
    expect(button('Entrer').disabled).toBe(true);
    expect(button('Sortir').disabled).toBe(false);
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
