// Tests for u2-ouvert-ou-ferme/ — run them with: npx vitest run u2-ouvert-ou-ferme.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'u2-ouvert-ou-ferme', 'MuseumStatus.jsx');
const { MuseumStatus } = await import(/* @vite-ignore */ file);

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('MuseumStatus', () => {
  it('ouvert ou fermé : un paragraphe ou l\'autre', () => {
    const { rerender } = render(<MuseumStatus name="Musée de Dinan" open />);
    expect(screen.getByRole('heading', { level: 3 }).textContent).toBe('Musée de Dinan');
    expect(screen.getByText("Ouvert aujourd'hui")).toBeTruthy();
    expect(screen.queryByText("Fermé aujourd'hui")).toBeNull();
    rerender(<MuseumStatus name="Musée de Dinan" open={false} />);
    expect(screen.getByText("Fermé aujourd'hui")).toBeTruthy();
    expect(screen.queryByText("Ouvert aujourd'hui")).toBeNull();
  });

  it('les travaux, au singulier et au pluriel, avec la classe alerte ; aucun travaux : rien, et surtout pas « 0 »', () => {
    const { container, rerender } = render(<MuseumStatus name="Musée breton" open works={1} />);
    expect(container.querySelector('.alerte')?.textContent).toBe('1 salle fermée pour travaux');
    rerender(<MuseumStatus name="Musée breton" open works={3} />);
    expect(container.querySelector('.alerte')?.textContent).toBe('3 salles fermées pour travaux');
    rerender(<MuseumStatus name="Musée breton" open works={0} />);
    expect(container.querySelector('.alerte')).toBeNull();
    expect(container.textContent).not.toContain('0');
  });

  it('un nom vide : le composant ne rend rien', () => {
    const { container } = render(<MuseumStatus name="" open works={2} />);
    expect(container.innerHTML).toBe('');
  });

  it('JSDoc et // @ts-check ; la règle .alerte écrite dans style.css', () => {
    const source = fs.readFileSync(file, 'utf8');
    expect(source.startsWith('// @ts-check')).toBe(true);
    expect(source).toMatch(/@typedef \{object\} \w+Props/);
    const css = fs.readFileSync(path.resolve(dir, 'u2-ouvert-ou-ferme', 'style.css'), 'utf8');
    expect(css).toMatch(/\.alerte\s*\{[^}]*color/);
  });
});
