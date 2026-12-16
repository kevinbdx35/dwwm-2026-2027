// Module filters.js : choisir des musées

// export : inDepartment peut sortir de ce fichier
export function inDepartment(museums, department) {
  // Les musées dont le département est celui demandé
  return museums.filter((item) => item.Departement === department);
}
