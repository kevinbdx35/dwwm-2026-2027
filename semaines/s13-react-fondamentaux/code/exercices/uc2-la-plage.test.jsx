// Tests for uc2-la-plage/ (consolidation) — run them with: npx vitest run uc2-la-plage.test.jsx
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'uc2-la-plage', 'SpotStatus.jsx');
const { SpotStatus } = await import(/* @vite-ignore */ file);

describe('SpotStatus', () => {
  it('ouverte ou fermée : un paragraphe ou l\'autre', () => {
    const { rerender } = render(<SpotStatus name="Plage du Ris" open />);
    expect(screen.getByRole('heading', { level: 3 }).textContent).toBe('Plage du Ris');
    expect(screen.getByText('Baignade ouverte')).toBeTruthy();
    expect(screen.queryByText('Baignade fermée')).toBeNull();
    rerender(<SpotStatus name="Plage du Ris" open={false} />);
    expect(screen.getByText('Baignade fermée')).toBeTruthy();
    expect(screen.queryByText('Baignade ouverte')).toBeNull();
  });

  it('le poste de secours, seulement s\'il existe', () => {
    const { rerender } = render(<SpotStatus name="Kerlouan" open />);
    expect(screen.queryByText('Poste de secours surveillé')).toBeNull();
    rerender(<SpotStatus name="Kerlouan" open lifeguard />);
    expect(screen.getByText('Poste de secours surveillé')).toBeTruthy();
  });

  it('les alertes : rien (surtout pas « 0 »), puis singulier et pluriel', () => {
    const { container, rerender } = render(<SpotStatus name="Kerlouan" open alerts={0} />);
    expect(screen.queryByRole('alert')).toBeNull();
    expect(container.textContent).not.toContain('0');
    rerender(<SpotStatus name="Kerlouan" open alerts={1} />);
    expect(screen.getByRole('alert').textContent).toBe('1 alerte en cours');
    rerender(<SpotStatus name="Kerlouan" open alerts={3} />);
    expect(screen.getByRole('alert').textContent).toBe('3 alertes en cours');
  });

  it('hidden : le composant ne rend rien', () => {
    const { container } = render(<SpotStatus name="Kerlouan" open lifeguard alerts={2} hidden />);
    expect(container.innerHTML).toBe('');
  });
});

describe('la documentation', () => {
  it('les props sont décrites en JSDoc (@typedef, @param), fichier vérifié par // @ts-check', () => {
    for (const name of [file]) {
      const source = fs.readFileSync(name, 'utf8');
      expect(source.startsWith('// @ts-check')).toBe(true);
      expect(source).toMatch(/@typedef \{object\} \w+Props/);
      expect(source).toMatch(/@param \{\w+Props\} props/);
    }
  });
});
