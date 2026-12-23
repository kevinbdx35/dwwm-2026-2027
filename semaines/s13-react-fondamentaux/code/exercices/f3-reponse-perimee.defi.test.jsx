// Tests for f3-reponse-perimee/ (palier 3) — run them with: npx vitest run f3-reponse-perimee.defi.test.jsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, act } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'f3-reponse-perimee', 'SpotWeather.jsx');
const { SpotWeather } = await import(/* @vite-ignore */ file);

// A fake API whose answers the test sends when it decides: answer('torche', {...}).
function controlledApi() {
  const pending = new Map();
  const fetchWeather = vi.fn(
    (spotId) => new Promise((resolve, reject) => pending.set(spotId, { resolve, reject })),
  );
  const answer = async (spotId, weather) => {
    await act(async () => pending.get(spotId)?.resolve(weather));
  };
  const fail = async (spotId) => {
    await act(async () => pending.get(spotId)?.reject(new Error('502')));
  };
  return { fetchWeather, answer, fail };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('SpotWeather', () => {
  it('test 1 — le chargement, puis la météo du spot', async () => {
    const api = controlledApi();
    render(<SpotWeather spotId="torche" fetchWeather={api.fetchWeather} />);
    expect(screen.getByRole('status').textContent).toBe('Chargement de la météo...');
    expect(api.fetchWeather).toHaveBeenCalledWith('torche');
    await api.answer('torche', { windKnots: 12, swellMeters: 1.5 });
    expect(screen.getByText('Vent : 12 noeuds - Houle : 1,5 m')).toBeTruthy();
  });

  it('test 2 — un autre spot : de nouveau « Chargement », puis sa météo', async () => {
    const api = controlledApi();
    const { rerender } = render(<SpotWeather spotId="torche" fetchWeather={api.fetchWeather} />);
    await api.answer('torche', { windKnots: 12, swellMeters: 1.5 });
    rerender(<SpotWeather spotId="guidel" fetchWeather={api.fetchWeather} />);
    expect(screen.getByRole('status').textContent).toBe('Chargement de la météo...');
    await api.answer('guidel', { windKnots: 8, swellMeters: 0.8 });
    expect(screen.getByText('Vent : 8 noeuds - Houle : 0,8 m')).toBeTruthy();
  });

  it('test 3 — la réponse périmée, arrivée en dernier, est ignorée', async () => {
    const api = controlledApi();
    const { rerender } = render(<SpotWeather spotId="torche" fetchWeather={api.fetchWeather} />);
    rerender(<SpotWeather spotId="guidel" fetchWeather={api.fetchWeather} />);
    await api.answer('guidel', { windKnots: 8, swellMeters: 0.8 });
    await api.answer('torche', { windKnots: 25, swellMeters: 3 });
    expect(screen.getByText('Vent : 8 noeuds - Houle : 0,8 m')).toBeTruthy();
    expect(screen.queryByText(/25 noeuds/)).toBeNull();
  });

  it('test 4 — une erreur : un message, et le détail dans la console', async () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const api = controlledApi();
    render(<SpotWeather spotId="torche" fetchWeather={api.fetchWeather} />);
    await api.fail('torche');
    expect(screen.getByRole('alert').textContent).toBe('Météo indisponible.');
    expect(errors).toHaveBeenCalled();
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
