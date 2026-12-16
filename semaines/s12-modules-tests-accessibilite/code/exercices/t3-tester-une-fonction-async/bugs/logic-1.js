// Wrong version 1, used by the control tests: do not copy it.
import { loadMuseumOrFail } from './db.js';

// Forgets the error: an unknown identifier gives an empty text.
export async function museumCity(id) {
  try {
    const museum = await loadMuseumOrFail(id);
    return museum.Ville;
  } catch (error) {
    return '';
  }
}
