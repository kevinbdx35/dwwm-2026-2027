// Tests for c1c-le-bandeau/ - run them with: npx vitest run c1c-le-bandeau.test.jsx
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { render, screen } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'c1c-le-bandeau');
const banner = await import(/* @vite-ignore */ path.join(dir, 'Banner.jsx'));

describe('Banner', () => {
  it('un en-tête de classe bandeau', () => {
    const { Banner } = banner;
    render(<Banner />);
    expect(screen.getByRole('banner').className).toBe('bandeau');
  });

  it('le nom du site en titre de niveau 1, et le slogan', () => {
    const { Banner } = banner;
    const { container } = render(<Banner />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Musées de Bretagne');
    expect(container.querySelector('p.slogan').textContent).toBe('34 musées de France, de Dinan à Vannes');
  });

  it('les textes viennent de l\'objet site', () => {
    const { Banner, site } = banner;
    const saved = { ...site };
    Object.assign(site, { name: 'Musées du Finistère' });
    render(<Banner />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Musées du Finistère');
    Object.assign(site, saved);
  });
});
