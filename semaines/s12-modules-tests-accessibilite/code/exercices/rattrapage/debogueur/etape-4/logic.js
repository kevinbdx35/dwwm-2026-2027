// Pas à pas - Le débogueur (lundi après-midi) : la logique.
// La page affiche 10 musées de beaux-arts. Il y en a 14 : le musée de Dinan, par exemple, manque.
// Avec le groupe, vous suivez la boucle dans le débogueur pour trouver pourquoi.

// countDomain(museums, domain) renvoie le nombre de musées qui ont ce domaine.
export function countDomain(museums, domain) {
  let count = 0;
  // Le domaine cherché, en minuscules
  const wanted = domain.toLowerCase();
  for (const museum of museums) {
    // debugger : le programme s'arrête ici, F12 ouvert
    debugger;
    // Le texte des domaines, en minuscules aussi
    const text = museum.Domaine_thematique.toLowerCase();
    // Coupé à chaque point-virgule
    const domains = text.split(';');
    // Les deux en minuscules : la casse ne compte plus
    if (domains.includes(wanted)) {
      count = count + 1;
    }
  }
  return count;
}
