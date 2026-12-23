// Tests for remediation/Stepper.jsx — run them with: npx vitest run remediation-2
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'remediation', 'Stepper.jsx');
const { Stepper } = await import(/* @vite-ignore */ file);
const steps = ['Identité', 'Niveau', 'Paiement'];
const button = (name) => screen.getByRole('button', { name });

describe('Stepper', () => {
  it('commence à la première étape, Précédent désactivé', () => {
    render(<Stepper steps={steps} />);
    expect(screen.getByText('Étape 1 sur 3 : Identité')).toBeTruthy();
    expect(button('Précédent').disabled).toBe(true);
  });

  it('avance et recule, Suivant désactivé à la fin', () => {
    render(<Stepper steps={steps} />);
    fireEvent.click(button('Suivant'));
    fireEvent.click(button('Suivant'));
    expect(screen.getByText('Étape 3 sur 3 : Paiement')).toBeTruthy();
    expect(button('Suivant').disabled).toBe(true);
    fireEvent.click(button('Précédent'));
    expect(screen.getByText('Étape 2 sur 3 : Niveau')).toBeTruthy();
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
