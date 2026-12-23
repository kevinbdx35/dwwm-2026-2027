// Tests for c2b-deux-fichiers/ - run them with: npx vitest run c2b-deux-fichiers.test.jsx
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'c2b-deux-fichiers');
const read = (file) => fs.readFileSync(path.join(dir, file), 'utf8');
const { App } = await import(/* @vite-ignore */ path.join(dir, 'App.jsx'));
const { Visit } = await import(/* @vite-ignore */ path.join(dir, 'Visit.jsx'));

describe('Visit', () => {
  it('une section de classe carte, avec son titre', () => {
    const { container } = render(<Visit />);
    expect(container.querySelector('section.carte')).not.toBeNull();
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Préparer sa visite');
  });

  it('les deux tarifs et le bouton Réserver', () => {
    render(<Visit />);
    expect(screen.getByText('Plein tarif : 5 €')).toBeTruthy();
    expect(screen.getByText('Tarif réduit : 3 €')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Réserver' }).getAttribute('type')).toBe('button');
  });
});

describe('App', () => {
  it('le titre et l\'introduction, sans élément parent en trop', () => {
    const { container } = render(<App />);
    expect(container.firstElementChild.tagName).toBe('H1');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('musée de Dinan');
    expect(container.querySelector('p.intro').textContent).toBe('Archéologie, beaux-arts, ethnologie et histoire.');
  });

  it('App réutilise le composant Visit', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Préparer sa visite');
    expect(read('App.jsx')).toContain('<Visit');
  });
});
