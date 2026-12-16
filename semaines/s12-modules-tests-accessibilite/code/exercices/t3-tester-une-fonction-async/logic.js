// Palier 3 — Tester une fonction async : la fonction à tester. Déjà écrite : ne la changez pas.
// museumCity(id) attend le musée (db.js) et renvoie sa ville ; pour un identifiant inconnu,
// la promesse est rompue : elle renvoie alors le texte 'Musée introuvable.'.
//
// Votre travail : ville.spec.js, avec au moins 3 tests (un musée connu, un autre, un inconnu).
// Une fonction async renvoie une promesse : cherchez dans la documentation de Vitest comment
// écrire un test qui attend (async et await dans le test).
// Puis : npx vitest run t3-tester-une-fonction-async.defi.test.js
import { loadMuseumOrFail } from './db.js';

export async function museumCity(id) {
  try {
    const museum = await loadMuseumOrFail(id);
    return museum.Ville;
  } catch (error) {
    return 'Musée introuvable.';
  }
}
