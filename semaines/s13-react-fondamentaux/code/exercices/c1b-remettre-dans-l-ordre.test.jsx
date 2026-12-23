// Tests for c1b-remettre-dans-l-ordre/ - run them with: npx vitest run c1b-remettre-dans-l-ordre.test.jsx
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { render, screen } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'c1b-remettre-dans-l-ordre');
const { MuseumHours } = await import(/* @vite-ignore */ path.join(dir, 'MuseumHours.jsx'));

describe('MuseumHours', () => {
  it('une section de classe horaires', () => {
    const { container } = render(<MuseumHours />);
    expect(container.querySelector('section.horaires')).not.toBeNull();
  });

  it('le titre, puis les horaires calculés depuis l\'objet hours', () => {
    render(<MuseumHours />);
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Horaires');
    expect(screen.getByText('Ouvert de 10 h à 18 h')).toBeTruthy();
  });

  it('le jour de fermeture', () => {
    render(<MuseumHours />);
    expect(screen.getByText('Fermé le lundi')).toBeTruthy();
  });
});
