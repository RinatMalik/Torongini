// Counting visits (src/app/visits.ts): what the one message says, and when it is sent.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { COUNT_AT, countVisit, isCounted, TOGGLE_HASH, UNCOUNTED_KEY, visitUrl } from '../../src/app/visits';

/** Stands in for the page: what it was sent, and a way to show it. */
function page(o: { host?: string; hash?: string; referrer?: string; visible?: boolean; robot?: boolean; title?: string; kept?: Record<string, string> } = {}) {
  const sent: string[] = [];
  const said: string[] = [];
  const kept = new Map(Object.entries(o.kept ?? {}));
  const listeners = new Set<() => void>();
  const doc = {
    title: o.title ?? 'Torongini', referrer: o.referrer ?? '', visibilityState: o.visible === false ? 'hidden' : 'visible',
    addEventListener: (_: string, f: () => void) => listeners.add(f), removeEventListener: (_: string, f: () => void) => listeners.delete(f),
  };
  const win = {};
  vi.stubGlobal('window', Object.assign(win, { top: win }));
  vi.stubGlobal('document', doc);
  vi.stubGlobal('screen', { width: 390 });
  vi.stubGlobal('location', { hostname: o.host ?? 'torongini.com', hash: o.hash ?? '', pathname: '/', search: '' });
  vi.stubGlobal('history', { replaceState: () => {} });
  vi.stubGlobal('navigator', { webdriver: o.robot ?? false, sendBeacon: (u: string) => sent.push(u) > 0 });
  vi.stubGlobal('localStorage', { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => kept.set(k, v), removeItem: (k: string) => kept.delete(k) });
  vi.stubGlobal('alert', (t: string) => said.push(t));
  const show = (state: 'visible' | 'hidden') => {
    doc.visibilityState = state;
    for (const f of [...listeners]) f();
  };
  return { sent, said, kept, show };
}
afterEach(() => vi.unstubAllGlobals());

describe('the message', () => {
  it('says the page, the app’s name, the screen’s width and where the visit came from, and nothing else', () => {
    const u = new URL(visitUrl('https://www.facebook.com/', 390, 'abc12'));
    expect(u.origin + u.pathname).toBe(COUNT_AT);
    expect(Object.fromEntries(u.searchParams)).toEqual({ p: '/', t: 'Torongini', s: '390', rnd: 'abc12', r: 'https://www.facebook.com/' });
    expect(new URL(visitUrl('', 390, 'x')).searchParams.has('r')).toBe(false);
  });

  it('never carries a song’s name, which is the page’s title while a song is printed', () => {
    const p = page({ title: 'আনন্দধারা বহিছে ভুবনে · Torongini' });
    countVisit();
    expect(p.sent).toHaveLength(1);
    expect(decodeURIComponent(p.sent[0]!)).not.toContain('আনন্দধারা');
  });
});

describe('a visit', () => {
  it('counts at torongini.com, for a person, in a page of its own', () => {
    const v = { host: 'torongini.com', robot: false, framed: false, uncounted: false };
    expect(isCounted(v)).toBe(true);
    for (const host of ['localhost', '127.0.0.1', 'rinatmalik.github.io', 'torongini.com.example.org']) expect(isCounted({ ...v, host })).toBe(false);
    for (const no of ['robot', 'framed', 'uncounted'] as const) expect(isCounted({ ...v, [no]: true })).toBe(false);
  });

  it('is counted once, however often the page is hidden and shown', () => {
    const p = page();
    countVisit();
    p.show('hidden');
    p.show('visible');
    expect(p.sent).toHaveLength(1);
  });

  it('waits, in a tab opened behind others, until it is looked at', () => {
    const p = page({ visible: false });
    countVisit();
    expect(p.sent).toHaveLength(0);
    p.show('visible');
    p.show('visible');
    expect(p.sent).toHaveLength(1);
  });

  it('is not counted on a dev server, or for a browser driven by a test', () => {
    for (const o of [{ host: 'localhost' }, { robot: true }]) {
      const p = page(o);
      countVisit();
      expect(p.sent).toEqual([]);
    }
  });

  it('does not stop the app when the browser will not send it', () => {
    page();
    vi.stubGlobal('navigator', { webdriver: false });
    expect(() => countVisit()).not.toThrow();
  });
});

describe('a browser’s own switch', () => {
  it('stops counting this browser’s visits, says so, and starts again the next time', () => {
    const off = page({ hash: TOGGLE_HASH });
    countVisit();
    expect(off.sent).toEqual([]);
    expect(off.kept.has(UNCOUNTED_KEY)).toBe(true);
    expect(off.said).toEqual(['Visits from this browser are no longer counted.']);
    const later = page({ kept: Object.fromEntries(off.kept) });
    countVisit();
    expect(later.sent).toEqual([]);
    const on = page({ hash: TOGGLE_HASH, kept: Object.fromEntries(off.kept) });
    countVisit();
    expect(on.kept.has(UNCOUNTED_KEY)).toBe(false);
    expect(on.said).toEqual(['Visits from this browser are counted.']);
    expect(on.sent).toHaveLength(1);
  });
});
