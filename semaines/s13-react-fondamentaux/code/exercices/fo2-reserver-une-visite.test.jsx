// Tests for fo2-reserver-une-visite/ — run them with: npx vitest run fo2-reserver-une-visite.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, fireEvent, act } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'fo2-reserver-une-visite', 'BookingForm.jsx');
const { BookingForm } = await import(/* @vite-ignore */ file);

// A fake server: answers (or fails) when the test decides.
function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

const field = (label) => screen.getByLabelText(label);
const type = (label, value) => fireEvent.change(field(label), { target: { value } });
const form = () => field('Nom').closest('form');
const messageOf = (label) => document.getElementById(field(label).getAttribute('aria-describedby') ?? '')?.textContent;

afterEach(() => {
  vi.restoreAllMocks();
});

describe('BookingForm', () => {
  it('deux champs étiquetés et contrôlés ; JSDoc et // @ts-check', () => {
    render(<BookingForm onBook={() => Promise.resolve()} />);
    expect(field('Nombre de personnes').value).toBe('1');
    type('Nom', 'Camille Exemple');
    type('Nombre de personnes', '3');
    expect(field('Nom').value).toBe('Camille Exemple');
    expect(field('Nombre de personnes').value).toBe('3');
    expect(field('Nombre de personnes').type).toBe('number');
    const source = fs.readFileSync(file, 'utf8');
    expect(source.startsWith('// @ts-check')).toBe(true);
    expect(source).toMatch(/@typedef \{object\} \w+Props/);
  });

  it('un envoi invalide : chaque message relié à son champ, le champ valide non signalé, rien n\'est envoyé', () => {
    const onBook = vi.fn(() => Promise.resolve());
    render(<BookingForm onBook={onBook} />);
    type('Nombre de personnes', '12');
    // fireEvent returns false when the handler called preventDefault.
    expect(fireEvent.submit(form())).toBe(false);
    expect(onBook).not.toHaveBeenCalled();
    expect(field('Nom').getAttribute('aria-invalid')).toBe('true');
    expect(messageOf('Nom')).toBe('Indiquez votre nom (2 caractères au moins).');
    expect(messageOf('Nombre de personnes')).toBe('Choisissez entre 1 et 8 personnes.');
    type('Nombre de personnes', '2');
    type('Nom', 'Camille');
    fireEvent.submit(form());
    expect(field('Nom').getAttribute('aria-invalid')).not.toBe('true');
    expect(screen.queryByText('Indiquez votre nom (2 caractères au moins).')).toBeNull();
  });

  it('pendant l\'envoi, le bouton est désactivé ; la réservation part avec un nombre', () => {
    const onBook = vi.fn(() => deferred().promise);
    render(<BookingForm onBook={onBook} />);
    type('Nom', '  Camille Exemple ');
    type('Nombre de personnes', '3');
    fireEvent.submit(form());
    expect(onBook).toHaveBeenCalledWith({ name: 'Camille Exemple', people: 3 });
    expect(screen.getByRole('button', { name: 'Envoi en cours...' }).disabled).toBe(true);
  });

  it('un succès : le message avec le nombre envoyé, puis le formulaire vide', async () => {
    const answer = deferred();
    render(<BookingForm onBook={() => answer.promise} />);
    type('Nom', 'Camille Exemple');
    type('Nombre de personnes', '3');
    fireEvent.submit(form());
    await act(async () => answer.resolve({ id: 'K-1' }));
    expect(screen.getByRole('status').textContent).toBe('Visite réservée pour 3 personnes.');
    expect(field('Nom').value).toBe('');
    expect(field('Nombre de personnes').value).toBe('1');
    expect(screen.getByRole('button', { name: 'Réserver' }).disabled).toBe(false);
  });

  it('un échec : un message pour le visiteur, le détail dans la console', async () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const answer = deferred();
    render(<BookingForm onBook={() => answer.promise} />);
    type('Nom', 'Camille Exemple');
    fireEvent.submit(form());
    await act(async () => answer.reject(new Error('Network error')));
    expect(screen.getByRole('alert').textContent).toBe('La réservation a échoué. Réessayez.');
    expect(screen.queryByRole('status')).toBeNull();
    expect(errors).toHaveBeenCalled();
  });
});
