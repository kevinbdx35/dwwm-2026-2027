// Tests for u1b-horaires-a-trous/ — run them with: npx vitest run u1b-horaires-a-trous.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import path from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'u1b-horaires-a-trous', 'Disclosure.jsx');
const { Disclosure } = await import(/* @vite-ignore */ file);

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('Disclosure', () => {
  it('le contenu est caché, puis montré, puis caché (hidden et aria-expanded) ; aria-controls désigne le contenu, et le bouton est dans un titre de niveau 3', () => {
    render(
      <Disclosure title="Horaires">
        <p>De 10 h à 18 h.</p>
      </Disclosure>,
    );
    const toggle = screen.getByRole('button', { name: 'Horaires' });
    const content = screen.getByText('De 10 h à 18 h.').parentElement;
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(content.hidden).toBe(true);
    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(content.hidden).toBe(false);
    fireEvent.click(toggle);
    expect(content.hidden).toBe(true);
    expect(content.id).not.toBe('');
    expect(screen.getByRole('button').getAttribute('aria-controls')).toBe(content.id);
    expect(screen.getByRole('heading', { level: 3 }).querySelector('button')).not.toBeNull();
  });
  it('deux panneaux sur la page : chacun a son état', () => {
    render(
      <>
        <Disclosure title="Horaires"><p>De 10 h à 18 h.</p></Disclosure>
        <Disclosure title="Tarifs"><p>Gratuit le dimanche.</p></Disclosure>
      </>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Horaires' }));
    expect(screen.getByRole('button', { name: 'Horaires' }).getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByRole('button', { name: 'Tarifs' }).getAttribute('aria-expanded')).toBe('false');
    expect(screen.getByText('Gratuit le dimanche.').parentElement.hidden).toBe(true);
  });
});
