// Tests for remediation/OnlineBadge.jsx — run them with: npx vitest run remediation-4
import { describe, it, expect, vi, afterEach } from 'vitest';
import path from 'node:path';
import { render, screen, act } from '@testing-library/react';

const dir = process.env.EXERCISES_DIR ?? import.meta.dirname;
const file = path.resolve(dir, 'remediation', 'OnlineBadge.jsx');
const { OnlineBadge } = await import(/* @vite-ignore */ file);

const offlineText = 'Hors ligne : les données affichées peuvent être anciennes.';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('OnlineBadge', () => {
  it('part de navigator.onLine', () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    render(<OnlineBadge />);
    expect(screen.getByRole('status').textContent).toBe(offlineText);
  });

  it('suit les événements online et offline', () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(true);
    render(<OnlineBadge />);
    expect(screen.getByRole('status').textContent).toBe('En ligne');
    act(() => {
      window.dispatchEvent(new Event('offline'));
    });
    expect(screen.getByRole('status').textContent).toBe(offlineText);
    act(() => {
      window.dispatchEvent(new Event('online'));
    });
    expect(screen.getByRole('status').textContent).toBe('En ligne');
  });

  it('retire ses deux écouteurs quand il disparaît', () => {
    const added = vi.spyOn(window, 'addEventListener');
    const removed = vi.spyOn(window, 'removeEventListener');
    const { unmount } = render(<OnlineBadge />);
    const mine = (calls) => calls.filter(([type]) => type === 'online' || type === 'offline');
    expect(mine(added.mock.calls)).toHaveLength(2);
    unmount();
    const removedCalls = mine(removed.mock.calls);
    expect(removedCalls).toHaveLength(2);
    for (const [type, handler] of removedCalls) {
      expect(mine(added.mock.calls)).toContainEqual([type, handler]);
    }
  });

});
