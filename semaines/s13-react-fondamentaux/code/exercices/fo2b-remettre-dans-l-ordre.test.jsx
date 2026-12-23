// Tests for fo2b-remettre-dans-l-ordre/ — run them with: npx vitest run fo2b-remettre-dans-l-ordre.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import path from 'node:path';
import { render, screen, fireEvent, act } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'fo2b-remettre-dans-l-ordre', 'CallbackForm.jsx');
const { CallbackForm } = await import(/* @vite-ignore */ file);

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

const field = () => screen.getByLabelText('Votre numéro de téléphone');
const type = (value) => fireEvent.change(field(), { target: { value } });
const form = () => field().closest('form');
const MESSAGE = '02 61 91 00 00';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('CallbackForm', () => {
  it('un numéro trop court : pas de rechargement, le message d\'erreur relié, rien n\'est envoyé', () => {
    const onRequest = vi.fn(() => Promise.resolve());
    render(<CallbackForm onRequest={onRequest} />);
    type('02 98');
    expect(field().value).toBe('02 98');
    // fireEvent returns false when the handler called preventDefault.
    expect(fireEvent.submit(form())).toBe(false);
    expect(onRequest).not.toHaveBeenCalled();
    const id = field().getAttribute('aria-describedby') ?? '';
    expect(document.getElementById(id)?.textContent).toBe('Indiquez un numéro de 10 chiffres.');
  });

  it('pendant l\'envoi, le bouton est désactivé ; puis la confirmation', async () => {
    const answer = deferred();
    const onRequest = vi.fn(() => answer.promise);
    render(<CallbackForm onRequest={onRequest} />);
    type(`  ${MESSAGE} `);
    fireEvent.submit(form());
    expect(onRequest).toHaveBeenCalledWith(MESSAGE);
    expect(screen.getByRole('button', { name: 'Envoi en cours...' }).disabled).toBe(true);
    await act(async () => answer.resolve({ id: 'K-1' }));
    expect(screen.getByRole('status').textContent).toBe('Demande envoyée : nous vous rappelons dans la journée.');
  });

  it('un échec : un message pour le visiteur, le détail dans la console', async () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const answer = deferred();
    render(<CallbackForm onRequest={() => answer.promise} />);
    type(MESSAGE);
    fireEvent.submit(form());
    await act(async () => answer.reject(new Error('Network error')));
    expect(screen.getByRole('alert').textContent).toBe('La demande a échoué. Réessayez.');
    expect(errors).toHaveBeenCalled();
  });
});
