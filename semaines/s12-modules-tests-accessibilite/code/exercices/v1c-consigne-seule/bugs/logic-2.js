// Wrong version 2, used by the control tests: do not copy it.
export function museumsOfDepartment(museums, department) {
  const found = museums.filter((museum) => museum.Departement === department);
  return found.length === 0 ? undefined : found;
}
