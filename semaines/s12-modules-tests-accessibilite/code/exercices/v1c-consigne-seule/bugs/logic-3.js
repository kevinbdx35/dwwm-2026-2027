// Wrong version 3, used by the control tests: do not copy it.
// The result is right, but the other museums are removed from the array received.
export function museumsOfDepartment(museums, department) {
  for (let i = museums.length - 1; i >= 0; i -= 1) {
    if (museums[i].Departement !== department) {
      museums.splice(i, 1);
    }
  }
  return [...museums];
}
