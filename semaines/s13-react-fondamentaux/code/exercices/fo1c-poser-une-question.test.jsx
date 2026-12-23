// Tests for fo1c-poser-une-question/ — run them with: npx vitest run fo1c-poser-une-question.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import path from 'node:path';
import { render, screen, fireEvent, act } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'fo1c-poser-une-question', 'QuestionForm.jsx');
const { QuestionForm } = await import(/* @vite-ignore */ file);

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

const field = () => screen.getByLabelText('Votre question');
const type = (value) => fireEvent.change(field(), { target: { value } });
const form = () => field().closest('form');
const MESSAGE = 'Le musée est-il ouvert le lundi ?';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('QuestionForm', () => {
  it('une question vide : pas de rechargement, le message d\'erreur relié, rien n\'est envoyé', () => {
    const onAsk = vi.fn(() => Promise.resolve());
    render(<QuestionForm onAsk={onAsk} />);
    type('   ');
    expect(field().value).toBe('   ');
    // fireEvent returns false when the handler called preventDefault.
    expect(fireEvent.submit(form())).toBe(false);
    expect(onAsk).not.toHaveBeenCalled();
    const id = field().getAttribute('aria-describedby') ?? '';
    expect(document.getElementById(id)?.textContent).toBe('Indiquez votre question.');
  });

  it('pendant l\'envoi, le bouton est désactivé ; puis la confirmation, et le champ vidé', async () => {
    const answer = deferred();
    const onAsk = vi.fn(() => answer.promise);
    render(<QuestionForm onAsk={onAsk} />);
    type(`  ${MESSAGE} `);
    fireEvent.submit(form());
    expect(onAsk).toHaveBeenCalledWith(MESSAGE);
    expect(screen.getByRole('button', { name: 'Envoi en cours...' }).disabled).toBe(true);
    await act(async () => answer.resolve({ id: 'K-1' }));
    expect(screen.getByRole('status').textContent).toBe('Question envoyée.');
    expect(field().value).toBe('');
  });

  it('un échec : un message pour le visiteur, le détail dans la console', async () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const answer = deferred();
    render(<QuestionForm onAsk={() => answer.promise} />);
    type(MESSAGE);
    fireEvent.submit(form());
    await act(async () => answer.reject(new Error('Network error')));
    expect(screen.getByRole('alert').textContent).toBe("L'envoi a échoué. Réessayez.");
    expect(errors).toHaveBeenCalled();
  });
});
