// TP « Code généré sous la loupe » — durations, for a cooking or sports app.
// Ask Copilot Chat to write these two functions from the specification below (copy only the specification).
// Palier 2a: retype its proposal yourself, line by line, then check it with the review grid (pas-a-pas-loupe/GRILLE.md)
// and the tests: npx vitest run duree
//
// parseDuration(text)
//   Reads a duration written by a person and returns it in minutes (an integer):
//   "2h" → 120, "45min" → 45, "1h30" → 90, "1h05" → 65.
//   Upper and lower case are accepted ("1H30"), spaces around the text are ignored (" 2h ").
//   The minutes after "h" go from 00 to 59, always with two digits: "1h75" and "1h5" are invalid.
//   "0h", "0min" and "" are invalid (a duration is at least 1 minute).
//   Invalid text: throw a RangeError. Not a string: throw a TypeError.
//
// formatDuration(minutes)
//   The opposite: 120 → "2h", 45 → "45min", 90 → "1h30", 65 → "1h05".
//   minutes must be a positive integer: otherwise, throw a RangeError.

export function parseDuration(text) {
  // TODO: replace the line below with your code.
  return `À faire (${text})`;
}

export function formatDuration(minutes) {
  // TODO: replace the line below with your code.
  return `À faire (${minutes})`;
}
