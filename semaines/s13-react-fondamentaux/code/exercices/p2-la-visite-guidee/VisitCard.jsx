// @ts-check
// Palier 2 - Completer : la carte d'une visite guidee.
// The helpers formatDate and seatsBadge are written. Complete the component VisitCard:
// 1. Document its props in JSDoc: a @typedef VisitCardProps, then @param {VisitCardProps} props.
//    title (string), date (string, "2027-01-16"), seatsLeft (number): required;
//    place (string): optional; children: optional content (type {import('react').ReactNode}).
// 2. VisitCard returns:
//    <article className="carte">
//      <h3>{title}</h3>
//      <p><time dateTime="2027-01-16">16/01/2027</time> - Salle des gisants</p>  <- "Lieu à confirmer" if no place
//      <Badge ... />   <- the props given by seatsBadge(seatsLeft)
//      {children}
//    </article>
// Then: npx vitest run p2-la-visite-guidee.test.jsx
// See the page: npx vite p2-la-visite-guidee
import { Badge } from './Badge.jsx';

/**
 * "2027-01-16" -> "16/01/2027".
 * @param {string} isoDate
 * @returns {string}
 */
function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}

/**
 * The props of the badge that matches the number of free seats.
 * @param {number} seatsLeft
 * @returns {import('./Badge.jsx').BadgeProps}
 */
function seatsBadge(seatsLeft) {
  if (seatsLeft === 0) {
    return { label: 'Complet', tone: 'danger' };
  }
  if (seatsLeft === 1) {
    return { label: 'Plus que 1 place', tone: 'info' };
  }
  return { label: `${seatsLeft} places`, tone: 'success' };
}

// TODO 1: the JSDoc of the props, here.

export function VisitCard({ title }) {
  // TODO 2: the other props, then the rest of the card.
  return (
    <article className="carte">
      <h3>{title}</h3>
    </article>
  );
}
