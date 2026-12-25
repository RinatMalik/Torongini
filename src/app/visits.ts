/**
 * Counting visits (Rinat, 2026-12-25; docs/DATA.md → Counting visits): one message to GoatCounter as the
 * app opens at torongini.com, and one the first time in a visit each main feature is used (the
 * list is uses.ts). The first says that the page was opened, the page that led here and the screen's
 * width; the others, the feature's name. GoatCounter reads the browser, the system and the country
 * from the request, and says it keeps no address and sets no cookie. No song, and nothing sung, is in them.
 *
 * The app sends it itself (GoatCounter documents its /count address for that), rather than load
 * GoatCounter's script: a script from elsewhere could read everything the page keeps.
 */
export const COUNT_AT = 'https://torongini.goatcounter.com/count';
/** The one place visits are counted: not a dev server, a test, or a copy of the app elsewhere. */
export const COUNTED_HOST = 'torongini.com';
/** Set in a browser whose visits are not to be counted, such as Rinat's own. */
export const UNCOUNTED_KEY = 'torongini.uncounted.v1';
/** At the end of the address, turns counting off in this browser, or on again. It is GoatCounter's own
 * name for it, so that the link in its settings works here too. */
export const TOGGLE_HASH = '#toggle-goatcounter';

/** The message's address. The title is always the app's name, never the page's own: while a song is
 * printed, the page's title is the song's. */
export function visitUrl(referrer: string, screenWidth: number, rnd: string): string {
  const q = new URLSearchParams({ p: '/', t: 'Torongini', s: String(screenWidth), rnd });
  if (referrer) q.set('r', referrer);
  return COUNT_AT + '?' + q.toString();
}

/** The address of a message that a feature was used. */
export function useUrl(name: string, screenWidth: number, rnd: string): string {
  return COUNT_AT + '?' + new URLSearchParams({ p: name, t: 'Used in the app', e: 'true', s: String(screenWidth), rnd }).toString();
}

/** Whether a visit counts: a person's, at the app's own address, in a page of its own, and not in a
 * browser told not to. */
export const isCounted = (v: { host: string; robot: boolean; framed: boolean; uncounted: boolean }): boolean =>
  v.host === COUNTED_HOST && !v.robot && !v.framed && !v.uncounted;

function uncounted(): boolean {
  try {
    return localStorage.getItem(UNCOUNTED_KEY) !== null;
  } catch {
    return false;
  }
}

/** Turn counting off in this browser, or on again, and say so. */
function toggle(): void {
  try {
    if (uncounted()) localStorage.removeItem(UNCOUNTED_KEY);
    else localStorage.setItem(UNCOUNTED_KEY, '1');
  } catch {
    // The browser keeps nothing: the words below say how it stands.
  }
  history.replaceState(null, '', location.pathname + location.search);
  alert(uncounted() ? 'Visits from this browser are no longer counted.' : 'Visits from this browser are counted.');
}

/** Whether this page's visit counts. */
const here = (): boolean => isCounted({ host: location.hostname, robot: navigator.webdriver, framed: window.top !== window, uncounted: uncounted() });
const rnd = (): string => Math.random().toString(36).slice(2, 7);
/** Send a message; whatever goes wrong, a blocker included, the app goes on as if nothing had. */
function send(url: string): void {
  try {
    navigator.sendBeacon(url);
  } catch {
    // Not counted.
  }
}

/** GoatCounter takes four messages a second from one visitor: they go one at a time, this far
 * apart (ms), and never while the press that caused one is being handled. */
export const USE_GAP = 400;
const counted = new Set<string>();
const waiting: string[] = [];
let timer: ReturnType<typeof setTimeout> | undefined;

function sendNext(): void {
  const name = waiting.shift();
  timer = name === undefined ? undefined : setTimeout(sendNext, USE_GAP);
  if (name !== undefined) send(useUrl(name, screen.width, rnd()));
}

/** Count a feature's use, the first time in this visit. `name` is one of uses.ts's. */
export function countUse(name: string): void {
  if (counted.has(name) || !here()) return;
  counted.add(name);
  waiting.push(name);
  timer ??= setTimeout(sendNext, USE_GAP);
}

/** The page is closing: what still waits goes now. */
export function sendWaiting(): void {
  clearTimeout(timer);
  timer = undefined;
  for (const name of waiting.splice(0)) send(useUrl(name, screen.width, rnd()));
}

/** Count this visit, once the page is looked at (a tab opened behind others may never be). */
export function countVisit(): void {
  if (location.hash === TOGGLE_HASH) toggle();
  if (!here()) return;
  const visit = (): void => {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', visit);
    send(visitUrl(document.referrer, screen.width, rnd()));
  };
  document.addEventListener('visibilitychange', visit);
  visit();
}
