// Palier 2 - Les horaires d'ouverture : a function proposed by an assistant, kept as it was proposed.
// Specification (what the code SHOULD do):
//
// isOpenAt(hours, time)
//   hours: the opening hours of a museum for one day, { open: '10:00', close: '18:00' },
//          or null when the museum is closed that day.
//   time: a time written 'HH:MM', always with two digits each ('09:30', '17:59').
//   Returns true if the museum is open at that time: open <= time < close.
//   At the closing time, the museum is closed: isOpenAt({ open: '10:00', close: '18:00' }, '18:00') -> false.
//   A closed day (hours is null) -> false.
//   time that is not a string of 5 characters with ':' in the middle -> TypeError.
//
// What to do:
// 1. Fill the column "horaires.js" of GRILLE.md, BEFORE running the tests.
// 2. npx vitest run l2-les-horaires.test.js
// 3. Fix the code until the tests pass. Keep the name and the parameters.
// Hint: two strings 'HH:MM' with two digits compare like times ('09:30' < '10:00' is true).

export function isOpenAt(hours, time) {
  return time >= hours.open && time <= hours.close;
}
