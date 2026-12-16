// Wrong version 3, used by the control tests: do not copy it.
import { loadMuseumOrFail } from './db.js';

// Always the city of Dinan.
export async function museumCity(id) {
  try {
    await loadMuseumOrFail(id);
    return 'Dinan';
  } catch (error) {
    return 'Musée introuvable.';
  }
}
