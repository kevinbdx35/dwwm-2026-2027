// Tests for uc1-equipage/ (consolidation) — run them with: npx vitest run uc1-equipage.test.jsx
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = (name) => path.resolve(dir, 'uc1-equipage', name);
const { CrewCounter } = await import(/* @vite-ignore */ file('CrewCounter.jsx'));

const button = (name) => screen.getByRole('button', { name });

describe('CrewCounter', () => {
  it('commence à 0 par défaut, ou à la valeur initiale', () => {
    render(<CrewCounter max={6} />);
    expect(screen.getByText('Équipage : 0 / 6')).toBeTruthy();
  });

  it('l\'écran suit les clics', () => {
    render(<CrewCounter max={6} initial={2} />);
    fireEvent.click(button('Ajouter'));
    fireEvent.click(button('Ajouter'));
    expect(screen.getByText('Équipage : 4 / 6')).toBeTruthy();
    fireEvent.click(button('Retirer'));
    expect(screen.getByText('Équipage : 3 / 6')).toBeTruthy();
    fireEvent.click(button('Vider'));
    expect(screen.getByText('Équipage : 0 / 6')).toBeTruthy();
  });

  it('les boutons sont désactivés aux limites', () => {
    render(<CrewCounter max={1} />);
    expect(button('Retirer').disabled).toBe(true);
    fireEvent.click(button('Ajouter'));
    expect(button('Ajouter').disabled).toBe(true);
    expect(button('Retirer').disabled).toBe(false);
  });
});

describe('la documentation', () => {
  it('les props sont décrites en JSDoc (@typedef, @param), fichier vérifié par // @ts-check', () => {
    for (const name of [file('CrewCounter.jsx')]) {
      const source = fs.readFileSync(name, 'utf8');
      expect(source.startsWith('// @ts-check')).toBe(true);
      expect(source).toMatch(/@typedef \{object\} \w+Props/);
      expect(source).toMatch(/@param \{\w+Props\} props/);
    }
  });
});
