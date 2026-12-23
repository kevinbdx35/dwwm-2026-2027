// Tests for uc4-sac-de-plage/ (consolidation) — run them with: npx vitest run uc4-sac-de-plage.test.jsx
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { PackingList } = await import(/* @vite-ignore */ path.resolve(dir, 'uc4-sac-de-plage', 'PackingList.jsx'));

const bag = [
  { id: 'water', label: "Bouteille d'eau" },
  { id: 'wetsuit', label: 'Combinaison' },
  { id: 'sunscreen', label: 'Crème solaire' },
  { id: 'jacket', label: 'Gilet de sauvetage' },
];

const box = (label) => screen.getByLabelText(label);

describe('PackingList', () => {
  it('cocher une ligne ne coche qu\'elle ; après une suppression au-dessus, la bonne ligne reste cochée', () => {
    render(<PackingList initialItems={bag} />);
    fireEvent.click(box('Combinaison'));
    expect(box('Combinaison').checked).toBe(true);
    expect(box('Crème solaire').checked).toBe(false);
    fireEvent.click(screen.getByRole('button', { name: "Retirer Bouteille d'eau" }));
    expect(screen.queryByLabelText("Bouteille d'eau")).toBeNull();
    expect(box('Combinaison').checked).toBe(true);
    expect(box('Crème solaire').checked).toBe(false);
  });

  it('deux lignes cochées, une suppression entre elles', () => {
    render(<PackingList initialItems={bag} />);
    fireEvent.click(box("Bouteille d'eau"));
    fireEvent.click(box('Crème solaire'));
    fireEvent.click(screen.getByRole('button', { name: 'Retirer Combinaison' }));
    expect(box("Bouteille d'eau").checked).toBe(true);
    expect(box('Crème solaire').checked).toBe(true);
    expect(box('Gilet de sauvetage').checked).toBe(false);
  });
});
