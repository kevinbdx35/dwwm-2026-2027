// Tests for fo1b-le-livre-d-or/ — run them with: npx vitest run fo1b-le-livre-d-or.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import path from 'node:path';
import { render, screen, fireEvent, act } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'fo1b-le-livre-d-or', 'GuestbookForm.jsx');
const { GuestbookForm } = await import(/* @vite-ignore */ file);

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

const field = () => screen.getByLabelText('Votre message');
const type = (value) => fireEvent.change(field(), { target: { value } });
const form = () => field().closest('form');
const MESSAGE = 'Une visite passionnante, merci !';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('GuestbookForm', () => {
  it('un message trop court : pas de rechargement, le message d\'erreur relié, rien n\'est envoyé', () => {
    const onSend = vi.fn(() => Promise.resolve());
    render(<GuestbookForm onSend={onSend} />);
    type('Bravo');
    expect(field().value).toBe('Bravo');
    // fireEvent returns false when the handler called preventDefault.
    expect(fireEvent.submit(form())).toBe(false);
    expect(onSend).not.toHaveBeenCalled();
    const id = field().getAttribute('aria-describedby') ?? '';
    expect(document.getElementById(id)?.textContent).toBe('Écrivez au moins 10 caractères.');
  });

  it('pendant l\'envoi, le bouton est désactivé ; puis le remerciement, et la zone vidée', async () => {
    const answer = deferred();
    const onSend = vi.fn(() => answer.promise);
    render(<GuestbookForm onSend={onSend} />);
    type(`  ${MESSAGE} `);
    fireEvent.submit(form());
    expect(onSend).toHaveBeenCalledWith(MESSAGE);
    expect(screen.getByRole('button', { name: 'Envoi en cours...' }).disabled).toBe(true);
    await act(async () => answer.resolve({ id: 'K-1' }));
    expect(screen.getByRole('status').textContent).toBe('Merci pour votre message.');
    expect(field().value).toBe('');
  });

  it('un échec : un message pour le visiteur, le détail dans la console', async () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const answer = deferred();
    render(<GuestbookForm onSend={() => answer.promise} />);
    type(MESSAGE);
    fireEvent.submit(form());
    await act(async () => answer.reject(new Error('Network error')));
    expect(screen.getByRole('alert').textContent).toBe("L'envoi a échoué. Réessayez.");
    expect(errors).toHaveBeenCalled();
  });
});
