// @ts-check
// Provided: the badge of the palier 1 (do not change it).

// The colours that exist in style.css
const TONES = ['info', 'success', 'danger'];

/**
 * @typedef {object} BadgeProps
 * @property {string} label - The text of the badge.
 * @property {'info' | 'success' | 'danger'} [tone] - Its colour; 'info' by default.
 */

/**
 * A small coloured label. One object of props, destructured; tone = 'info' if it is missing.
 * @param {BadgeProps} props
 */
export function Badge({ label, tone = 'info' }) {
  // An unknown colour falls back to 'info' (defensive style)
  const safeTone = TONES.includes(tone) ? tone : 'info';
  // The class is computed with a template literal
  return <span className={`badge badge-${safeTone}`}>{label}</span>;
}
