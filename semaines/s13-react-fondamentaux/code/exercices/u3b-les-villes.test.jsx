// Tests for u3b-les-villes/ — run them with: npx vitest run u3b-les-villes.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'u3b-les-villes', 'CityList.jsx');
const { CityList } = await import(/* @vite-ignore */ file);

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('CityList', () => {
  // First test of the file: React only warns once about a missing key.
  it('une liste ordonnée, un li par ville, chacun avec une clé', () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { container } = render(<CityList cities={['Brest', 'Dinan', 'Rennes']} />);
    expect(container.querySelector('ol')).not.toBeNull();
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Brest', 'Dinan', 'Rennes']);
    expect(errors.mock.calls.filter((call) => String(call[0]).includes('key'))).toEqual([]);
  });

  it('les villes viennent des props', () => {
    render(<CityList cities={['Vannes']} />);
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Vannes']);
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
