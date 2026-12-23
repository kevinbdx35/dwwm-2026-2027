// Tests for duree/ — run them with: npx vitest run duree
import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const { parseDuration, formatDuration } = await import(pathToFileURL(path.join(dir, 'duree', 'duration.js')).href);

describe('parseDuration', () => {
  it.each([
    ['2h', 120],
    ['45min', 45],
    ['1h30', 90],
    ['1h05', 65],
    ['0h45', 45],
    ['1H30', 90],
    [' 2h ', 120],
    ['90min', 90],
  ])('parseDuration(%j) donne %j', (text, expected) => {
    expect(parseDuration(text)).toBe(expected);
  });

  it.each(['', '0h', '0min', '1h75', '1h5', 'h30', '1h30min', 'deux heures', '-1h', '1.5h'])(
    'RangeError pour %j',
    (text) => {
      expect(() => parseDuration(text)).toThrow(RangeError);
    },
  );

  it.each([90, null, undefined])('TypeError pour %j', (text) => {
    expect(() => parseDuration(text)).toThrow(TypeError);
  });
});

describe('formatDuration', () => {
  it.each([
    [120, '2h'],
    [45, '45min'],
    [90, '1h30'],
    [65, '1h05'],
    [1, '1min'],
  ])('formatDuration(%j) donne %j', (minutes, expected) => {
    expect(formatDuration(minutes)).toBe(expected);
  });

  it.each([0, -5, 1.5, '90'])('RangeError pour %j', (minutes) => {
    expect(() => formatDuration(minutes)).toThrow(RangeError);
  });

  it('les deux fonctions sont réciproques', () => {
    for (const minutes of [1, 59, 60, 61, 125, 600]) {
      expect(parseDuration(formatDuration(minutes))).toBe(minutes);
    }
  });
});
