// Tests for remediation/TideTable.jsx — run them with: npx vitest run remediation-3
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'remediation', 'TideTable.jsx');
const { TideTable } = await import(/* @vite-ignore */ file);

const tides = [
  { time: '06:12', kind: 'high', height: 5.4 },
  { time: '12:31', kind: 'low', height: 1.1 },
  { time: '18:40', kind: 'high', height: 5.7 },
];

describe('TideTable', () => {
  it('un tableau légendé, avec ses en-têtes ; props décrites en JSDoc, fichier vérifié par // @ts-check', () => {
    const source = fs.readFileSync(file, 'utf8');
    expect(source.startsWith('// @ts-check')).toBe(true);
    expect(source).toMatch(/@typedef \{object\} \w+Props/);
    expect(source).toMatch(/@param \{\w+Props\} props/);
    render(<TideTable tides={tides} />);
    expect(screen.getByRole('table', { name: 'Marées du jour' })).toBeTruthy();
    expect(screen.getAllByRole('columnheader').map((th) => th.textContent)).toEqual(['Heure', 'Marée', 'Hauteur']);
  });

  it('une ligne par marée', () => {
    render(<TideTable tides={tides} />);
    const rows = screen.getAllByRole('row').slice(1);
    expect(rows.map((row) => [...row.querySelectorAll('td')].map((td) => td.textContent))).toEqual([
      ['06:12', 'Pleine mer', '5,4 m'],
      ['12:31', 'Basse mer', '1,1 m'],
      ['18:40', 'Pleine mer', '5,7 m'],
    ]);
  });

  it('aucune marée : un message, pas de tableau', () => {
    render(<TideTable tides={[]} />);
    expect(screen.getByText('Pas de marée connue pour ce jour.')).toBeTruthy();
    expect(screen.queryByRole('table')).toBeNull();
  });
});
