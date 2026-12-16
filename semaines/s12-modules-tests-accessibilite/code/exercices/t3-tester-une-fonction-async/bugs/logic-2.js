// Wrong version 2, used by the control tests: do not copy it.
import { loadMuseumOrFail } from './db.js';

// Gives the name, not the city.
export async function museumCity(id) {
  try {
    const museum = await loadMuseumOrFail(id);
    return museum.Nom_officiel;
  } catch (error) {
    return 'Musée introuvable.';
  }
}
