// Pas a pas "Lire un code genere" - a function proposed by an assistant, kept as it was proposed.
// Specification (what the code SHOULD do):
//
// escapeHtml(text)
//   Replaces the special characters of HTML with their entities, so that a text written by a
//   visitor is shown as text, never read as HTML (week 8: XSS):
//   & -> &amp;   < -> &lt;   > -> &gt;   " -> &quot;   ' -> &#39;
//   escapeHtml('Tom & "Jerry"') -> 'Tom &amp; &quot;Jerry&quot;'
//   Each character is escaped exactly once: '<' gives '&lt;', never '&amp;lt;'.

export function escapeHtml(text) {
  return String(text)
    // & first: the & added by the next lines must stay as they are
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    // The double quote, which closes an attribute
    .replace(/"/g, '&quot;')
    // The single quote, which closes an attribute too
    .replace(/'/g, '&#39;');
}
