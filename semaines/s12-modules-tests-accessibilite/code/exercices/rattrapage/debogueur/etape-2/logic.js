// Pas à pas - Le débogueur (lundi après-midi) : la logique.
// La page affiche 10 musées de beaux-arts. Il y en a 14 : le musée de Dinan, par exemple, manque.
// Avec le groupe, vous suivez la boucle dans le débogueur pour trouver pourquoi.

// countDomain(museums, domain) renvoie le nombre de musées qui ont ce domaine.
export function countDomain(museums, domain) {
  let count = 0;
  for (const museum of museums) {
    const domains = museum.Domaine_thematique.split(';');
    if (domains.includes(domain)) {
      count = count + 1;
    }
  }
  return count;
}
