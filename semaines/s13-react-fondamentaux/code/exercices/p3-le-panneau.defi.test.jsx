// Tests for p3-le-panneau/ - run them with: npx vitest run p3-le-panneau.defi.test.jsx
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, within } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'p3-le-panneau');
const read = (file) => fs.readFileSync(path.join(dir, file), 'utf8');
const { Panel } = await import(/* @vite-ignore */ path.join(dir, 'Panel.jsx'));

describe('Panel', () => {
  it('une section nommée par son titre, avec son contenu', () => {
    render(
      <Panel title="Horaires">
        <p>Tous les jours.</p>
      </Panel>,
    );
    const region = screen.getByRole('region', { name: 'Horaires' });
    expect(within(region).getByText('Tous les jours.')).toBeTruthy();
  });

  it('deux panneaux sur la même page : deux identifiants différents', () => {
    const { container } = render(
      <>
        <Panel title="Horaires">a</Panel>
        <Panel title="Accès">b</Panel>
      </>,
    );
    const ids = [...container.querySelectorAll('h2')].map((h2) => h2.id);
    expect(ids[0]).not.toBe('');
    expect(ids[0]).not.toBe(ids[1]);
    expect(screen.getByRole('region', { name: 'Accès' })).toBeTruthy();
  });

  it('l\'identifiant vient de useId, et les props sont décrites en JSDoc', () => {
    const source = read('Panel.jsx');
    expect(source).toContain('useId(');
    expect(source).toMatch(/@typedef \{object\} PanelProps/);
  });
});
