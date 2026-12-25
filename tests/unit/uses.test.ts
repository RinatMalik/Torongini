// Which features are counted (src/app/uses.ts), by what names, and how they are sent (visits.ts).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import page from '../../index.html?raw';
import { TAALS } from '../../src/core/taal/taals';
import { useName, USE_NAMES, USES, type Use } from '../../src/app/uses';

const sources = Object.values(import.meta.glob('../../src/app/*.ts', { query: '?raw', import: 'default', eager: true }) as Record<string, string>).join('\n');
const use = (name: string): Use => USES.find((u) => u.name === name)!;

describe('the list', () => {
  it('is short, and names only controls the app has', () => {
    expect(USES.length).toBeLessThanOrEqual(30);
    for (const u of USES) {
      for (const [, id] of u.at.matchAll(/#([A-Za-z0-9]+)/g)) expect(page, u.name).toContain('id="' + id + '"');
      for (const [, attr, , v] of u.at.matchAll(/\[(data-[a-z]+)(="([a-z]+)")?\]/g)) {
        expect(page + sources, u.name).toMatch(new RegExp(attr + '="' + (v && attr !== 'data-lsel' ? v + '"' : '')));
      }
    }
  });

  it('names every option of the menus it counts, and every taal', () => {
    for (const id of ['beatSel', 'droneSel']) {
      const options = page.match(new RegExp('<select[^>]*id="' + id + '"[^>]*>(.*?)</select>', 's'))![1]!;
      const values = [...options.matchAll(/value="([^"]*)"/g)].map((m) => m[1]!).sort();
      expect(Object.keys(USES.find((u) => u.at === '#' + id)!.options!).sort()).toEqual(values);
    }
    expect(Object.keys(use('Taal').options!)).toEqual(Object.keys(TAALS));
  });

  it('has names GoatCounter takes as an action: none begins with a slash', () => {
    for (const n of USE_NAMES) expect(n).toMatch(/^[A-Z][A-Za-z0-9 :,()-]*$/);
  });
});

describe('a use’s name', () => {
  it('is the feature’s, or the option picked', () => {
    expect(useName(use('Check my pitch'), {})).toBe('Check my pitch');
    expect(useName(use('Taal'), { value: 'keherwa' })).toBe('Taal: Keherwa');
    expect(useName(use('Script'), { dataset: { v: 'bn' }, value: '' })).toBe('Script: Bengali');
    expect(useName(use('Loop'), { type: 'checkbox', checked: true })).toBe('Loop');
    expect(useName(use('Loop'), { type: 'checkbox', checked: false })).toBeNull();
  });

  it('is never what the singer wrote, nor an option it does not know', () => {
    const mine = 'আনন্দধারা বহিছে ভুবনে';
    for (const u of USES) {
      const n = useName(u, { value: mine, dataset: { v: mine } });
      if (n !== null) expect(USE_NAMES.has(n)).toBe(true);
      if (u.options) expect(n).toBeNull();
    }
    expect(useName(use('Taal'), { value: 'constructor' })).toBeNull();
  });
});

describe('sending', () => {
  const sent: string[] = [];
  const names = () => sent.map((u) => new URL(u).searchParams.get('p'));
  let visits: typeof import('../../src/app/visits');
  beforeEach(async () => {
    sent.length = 0;
    vi.useFakeTimers();
    vi.resetModules();
    const win = {};
    vi.stubGlobal('window', Object.assign(win, { top: win }));
    vi.stubGlobal('screen', { width: 390 });
    vi.stubGlobal('location', { hostname: 'torongini.com' });
    vi.stubGlobal('navigator', { webdriver: false, sendBeacon: (u: string) => sent.push(u) > 0 });
    vi.stubGlobal('localStorage', { getItem: () => null });
    visits = await import('../../src/app/visits');
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('says the feature’s name, marked as an action', () => {
    visits.countUse('Taal: Keherwa');
    vi.runAllTimers();
    const q = Object.fromEntries(new URL(sent[0]!).searchParams);
    expect(q).toEqual({ p: 'Taal: Keherwa', t: 'Used in the app', e: 'true', s: '390', rnd: expect.any(String) });
  });

  it('counts each feature once a visit', () => {
    for (let i = 0; i < 5; i++) visits.countUse('Loop');
    vi.runAllTimers();
    visits.countUse('Loop');
    vi.runAllTimers();
    expect(names()).toEqual(['Loop']);
  });

  it('sends no more than GoatCounter takes, four a second, and the rest as the page closes', () => {
    const all = ['A', 'B', 'C', 'D', 'E', 'F'];
    for (const n of all) visits.countUse(n);
    expect(sent).toHaveLength(0); // never while the press is being handled
    vi.advanceTimersByTime(1000);
    expect(sent.length).toBeGreaterThan(0);
    expect(sent.length).toBeLessThanOrEqual(4);
    visits.sendWaiting();
    vi.runAllTimers();
    expect(names()).toEqual(all);
  });

  it('sends nothing from a browser told not to count', () => {
    vi.stubGlobal('localStorage', { getItem: (k: string) => (k === visits.UNCOUNTED_KEY ? '1' : null) });
    visits.countUse('Loop');
    vi.runAllTimers();
    expect(sent).toEqual([]);
  });
});
