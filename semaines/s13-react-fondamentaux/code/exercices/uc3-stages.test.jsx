// Tests for uc3-stages/ (consolidation) — run them with: npx vitest run uc3-stages.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const listFile = path.resolve(dir, 'uc3-stages', 'SessionList.jsx');
const browserFile = path.resolve(dir, 'uc3-stages', 'SessionBrowser.jsx');
const { SessionList } = await import(/* @vite-ignore */ listFile);
const { SessionBrowser } = await import(/* @vite-ignore */ browserFile);
const { sessions } = await import(/* @vite-ignore */ path.resolve(dir, 'uc3-stages', 'sessions.js'));

const items = () => screen.getAllByRole('listitem').map((li) => li.textContent);

afterEach(() => {
  vi.restoreAllMocks();
});

describe('SessionList', () => {
  // First test of the file: React only warns once about a missing key.
  it('une ligne par stage, dans l\'ordre, chacune avec sa clé (aucun avertissement de React)', () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<SessionList sessions={sessions} />);
    const keyWarnings = errors.mock.calls.filter((call) => String(call[0]).includes('key'));
    expect(keyWarnings).toEqual([]);
    expect(items()).toEqual([
      'Initiation catamaran - 2027-06-05 - 4 places',
      'Optimist pour les 8-12 ans - 2027-06-12 - Complet',
      'Perfectionnement dériveur - 2027-06-19 - 1 place',
      'Navigation côtière - 2027-07-03 - 6 places',
      'Régate du club - 2027-07-10 - 2 places',
    ]);
    expect(screen.getAllByRole('listitem')[0].querySelector('strong')?.textContent).toBe('Initiation catamaran');
  });


  it('une liste vide : un message, et pas de <ul>', () => {
    const { container } = render(<SessionList sessions={[]} />);
    expect(screen.getByText('Aucun stage à afficher.')).toBeTruthy();
    expect(container.querySelector('ul')).toBeNull();
  });
});

describe('SessionBrowser', () => {
  const select = () => screen.getByLabelText('Niveau');


  it('le filtre suit le choix du niveau', () => {
    render(<SessionBrowser sessions={sessions} />);
    expect(screen.getByText('5 stages')).toBeTruthy();
    fireEvent.change(select(), { target: { value: 'confirmé' } });
    expect(screen.getByText('2 stages')).toBeTruthy();
    expect(items()).toEqual(['Navigation côtière - 2027-07-03 - 6 places', 'Régate du club - 2027-07-10 - 2 places']);
    fireEvent.change(select(), { target: { value: 'intermédiaire' } });
    expect(screen.getByText('1 stage')).toBeTruthy();
    fireEvent.change(select(), { target: { value: 'tous' } });
    expect(screen.getAllByRole('listitem')).toHaveLength(5);
  });


  it('réutilise SessionList, avec un seul état : le filtre ; JSDoc et // @ts-check', () => {
    const source = fs.readFileSync(browserFile, 'utf8');
    expect(source).toMatch(/<SessionList\b/);
    expect(source.match(/useState\s*[<(]/g) ?? []).toHaveLength(1);
    expect(source).not.toMatch(/useEffect/);
    for (const name of [listFile, browserFile]) {
      const code = fs.readFileSync(name, 'utf8');
      expect(code.startsWith('// @ts-check')).toBe(true);
      expect(code).toMatch(/@typedef \{object\} \w+Props/);
    }
  });
});
