// Tests for l1-la-pagination/pagination.js - run them with: npx vitest run l1-la-pagination.test.js
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const { paginate } = await import(pathToFileURL(path.join(dir, 'l1-la-pagination', 'pagination.js')).href);

const museums = ['Dinan', 'Concarneau', 'Quimper', 'Rennes', 'Vannes'];

describe('paginate', () => {
  it('la page 1 contient les premiers musées', () => {
    expect(paginate(museums, 1, 2)).toEqual({ items: ['Dinan', 'Concarneau'], page: 1, totalPages: 3 });
  });

  it('la dernière page peut être incomplète', () => {
    expect(paginate(museums, 3, 2)).toEqual({ items: ['Vannes'], page: 3, totalPages: 3 });
  });

  it('une liste vide a une page, vide', () => {
    expect(paginate([], 1, 10)).toEqual({ items: [], page: 1, totalPages: 1 });
  });

  it('RangeError pour une page hors limites', () => {
    for (const page of [0, 4, 1.5]) {
      expect(() => paginate(museums, page, 2)).toThrow(RangeError);
    }
  });
});
