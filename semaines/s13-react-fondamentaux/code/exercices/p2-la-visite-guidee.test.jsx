// Tests for p2-la-visite-guidee/ - run them with: npx vitest run p2-la-visite-guidee.test.jsx
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';

// The exercise folder (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = path.resolve(process.env.EXERCISES_DIR ?? import.meta.dirname, 'p2-la-visite-guidee');
const read = (file) => fs.readFileSync(path.join(dir, file), 'utf8');
const { VisitCard } = await import(/* @vite-ignore */ path.join(dir, 'VisitCard.jsx'));

describe('VisitCard', () => {
  it('le titre, la date au format français et la salle', () => {
    const { container } = render(<VisitCard title="Les gisants de granit" date="2027-01-16" seatsLeft={8} place="Salle des gisants" />);
    expect(screen.getByRole('heading', { level: 3 }).textContent).toBe('Les gisants de granit');
    const time = container.querySelector('time');
    expect(time.textContent).toBe('16/01/2027');
    expect(time.getAttribute('datetime')).toBe('2027-01-16');
    expect(screen.getByText(/Salle des gisants/)).toBeTruthy();
  });

  it('« Lieu à confirmer » sans salle', () => {
    render(<VisitCard title="Coiffes et costumes" date="2027-01-20" seatsLeft={5} />);
    expect(screen.getByText(/Lieu à confirmer/)).toBeTruthy();
  });

  it('le badge suit le nombre de places : 0, 1, puis 8', () => {
    for (const [seatsLeft, label, className] of [
      [0, 'Complet', 'badge badge-danger'],
      [1, 'Plus que 1 place', 'badge badge-info'],
      [8, '8 places', 'badge badge-success'],
    ]) {
      const { container, unmount } = render(<VisitCard title="Visite" date="2027-01-16" seatsLeft={seatsLeft} />);
      const badge = container.querySelector('span.badge');
      expect(badge?.textContent, `${seatsLeft} place(s)`).toBe(label);
      expect(badge?.className, `${seatsLeft} place(s)`).toBe(className);
      unmount();
    }
  });

  it('affiche le contenu passé entre les balises (children)', () => {
    render(
      <VisitCard title="Visite" date="2027-01-16" seatsLeft={2}>
        <p>Visite en langue des signes.</p>
      </VisitCard>,
    );
    expect(screen.getByText('Visite en langue des signes.')).toBeTruthy();
  });

  it('les props sont décrites en JSDoc (@typedef, @param)', () => {
    const source = read('VisitCard.jsx');
    expect(source).toMatch(/@typedef \{object\} VisitCardProps/);
    expect(source).toMatch(/@param \{VisitCardProps\} props/);
  });
});
