// My tests for escape-html.js: npx vitest run pas-a-pas-loupe
// describe, it and expect come from Vitest (week 12)
import { describe, it, expect } from 'vitest';
// The function to test, from the module next to this file
import { escapeHtml } from './escape-html.js';

// A group of tests for escapeHtml
describe('escapeHtml', () => {
  // Case 1: the character < is escaped exactly once
  it('echappe < une seule fois', () => {
    // Expected: &lt; (and never &amp;lt;)
    expect(escapeHtml('<')).toBe('&lt;');
  });

  // Case 2: the quotes, which close an attribute
  it('echappe les guillemets', () => {
    // Expected: the example of the specification
    expect(escapeHtml('Tom & "Jerry"')).toBe('Tom &amp; &quot;Jerry&quot;');
  });
});
