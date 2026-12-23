// Palier 1 - La pagination : a function proposed by an assistant, kept as it was proposed.
// It looks right, it runs, and it is wrong. Specification (what the code SHOULD do):
//
// paginate(items, page, pageSize)
//   Shows a long list of museums page by page. Pages are numbered from 1.
//   Returns { items, page, totalPages }:
//   - items: the elements of that page (page 1 = the first pageSize elements);
//   - totalPages: the number of pages, at least 1 (an empty list has one empty page).
//   page must be an integer between 1 and totalPages: otherwise, RangeError.
//
// Example: 5 museums, 2 per page -> 3 pages; page 3 holds the 5th museum only.
//
// What to do: replace this function by the one of the course page (palier 1), with its comments.
// Then: npx vitest run l1-la-pagination.test.js

export function paginate(items, page, pageSize) {
  const totalPages = Math.floor(items.length / pageSize);
  const start = page * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    page,
    totalPages,
  };
}
