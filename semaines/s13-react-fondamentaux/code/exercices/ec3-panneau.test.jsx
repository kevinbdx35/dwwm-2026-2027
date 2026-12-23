// Tests for ec3-panneau/ (consolidation) — run them with: npx vitest run ec3-panneau.test.jsx
import { describe, it, expect, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'ec3-panneau', 'InfoPanel.jsx');
const { InfoPanel } = await import(/* @vite-ignore */ file);

describe('InfoPanel', () => {
  it('le contenu et le bouton Fermer ; JSDoc et // @ts-check', () => {
    const onClose = vi.fn();
    render(
      <InfoPanel title="Consignes" onClose={onClose}>
        <p>Portez votre gilet.</p>
      </InfoPanel>,
    );
    expect(screen.getByRole('complementary', { name: 'Consignes' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Consignes');
    expect(screen.getByText('Portez votre gilet.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Fermer' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    const source = fs.readFileSync(file, 'utf8');
    expect(source.startsWith('// @ts-check')).toBe(true);
    expect(source).toMatch(/@typedef \{object\} \w+Props/);
  });

  it('Échap ferme, les autres touches non', () => {
    const onClose = vi.fn();
    render(<InfoPanel title="Consignes" onClose={onClose}>…</InfoPanel>);
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('le panneau retiré, Échap ne fait plus rien (nettoyage)', () => {
    const onClose = vi.fn();
    const { unmount } = render(<InfoPanel title="Consignes" onClose={onClose}>…</InfoPanel>);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
    unmount();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('un nouvel onClose remplace l\'ancien, sans doublon', () => {
    const first = vi.fn();
    const second = vi.fn();
    const { rerender } = render(<InfoPanel title="Consignes" onClose={first}>…</InfoPanel>);
    rerender(<InfoPanel title="Consignes" onClose={second}>…</InfoPanel>);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });
});
