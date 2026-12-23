// Tests for u3-liste-des-musees/ — run them with: npx vitest run u3-liste-des-musees.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import path from 'node:path';
import { render, screen } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'u3-liste-des-musees', 'MuseumList.jsx');
const { MuseumList } = await import(/* @vite-ignore */ file);
const { MUSEUMS } = await import(/* @vite-ignore */ path.resolve(dir, 'u3-liste-des-musees', 'musees.js'));
const items = () => screen.getAllByRole('listitem').map((li) => li.textContent);

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('MuseumList', () => {
  // First test of the file: React only warns once about a missing key.
  it('chaque élément a une clé (aucun avertissement de React)', () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<MuseumList museums={MUSEUMS} />);
    const keyWarnings = errors.mock.calls.filter((call) => String(call[0]).includes('key'));
    expect(keyWarnings).toEqual([]);
    expect(screen.getAllByRole('listitem')).toHaveLength(5);
  });

  it('une ligne par musée, dans l\'ordre, le nom en gras', () => {
    render(<MuseumList museums={MUSEUMS.slice(0, 2)} />);
    expect(items()).toEqual(['Musée de Dinan - Dinan', 'Musée breton - Quimper']);
    expect(screen.getAllByRole('listitem')[0].querySelector('strong')?.textContent).toBe('Musée de Dinan');
  });

  it('une liste vide : un message, et pas de <ul>', () => {
    const { container } = render(<MuseumList museums={[]} />);
    expect(screen.getByText('Aucun musée à afficher.')).toBeTruthy();
    expect(container.querySelector('ul')).toBeNull();
  });
});
