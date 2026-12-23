// Tests for c2-de-html-a-jsx/ - run them with: npx vitest run c2-de-html-a-jsx.test.jsx
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { render, screen } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'c2-de-html-a-jsx');
const { MuseumSheet, museum } = await import(/* @vite-ignore */ path.join(dir, 'MuseumSheet.jsx'));
const original = structuredClone(museum);

describe('MuseumSheet', () => {
  it('un article de classe carte, avec son image décrite', () => {
    const { container } = render(<MuseumSheet />);
    expect(container.querySelector('article.carte')).not.toBeNull();
    const image = screen.getByRole('img');
    expect(image.getAttribute('alt')).toBe('Pictogramme d\'un musée');
    expect(image.getAttribute('width')).toBe('64');
  });

  it('le titre, puis la ville en couleur et en gras', () => {
    const { container } = render(<MuseumSheet />);
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('musée des beaux-arts');
    const city = container.querySelector('p.ville');
    expect(city.textContent).toBe('Quimper (Finistère)');
    expect(city.style.color).toBe('rgb(11, 83, 148)');
    expect(city.style.fontWeight).toBe('bold');
  });

  it('les domaines, séparés par une virgule', () => {
    render(<MuseumSheet />);
    expect(screen.getByText('Domaines : Arts décoratifs, Art moderne et contemporain, Beaux-arts')).toBeTruthy();
  });

  it('le champ d\'avis a une étiquette associée, et le lien de la carte', () => {
    render(<MuseumSheet />);
    expect(screen.getByLabelText('Votre avis sur ce musée').tagName).toBe('TEXTAREA');
    expect(screen.getByRole('link', { name: 'Voir sur la carte' }).getAttribute('href')).toBe(
      'https://www.openstreetmap.org/?mlat=47.996188&mlon=-4.101963',
    );
  });

  it('les valeurs viennent de l\'objet museum, pas du texte écrit à la main', () => {
    Object.assign(museum, { name: 'musée des jacobins', city: 'Morlaix', domains: ['Photographie'], lat: 48.57, lon: -3.82 });
    render(<MuseumSheet />);
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('musée des jacobins');
    expect(screen.getByText('Domaines : Photographie')).toBeTruthy();
    expect(screen.getByRole('link').getAttribute('href')).toContain('mlat=48.57&mlon=-3.82');
    Object.assign(museum, structuredClone(original));
  });
});
