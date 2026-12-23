// Tests for k2-les-informations-pratiques/ - run them with: npx vitest run k2-les-informations-pratiques.test.jsx
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { render, screen } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'k2-les-informations-pratiques');
const { PracticalInfo } = await import(/* @vite-ignore */ path.join(dir, 'PracticalInfo.jsx'));

describe('PracticalInfo', () => {
  it('une section nommée par son titre (aria-labelledby)', () => {
    render(<PracticalInfo />);
    expect(screen.getByRole('region', { name: 'Informations pratiques' }).className).toBe('carte');
  });

  it('l\'adresse sur deux lignes, et le lien du téléphone', () => {
    const { container } = render(<PracticalInfo />);
    expect(container.querySelector('dd br')).not.toBeNull();
    expect(screen.getByRole('link', { name: '02 61 91 10 20' }).getAttribute('href')).toBe('tel:0261911020');
  });

  it('la note peut recevoir le focus (tabIndex)', () => {
    const { container } = render(<PracticalInfo />);
    const note = container.querySelector('p.note');
    expect(note.textContent.trim()).toBe('Accès possible en fauteuil roulant.');
    expect(note.getAttribute('tabindex')).toBe('0');
  });
});
