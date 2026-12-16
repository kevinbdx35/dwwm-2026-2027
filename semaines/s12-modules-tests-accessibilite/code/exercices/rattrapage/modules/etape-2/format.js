// Module format.js : les textes affichés par la page

// Sans export : capitalize reste privée, dans ce fichier
function capitalize(text) {
  // La première lettre en majuscule, puis le reste
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// export : museumLabel peut sortir de ce fichier
export function museumLabel(museum) {
  // Le nom, avec sa majuscule, puis la ville
  return `${capitalize(museum.Nom_officiel)} - ${museum.Ville}`;
}
