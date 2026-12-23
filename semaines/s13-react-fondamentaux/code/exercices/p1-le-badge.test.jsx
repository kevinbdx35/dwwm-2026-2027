// Tests for p1-le-badge/ - run them with: npx vitest run p1-le-badge.test.jsx
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { render } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'p1-le-badge');
const { Badge } = await import(/* @vite-ignore */ path.join(dir, 'Badge.jsx'));

describe('Badge', () => {
  it('le libellé et la classe du ton', () => {
    const { container } = render(<Badge label="Complet" tone="danger" />);
    const span = container.querySelector('span');
    expect(span.textContent).toBe('Complet');
    expect(span.className).toBe('badge badge-danger');
  });

  it('ton info par défaut', () => {
    const { container } = render(<Badge label="Nouveau" />);
    expect(container.querySelector('span').className).toBe('badge badge-info');
  });

  it('un ton qui n\'existe pas : info (style défensif)', () => {
    const { container } = render(<Badge label="Attention" tone="warning" />);
    expect(container.querySelector('span').className).toBe('badge badge-info');
  });
});
