/**
 * Which features are counted (Rinat, 2026-12-25: "just do the ones that makes sense"): a short list
 * of the app's main features, and which taal, rhythm, drone and script are picked. Each is counted
 * once a visit at most, by a name from this list and nothing else (visits.ts sends it): never a
 * song's name or words, what was sung, a score or a setting's own text.
 */
import { TAALS } from '../core/taal/taals';
import { countUse, sendWaiting } from './visits';

export interface Use {
  /** What is pressed, picked or typed in. */
  at: string;
  name: string;
  /** For a choice: the name of each option, by its value. One not here is not counted. */
  options?: Record<string, string>;
}

/** Counted where they happen, as there is more than one way to each (a key, a line's number). */
export const PLAY_EXERCISE = 'Play: an exercise';
export const PLAY_OWN = 'Play: a song of their own';
export const FULL_SCREEN = 'Full screen';

const taals = Object.fromEntries(Object.entries(TAALS).map(([id, t]) => [id, t.name]));

export const USES: readonly Use[] = [
  { at: '#micBtn', name: 'Check my pitch' },
  { at: '#recBtn', name: 'Record me' },
  { at: '#loopChk', name: 'Loop' },
  { at: '#midiBtn', name: 'Connect a MIDI keyboard' },
  { at: '#keysBtn', name: 'Virtual keyboard' },
  { at: '#tabSongs', name: 'View: Music library' },
  { at: '#tabEdit, #nowEdit, [data-edit]', name: 'View: Edit notation' },
  { at: '#tabRewaz', name: 'View: Rewaz' },
  { at: '#tabVoice', name: 'View: Voice' },
  { at: '#tabProgress, [data-progress]', name: 'View: Progress' },
  { at: '#newBtn, [data-new]', name: 'New song' },
  { at: '#boxes input', name: 'Write notation: beat boxes' },
  { at: '#notation', name: 'Write notation: free text' },
  { at: '#rwRoutines :is([data-act="start"], [data-act="startfull"])', name: 'Start a rewaz' },
  { at: '#vLowBtn, #vHighBtn', name: 'Find my range' },
  { at: '#hStart', name: 'Hold a note' },
  { at: '#pReport, [data-report], [data-sreport], [data-dayreport]', name: 'Report' },
  { at: '#pForAI, [data-ai], [data-sai], [data-dayai]', name: 'For AI' },
  { at: '#printBtn2, [data-print]', name: 'Print or save as PDF' },
  { at: '#expBtn, [data-bk], [data-lsel="export"]', name: 'Back up or export' },
  { at: '#impFile', name: 'Import from file' },
  { at: '#taalPick, #taalSel', name: 'Taal', options: taals },
  { at: '#beatSel', name: 'Rhythm', options: { tabla: 'Tabla', dholak: 'Dholak', kit: 'Drums', click: 'Click', off: 'None' } },
  { at: '#droneSel', name: 'Drone', options: { 'tanpura:P': 'Tanpura, Pa', 'tanpura:M': 'Tanpura, Ma', 'tanpura:N': 'Tanpura, Ni', harmonium: 'Harmonium', off: 'None' } },
  { at: '#scriptSeg button', name: 'Script', options: { bn: 'Bengali', lat: 'Sa Re Ga' } },
];

/** Every name that can be sent. */
export const USE_NAMES: ReadonlySet<string> = new Set([
  PLAY_EXERCISE, PLAY_OWN, FULL_SCREEN,
  ...USES.flatMap((u) => (u.options ? Object.values(u.options).map((o) => u.name + ': ' + o) : [u.name])),
]);

/** The name to count for a use of `u`; null for none: an option not in the list, a box unticked. */
export function useName(u: Use, el: { type?: string; checked?: boolean; value?: string; dataset?: Record<string, string | undefined> }): string | null {
  if (el.type === 'checkbox' && !el.checked) return null;
  if (!u.options) return u.name;
  const v = el.dataset?.v ?? el.value ?? '';
  return Object.hasOwn(u.options, v) ? u.name + ': ' + u.options[v] : null;
}

/** The event that says a control was used: a press, typing, or a choice made. */
function usedBy(el: Element): string {
  if (el.matches('button')) return 'click';
  return el.matches('textarea, input:not([type="checkbox"], [type="file"])') ? 'input' : 'change';
}

/** Listen, ahead of the app's own handlers (some draw their buttons again), for the uses above by a
 * person's own hand. */
export function countUses(): void {
  const seen = (e: Event): void => {
    if (!e.isTrusted || !(e.target instanceof Element)) return;
    for (const u of USES) {
      const el = e.target.closest<HTMLInputElement>(u.at);
      if (!el || usedBy(el) !== e.type) continue;
      const name = useName(u, el);
      if (name) countUse(name);
      return;
    }
  };
  for (const type of ['click', 'change', 'input']) document.addEventListener(type, seen, true);
  window.addEventListener('pagehide', sendWaiting);
}
