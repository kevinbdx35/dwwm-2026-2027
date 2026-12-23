// Tests for e1c-touche-echap/ — run them with: npx vitest run e1c-touche-echap.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import path from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'e1c-touche-echap', 'MuseumPanel.jsx');
const { MuseumPanel } = await import(/* @vite-ignore */ file);

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('MuseumPanel', () => {
  it('le contenu, le titre et le bouton Fermer', () => {
    const onClose = vi.fn();
    render(
      <MuseumPanel title="Plan d'accès" onClose={onClose}>
        <p>Gare de Dinan.</p>
      </MuseumPanel>,
    );
    expect(screen.getByRole('complementary', { name: "Plan d'accès" })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe("Plan d'accès");
    expect(screen.getByText('Gare de Dinan.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Fermer' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('Échap ferme, les autres touches non', () => {
    const onClose = vi.fn();
    render(<MuseumPanel title="Tarifs" onClose={onClose}><p>5 euros.</p></MuseumPanel>);
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('le panneau retiré, Échap ne fait plus rien (nettoyage)', () => {
    const onClose = vi.fn();
    const { unmount } = render(<MuseumPanel title="Tarifs" onClose={onClose}><p>5 euros.</p></MuseumPanel>);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
    unmount();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
