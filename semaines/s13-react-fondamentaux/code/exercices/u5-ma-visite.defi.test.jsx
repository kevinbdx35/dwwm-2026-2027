// Tests for u5-ma-visite/ (palier 3) — run them with: npx vitest run u5-ma-visite.defi.test.jsx
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'u5-ma-visite', 'VisitPlan.jsx');
const { VisitPlan } = fs.existsSync(file) ? await import(/* @vite-ignore */ file) : { VisitPlan: () => null };

const ROOMS = [
  { id: 'maquettes', name: 'Salle des maquettes' },
  { id: 'peintures', name: 'Salle des peintures' },
  { id: 'costumes', name: 'Salle des costumes' },
];

describe('VisitPlan', () => {
  it('le fichier VisitPlan.jsx existe, avec // @ts-check et sa JSDoc', () => {
    expect(fs.existsSync(file)).toBe(true);
    const source = fs.readFileSync(file, 'utf8');
    expect(source.startsWith('// @ts-check')).toBe(true);
    expect(source).toMatch(/@typedef \{object\} \w+Props/);
  });

  it('une ligne par salle ; retirer enlève la bonne, sans toucher au tableau reçu', () => {
    const rooms = [...ROOMS];
    render(<VisitPlan initialRooms={rooms} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    fireEvent.click(screen.getByRole('button', { name: 'Retirer Salle des peintures' }));
    expect(screen.queryByLabelText('Salle des peintures')).toBeNull();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(rooms).toHaveLength(3);
  });

  it('après une suppression au-dessus, la bonne case reste cochée (les clés)', () => {
    render(<VisitPlan initialRooms={ROOMS} />);
    fireEvent.click(screen.getByLabelText('Salle des peintures'));
    fireEvent.click(screen.getByRole('button', { name: 'Retirer Salle des maquettes' }));
    expect(screen.getByLabelText('Salle des peintures').checked).toBe(true);
    expect(screen.getByLabelText('Salle des costumes').checked).toBe(false);
  });

  it('plus aucune salle : un message, et pas de liste', () => {
    const { container } = render(<VisitPlan initialRooms={ROOMS.slice(0, 1)} />);
    fireEvent.click(screen.getByRole('button', { name: 'Retirer Salle des maquettes' }));
    expect(screen.getByText('Plus aucune salle à visiter.')).toBeTruthy();
    expect(container.querySelector('ul')).toBeNull();
  });
});
