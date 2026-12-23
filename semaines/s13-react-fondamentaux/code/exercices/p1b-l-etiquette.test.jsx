// Tests for p1b-l-etiquette/ - run them with: npx vitest run p1b-l-etiquette.test.jsx
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { render } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'p1b-l-etiquette');
const { CityTag } = await import(/* @vite-ignore */ path.join(dir, 'CityTag.jsx'));

describe('CityTag', () => {
  it('la ville et le département reçus en props', () => {
    const { container } = render(<CityTag city="Concarneau" department="Finistère" />);
    expect(container.querySelector('span.etiquette').textContent).toBe('Concarneau (Finistère)');
  });

  it('un autre musée, d\'autres props', () => {
    const { container } = render(<CityTag city="Vannes" department="Morbihan" />);
    expect(container.querySelector('span').textContent).toBe('Vannes (Morbihan)');
  });

  it('Bretagne quand le département manque', () => {
    const { container } = render(<CityTag city="Dinan" />);
    expect(container.querySelector('span').textContent).toBe('Dinan (Bretagne)');
  });
});
