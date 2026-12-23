// Tests for u4-filtre-par-domaine/ — run them with: npx vitest run u4-filtre-par-domaine.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'u4-filtre-par-domaine', 'MuseumBrowser.jsx');
const { MuseumBrowser } = await import(/* @vite-ignore */ file);
const selectFile = path.resolve(dir, 'u4-filtre-par-domaine', 'DomainSelect.jsx');
const { DomainSelect } = await import(/* @vite-ignore */ selectFile);
const { MUSEUMS } = await import(/* @vite-ignore */ path.resolve(dir, 'u4-filtre-par-domaine', 'musees.js'));
const items = () => screen.getAllByRole('listitem').map((li) => li.textContent);

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

const select = () => screen.getByLabelText('Domaine');

describe('DomainSelect', () => {
  it('affiche le choix reçu, et appelle onChange avec le nouveau choix', () => {
    const onChange = vi.fn();
    render(<DomainSelect domain="Histoire" onChange={onChange} />);
    expect(select().value).toBe('Histoire');
    fireEvent.change(select(), { target: { value: 'Sciences' } });
    expect(onChange).toHaveBeenCalledWith('Sciences');
  });
});

describe('MuseumBrowser', () => {
  it('au départ, tous les musées, et les quatre choix du menu', () => {
    render(<MuseumBrowser museums={MUSEUMS} />);
    expect(select().value).toBe('tous');
    expect([...select().options].map((o) => o.value)).toEqual(['tous', 'Histoire', 'Beaux-Arts', 'Sciences']);
    expect(screen.getByText('5 musées')).toBeTruthy();
  });

  it('le filtre suit le choix du domaine', () => {
    render(<MuseumBrowser museums={MUSEUMS} />);
    fireEvent.change(select(), { target: { value: 'Beaux-Arts' } });
    expect(screen.getByText('2 musées')).toBeTruthy();
    expect(items()).toEqual(['Musée des beaux-arts - Rennes', 'Musée des beaux-arts - Brest']);
    fireEvent.change(select(), { target: { value: 'Sciences' } });
    expect(screen.getByText('1 musée')).toBeTruthy();
  });

  it('aucun musée de ce domaine : « 0 musée » et le message de la liste', () => {
    render(<MuseumBrowser museums={MUSEUMS.filter((m) => m.domain !== 'Sciences')} />);
    fireEvent.change(select(), { target: { value: 'Sciences' } });
    expect(screen.getByText('0 musée')).toBeTruthy();
    expect(screen.getByText('Aucun musée à afficher.')).toBeTruthy();
  });


  it('réutilise DomainSelect et MuseumList, avec un seul état ; JSDoc et // @ts-check', () => {
    const source = fs.readFileSync(file, 'utf8');
    const select = fs.readFileSync(selectFile, 'utf8');
    expect(source).toMatch(/<DomainSelect\b/);
    expect(source).toMatch(/<MuseumList\b/);
    expect(source.match(/useState\s*[<(]/g) ?? []).toHaveLength(1);
    expect(select).not.toMatch(/useState/);
    for (const code of [source, select]) {
      expect(code.startsWith('// @ts-check')).toBe(true);
      expect(code).toMatch(/@typedef \{object\} \w+Props/);
    }
  });
});
