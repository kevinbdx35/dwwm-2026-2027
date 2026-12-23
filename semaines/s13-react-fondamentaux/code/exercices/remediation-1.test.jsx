// Tests for remediation/Welcome.jsx — run them with: npx vitest run remediation-1
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'remediation', 'Welcome.jsx');
const { Welcome } = await import(/* @vite-ignore */ file);

describe('Welcome', () => {
  it('avec ou sans club', () => {
    render(<Welcome name="Ada" />);
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Bienvenue Ada');
  });

  it('avec un club', () => {
    render(<Welcome name="Ada" club="Voile Horizon" />);
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Bienvenue Ada au club Voile Horizon');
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
