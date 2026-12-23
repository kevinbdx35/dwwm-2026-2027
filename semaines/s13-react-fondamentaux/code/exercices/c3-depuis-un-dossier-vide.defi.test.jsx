// Tests for c3-depuis-un-dossier-vide/ - run them with: npx vitest run c3-depuis-un-dossier-vide.defi.test.jsx
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, within } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'c3-depuis-un-dossier-vide');
const read = (file) => fs.readFileSync(path.join(dir, file), 'utf8');
const { default: App } = await import(/* @vite-ignore */ path.join(dir, 'App.jsx'));

describe('Depuis un dossier vide', () => {
  it('les fichiers de la page existent', () => {
    for (const file of ['index.html', 'main.jsx', 'style.css', 'App.jsx', 'Header.jsx', 'Footer.jsx']) {
      expect(fs.existsSync(path.join(dir, file)), file).toBe(true);
    }
  });

  it('App est l\'export par défaut de App.jsx', () => {
    expect(typeof App).toBe('function');
    expect(read('App.jsx')).toContain('export default');
  });

  it('un en-tête avec le titre, puis au moins deux cartes dans le contenu principal', () => {
    render(<App />);
    expect(within(screen.getByRole('banner')).getByRole('heading', { level: 1 }).textContent).toBe(
      'Les musées de Bretagne',
    );
    expect(within(screen.getByRole('main')).getAllByRole('article').length).toBeGreaterThanOrEqual(2);
  });

  it('un pied de page qui cite la Licence Ouverte', () => {
    render(<App />);
    expect(within(screen.getByRole('contentinfo')).getByText(/Licence Ouverte/)).toBeTruthy();
  });
});
