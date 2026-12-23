// Tests for fo1-la-lettre-du-musee/ — run them with: npx vitest run fo1-la-lettre-du-musee.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, fireEvent, act } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'fo1-la-lettre-du-musee', 'NewsletterForm.jsx');
const { NewsletterForm } = await import(/* @vite-ignore */ file);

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

const field = () => screen.getByLabelText('Votre e-mail');
const type = (value) => fireEvent.change(field(), { target: { value } });
const form = () => field().closest('form');

afterEach(() => {
  vi.restoreAllMocks();
});

describe('NewsletterForm', () => {
  it('un champ étiqueté et contrôlé ; JSDoc et // @ts-check', () => {
    render(<NewsletterForm onSubscribe={() => Promise.resolve()} />);
    expect(field().value).toBe('');
    type('camille@exemple.fr');
    expect(field().value).toBe('camille@exemple.fr');
    const source = fs.readFileSync(file, 'utf8');
    expect(source.startsWith('// @ts-check')).toBe(true);
    expect(source).toMatch(/@typedef \{object\} \w+Props/);
  });

  it('une adresse sans @ : pas de rechargement, le message relié au champ, rien n\'est envoyé', () => {
    const onSubscribe = vi.fn(() => Promise.resolve());
    render(<NewsletterForm onSubscribe={onSubscribe} />);
    type('camille');
    // fireEvent returns false when the handler called preventDefault.
    expect(fireEvent.submit(form())).toBe(false);
    expect(onSubscribe).not.toHaveBeenCalled();
    expect(field().getAttribute('aria-invalid')).toBe('true');
    const id = field().getAttribute('aria-describedby') ?? '';
    expect(document.getElementById(id)?.textContent).toBe('Indiquez une adresse e-mail valide.');
  });

  it('pendant l\'envoi, le bouton est désactivé ; puis le message de succès, et le champ vidé', async () => {
    const answer = deferred();
    const onSubscribe = vi.fn(() => answer.promise);
    render(<NewsletterForm onSubscribe={onSubscribe} />);
    type('  camille@exemple.fr ');
    fireEvent.submit(form());
    expect(onSubscribe).toHaveBeenCalledWith('camille@exemple.fr');
    const button = screen.getByRole('button', { name: 'Envoi en cours...' });
    expect(button.disabled).toBe(true);
    await act(async () => answer.resolve({ id: 'K-1' }));
    expect(screen.getByRole('status').textContent).toBe('Inscription enregistrée.');
    expect(field().value).toBe('');
    expect(screen.getByRole('button', { name: "S'inscrire" }).disabled).toBe(false);
  });

  it('un échec : un message pour le visiteur, le détail dans la console', async () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const answer = deferred();
    render(<NewsletterForm onSubscribe={() => answer.promise} />);
    type('camille@exemple.fr');
    fireEvent.submit(form());
    await act(async () => answer.reject(new Error('Network error')));
    expect(screen.getByRole('alert').textContent).toBe("L'inscription a échoué. Réessayez.");
    expect(screen.queryByRole('status')).toBeNull();
    expect(errors).toHaveBeenCalled();
  });
});
