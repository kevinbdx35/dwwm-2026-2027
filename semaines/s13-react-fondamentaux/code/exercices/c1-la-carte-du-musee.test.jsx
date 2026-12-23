// Tests for c1-la-carte-du-musee/ - run them with: npx vitest run c1-la-carte-du-musee.test.jsx
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { render, screen } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'c1-la-carte-du-musee');
const { MuseumCard } = await import(/* @vite-ignore */ path.join(dir, 'MuseumCard.jsx'));

describe('MuseumCard', () => {
  it('un article de classe carte', () => {
    const { container } = render(<MuseumCard />);
    expect(container.querySelector('article.carte')).not.toBeNull();
  });

  it('le nom du musée en titre de niveau 2', () => {
    render(<MuseumCard />);
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Maison des marées');
  });

  it('la ville et le téléphone', () => {
    render(<MuseumCard />);
    expect(screen.getByText('Ville : Concarneau')).toBeTruthy();
    expect(screen.getByText('Tél. 02 61 91 10 20')).toBeTruthy();
  });
});
