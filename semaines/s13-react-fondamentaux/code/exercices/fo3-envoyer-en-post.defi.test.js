// Tests for fo3-envoyer-en-post/ (palier 3) — run them with: npx vitest run fo3-envoyer-en-post.defi.test.js
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'fo3-envoyer-en-post', 'bookings.js');
const { sendBooking } = fs.existsSync(file) ? await import(/* @vite-ignore */ file) : { sendBooking: undefined };

const BOOKING = { name: 'Camille Exemple', people: 3 };

// A fake fetch: answers like a server, and remembers how it was called.
function fakeFetch(status, data) {
  const fake = vi.fn(async () => ({ ok: status >= 200 && status < 300, status, json: async () => data }));
  vi.stubGlobal('fetch', fake);
  return fake;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('sendBooking', () => {
  it('le fichier bookings.js existe ; la requête est un POST en JSON, à la bonne adresse', async () => {
    expect(fs.existsSync(file)).toBe(true);
    expect(fs.readFileSync(file, 'utf8').startsWith('// @ts-check')).toBe(true);
    const fake = fakeFetch(201, { id: 'K-7' });
    await sendBooking(BOOKING);
    expect(fake).toHaveBeenCalledTimes(1);
    const [url, options] = fake.mock.calls[0];
    expect(url).toBe('https://api.kerzeval.example/bookings');
    expect(options.method).toBe('POST');
    expect(options.headers['Content-Type']).toBe('application/json');
    expect(JSON.parse(options.body)).toEqual(BOOKING);
  });

  it('une réponse ok : les données JSON du serveur', async () => {
    fakeFetch(201, { id: 'K-7', ...BOOKING });
    expect(typeof sendBooking).toBe('function');
    await expect(sendBooking(BOOKING)).resolves.toEqual({ id: 'K-7', name: 'Camille Exemple', people: 3 });
  });

  it('une réponse en erreur : une erreur qui donne le statut', async () => {
    fakeFetch(500, { message: 'Server error' });
    expect(typeof sendBooking).toBe('function');
    await expect(sendBooking(BOOKING)).rejects.toThrow('HTTP 500');
  });
});
