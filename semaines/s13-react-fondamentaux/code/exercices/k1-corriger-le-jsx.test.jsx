// Tests for k1-corriger-le-jsx/ - run them with: npx vitest run k1-corriger-le-jsx.test.jsx
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { render, screen } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'k1-corriger-le-jsx');
const { MuseumEntrance } = await import(/* @vite-ignore */ path.join(dir, 'MuseumEntrance.jsx'));

describe('MuseumEntrance', () => {
  it('une section de classe carte (className)', () => {
    const { container } = render(<MuseumEntrance />);
    expect(container.querySelector('section.carte')).not.toBeNull();
  });

  it('l\'image fermée, avec son texte alternatif', () => {
    render(<MuseumEntrance />);
    expect(screen.getByRole('img').getAttribute('alt')).toBe('Pictogramme d\'un musée');
  });

  it('la ville en gras (style en objet)', () => {
    render(<MuseumEntrance />);
    expect(screen.getByText('Rennes').style.fontWeight).toBe('bold');
  });

  it('le champ de date a son étiquette (htmlFor)', () => {
    render(<MuseumEntrance />);
    expect(screen.getByLabelText('Date de votre visite').getAttribute('type')).toBe('date');
  });
});
