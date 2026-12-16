// A small pretend server, already written: do not change this file.
// loadMuseumOrFail(id) promises the museum, or FAILS (Error) for an unknown identifier, after 20 ms.
const MUSEUMS = [
  { Identifiant: 'M0194', Nom_officiel: 'musée de Dinan', Ville: 'Dinan' },
  { Identifiant: 'M0213', Nom_officiel: 'écomusée de la Bintinais', Ville: 'Rennes' },
];

export function loadMuseumOrFail(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const museum = MUSEUMS.find((item) => item.Identifiant === id);
      if (museum === undefined) {
        reject(new Error(`Musée introuvable : ${id}`));
      } else {
        resolve(museum);
      }
    }, 20);
  });
}
