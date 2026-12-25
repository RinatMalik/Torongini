/**
 * The Practice view's lines (Rinat, 2026-10-15): the song as a vertical carousel, about seven
 * lines in view with the line being sung third, sliding on a line as each one plays. Beat by
 * beat, each line shows its words big with the notes small above them (a line without words
 * shows its notes big), and under them a pitch strip: a bar for each note at its height and,
 * while "Check my pitch" listens, the voice drawn over it. The line being sung is large, with a
 * tall strip, the beat sounding lit and a playhead moving through it; the line after it has
 * words and notes as big, to read ahead (Rinat, 2026-10-19), but keeps its small strip; the
 * lines around them are small; which place it takes, and how many lines show, are Practice
 * settings. Each line's
 * number box plays from that line; once sung it is tinted red, amber or green by the line's
 * score. Beside the line being sung, a taal figure draws each vibhag as a shape with a corner
 * for each beat (a square for four beats, a triangle for three, a lens for two), the edges
 * drawn on through each beat so a shape closes as its last beat ends, the corner of the beat
 * sounding lit. While "Check my pitch" is on, a loudness gauge at the end of the line being sung
 * shows how near the voice's loudest moments come to the most the microphone can carry (Rinat,
 * 2026-11-04, against a fixed level from 2026-11-05; a pitch gauge from 2026-10-19, loudness by
 * note in between), its column tinted red when too loud and blue when too soft. Any line tapped opens to the size of the line being sung, to look back at how it was sung, each beat's cents under its strip
 * (Rinat, 2026-10-19). The HTML builders are pure and tested in Node; initLines wires them to
 * the page.
 */
import { asTaals, placeIn, type Taals } from '../core/notation/taalmap';
import type { NotesLine, ParsedSong } from '../core/notation/types';
import { GAUGE_REACH, gaugeY, loudTint, ZONE_EDGES, ZONE_WORD, type LoudZone } from '../core/pitch/loudness';
import { eventsByBeat, foldOctave } from '../core/pitch/track';
import type { TaalInfo } from '../core/taal/taals';
import { beatNoteHTML, esc, type Script } from './view';

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

// ── Layout ───────────────────────────────────────────────────────────────────

/** How many beats go across: the song's longest line, halved until each beat has at least
 * `minCol` pixels (so a 16-beat Teentaal line goes over two rows of 8 on a phone). */
export function columnsFor(maxBeats: number, width: number, minCol: number): number {
  let c = Math.max(1, maxBeats);
  while (c > 1 && width / c < minCol) c = Math.ceil(c / 2);
  return c;
}

/** A line's strip spans at least this, cents: a line of one or two notes is not drawn so close
 * that every waver of the voice fills it. */
export const MIN_SPAN = 600;

/** A line's pitch strip, in cents from Sa (Rinat, 2026-10-28: "make it so that the grid is more
 * zoomed in ... for each line, the grid covers a little more than the highest and lowest note in
 * that line and it changes with each line"): its grid runs from the lowest note sounding in the
 * line to the highest, with a semitone's room beyond each for a voice above or below them, and
 * spans MIN_SPAN at least, widened evenly by semitones. (From 2026-10-19 the song had one grid,
 * a note at the same height on every line, but a song over two octaves left a semitone a few
 * pixels high, too little to see the voice's ups and downs; before that each line had its own,
 * two semitones beyond its notes.) No notes: Sa to Pa. `byBeat`: eventsByBeat(P). */
export function lineRange(P: ParsedSong, L: NotesLine, byBeat: readonly (readonly number[])[]): { lo: number; hi: number } {
  let min = Infinity;
  let max = -Infinity;
  for (const b of L.beats) {
    for (const i of byBeat[b.g] || []) {
      const e = P.events[i]!;
      const c = 100 * (e.semi + 12 * e.oct);
      min = Math.min(min, c);
      max = Math.max(max, c);
    }
  }
  if (!Number.isFinite(min)) {
    min = 0;
    max = 700;
  }
  const short = Math.max(0, MIN_SPAN - (max - min + 200)) / 100;
  return { lo: min - 100 - 100 * Math.floor(short / 2), hi: max + 100 + 100 * Math.ceil(short / 2) };
}

/** Where a pitch is drawn in a strip (SVG units: 0 at the top, 100 at the bottom). */
export const stripY = (cents: number, r: { lo: number; hi: number }): number => clamp(100 - ((cents - r.lo) / (r.hi - r.lo)) * 100, 2, 98);

/** The notes named up the side of the strip of the line being sung in full screen (Rinat,
 * 2026-10-31): each pitch sounding in the line once, low to high. Where two would be nearer
 * than `gap` cents, so their names overlap, Sa is kept first, then the notes sounding most. */
export function axisNotes(P: ParsedSong, L: NotesLine, byBeat: readonly (readonly number[])[], gap: number): { semi: number; oct: number; cents: number }[] {
  const seen = new Map<number, { semi: number; oct: number; cents: number; n: number }>();
  for (const b of L.beats) {
    for (const i of byBeat[b.g] || []) {
      const e = P.events[i]!;
      const cents = 100 * (e.semi + 12 * e.oct);
      const had = seen.get(cents);
      if (had) had.n++;
      else seen.set(cents, { semi: e.semi, oct: e.oct, cents, n: 1 });
    }
  }
  const kept: { semi: number; oct: number; cents: number }[] = [];
  const order = [...seen.values()].sort((a, b) => Number(b.semi === 0) - Number(a.semi === 0) || b.n - a.n || a.cents - b.cents);
  for (const x of order) if (kept.every((k) => Math.abs(k.cents - x.cents) >= gap)) kept.push({ semi: x.semi, oct: x.oct, cents: x.cents });
  return kept.sort((a, b) => a.cents - b.cents);
}

const kindOf = (m: string | undefined) => (m == null ? '' : m === 'X' ? 'v-sam' : m === '0' ? 'v-khali' : 'v-tali');

/** Whether a notes line has words under it. */
const hasWords = (L: NotesLine) => L.beats.some((b) => (b.lyrics || []).some((t) => t.trim()));

/** A beat's words, one row per verse; a held vowel (০ 0 - – —) drawn faded. */
function wordsHTML(rows: readonly string[] | undefined): string {
  const r = rows || [];
  if (!r.some((t) => t.trim())) return '<span class="ply"></span>';
  return '<span class="ply">' + r.map((t, i) => '<span class="' + (i ? 'plv2' : 'plv') + '">' + (/^[০0\-–—]+$/.test(t) ? '<span class="held">' + esc(t) + '</span>' : esc(t)) + '</span>').join('') + '</span>';
}

/**
 * Every heading and notes line of the song. A line: its number box (a button the line's full
 * height that plays from there) with room for what it is (now, next) and its score, then a cell
 * per beat, laid out
 * `--cols` across by the page: the notes, the words, a mark for how the beat was sung, and the
 * pitch strip with a bar for each note sounding in the beat (inset where a note starts or ends,
 * so repeated notes show as two). The first beat of each vibhag is marked by its kind.
 */
export function linesHTML(P: ParsedSong, taals: TaalInfo | Taals, off: number, script: Script): string {
  const M = asTaals(taals, off);
  if (!P.noteLines.length) return '<div class="plempty">No notes yet. Type the first line from your diary in Edit notation.</div>';
  const byBeat = eventsByBeat(P);
  let html = '';
  for (const it of P.items) {
    if (it.type === 'head') {
      html += '<div class="plhd">' + esc(it.text) + '</div>';
      continue;
    }
    const r = lineRange(P, it, byBeat);
    const run = M.line(it.n);
    const words = hasWords(it);
    let cells = '';
    for (const b of it.beats) {
      const p = placeIn(run, b.g).p;
      const kind = kindOf(run.T.markAt.get(p));
      let bars = '';
      for (const i of byBeat[b.g] || []) {
        const e = P.events[i]!;
        const a = Math.max(e.start, b.g);
        const z = Math.min(e.start + e.dur, b.g + 1);
        if (z - a <= 1e-9) continue;
        const x1 = (a - b.g) * 100 + (Math.abs(a - e.start) < 1e-9 ? 5 : 0);
        const x2 = (z - b.g) * 100 - (Math.abs(z - e.start - e.dur) < 1e-9 ? 5 : 0);
        const y = stripY(100 * (e.semi + 12 * e.oct), r).toFixed(1);
        bars += '<line class="nb" x1="' + x1.toFixed(1) + '" y1="' + y + '" x2="' + Math.max(x1 + 2, x2).toFixed(1) + '" y2="' + y + '"/>';
      }
      cells += '<div class="plb' + (kind ? ' vs ' + kind : '') + (b.err ? ' bad' : '') + '" data-b="' + b.g + '"' + (b.err ? ' title="' + esc(b.err) + '"' : '') + '>' +
        '<span class="pnt">' + beatNoteHTML(b, script) + '</span>' + (words ? wordsHTML(b.lyrics) : '') + '<span class="plg"></span>' +
        '<span class="plsw"><svg class="pls" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + bars + '<g class="pltr"></g></svg></span></div>';
    }
    html += '<div class="pll' + (words ? ' words' : '') + '" data-n="' + it.n + '" data-lo="' + r.lo + '" data-hi="' + r.hi + '">' +
      '<button type="button" class="pln" data-n="' + it.n + '" aria-label="Play from line ' + (it.n + 1) + '"><span class="plnum">' + (it.n + 1) + '</span><span class="plst"></span><span class="plsc"></span></button>' +
      '<div class="plbeats">' + cells + '</div></div>';
  }
  return html;
}

// ── The taal figure ──────────────────────────────────────────────────────────

/** The corners of a vibhag's shape in a 24 × 24 box, a corner a beat, clockwise from the top
 * left (a square), the top (a triangle) or the left (a lens, for two beats). */
export function shapeCorners(n: number): [number, number][] {
  if (n <= 1) return [[12, 12]];
  const R = n === 4 ? 9 * Math.SQRT2 : n === 2 ? 9 : 10;
  const a0 = n % 2 ? -Math.PI / 2 : -Math.PI / 2 - Math.PI / n;
  const dy = n === 3 ? 2.5 : 0;
  const r1 = (v: number) => Math.round(v * 100) / 100;
  return Array.from({ length: n }, (_, k) => {
    const a = a0 + (2 * Math.PI * k) / n;
    return [r1(12 + R * Math.cos(a)), r1(12 + R * Math.sin(a) + dy)] as [number, number];
  });
}

/** A vibhag's shape as one closed path from its first corner round to it again, a stroke a
 * beat: a polygon, or for two beats a lens of two arcs (over, then back under). */
export function shapePath(n: number): string {
  if (n <= 1) return 'M12 4A8 8 0 1 1 11.99 4Z';
  if (n === 2) return 'M3 12A10 10 0 0 1 21 12A10 10 0 0 1 3 12Z';
  return 'M' + shapeCorners(n).map((p) => p[0] + ' ' + p[1]).join('L') + 'Z';
}

/** A shape's height for its width: a lens is flat, the rest square. */
const shapeAspect = (n: number) => (n === 2 ? 0.6 : 1);

/** The taal as shapes, one per vibhag, one under another (Rinat, 2026-10-15), each a sam, tali
 * or khali (drawn dashed, the empty clap); every corner is a beat (`data-p`), sam's a little
 * bigger; the taal's name under them. Each shape has its outline, a path drawn on as the beats
 * go (`pathLength` 1, so its dashes are fractions of the way round) and a fill shown once it is
 * complete. `--nh`: the shapes' heights added up, in widths, so the page can make them as big
 * as the box's width and height allow. */
export function taalFigureHTML(T: TaalInfo): string {
  const shapes = T.vib.map((n, k) => {
    const d = shapePath(n);
    const dots = shapeCorners(n).map((p, j) => {
      const at = T.starts[k]! + j;
      return '<circle class="tfv' + (j === 0 ? ' tf1' : '') + (at === 0 ? ' tfsam' : '') + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (at === 0 ? 3.4 : 2.6) + '" data-p="' + at + '"/>';
    }).join('');
    return '<svg class="tfs ' + kindOf(T.marks[k]) + '" viewBox="' + (n === 2 ? '-3 3 30 18' : '-3 -3 30 30') + '" aria-hidden="true"><path class="tff" d="' + d + '"/><path class="tfo" d="' + d + '"/><path class="tfp" d="' + d + '" pathLength="1" stroke-dasharray="0 2"/>' + dots + '</svg>';
  }).join('');
  const nh = Math.round(T.vib.reduce((a, n) => a + shapeAspect(n), 0) * 100) / 100;
  return '<span class="tf" style="--nv:' + T.vib.length + ';--nh:' + nh + '" role="img" aria-label="'
 + esc(T.name + ': ' + T.vib.join(' + ') + ' beats') + '"><span class="tfg">' + shapes + '</span><span class="tfn">' + esc(T.name) + '</span></span>';
}

/** How far round each shape the cycle has gone, 0 to 1, at fraction f of taal beat p (−1: not
 * started): the shapes before the beat's are closed, the beat's drawn from its corner towards
 * the next (the last beat's back to the first, closing it), those after empty. */
export function figureProgress(T: TaalInfo, p: number, f = 0): number[] {
  return T.vib.map((n, k) => {
    const j = p - T.starts[k]!;
    if (p < 0 || j < 0) return 0;
    if (j >= n) return 1;
    return (j + clamp(f, 0, 1)) / n;
  });
}

/** A line's colour by its score: red to 50, amber at 75, green from 95, mixed between, from
 * the theme's own colours (so it suits day and night); grey when not sung. */
export function ragColour(score: number): string {
  if (!Number.isFinite(score)) return 'var(--ink-2)';
  if (score <= 50) return 'var(--red-ink)';
  if (score >= 95) return 'var(--good)';
  if (score < 75) return 'color-mix(in srgb, var(--warn) ' + Math.round(((score - 50) / 25) * 100) + '%, var(--red-ink))';
  return 'color-mix(in srgb, var(--good) ' + Math.round(((score - 75) / 20) * 100) + '%, var(--warn))';
}

// ── How close, and how loud ──────────────────────────────────────────────────

/** How close a reading is to the note expected: in tune within 15 cents, close within 35 (as
 * the voice is coloured and the beats marked), off beyond. */
export const IN_TUNE = 15;
export const CLOSE = 35;
export const closeness = (cents: number): 'good' | 'ok' | 'off' => (Math.abs(cents) <= IN_TUNE ? 'good' : Math.abs(cents) <= CLOSE ? 'ok' : 'off');

/** A reading's cents, whole and signed ("+12", "−8", "0"), as a line opened shows each beat's. */
export function centsText(cents: number): string {
  const n = Math.round(cents);
  return n > 0 ? '+' + n : n < 0 ? '−' + -n : '0';
}

/** The loudness gauge (Rinat's pick, 2026-11-04: "go with 2 but use green instead of gold. you
 * can also show mic limit in number 2"; in place of loudness by note, "complicated and
 * unintuitive"), at the end of the line being sung while the pitch check is on, and in full
 * screen's panel: an upright scale, louder above its middle, its middle where a voice's loudest
 * moments are best kept (`GAUGE_MIDDLE`, −12 dB of full scale), its top where the microphone cuts
 * the voice off, marked by a red line; green within 3 dB of the middle, light red or blue to 6,
 * red or blue beyond; a needle on the voice's loudest moments, rising quickly and falling slowly;
 * a thin border round the scale, so it stands out when the panel is tinted (Rinat, 2026-11-05);
 * in full screen "louder" above, "softer" below and the zone in words. */
export function loudHTML(): string {
  const edges = [GAUGE_REACH, ...[...ZONE_EDGES].reverse(), -GAUGE_REACH];
  const cls = ['l2', 'l1', 'ok', 's1', 's2'];
  const bands = cls.map((c, i) => '<span class="ldz ' + c + '" style="top:' + gaugeY(edges[i]!) + '%;height:' + (gaugeY(edges[i + 1]!) - gaugeY(edges[i]!)) + '%"></span>').join('');
  return '<div class="ldm idle" role="img" aria-label="Loudness gauge: how near your loudest moments come to the most the microphone can carry; louder above the middle, softer below; the red line at the top is where the microphone cuts off">' +
    '<span class="ldt">louder</span>' +
    '<span class="ldg">' + bands + '<span class="ldmid"></span><span class="ldlim"><b>mic limit</b></span><span class="ldnd"></span></span>' +
    '<span class="ldt">softer</span>' +
    '<span class="ldw"></span>' +
    '<span class="ldc">Too loud for the microphone: turn down its Gain knob</span></div>';
}

/** What the loudness gauge shows (pitch.ts): its needle on the voice's loudest moments, dB against
 * the gauge's middle (`GAUGE_MIDDLE`; null: no voice just now), its zone, and whether the
 * microphone has just overloaded. */
export interface LoudState {
  d: number | null;
  zone: LoudZone | null;
  clipping: boolean;
}

// ── Wiring ───────────────────────────────────────────────────────────────────

export interface LinesHost {
  parsed(): ParsedSong;
  taals(): Taals;
  script(): Script;
  /** The Practice view is showing. */
  shown(): boolean;
  /** How many lines to show (5, 7, 9 or 12), and which of them, from the top, is the one
   * being sung (1 to 5). */
  rows(): number;
  at(): number;
  /** Full screen is on: the lines fill the screen, the strip of the line being sung as tall as
   * the rest leaves room for, its notes named up its side. */
  full(): boolean;
  /** Every line is open: by Expand all or a tap on a line, for every song and through every run;
   * in full screen, by a tap there. */
  allOpen(): boolean;
  /** A tap on a line: every line opened, or closed again. It lays the lines out again (refresh). */
  toggleAll(): void;
  /** Sound is playing (not paused): the view follows the line being sung. */
  playing(): boolean;
  /** Where the loudness gauge goes in place of the end of the line being sung: full screen's
   * panel for it when that is showing, else null. */
  loudBox(): HTMLElement | null;
}

export interface LinesUI {
  /** The song or the script changed: draw the lines again (when the view is showing). */
  render(): void;
  /** The view came into sight, or its size or settings changed. */
  refresh(): void;
  /** The line playing (or that playing would start at): shown large, in its place (third by
   * default). `state`: what its number box says (Now, Round 2, Your turn, In 3, Paused, Start). */
  current(n: number, state: string, playing: boolean): void;
  /** Light song beat g in the line playing (−1: none). */
  beat(g: number): void;
  /** The playhead at fraction f of beat g (g < 0: hidden). */
  playhead(g: number, f: number): void;
  /** The taal the figure shows, and the beat of it sounding (−1: none). */
  taal(T: TaalInfo): void;
  taalBeat(p: number): void;
  /** How far through the taal beat sounding playing is, 0 to 1: the figure's edges draw on. */
  taalFrac(f: number): void;
  /** The voice at fraction f of beat g in round `pass`: `cents` from Sa as drawn (`fold`: moved
   * by octaves into the strip), `cls` how close it is; null cents: no voice (a gap). */
  voice(g: number, pass: number, f: number, cents: number | null, fold: boolean, cls: string): void;
  /** Hide the voice's dot (playing paused or stopped). */
  voiceOff(): void;
  /** A line's score this run (NaN: not sung). */
  lineScore(n: number, score: number): void;
  /** A new run: forget the voice drawn and the scores. */
  clearRun(): void;
  /** The cells of song beat g, for the marks of how each beat was sung. */
  cells(g: number): readonly HTMLElement[];
  /** The loudness gauge shown at the end of the line being sung (the pitch check on), or not. */
  loudOn(on: boolean): void;
  /** What the loudness gauge shows (drawn every frame, so only changes touch the page). */
  loud(s: LoudState): void;
}

interface Seg {
  cls: string;
  pts: string[];
  el: SVGPathElement;
}

const SVGNS = 'http://www.w3.org/2000/svg';
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initLines(host: LinesHost): LinesUI {
  const $ = <T extends HTMLElement>(s: string) => document.querySelector(s) as T;
  const view = $('#plView');
  const list = $('#plList');
  /** The HTML drawn last, so the same song is not drawn again (a tempo written into a heading
   * redraws it, but nothing else changes). */
  let drawn = '';
  let dirty = true;
  let lines: HTMLElement[] = [];
  const cellsOf = new Map<number, HTMLElement[]>();
  let maxBeats = 1;
  /** Each line's beats, to know which lines go over more than one row. */
  let beatsOf: number[] = [];
  /** The song's notes by beat, and the notes named up the strip in full screen (line and pitches). */
  let byBeat: number[][] = [];
  let axisKey = '';
  /** Every line open at full size, to read ahead or look back at how it was sung (Rinat,
   * 2026-10-19 and 2026-11-13), as drawn now. One line opened alone until 2026-12-25 ("it goes to
   * the next line so quickly that there isn't a lot of time to grasp the information"). */
  let allShown = false;
  /** The line tapped while nothing plays, and how far down the view it was: it stays there while
   * the lines above it grow or shrink. */
  let held: { el: HTMLElement; y: number } | null = null;
  let cur = -1;
  /** The line sung before the one being sung (shrinking for a quarter second after the change). */
  let wasCur = -1;
  let curState = '';
  let playingNow = false;
  let nowG = -1;
  let fig: { T: TaalInfo | null; el: HTMLElement | null; p: number; f: number } = { T: null, el: null, p: -1, f: 0 };
  const scores = new Map<number, number>();
  /** The voice drawn: each cell's segments, each line's round, and the last point. */
  const segs = new Map<number, Seg[]>();
  const linePass = new Map<number, number>();
  let last: { n: number; g: number; x: number; y: number; cls: string } | null = null;
  const head = document.createElement('span');
  head.className = 'plph';
  head.setAttribute('aria-hidden', 'true');
  const dot = document.createElement('span');
  dot.className = 'pldot';
  dot.setAttribute('aria-hidden', 'true');
  const tmp = document.createElement('div');
  tmp.innerHTML = loudHTML();
  const ld = tmp.firstElementChild as HTMLElement;
  const ldWord = ld.querySelector<HTMLElement>('.ldw')!;
  /** The loudness gauge is on; what it shows (drawn every frame, so only changes touch the
   * page). */
  let loudShown = false;
  let ldNow = '';
  /** Full screen's loudness panel, tinted with the gauge's own column. */
  const ldPanel = document.querySelector<HTMLElement>('#fullLoud');
  /** The gauge's column on Practice and full screen's panel tinted red when loud and blue when
   * soft, the more the further (Rinat, 2026-11-05: "progressively red to bright red"), from about
   * a fifth to 85 % of the colour; the panel's words white once the tint is strong. */
  function tint(t: { hot: boolean; k: number } | null): void {
    for (const el of [ld, ldPanel]) {
      if (!el) continue;
      el.classList.toggle('ldwarm', !!t && t.hot);
      el.classList.toggle('ldcool', !!t && !t.hot);
      el.classList.toggle('ldstrong', !!t && t.k >= 0.55);
      if (t) el.style.setProperty('--tint', Math.round(15 + 70 * t.k) + '%');
    }
  }

  function build(): void {
    dirty = false;
    const P = host.parsed();
    const html = linesHTML(P, host.taals(), 0, host.script());
    if (html === drawn && list.childElementCount) return;
    drawn = html;
    head.remove();
    dot.remove();
    fig.el?.remove();
    ld.remove();
    held = null;
    list.innerHTML = html;
    lines = Array.from(list.querySelectorAll<HTMLElement>('.pll'));
    cellsOf.clear();
    for (const el of list.querySelectorAll<HTMLElement>('.plb[data-b]')) {
      const g = +el.dataset.b!;
      if (!cellsOf.has(g)) cellsOf.set(g, []);
      cellsOf.get(g)!.push(el);
    }
    beatsOf = P.noteLines.map((l) => l.beats.length);
    maxBeats = Math.max(1, ...beatsOf);
    byBeat = eventsByBeat(P);
    axisKey = '';
    shownCols = 0;
    segs.clear();
    linePass.clear();
    last = null;
    allShown = false;
    applyAll();
    // Put back what was showing.
    const n = cur;
    cur = -1;
    if (n >= 0) current(n, curState, playingNow);
    for (const [k, v] of scores) showScore(k, v);
    const g = nowG;
    nowG = -1;
    if (g >= 0) beat(g);
  }

  /** Columns and the view's height: the line playing at its full size, the next with its words
   * as big, and the rest small. A line over more than one row (`--r`) shares the strip height
   * of one among its rows. */
  let shownCols = 0;
  function layout(): void {
    if (!host.shown() || !view.clientWidth) return;
    placeLoud();
    const numW = lines[0]?.querySelector<HTMLElement>('.pln')?.offsetWidth ?? 60;
    // The loudness gauge's column, when on; on a phone a beat may then be a little narrower, so
    // that eight beats still go across a 360 px screen.
    const gw = loudShown ? parseFloat(getComputedStyle(view).getPropertyValue('--gw')) || 0 : 0;
    const phone = matchMedia('(max-width:520px)').matches;
    const wide = view.clientWidth - numW - gw - 2;
    const cols = columnsFor(maxBeats, wide, phone ? (loudShown ? 30 : 32) : 46);
    // Beats too narrow for "never reached" under them say it short.
    list.classList.toggle('tight', wide / cols < 84);
    if (cols !== shownCols) {
      shownCols = cols;
      list.style.setProperty('--cols', String(cols));
      lines.forEach((l, i) => {
        const r = Math.ceil((beatsOf[i] ?? 1) / cols);
        if (r > 1) l.style.setProperty('--r', String(r));
        else l.style.removeProperty('--r');
      });
    }
    const rows = host.rows();
    // Many lines shown, or full screen (where the line being sung's strip needs the room): the
    // other lines compact.
    view.classList.toggle('dense', rows >= 9 || host.full());
    // A line's usual height: a small one's, or with every line open an open one's, so the lines
    // shown are counted at the size they are.
    const rest = lines.filter((_, i) => i !== cur && i !== cur + 1);
    const small = rest.filter((l) => !l.classList.contains('open'));
    const pool = (small.length ? small : rest).map((l) => l.offsetHeight).sort((a, b) => a - b);
    const hc = pool.length ? pool[pool.length >> 1]! : 64;
    smallH = hc;
    const hx = lines[cur]?.offsetHeight ?? hc;
    const hn = lines[cur + 1]?.offsetHeight ?? hc;
    view.style.setProperty('--plh', Math.round(hx + (rows > 1 ? hn + (rows - 2) * hc : 0) + 6) + 'px');
    view.style.setProperty('--pltail', Math.round(Math.max(0, rows - place() - 1) * hc) + 'px');
    if (host.full()) fit();
  }

  /** Full screen (Rinat, 2026-10-31: "whatever is chosen in the practice page, have the full
   * screen show the same thing"): the lines shown and the place of the one being sung as on
   * Practice, the others compact, its strip as tall as the screen leaves room for once its
   * notes and words, the other lines and headings in view and the room for lines past the
   * song's end are counted (a row of its strip 56 px at least, the view scrolling below that;
   * less, down to 28 px, where the line being sung would not fit whole even alone, as on a phone
   * on its side). The line that was being sung, still shrinking, counts at a small line's height. */
  function fit(scroll = true): void {
    const L = lines[cur];
    const w = L?.querySelector<HTMLElement>('.plsw');
    if (!L || !w || !view.clientHeight) return;
    const cols = Math.max(1, shownCols);
    const r = Math.ceil((beatsOf[cur] ?? 1) / cols);
    const k = place();
    const first = Math.max(0, cur - k);
    const last = first + Math.min(host.rows(), lines.length) - 1;
    const z = Math.min(last, lines.length - 1);
    // The line's beats above its strip's rows (its number box, with the taal figure, may stand
    // taller than that, and then the strip grows into its height).
    const c0 = w.parentElement!;
    // Open, each row also has the numbers under its strip.
    const under = (allShown && parseFloat(getComputedStyle(c0, '::after').height)) || 0;
    const own = 1 + c0.offsetTop + r * (w.offsetTop + under);
    const alone = Math.floor((view.clientHeight - 2 - own) / r);
    const least = Math.min(56, Math.max(28, alone));
    let rest = own + (last - z) * smallH;
    for (let i = first; i <= z; i++) if (i !== cur) rest += i === wasCur ? smallH : lines[i]!.offsetHeight;
    for (let el: Element | null = cur < k ? list.firstElementChild : lines[first]!; el; el = el.nextElementSibling) {
      if (el.classList.contains('plhd')) rest += (el as HTMLElement).offsetHeight;
      if (el === lines[z]) break;
    }
    // With every line open, its strip is as tall as theirs (styles: --sh), as far as it fits whole.
    const open = Math.floor((Math.min(140, Math.max(84, innerHeight * 0.15)) * (1 + 0.3 * (r - 1))) / r);
    const row = Math.max(least, allShown ? Math.min(open, alone) : Math.floor((view.clientHeight - 2 - rest) / r));
    view.style.setProperty('--fsh', row + 'px');
    axis(cur, row, cols);
    if (scroll) scrollTo(false);
  }

  /** The notes of line n named up the side of each row of its strip, `row` px tall a row: a name
   * left out where it would overlap another (18 px apart at least). */
  function axis(n: number, row: number, cols: number): void {
    const L = lines[n];
    const P = host.parsed();
    const NL = P.noteLines[n];
    if (!L || !NL) return;
    const r = { lo: +L.dataset.lo!, hi: +L.dataset.hi! };
    const notes = axisNotes(P, NL, byBeat, (18 * (r.hi - r.lo)) / row);
    const key = n + ':' + cols + ':' + host.script() + ':' + notes.map((x) => x.cents).join(',');
    if (key === axisKey && L.querySelector('.plax')) return;
    axisKey = key;
    for (const el of list.querySelectorAll('.plax')) el.remove();
    const html = '<span class="plax" aria-hidden="true">' + notes.map((x) => '<span class="plan" style="top:' + stripY(x.cents, r).toFixed(1) + '%">' + beatNoteHTML({ units: [{ k: 'note', semi: x.semi, oct: x.oct }] }, host.script()) + '</span>').join('') + '</span>';
    L.querySelectorAll<HTMLElement>('.plb').forEach((c, i) => {
      if (i % cols === 0) c.querySelector('.plsw')?.insertAdjacentHTML('beforeend', html);
    });
  }

  let layoutTimer = 0;
  function refresh(): void {
    if (!host.shown()) return;
    if (dirty) build();
    applyAll();
    layout();
    // Once sizes have settled after a change (the line playing grows over a quarter second).
    clearTimeout(layoutTimer);
    layoutTimer = window.setTimeout(() => {
      layout();
      follow();
      held = null;
    }, 320);
    follow();
  }
  /** Keep in view what should be: the line tapped where it was, else the line being sung. */
  function follow(): void {
    if (held) view.scrollTop = held.el.offsetTop - held.y;
    else scrollTo(false);
  }

  /** How many lines sit above the one being sung (two, by default). */
  const place = () => Math.max(0, Math.min(host.at(), host.rows()) - 1);
  /** A line's usual height, not being sung (from the last layout). */
  let smallH = 64;
  let settleTimer = 0;
  /** Scroll so the line playing is in its place (or as near as the song's start allows). The
   * line that was being sung (`was`) shrinks over a quarter second: when it is above the line
   * scrolled to, it is counted at its small height, and the scroll is checked again once it
   * has shrunk. */
  function scrollTo(smooth: boolean, was = -1): void {
    const L = lines[cur];
    if (!L || !view.clientHeight) return;
    const k = place();
    let top = cur < k ? 0 : lines[cur - k]!.offsetTop - list.offsetTop;
    const W = lines[was];
    if (W && cur >= k && was < cur - k) {
      top -= Math.max(0, W.offsetHeight - smallH);
      clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => scrollTo(smooth), 300);
    }
    // Full screen on a short screen (a phone on its side), or every line open: the line being sung
    // all in view, fewer lines above it if need be.
    if (host.full() || allShown) {
      const at = L.offsetTop - list.offsetTop;
      top = Math.min(at, Math.max(top, at + L.offsetHeight - view.clientHeight));
    }
    if (Math.abs(view.scrollTop - top) < 2) return;
    view.scrollTo({ top, behavior: smooth && !reduced() ? 'smooth' : 'auto' });
  }

  function setState(n: number): void {
    const L = lines[n];
    if (!L) return;
    const st = n === cur ? curState : n === cur + 1 && cur >= 0 ? 'Next' : '';
    const el = L.querySelector<HTMLElement>('.plst')!;
    if (el.textContent !== st) el.textContent = st;
  }

  function current(n: number, state: string, playing: boolean): void {
    const was = cur;
    curState = state;
    playingNow = playing;
    if (n !== was) {
      cur = n;
      held = null;
      lines[was]?.classList.remove('cur');
      // Its beats were faded as they went by; the line as a whole is now (while playing).
      for (const el of lines[was]?.querySelectorAll('.plb.past') ?? []) el.classList.remove('past');
      lines[was + 1]?.classList.remove('nxt');
      lines[n + 1]?.classList.add('nxt');
      lines.forEach((l, i) => l.classList.toggle('past', playing && i < n));
      const L = lines[n];
      if (L) {
        L.classList.add('cur');
        if (fig.el) L.querySelector('.pln')!.appendChild(fig.el);
        gridFor(n);
      }
      placeLoud();
      if (lines[was] && !allShown) clearGrid(was);
      for (const k of [was, was + 1, n, n + 1]) setState(k);
      if (!playing) beat(-1);
      wasCur = was;
      // Full screen: the new line's strip made tall at once, and measured again once the lines
      // have settled.
      if (host.full() && host.shown()) {
        fit(false);
        clearTimeout(layoutTimer);
        layoutTimer = window.setTimeout(layout, 320);
      }
      scrollTo(playing && was >= 0, was);

    } else {
      lines.forEach((l, i) => l.classList.toggle('past', playing && i < n));
      setState(n);
      setState(n + 1);
    }
  }

  /** The semitone lines across the strip of the line playing (Sa stronger). */
  function gridFor(n: number): void {
    const L = lines[n];
    if (!L || L.querySelector('.plgrid')) return;
    const r = { lo: +L.dataset.lo!, hi: +L.dataset.hi! };
    let g = '';
    for (let c = r.lo + 100; c < r.hi; c += 100) {
      const y = stripY(c, r).toFixed(1);
      g += '<line class="' + ((((c / 100) % 12) + 12) % 12 === 0 ? 'sg sa' : 'sg') + '" x1="0" y1="' + y + '" x2="100" y2="' + y + '"/>';
    }
    for (const svg of L.querySelectorAll('svg.pls')) svg.insertAdjacentHTML('afterbegin', '<g class="plgrid">' + g + '</g>');
  }
  function clearGrid(n: number): void {
    for (const g of lines[n]?.querySelectorAll('.plgrid') ?? []) g.remove();
  }

  function beat(g: number): void {
    if (g === nowG) return;
    for (const el of cellsOf.get(nowG) ?? []) el.classList.remove('now');
    nowG = g;
    const L = lines[cur];
    if (g < 0) {
      for (const el of L?.querySelectorAll('.plb.past') ?? []) el.classList.remove('past');
      return;
    }
    for (const el of cellsOf.get(g) ?? []) el.classList.add('now');
    if (L) for (const el of L.querySelectorAll<HTMLElement>('.plb')) el.classList.toggle('past', +el.dataset.b! < g);
  }

  function playhead(g: number, f: number): void {
    if (g < 0) {
      head.remove();
      return;
    }
    const w = cellsOf.get(g)?.[0]?.querySelector('.plsw');
    if (!w) {
      head.remove();
      return;
    }
    if (head.parentElement !== w) w.appendChild(head);
    head.style.left = (clamp(f, 0, 1) * 100).toFixed(2) + '%';
  }

  function taal(T: TaalInfo): void {
    if (fig.T?.id === T.id && fig.el) return;
    fig.el?.remove();
    const box = document.createElement('span');
    box.innerHTML = taalFigureHTML(T);
    fig = { T, el: box.firstElementChild as HTMLElement, p: -2, f: 0 };
    lines[cur]?.querySelector('.pln')?.appendChild(fig.el!);
    taalBeat(-1);
  }

  /** A new taal beat: its corner lights with a pop, the shapes before it are complete (and
   * fill), and at sam the figure starts again with a pulse. */
  function taalBeat(p: number): void {
    const { T, el } = fig;
    if (!T || !el || p === fig.p) return;
    const was = fig.p;
    fig.p = p;
    fig.f = -1;
    taalFrac(0);
    el.querySelectorAll('.tfs').forEach((s, k) => s.classList.toggle('full', p >= T.starts[k]! + T.vib[k]!));
    let on: SVGElement | null = null;
    for (const c of el.querySelectorAll<SVGElement>('.tfv')) {
      const q = +c.dataset.p!;
      c.classList.toggle('on', q === p);
      c.classList.toggle('done', p >= 0 && q < p);
      if (q === p) on = c;
    }
    if (reduced() || typeof Element.prototype.animate !== 'function') return;
    on?.animate([{ transform: 'scale(2.7)' }, { transform: 'scale(1.6)' }], { duration: 300, easing: 'cubic-bezier(.2,.8,.3,1.25)' });
    if (p === 0 && was !== 0) {
      const glow = getComputedStyle(el).getPropertyValue('--brass').trim() || '#c4952b';
      el.querySelector('.tfg')?.animate([{ transform: 'scale(1.16)', filter: 'drop-shadow(0 0 7px ' + glow + ')' }, { transform: 'scale(1)', filter: 'drop-shadow(0 0 0 transparent)' }], { duration: 520, easing: 'ease-out' });
    }
  }

  function taalFrac(f: number): void {
    const { T, el, p } = fig;
    if (!T || !el || Math.abs(f - fig.f) < 0.008) return;
    fig.f = f;
    const prog = figureProgress(T, p, f);
    el.querySelectorAll('.tfp').forEach((s, k) => s.setAttribute('stroke-dasharray', (prog[k] ?? 0).toFixed(3) + ' 2'));
  }

  // ── The voice ──────────────────────────────────────────────────────────────

  function segIn(g: number, cls: string, first: string[]): Seg | null {
    const svg = cellsOf.get(g)?.[0]?.querySelector('.pltr');
    if (!svg) return null;
    const el = document.createElementNS(SVGNS, 'path');
    el.setAttribute('class', 'vt ' + cls);
    svg.appendChild(el);
    const s: Seg = { cls, pts: first, el };
    if (!segs.has(g)) segs.set(g, []);
    segs.get(g)!.push(s);
    return s;
  }
  const draw = (s: Seg) => s.el.setAttribute('d', 'M' + s.pts.join('L'));
  const pt = (x: number, y: number) => x.toFixed(1) + ' ' + y.toFixed(1);

  function clearLine(n: number): void {
    for (const el of lines[n]?.querySelectorAll('.pltr') ?? []) el.textContent = '';
    for (const g of [...segs.keys()]) if (host.parsed().lineOfBeat[g] === n) segs.delete(g);
    if (last?.n === n) last = null;
  }

  function voice(g: number, pass: number, f: number, cents: number | null, fold: boolean, cls: string): void {
    // A new piece of line where the colour changes.
    const P = host.parsed();
    const n = P.lineOfBeat[g];
    const L = n == null ? null : lines[n];
    if (n == null || !L) return;
    if (linePass.get(n) !== pass) {
      clearLine(n);
      linePass.set(n, pass);
    }
    if (cents == null) {
      last = null;
      dot.remove();
      return;
    }
    const r = { lo: +L.dataset.lo!, hi: +L.dataset.hi! };
    const c = fold ? (r.lo + r.hi) / 2 + foldOctave(cents - (r.lo + r.hi) / 2) : cents;
    const x = clamp(f, 0, 1) * 100;
    const y = stripY(c, r);
    const prev = last && last.n === n && (last.g === g || last.g === g - 1) ? last : null;
    const mine = segs.get(g);
    const open = mine?.[mine.length - 1];
    if (prev && prev.g === g && prev.cls === cls && open && open.cls === cls) {
      open.pts.push(pt(x, y));
      draw(open);
    } else if (prev) {
      // Carry on from the last point: across the beat's edge, or in another colour.
      const dx = 100 * (g - prev.g);
      if (dx) {
        const before = segs.get(prev.g);
        const ps = before?.[before.length - 1];
        if (ps) {
          ps.pts.push(pt(x + dx, y));
          draw(ps);
        }
      }
      const s = segIn(g, cls, [pt(prev.x - dx, prev.y), pt(x, y)]);
      if (s) draw(s);
    } else segIn(g, cls, [pt(x, y)]);
    last = { n, g, x, y, cls };
    const w = cellsOf.get(g)?.[0]?.querySelector('.plsw');
    if (w && L.classList.contains('cur')) {
      if (dot.parentElement !== w) w.appendChild(dot);
      dot.className = 'pldot ' + cls;
      dot.style.left = x.toFixed(2) + '%';
      dot.style.top = y.toFixed(2) + '%';
    } else dot.remove();
  }

  // ── Every line open ──────────────────────────────────────────────────────────

  /** Every line opened, or closed again, as the host says. */
  function applyAll(): void {
    const want = host.allOpen();
    if (want === allShown) return;
    allShown = want;
    lines.forEach((L, i) => {
      L.classList.toggle('open', want);
      if (want) gridFor(i);
      else if (i !== cur) clearGrid(i);
    });
  }

  // A tap or click on a line (not its number box, which plays from it) opens every line, and the
  // next closes them, leaving the line being sung large (Rinat, 2026-12-25).
  list.addEventListener('click', (e) => {
    const t = e.target as Element;
    if (t.closest('.pln')) return;
    const L = t.closest<HTMLElement>('.pll');
    if (!L) return;
    held = host.playing() ? null : { el: L, y: L.offsetTop - view.scrollTop };
    host.toggleAll();
    // The lines grow or shrink over a quarter second (refresh checks once more after it).
    const end = performance.now() + 300;
    const step = (): void => {
      follow();
      if (performance.now() < end) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });

  /** The loudness gauge goes at the end of the line being sung, while it is on; in full screen's
   * panel for it, when that shows, it stays there, faint while the pitch check is off. */
  function placeLoud(): void {
    const L = lines[cur];
    const box = host.loudBox();
    ld.classList.toggle('dim', !loudShown);
    if (box) {
      if (ld.parentElement !== box) box.appendChild(ld);
    } else if (loudShown && L) {
      if (ld.parentElement !== L) L.appendChild(ld);
    } else ld.remove();
  }

  function loudOn(on: boolean): void {
    if (on === loudShown) return;
    loudShown = on;
    view.parentElement?.classList.toggle('checking', on);
    loudClear();
    placeLoud();
    shownCols = 0;
    if (host.shown()) refresh();
  }

  /** The needle back in the middle, faint, with no words: a new run, or the pitch check switched
   * on or off. */
  function loudClear(): void {
    ld.style.removeProperty('--y');
    ld.removeAttribute('data-zone');
    ld.classList.remove('clipping');
    ld.classList.add('idle');
    ldWord.textContent = '';
    ldNow = '';
    tint(null);
  }

  function loud(s: LoudState): void {
    const y = s.d == null ? null : Math.round(gaugeY(s.d) * 2) / 2;
    const t0 = s.d != null && s.zone ? loudTint(s.d, s.zone) : null;
    const t = t0 && { hot: t0.hot, k: Math.round(t0.k * 20) / 20 };
    const key = y + '|' + s.zone + '|' + s.clipping + '|' + (t ? (t.hot ? '+' : '-') + t.k : '');
    if (key === ldNow) return;
    ldNow = key;
    // With no voice just now the needle stays where it was, faint.
    if (y != null) ld.style.setProperty('--y', y + '%');
    ld.classList.toggle('idle', y == null);
    if (s.zone) ld.dataset.zone = s.zone;
    else ld.removeAttribute('data-zone');
    ldWord.textContent = s.zone && y != null ? ZONE_WORD[s.zone] : '';
    ld.classList.toggle('clipping', s.clipping);
    tint(t);
  }

  /** A line sung: its score in its number box, tinted by it. */
  function showScore(n: number, score: number): void {
    const box = lines[n]?.querySelector<HTMLElement>('.pln');
    const el = box?.querySelector<HTMLElement>('.plsc');
    if (!box || !el) return;
    const sung = Number.isFinite(score);
    box.classList.add('scored');
    box.style.setProperty('--lc', ragColour(score));
    el.textContent = sung ? String(score) : '–';
    box.setAttribute('aria-label', 'Play from line ' + (n + 1) + (sung ? ' (scored ' + score + ' out of 100)' : ' (not sung)'));
  }

  new ResizeObserver(() => {
    if (!host.shown()) return;
    layout();
    // In full screen (a phone turned, say), fitted again once sizes have settled.
    if (host.full()) {
      clearTimeout(layoutTimer);
      layoutTimer = window.setTimeout(() => {
        layout();
        scrollTo(false);
      }, 320);
    }
  }).observe(view);

  return {
    render() {
      dirty = true;
      if (host.shown()) {
        build();
        layout();
      }
    },
    refresh,
    current,
    beat,
    playhead,
    taal,
    taalBeat,
    taalFrac,
    voice,
    voiceOff() {
      dot.remove();
      last = null;
    },
    lineScore(n, score) {
      scores.set(n, score);
      showScore(n, score);
    },
    clearRun() {
      scores.clear();
      for (const box of list.querySelectorAll<HTMLElement>('.pln.scored')) {
        box.classList.remove('scored');
        box.style.removeProperty('--lc');
        box.querySelector('.plsc')!.textContent = '';
        box.setAttribute('aria-label', 'Play from line ' + (+box.dataset.n! + 1));
      }
      for (const el of list.querySelectorAll('.pltr')) el.textContent = '';
      segs.clear();
      linePass.clear();
      last = null;
      dot.remove();
      loudClear();
    },
    cells: (g) => cellsOf.get(g) ?? [],
    loudOn,
    loud,
  };
}
