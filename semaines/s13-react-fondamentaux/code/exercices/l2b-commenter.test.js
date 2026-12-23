// Tests for l2b-commenter/compter.js - run them with: npx vitest run l2b-commenter.test.js
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = process.env.EXERCISES_DIR || import.meta.dirname;
const file = path.join(dir, 'l2b-commenter', 'compter.js');
const { countByDepartment } = await import(pathToFileURL(file).href);

describe('countByDepartment, commentée', () => {
  it('un commentaire au-dessus de chaque ligne de la fonction (5 au moins), et le compte ne change pas', () => {
    const museums = [{ Departement: 'Morbihan' }, { Departement: 'Finistère' }, { Departement: 'Morbihan' }];
    expect(countByDepartment(museums)).toEqual({ Morbihan: 2, 'Finistère': 1 });
    const code = fs.readFileSync(file, 'utf8');
    const body = code.slice(code.indexOf('export function countByDepartment'));
    const comments = body.split('\n').filter((line) => line.trim().startsWith('//'));
    expect(comments.length).toBeGreaterThanOrEqual(5);
  });
  it('chaque commentaire est au-dessus de sa ligne (la boucle, le return), jamais en fin de ligne', () => {
    const lines = fs.readFileSync(file, 'utf8').split('\n').map((line) => line.trim());
    const above = (start) => lines[lines.findIndex((line) => line.startsWith(start)) - 1];
    expect(above('for (')).toMatch(/^\/\//);
    expect(above('return counts')).toMatch(/^\/\//);
    expect(lines.filter((line) => !line.startsWith('//') && line.includes('//'))).toEqual([]);
  });
});
