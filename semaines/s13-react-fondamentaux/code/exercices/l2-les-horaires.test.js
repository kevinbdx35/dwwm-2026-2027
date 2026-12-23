// Tests for l2-les-horaires/horaires.js - run them with: npx vitest run l2-les-horaires.test.js
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const { isOpenAt } = await import(pathToFileURL(path.join(dir, 'l2-les-horaires', 'horaires.js')).href);

const day = { open: '10:00', close: '18:00' };

describe('isOpenAt', () => {
  it('ouvert pendant les horaires, fermé avant et à l\'heure de fermeture', () => {
    expect(isOpenAt(day, '10:00')).toBe(true);
    expect(isOpenAt(day, '17:59')).toBe(true);
    expect(isOpenAt(day, '09:30')).toBe(false);
    expect(isOpenAt(day, '18:00')).toBe(false);
  });

  it('un jour de fermeture (null) : toujours fermé', () => {
    expect(isOpenAt(null, '11:00')).toBe(false);
  });

  it('TypeError pour une heure mal écrite', () => {
    for (const time of ['9:30', '0930', 930]) {
      expect(() => isOpenAt(day, time)).toThrow(TypeError);
    }
  });
});
