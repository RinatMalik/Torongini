/**
 * What this browser keeps (docs/DATA.md → Storage): device preferences, the user's songs and
 * the rewaz routines, in localStorage; and the practice log, in the browser's database.
 *
 * The prototype's keys (`swaralipi.*`) are read but never written. Its songs show up here,
 * and this app keeps its own changes under its own keys, newest edit winning. A prototype
 * page left open in another tab rewrites its whole song list from memory on every save,
 * so writing to its key could lose songs; this way neither page can overwrite the
 * other's work. A song of the prototype's deleted here is hidden, not destroyed.
 */
import { DEFAULT_SOUND, type SoundSettings } from '../audio/sound';
import { cleanLog, type LogEntry } from '../core/practice/log';
import { cleanRoutine, type Routine } from '../core/practice/routine';
import type { LibrarySort } from '../core/song/library';
import { isSaOct, normalize, type SaOct, type Song } from '../core/song/model';
import type { Script } from './view';

/** The part of `Storage` used here, so tests can pass a stand-in. */
export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const STORE_KEYS = {
  /** The prototype's songs and settings: read only. */
  legacySongs: 'swaralipi.songs.v1',
  legacyPrefs: 'swaralipi.prefs.v1',
  /** This app's songs: { [id]: song without its id }, the prototype's shape. */
  songs: 'torongini.songs.v1',
  /** Ids of the prototype's songs deleted in this app. */
  hidden: 'torongini.hidden.v1',
  prefs: 'torongini.prefs.v1',
  /** The practice log as it was kept until 2026-11-15, [entry, …], oldest first: moved into the
   * database when found, and still the log where a browser has no database. */
  log: 'torongini.log.v1',
  /** Rewaz routines: { [id]: routine without its id }. */
  routines: 'torongini.routines.v1',
} as const;

/** Why a write failed: storage full, or blocked (private mode, site data off). */
export type WriteResult = 'ok' | 'full' | 'blocked';

export function readJSON(S: KeyValueStore | null, key: string): unknown {
  try {
    const v = S?.getItem(key);
    return v ? JSON.parse(v) : null;
  } catch {
    return null;
  }
}

export function writeJSON(S: KeyValueStore | null, key: string, value: unknown): WriteResult {
  if (!S) return 'blocked';
  try {
    S.setItem(key, JSON.stringify(value));
    return 'ok';
  } catch (e) {
    const name = e instanceof Error ? e.name : '';
    return name === 'QuotaExceededError' || name === 'NS_ERROR_DOM_QUOTA_REACHED' ? 'full' : 'blocked';
  }
}

// ── Preferences ──────────────────────────────────────────────────────────────

export interface Prefs extends SoundSettings {
  script: Script;
  /** The song open last time. */
  lastSong: string;
  tab: Tab;
  /** Whether Edit notation's Settings are unfolded (unset: folded), and its Enter notes
   * section folded (unset: unfolded). */
  editSetOpen?: true;
  padFold?: true;
  /** How the Music library sorts. */
  libSort: LibrarySort;
  /** The Music library's sections the user has folded away. */
  libFold?: { mine?: true; ex?: true };
  /** The song picker's groups the user has folded away (Rinat, 2026-10-26). */
  pickFold?: { mine?: true; ex?: true };
  /** The Music library's sections in the order the user dragged them; absent: the exercises
   * first. */
  libOrder?: ('mine' | 'ex')[];
  /** Progress's sections folded away, and their order as dragged (absent: as PG_ORDER). */
  pgFold?: { week?: true; pitch?: true; songs?: true; history?: true };
  pgOrder?: ('week' | 'pitch' | 'songs' | 'history')[];
  /** Pitch feedback: the octave must match too (unset: any octave counts). */
  pitchOctave?: boolean;
  /** Pitch feedback: the delay from the beat to the voice found last time, seconds. */
  pitchLag?: number;
  /** The device's own delay, sound out and back in, as last measured with clicks, seconds. */
  deviceLag?: number;
  /** The microphone picked in the practice settings: the browser's id for it and its name;
   * unset: the computer's own choice (Rinat, 2026-11-05). */
  mic?: { id: string; label: string };
  /** The Sa the voice sang on last time, Hz (the song's Sa moved by the octave it sang in), when
   * any octave counts; the next run, of any song, starts drawing the voice in the octave nearest
   * it (`octaveFor`). */
  voiceSa?: number;
  /** The octave the voice sang in against the notes last time (−1: an octave below), as kept
   * until 2026-10-21; read only while `voiceSa` is absent. */
  voiceOct?: number;
  /** The rewaz routines unfolded, by id; absent: all folded. */
  rewazOpen?: string[];
  /** The rewaz routines in the order dragged, by id; absent: by name (Rinat, 2026-11-09). */
  rewazOrder?: string[];
  /** How loud the drone is, 0–1, for every song (Rinat, 2026-11-09); absent: droneLevelOf. */
  droneLevel?: number;
  /** The rhythm muted, for every song (Rinat, 2026-11-09), as the guide's mute is. */
  beatMute?: true;
  /** Day or night colours; unset follows the device. */
  theme?: 'light' | 'dark';
  /** The editor shows the notation as free text; unset: beat boxes. */
  editMode?: 'text';
  /** Your Sa, from the range finder or set on an exercise in Edit notation: exercises and new
   * songs use it. */
  mySa?: { saKey: number; saOct: SaOct };
  /** The lowest and highest notes the range finder heard, MIDI numbers. */
  voiceRange?: { lo?: number; hi?: number };
  /** The hold trainer's note (cents from Sa), and the longest hold on each note, seconds. */
  holdNote?: number;
  holdBest?: Record<string, number>;
  /** The virtual keyboard unfolded on the Practice view. */
  showKeys?: boolean;
  /** The Practice view's lines: how many show (unset: 7), which of them from the top is the
   * one being sung (unset: the 3rd), and the size of their words and notes (unset: normal). */
  plRows?: 5 | 9 | 12;
  plAt?: 1 | 2 | 4 | 5;
  plSize?: 'small' | 'big';
  /** Expand all: every line of the Practice view opened (unset: each opened by a tap). */
  plOpen?: true;
  /** The Voice page's takes grouped by the day taken (unset: by song). */
  tkGroup?: 'date';
  /** When Back up or export → Everything last saved its file from this browser, ms since epoch
   * (2026-11-15): the Music library says how long ago. This device's own, never in a backup. */
  lastBackup?: number;
  /** When the browser was last asked to keep what the app stores (keep.ts), ms since epoch. */
  keepAsked?: number;
  /** A MIDI keyboard: where the guide plays, in what sound, and on which keyboard. */
  midi?: { route: 'app' | 'kb' | 'both'; sound: 'keep' | 'organ' | 'accordion'; out?: string };
}

/** The notes the hold trainer offers, in cents from Sa (src/app/voice.ts names them). */
export const HOLD_CENTS: readonly number[] = [-500, -300, -100, 0, 200, 400, 500, 700, 900, 1100, 1200];

/** The views under the deck, in their order (`songs` is the Music library). */
export type Tab = 'practice' | 'edit' | 'songs' | 'rewaz' | 'voice' | 'progress';
export const TABS: readonly Tab[] = ['songs', 'practice', 'edit', 'rewaz', 'voice', 'progress'];

/** The prototype's defaults; it opened on exercise 3 the first time. */
export const DEFAULT_PREFS: Prefs = { ...structuredClone(DEFAULT_SOUND), script: 'bn', lastSong: 'ex-alankar-bn', tab: 'practice', libSort: 'practised' };

const oneOf = <T>(v: unknown, allowed: readonly T[], dflt: T): T => (allowed.includes(v as T) ? (v as T) : dflt);
const num = (v: unknown, lo: number, hi: number, dflt: number): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : dflt);
const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);

/**
 * This app's preferences, or the prototype's the first time, with its migrations: `extra`
 * becomes layers, `dropGuide` becomes "guide on the first round only". Unknown or
 * out-of-range values fall back to the defaults (the prototype took them as they were).
 */
export function loadPrefs(S: KeyValueStore | null): Prefs {
  const own = readJSON(S, STORE_KEYS.prefs);
  const raw = (own && typeof own === 'object' ? own : readJSON(S, STORE_KEYS.legacyPrefs)) as Record<string, unknown> | null;
  const r: Record<string, unknown> = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const d = DEFAULT_PREFS;
  const lay = r.layers && typeof r.layers === 'object' ? (r.layers as Record<string, unknown>) : null;
  const layers = lay
    ? { tabla: strings(lay.tabla), dholak: strings(lay.dholak), kit: strings(lay.kit) }
    : r.extra
      ? { tabla: ['manjira'], dholak: ['manjira'], kit: ['shaker'] }
      : { tabla: [], dholak: [], kit: [] };
  let guideLoop = oneOf(r.guideLoop, ['all', 'first', 'alt'] as const, d.guideLoop);
  if (r.dropGuide && guideLoop === 'all') guideLoop = 'first';
  const p: Prefs = {
    script: oneOf(r.script, ['bn', 'lat'] as const, d.script),
    guide: oneOf(r.guide, ['full', 'soft', 'off'] as const, d.guide),
    beat: oneOf(r.beat, ['tabla', 'dholak', 'kit', 'click', 'off'] as const, d.beat),
    tablaVol: num(r.tablaVol, 0, 1, d.tablaVol),
    speed: oneOf(r.speed, ['half', 'normal', 'double'] as const, d.speed),
    fills: typeof r.fills === 'boolean' ? r.fills : d.fills,
    layers,
    reeds: oneOf(r.reeds, [1, 2, 3] as const, d.reeds),
    droneType: oneOf(r.droneType, ['tanpura', 'harmonium'] as const, d.droneType),
    droneVol: num(r.droneVol, 0, 1, d.droneVol),
    tanTune: oneOf(r.tanTune, ['P', 'M', 'N'] as const, d.tanTune),
    countIn: typeof r.countIn === 'boolean' ? r.countIn : d.countIn,
    guideLoop,
    lastSong: typeof r.lastSong === 'string' ? r.lastSong : d.lastSong,
    tab: oneOf(r.tab, TABS, d.tab),
    libSort: oneOf(r.libSort, ['practised', 'changed', 'title'] as const, d.libSort),
  };
  if (typeof r.guideVol === 'number' && Number.isFinite(r.guideVol)) p.guideVol = num(r.guideVol, 0, 1, 1);
  if (r.editSetOpen === true) p.editSetOpen = true;
  if (r.padFold === true) p.padFold = true;
  const lo = r.libOrder;
  if (Array.isArray(lo) && lo.length === 2 && lo.includes('mine') && lo.includes('ex')) p.libOrder = lo as ('mine' | 'ex')[];
  const lf = r.libFold as Record<string, unknown> | undefined;
  if (lf && typeof lf === 'object' && (lf.mine === true || lf.ex === true)) {
    p.libFold = {};
    if (lf.mine === true) p.libFold.mine = true;
    if (lf.ex === true) p.libFold.ex = true;
  }
  const PG = ['week', 'pitch', 'songs', 'history'] as const;
  const po = r.pgOrder;
  if (Array.isArray(po) && po.length === PG.length && PG.every((x) => po.includes(x))) p.pgOrder = po as typeof p.pgOrder;
  const pf = r.pgFold as Record<string, unknown> | undefined;
  if (pf && typeof pf === 'object') {
    const f: NonNullable<Prefs['pgFold']> = {};
    for (const k of PG) if (pf[k] === true) f[k] = true;
    if (Object.keys(f).length) p.pgFold = f;
  }
  if (r.pitchOctave === true) p.pitchOctave = true;
  if (typeof r.pitchLag === 'number' && r.pitchLag >= 0 && r.pitchLag <= 0.6) p.pitchLag = r.pitchLag;
  if (typeof r.deviceLag === 'number' && r.deviceLag >= 0 && r.deviceLag <= 0.6) p.deviceLag = r.deviceLag;
  const m = r.mic as { id?: unknown; label?: unknown } | undefined;
  if (m && typeof m.id === 'string' && m.id && m.id.length <= 512) p.mic = { id: m.id, label: typeof m.label === 'string' ? m.label.slice(0, 200) : '' };
  if (typeof r.voiceSa === 'number' && r.voiceSa >= 30 && r.voiceSa <= 1100) p.voiceSa = r.voiceSa;
  if (Number.isInteger(r.voiceOct) && Math.abs(r.voiceOct as number) <= 2) p.voiceOct = r.voiceOct as number;
  const ro = Array.isArray(r.rewazOpen) ? r.rewazOpen.filter((x): x is string => typeof x === 'string' && !!x).slice(0, 100) : [];
  if (ro.length) p.rewazOpen = ro;
  const rwo = Array.isArray(r.rewazOrder) ? r.rewazOrder.filter((x): x is string => typeof x === 'string' && !!x).slice(0, 500) : [];
  if (rwo.length) p.rewazOrder = rwo;
  if (typeof r.droneLevel === 'number' && Number.isFinite(r.droneLevel)) p.droneLevel = num(r.droneLevel, 0, 1, 0.5);
  if (r.beatMute === true) p.beatMute = true;
  if (r.theme === 'light' || r.theme === 'dark') p.theme = r.theme;
  if (r.editMode === 'text') p.editMode = 'text';
  const my = r.mySa as Record<string, unknown> | undefined;
  if (my && typeof my === 'object' && Number.isInteger(my.saKey) && (my.saKey as number) >= 0 && (my.saKey as number) <= 11 && isSaOct(my.saOct)) p.mySa = { saKey: my.saKey as number, saOct: my.saOct };
  const vr = r.voiceRange as Record<string, unknown> | undefined;
  if (vr && typeof vr === 'object') {
    const range: { lo?: number; hi?: number } = {};
    for (const k of ['lo', 'hi'] as const) if (typeof vr[k] === 'number' && (vr[k] as number) >= 20 && (vr[k] as number) <= 110) range[k] = vr[k] as number;
    if (range.lo != null || range.hi != null) p.voiceRange = range;
  }
  if (typeof r.holdNote === 'number' && HOLD_CENTS.includes(r.holdNote)) p.holdNote = r.holdNote;
  if (r.showKeys === true) p.showKeys = true;
  if (r.plRows === 5 || r.plRows === 9 || r.plRows === 12) p.plRows = r.plRows;
  if (r.plAt === 1 || r.plAt === 2 || r.plAt === 4 || r.plAt === 5) p.plAt = r.plAt;
  if (r.plOpen === true) p.plOpen = true;

  if (r.plSize === 'small' || r.plSize === 'big') p.plSize = r.plSize;
  if (r.tkGroup === 'date') p.tkGroup = 'date';
  if (typeof r.lastBackup === 'number' && r.lastBackup > 0 && r.lastBackup < 8.64e15) p.lastBackup = r.lastBackup;
  if (typeof r.keepAsked === 'number' && r.keepAsked > 0 && r.keepAsked < 8.64e15) p.keepAsked = r.keepAsked;
  const kf = r.pickFold as Record<string, unknown> | undefined;
  if (kf && typeof kf === 'object' && (kf.mine === true || kf.ex === true)) p.pickFold = { ...(kf.mine === true ? { mine: true as const } : {}), ...(kf.ex === true ? { ex: true as const } : {}) };
  const mi = r.midi as Record<string, unknown> | undefined;
  if (mi && typeof mi === 'object') {
    p.midi = { route: oneOf(mi.route, ['app', 'kb', 'both'] as const, 'app'), sound: oneOf(mi.sound, ['keep', 'organ', 'accordion'] as const, 'keep') };
    if (typeof mi.out === 'string' && mi.out) p.midi.out = mi.out;
  }
  const hb = r.holdBest as Record<string, unknown> | undefined;
  if (hb && typeof hb === 'object' && !Array.isArray(hb)) {
    const best: Record<string, number> = {};
    for (const [k, v] of Object.entries(hb)) if (HOLD_CENTS.includes(Number(k)) && typeof v === 'number' && v > 0 && v < 3600) best[k] = v;
    if (Object.keys(best).length) p.holdBest = best;
  }
  return p;
}

/**
 * The settings to store: those stored, with only what this page changed since `seen` (the
 * settings as it last read or saved them) put over them. Until 2026-11-16 a page wrote its whole
 * set, so a second tab's change of one setting put back every other setting as that tab had
 * read it, undoing what the first tab had changed meanwhile. With nothing of this app's stored
 * yet (the first save, or the prototype's settings read), the whole set is written.
 */
export function mergePrefs(stored: unknown, seen: object, now: object): Record<string, unknown> {
  const n = now as Record<string, unknown>;
  if (!stored || typeof stored !== 'object' || Array.isArray(stored)) return { ...n };
  const out: Record<string, unknown> = { ...(stored as Record<string, unknown>) };
  const s = seen as Record<string, unknown>;
  for (const k of new Set([...Object.keys(s), ...Object.keys(n)])) {
    if (JSON.stringify(n[k]) === JSON.stringify(s[k])) continue;
    if (k in n) out[k] = n[k];
    else delete out[k];
  }
  return out;
}

/** Save the settings: all of them, or (`seen` given) only what changed since, over what another
 * tab may have stored meanwhile. */
export const savePrefs = (S: KeyValueStore | null, p: Prefs, seen?: Prefs): WriteResult =>
  writeJSON(S, STORE_KEYS.prefs, seen ? mergePrefs(readJSON(S, STORE_KEYS.prefs), seen, p) : p);

// ── Songs ────────────────────────────────────────────────────────────────────

/** A song as stored: everything but its id (the key) and the exercise flag; tags, the
 * favourite mark, the song's own sound and its notes only when set. */
export function bodyOf(s: Song) {
  const body: Omit<Song, 'id' | 'example'> = { title: s.title, taal: s.taal, tempo: s.tempo, saKey: s.saKey, saOct: s.saOct, startOn: s.startOn, text: s.text, updatedAt: s.updatedAt };
  if (s.tags && s.tags.length) body.tags = s.tags;
  if (s.fav) body.fav = true;
  if (s.exercise) body.exercise = true;
  if (s.sound) body.sound = s.sound;
  if (s.notes) body.notes = s.notes;
  if (s.dismissed && s.dismissed.length) body.dismissed = s.dismissed;
  return body;
}

/** A stored { [id]: body } object, with no prototype so any id is a plain key. */
function songTable(v: unknown): Record<string, unknown> {
  const out: Record<string, unknown> = Object.create(null);
  if (v && typeof v === 'object' && !Array.isArray(v)) for (const [k, x] of Object.entries(v)) out[k] = x;
  return out;
}

export class SongStore {
  /** 'memory' when this browser blocks storage: songs last until the page closes. */
  readonly mode: 'local' | 'memory';

  constructor(private readonly S: KeyValueStore | null) {
    let ok = !!S;
    try {
      S?.setItem('swaralipi.probe', '1');
      S?.removeItem('swaralipi.probe');
    } catch {
      ok = false;
    }
    this.mode = ok ? 'local' : 'memory';
  }

  /** Every saved song: the prototype's, then this app's on top (the newer edit wins),
   * less the prototype's songs deleted here. */
  load(): Map<string, Song> {
    const legacy = songTable(readJSON(this.S, STORE_KEYS.legacySongs));
    const own = songTable(readJSON(this.S, STORE_KEYS.songs));
    const hidden = new Set(strings(readJSON(this.S, STORE_KEYS.hidden)));
    const m = new Map<string, Song>();
    for (const id of Object.keys(legacy)) if (!hidden.has(id)) m.set(id, normalize(Object.assign({}, legacy[id], { id })));
    for (const id of Object.keys(own)) {
      const s = normalize(Object.assign({}, own[id], { id }));
      const old = m.get(id);
      if (!old || s.updatedAt >= old.updatedAt) m.set(id, s);
    }
    return m;
  }

  /** Save songs: re-read the stored list and change only these, so another tab's saves survive. */
  save(list: readonly Song[]): WriteResult {
    if (this.mode === 'memory') return 'blocked';
    const own = songTable(readJSON(this.S, STORE_KEYS.songs));
    for (const s of list) own[s.id] = bodyOf(s);
    return writeJSON(this.S, STORE_KEYS.songs, own);
  }

  remove(id: string): WriteResult {
    if (this.mode === 'memory') return 'blocked';
    const own = songTable(readJSON(this.S, STORE_KEYS.songs));
    delete own[id];
    const r = writeJSON(this.S, STORE_KEYS.songs, own);
    if (r !== 'ok') return r;
    if (id in songTable(readJSON(this.S, STORE_KEYS.legacySongs))) {
      const hidden = strings(readJSON(this.S, STORE_KEYS.hidden));
      if (!hidden.includes(id)) hidden.push(id);
      return writeJSON(this.S, STORE_KEYS.hidden, hidden);
    }
    return 'ok';
  }

  /** Whether a storage change made in another tab concerns the songs. */
  static isSongKey(key: string | null): boolean {
    return key === null || key === STORE_KEYS.songs || key === STORE_KEYS.legacySongs || key === STORE_KEYS.hidden;
  }
}

// ── Practice log ─────────────────────────────────────────────────────────────

/** Where the practice log is kept: the browser's database (db.ts → LogDB), or a test's
 * stand-in. Entries are kept by their `at`, so two tabs never write over each other's. */
export interface LogBackend {
  all(): Promise<unknown[]>;
  put(entries: readonly LogEntry[]): Promise<void>;
  remove(ats: readonly number[]): Promise<void>;
  clear(): Promise<void>;
}

const writeProblem = (e: unknown): WriteResult => ((e as { name?: unknown } | null)?.name === 'QuotaExceededError' ? 'full' : 'blocked');
const byAt = (a: LogEntry, b: LogEntry) => a.at - b.at;
type LogChange = (list: LogEntry[]) => LogEntry[];

/**
 * The practice log (docs/DATA.md → Practice log). It is kept in the browser's database, which
 * has room for a lifetime of practice. Until 2026-11-15 it was one list in localStorage, written
 * out whole at every session: at twenty sessions a day it would have filled localStorage's five
 * million characters in about a year, after which sessions were silently not logged and songs
 * could not be saved. What a browser still has there is moved across the first time, and
 * checked to have arrived before the old copy is removed. Where the browser has no database
 * (or it will not open), the log stays in localStorage and works as it did.
 *
 * Reading is immediate: the log is held in memory once the database has opened. A write shows
 * in the log at once and is kept in the background; its promise says how that went, and a write
 * that could not be kept is taken back out, so the log never claims what is not stored.
 */
export class LogStore {
  /** The log as the database has it, with the writes still on their way, oldest first; null
   * while it is read from localStorage: until the database has opened, and for good where
   * there is none. */
  private kept: LogEntry[] | null = null;
  private db: LogBackend | null = null;
  private opened = false;
  /** Writes made here that the database has not yet confirmed, in order. */
  private pending: LogChange[] = [];
  /** The opening, then each write to the database in turn. */
  private last: Promise<void>;
  /** Done when the database has opened and the log is read (at once where there is none). */
  readonly ready: Promise<void>;
  /** Told when the log has changed by other than a call made here: the database opened,
   * another tab changed it, or a write could not be kept and was taken back out. */
  onChange: () => void = () => {};

  /** `open`: the database, or null where there is none (absent: localStorage only).
   * `tellOthers`: says to this browser's other tabs that the database's log has changed. */
  constructor(
    private readonly S: KeyValueStore | null,
    open: (() => Promise<LogBackend | null>) | null = null,
    private readonly tellOthers: () => void = () => {},
  ) {
    this.opened = !open;
    this.ready = open ? this.start(open) : Promise.resolve();
    this.last = this.ready;
  }

  private async start(open: () => Promise<LogBackend | null>): Promise<void> {
    try {
      const db = await open();
      if (db) {
        await this.takeIn(db);
        this.kept = cleanLog(await db.all());
        this.db = db;
      }
    } catch {
      // The database would not open, or would not take the log: it stays in localStorage.
      this.kept = null;
      this.db = null;
    }
    this.opened = true;
    if (this.db) this.onChange();
  }

  /** Entries in localStorage (this browser's log from before, or left by a page still open from
   * then) go into the database, and the old copy goes only once every one of them is there.
   * An entry the database already has is left as it is. */
  private async takeIn(db: LogBackend): Promise<void> {
    const old = cleanLog(readJSON(this.S, STORE_KEYS.log));
    if (!old.length) return;
    const have = new Set(cleanLog(await db.all()).map((e) => e.at));
    const fresh = old.filter((e) => !have.has(e.at));
    if (fresh.length) {
      await db.put(fresh);
      const now = new Set(cleanLog(await db.all()).map((e) => e.at));
      if (!fresh.every((e) => now.has(e.at))) throw new Error('The log was not kept');
    }
    try {
      this.S?.removeItem(STORE_KEYS.log);
    } catch {
      // It is taken in again next time: the same entries, by their `at`.
    }
  }

  private async reread(db: LogBackend): Promise<void> {
    const stored = cleanLog(await db.all());
    this.kept = this.pending.reduce((list, change) => change(list), stored);
  }

  /** Every entry that can still be read, oldest first. */
  load(): LogEntry[] {
    return this.kept ? this.kept.slice() : cleanLog(readJSON(this.S, STORE_KEYS.log));
  }

  /**
   * One change to the log: made to the list in memory at once, then kept (`keep`) after the
   * writes before it. Without a database, the stored list is read again and written back
   * changed, so another tab's entries survive.
   */
  private write(change: LogChange, keep: (db: LogBackend) => Promise<void>): Promise<WriteResult> {
    if (!this.opened) return this.ready.then(() => this.write(change, keep));
    const db = this.db;
    if (!db) {
      const before = cleanLog(readJSON(this.S, STORE_KEYS.log));
      const after = change(before);
      return Promise.resolve(!before.length && !after.length ? 'ok' : writeJSON(this.S, STORE_KEYS.log, after));
    }
    this.kept = change(this.kept ?? []);
    this.pending.push(change);
    const settle = () => {
      this.pending.splice(this.pending.indexOf(change), 1);
    };
    const done = this.last.then(() => keep(db)).then(
      (): WriteResult => {
        settle();
        this.tellOthers();
        return 'ok';
      },
      async (e: unknown): Promise<WriteResult> => {
        settle();
        try {
          await this.reread(db);
        } catch {
          // Nothing can be read either: the list stays as it is until the page opens again.
        }
        this.onChange();
        return writeProblem(e);
      },
    );
    this.last = done.then(() => {});
    return done;
  }

  /** Add an entry. */
  add(e: LogEntry): Promise<WriteResult> {
    return this.addAll([e]);
  }

  /** Add several entries (a backup restored); one with the `at` of an entry here replaces it. */
  addAll(es: readonly LogEntry[]): Promise<WriteResult> {
    const ats = new Set(es.map((e) => e.at));
    return this.write((list) => [...list.filter((x) => !ats.has(x.at)), ...es].sort(byAt), (db) => db.put(es));
  }

  /** Give entries their notes of the scale (for sessions logged before the log kept them), by
   * their `at`. */
  setNotes(notes: ReadonlyMap<number, NonNullable<LogEntry['notes']>>): Promise<WriteResult> {
    const withNotes = (x: LogEntry): LogEntry => (notes.has(x.at) ? { ...x, notes: notes.get(x.at)! } : x);
    const changed = this.load().filter((x) => notes.has(x.at)).map(withNotes);
    if (!changed.length) return Promise.resolve('ok');
    return this.write((list) => list.map(withNotes), (db) => db.put(changed));
  }

  /** Delete one entry, or several (a day's), by their `at`. */
  remove(at: number | readonly number[]): Promise<WriteResult> {
    const ats = typeof at === 'number' ? [at] : [...at];
    const gone = new Set(ats);
    return this.write((list) => list.filter((x) => !gone.has(x.at)), (db) => db.remove(ats));
  }

  /** Delete the whole log (Start afresh, in Progress). */
  async clear(): Promise<WriteResult> {
    await this.ready;
    try {
      this.S?.removeItem(STORE_KEYS.log);
    } catch {
      return 'blocked';
    }
    return this.db ? this.write(() => [], (db) => db.clear()) : 'ok';
  }

  /**
   * Another tab changed the log: what it left in localStorage is taken in (a page still open
   * from before the log moved writes there), and the database is read again, after the writes
   * waiting here.
   */
  async sync(): Promise<void> {
    await this.ready;
    const db = this.db;
    if (db) {
      const done = this.last.then(async () => {
        try {
          await this.takeIn(db);
          await this.reread(db);
        } catch {
          // As it was: the next change or visit reads it again.
        }
      });
      this.last = done;
      await done;
    }
    this.onChange();
  }

  /** Whether a storage change made in another tab concerns the log. */
  static isLogKey(key: string | null): boolean {
    return key === null || key === STORE_KEYS.log;
  }
}

// ── Rewaz routines ───────────────────────────────────────────────────────────

export class RoutineStore {
  constructor(private readonly S: KeyValueStore | null) {}

  /** Every routine that can still be read. */
  load(): Map<string, Routine> {
    const t = songTable(readJSON(this.S, STORE_KEYS.routines));
    const m = new Map<string, Routine>();
    for (const id of Object.keys(t)) {
      const r = cleanRoutine(id, t[id]);
      if (r) m.set(id, r);
    }
    return m;
  }

  /** Save one routine: re-read the stored ones and change only this, so another tab's survive. */
  save(r: Routine): WriteResult {
    return this.saveAll([r]);
  }

  /** Save routines in one write: all of them are kept, or none. */
  saveAll(list: readonly Routine[]): WriteResult {
    const t = songTable(readJSON(this.S, STORE_KEYS.routines));
    for (const r of list) t[r.id] = { name: r.name, items: r.items, updatedAt: r.updatedAt, ...(r.gap != null ? { gap: r.gap } : {}) };
    return writeJSON(this.S, STORE_KEYS.routines, t);
  }

  remove(id: string): WriteResult {
    const t = songTable(readJSON(this.S, STORE_KEYS.routines));
    delete t[id];
    return writeJSON(this.S, STORE_KEYS.routines, t);
  }

  static isRoutineKey(key: string | null): boolean {
    return key === null || key === STORE_KEYS.routines;
  }
}
