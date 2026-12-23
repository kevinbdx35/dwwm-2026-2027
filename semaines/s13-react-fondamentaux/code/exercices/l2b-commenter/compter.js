// Palier 2 - Commenter : a function proposed by an assistant. This time, it works.
// Specification: countByDepartment(museums) returns an object: for each department, its number of museums.
// Example: { 'Finistère': 13, 'Morbihan': 10, ... }
//
// What to do (the tests count your comments and check their place; the trainer reads them):
// 1. Above EACH line of the function, write a comment in French: what the line does.
//    (Above the line, never at the end of it; nothing on a closing brace.)
// 2. Fill the column "compter.js" of GRILLE.md.
// 3. Optional: explain the function to your neighbour, without looking at your comments.
// Then: npx vitest run l2b-commenter.test.js (the function still works, and it has a comment above each line).

export function countByDepartment(museums) {
  const counts = {};
  for (const museum of museums) {
    const department = museum.Departement;
    counts[department] = (counts[department] ?? 0) + 1;
  }
  return counts;
}
