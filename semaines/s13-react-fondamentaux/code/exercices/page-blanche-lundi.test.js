// Tests for page-blanche-lundi/ville.js - run them with: npx vitest run page-blanche-lundi.test.js
import { test, expect } from 'vitest';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Imports the exercise (or, for the trainer, the solution folder given in EXERCISES_DIR).
const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const { museumCity } = await import(pathToFileURL(path.join(dir, 'page-blanche-lundi', 'ville.js')).href);

test('museumCity : la ville du musée M0194', async () => {
  expect(await museumCity('M0194')).toBe('Dinan');
});

test('museumCity : la ville du musée M0199', async () => {
  expect(await museumCity('M0199')).toBe('Concarneau');
});

test('museumCity renvoie une promesse (fonction async)', () => {
  expect(museumCity('M0207')).toBeInstanceOf(Promise);
});
