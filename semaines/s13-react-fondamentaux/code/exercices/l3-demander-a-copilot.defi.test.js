// Tests for l3-demander-a-copilot/villes.js - run them with: npx vitest run l3-demander-a-copilot.defi.test.js
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const { museumsByCity } = await import(pathToFileURL(path.join(dir, 'l3-demander-a-copilot', 'villes.js')).href);
const { MUSEUMS } = await import(pathToFileURL(path.join(import.meta.dirname, 'data', 'musees-bretagne.js')).href);

describe('museumsByCity', () => {
  it('les musées de Rennes, par ordre alphabétique', () => {
    expect(museumsByCity(MUSEUMS).Rennes).toEqual([
      'écomusée de la Bintinais',
      'musée de Bretagne',
      'musée des beaux-arts',
    ]);
  });

  it('une liste vide donne un objet vide', () => {
    expect(museumsByCity([])).toEqual({});
  });

  it('le tableau reçu n\'est pas modifié', () => {
    const copy = structuredClone(MUSEUMS);
    museumsByCity(MUSEUMS);
    expect(MUSEUMS).toEqual(copy);
  });

  it('TypeError si ce n\'est pas un tableau', () => {
    expect(() => museumsByCity('Rennes')).toThrow(TypeError);
  });
});
