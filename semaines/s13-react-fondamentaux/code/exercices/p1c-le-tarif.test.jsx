// Tests for p1c-le-tarif/ - run them with: npx vitest run p1c-le-tarif.test.jsx
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { render } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'p1c-le-tarif');
const { Price } = await import(/* @vite-ignore */ path.join(dir, 'Price.jsx'));

describe('Price', () => {
  it('un paragraphe de classe tarif', () => {
    const { container } = render(<Price label="Plein tarif" euros={5} />);
    expect(container.querySelector('p.tarif').textContent).toBe('Plein tarif : 5 €');
  });

  it('le libellé en gras (strong)', () => {
    const { container } = render(<Price label="Tarif réduit" euros={3} />);
    expect(container.querySelector('p.tarif strong').textContent).toBe('Tarif réduit');
  });

  it('d\'autres props, un autre texte', () => {
    const { container } = render(<Price label="Moins de 18 ans" euros={0} />);
    expect(container.querySelector('p.tarif').textContent).toBe('Moins de 18 ans : 0 €');
  });
});
