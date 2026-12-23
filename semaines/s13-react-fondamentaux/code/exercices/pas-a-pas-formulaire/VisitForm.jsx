// @ts-check

/**
 * Le formulaire de réservation de la visite guidée.
 * Complété pendant le pas à pas (jeudi matin).
 */
export function VisitForm() {
  return (
    <form className="carte">
      <label htmlFor="name">Votre nom</label>
      <input id="name" />
      <button type="submit">Réserver</button>
    </form>
  );
}
