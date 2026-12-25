/**
 * Full screen while practising (Rinat, 2026-10-31: "an option to go full screen when a song is
 * playing or a rewaz is ongoing"). A button beside the song's title, and one in the rewaz bar,
 * turns it on whether or not anything plays. The page is then five panels (Rinat, 2026-11-01):
 * at the top the title, where it has got to and the time left (the rewaz's bar with it in a
 * rewaz); the Practice view's lines in the middle, as many and with the line being sung in the
 * same place as Practice shows them, the score panel to their left (fullscore.ts) and loudness
 * by note to their right (lines.ts moves it there); and at the foot the deck's own Play, Stop,
 * Restart, Check my pitch and Record me, moved there while full screen is on. Where the browser
 * can (not on an iPhone), it goes truly full screen too, and leaving that (Esc, the back
 * gesture) leaves this. F turns it on and off on Practice; Esc leaves it.
 */

import { FULL_SCREEN } from './uses';
import { countUse } from './visits';

export interface FullHost {
  /** Full screen came on or went: the lines laid out again, the screen kept awake or let sleep. */
  changed(on: boolean): void;
  /** The Practice view is showing (F does nothing elsewhere). */
  practice(): boolean;
}

export interface Full {
  readonly on: boolean;
  set(on: boolean): void;
}

/** Where playing has got to, for the top bar: the line being sung of the song's lines and, when
 * the lines loop, the round ("Round 2 of 3", "Round 1 of 1" for one round, or "Round 2" with no end). */
export function whereText(line: number, lines: number, round: { pass: number; rounds: number } | null): string {
  let t = lines ? 'Line ' + (line + 1) + ' of ' + lines : '';
  if (round) t += (t ? ' · ' : '') + 'Round ' + (round.pass + 1) + (round.rounds >= 1 ? ' of ' + round.rounds : '');
  return t;
}

/** How much larger full screen is drawn on a big screen (Rinat, 2026-11-01: on a 49-inch 4K TV
 * "the main panel takes up all the space and the panels on the sides and top and bottom are
 * relatively a lot thinner"): as a 1440 × 900 screen's, scaled up to fill this one, so every
 * panel keeps its share; never smaller, at most 3 times. */
export function fullZoom(w: number, h: number): number {
  return Math.round(Math.min(3, Math.max(1, Math.min(w / 1440, h / 900))) * 100) / 100;
}

export function initFull(host: FullHost): Full {
  const $ = <T extends HTMLElement>(s: string) => document.querySelector(s) as T;
  const root = document.documentElement;
  const view = $('.pview');
  const btn = $('#fullBtn');
  const bar = $('#fullCtl');
  /** The deck's controls moved into the bar, and where each goes back to. */
  const moved = [$('.dsong .transport'), $('#micBtn'), $('#recBtn')].map((el) => ({ el, mark: document.createComment('') }));
  let on = false;
  /** The browser itself went full screen for this. */
  let real = false;

  function set(want: boolean): void {
    if (want === on) return;
    on = want;
    if (on) {
      countUse(FULL_SCREEN);
      for (const m of moved) {
        m.el.before(m.mark);
        bar.append(m.el);
      }
      root.setAttribute('data-full', '');
      const go = root.requestFullscreen as ((o?: FullscreenOptions) => Promise<void>) | undefined;
      if (go && !document.fullscreenElement) {
        go.call(root, { navigationUI: 'hide' }).then(
          () => {
            // Left again before the browser had gone full screen.
            if (on) real = true;
            else void document.exitFullscreen().catch(() => {});
          },
          () => (real = false),
        );
      }
    } else {
      for (const m of moved) m.mark.replaceWith(m.el);
      root.removeAttribute('data-full');
      if (real && document.fullscreenElement) void document.exitFullscreen().catch(() => {});
      real = false;
    }
    bar.hidden = !on;
    scale();
    btn.title = on ? 'Leave full screen (Esc)' : 'Full screen: only the lines and the controls (F)';
    // The rewaz bar's button hides once it is on: the focus goes to the one that leaves it.
    if (on && document.activeElement?.id === 'rwFull') btn.focus();
    host.changed(on);
  }

  /** Full screen drawn larger on a big screen (the lines lay themselves out again as it changes). */
  function scale(): void {
    const z = on ? fullZoom(innerWidth, innerHeight) : 1;
    const want = z > 1 ? String(z) : '';
    if (view.style.zoom !== want) view.style.zoom = want;
  }
  window.addEventListener('resize', scale);

  btn.addEventListener('click', () => set(!on));
  $('#rwFull').addEventListener('click', () => set(!on));
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && real) {
      real = false;
      set(false);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    const t = e.target as Element | null;
    if (t && t.closest && t.closest('input,textarea,select,[contenteditable="true"]')) return;
    if (e.key === 'Escape' && on) {
      e.preventDefault();
      set(false);
    } else if ((e.key === 'f' || e.key === 'F') && !e.repeat && (on || host.practice())) {
      e.preventDefault();
      set(!on);
    }
  });

  return {
    get on() {
      return on;
    },
    set,
  };
}
