/**
 * The app's screen: everything on the page apart from the HTML builders in view.ts,
 * ported from the prototype's page script (reference/gaaner-sathi.html, from "State" to
 * the end). Names follow the prototype's, so the two read side by side.
 *
 * Changes from the prototype:
 * - The controls and settings are in the top section's three panels (Rinat, 2026-10-22 and 23):
 *   the song and playing it, the guide and melody, the rhythm, with a strip for a MIDI keyboard
 *   once one is found; the lines' settings and the delay in a line under the Practice title.
 * - Songs and settings stay in this browser, with no claude.ai storage or downloads;
 *   store.ts explains how the prototype's saved songs are read. Changes saved in another
 *   tab show up here, as the claude.ai version's live sync did.
 * - Batch imports are saved in one write.
 *
 * Added since (docs/ROADMAP.md → Phase 1): the Music library (songs.ts), tags and favourites,
 * the practice log, written each time a song has been practised for a while, pitch
 * feedback from the microphone (pitch.ts), whose scores go into the log, rewaz routines
 * that play items one after another (rewaz.ts), the Progress view (progress.ts), and each
 * song's own rhythm speed, over the device's; day and night colours; notes about each song; sections to jump between, each with its own tempo
 * if its heading gives one; and printing (print.ts).
 */
import { saFreq, saMidi } from '../audio/dsp/pitch';
import { wavFile } from '../audio/dsp/pcm';
import { createEngine, createLiveContext } from '../audio/engine';
import { MicError, micProblemText } from '../audio/mic';
import { Recorder } from '../audio/recorder';
import { droneLevelOf, guideSlider, type BeatStyle, type GuideLevel, type GuideLoop, type SoundSettings, type TanTune } from '../audio/sound';
import { Transport, type BeatEntry, type BreakEntry, type PlaySource } from '../audio/transport';
import { EXERCISES } from '../core/exercises';
import type { Exercise } from '../core/exercises/types';
import { joinBeats, notesInRange, noteToken, shiftOctaves, splitBeats, type TextEdit } from '../core/notation/edit';
import { parseSong } from '../core/notation/parse';
import { playSeconds, sectionOfLine, sectionTempoAt, songSections, type SongSection } from '../core/notation/sections';
import { inOneTaal, oneTaal, taalMap, type Taals } from '../core/notation/taalmap';
import type { Beat, ParsedSong, Unit } from '../core/notation/types';
import { analyse } from '../core/practice/insights';
import { dayNumber, lastPractised, lengthText, MIN_LOG_SECS, noteTally, type LogEntry } from '../core/practice/log';
import type { PitchDetail, PlayedSettings, PlayedSong, SessionDetail } from '../core/practice/session';
import { eventsByBeat, octaveFor } from '../core/pitch/track';
import { songSpan } from '../core/pitch/voice';
import { itemLines, newRoutineId, ROUTINE_LIMITS, STARTER, type Routine, type RoutineItem, type RoutineSa } from '../core/practice/routine';
import { clockText, keepsTake, newTakeId, textSig, type Take } from '../core/practice/take';
import { fileName, IMPORT_LIMITS, songFileText, songsFromFile, stripExamplePrefix, type ImportedSong } from '../core/song/file';
import { applyBulk, titleFixes, uniqueTitle, type BulkPatch } from '../core/song/library';
import { cleanDismissed, cleanNotes, newId, normalize, parseTags, saOctOf, type Song } from '../core/song/model';
import { withNow, type ForNow } from '../core/song/fornow';
import { SONG_SOUND_KEYS, type SongSound } from '../core/song/sound';
import type { SpeedName } from '../core/taal/rhythm';
import { isTaalId, taalInfo, TAALS, type TaalInfo } from '../core/taal/taals';
import { BACKUP_BYTES, backupFile, backupNote, backupWords, mayBeBackup, readBackup, restoredPrefs, restoredWords, restoreInto, restorePlan, sessionLine, type BackupRead } from './backup';
import { aiFileName, aiFileText, dayFileName, dayFileParts, practiceFileParts, type SessionFileInput } from './aifile';
import { LogDB, openOnce, SessionStore, whenOutdated } from './db';
import { initMicPick } from './micpick';
import { initPitch, type PitchUI } from './pitch';
import { initBoxes, withNewHeading, type Boxes } from './boxes';
import { askToKeep } from './keep';
import { initKeyboard, keyboardHTML, keyName, keyRange, keysToFill, type KeyboardUI } from './keyboard';
import { initFull, whereText, type Full } from './full';
import { beatKind, initFullFx, noteAt, type FullFx } from './fullfx';
import { initScorePanel } from './fullscore';
import { initLines, type LinesUI } from './lines';
import { initPrint } from './print';
import { initProgress, PG_ORDER, songProgressHTML } from './progress';
import { Pump } from './pump';
import { reportHTML } from './report';
import { dayReportHTML, dayReportName } from './dayreport';
import { exportName, localDate, stamp } from './filenames';
import { songFileName, songReportHTML, type SongReportInput } from './songreport';
import { initRewaz, type ItemSong, type Rewaz } from './rewaz';
import { initSongPick, type SongPick } from './songpick';
import { allTakesHTML, takeBuffer, takeFileName, takesHTML, TakeStore } from './takes';
import { readTakes, TakesZip, takesRestoredWords } from './takefile';
import { isZip } from './zip';
import { initVoice, type SaChoice, type VoiceUI } from './voice';
import { initSongs, LIB_ORDER } from './songs';
import { firstDifference, TextUndo } from './undo';
import { PLAY_EXERCISE, PLAY_OWN } from './uses';
import { countUse } from './visits';
import { loadPrefs, LogStore, RoutineStore, savePrefs as writePrefs, SongStore, STORE_KEYS, TABS, type KeyValueStore, type Tab, type WriteResult } from './store';
import * as V from './view';

const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T;
const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const select = (s: string) => $<HTMLSelectElement>(s);
const input = (s: string) => $<HTMLInputElement>(s);
const notationBox = () => $<HTMLTextAreaElement>('#notation');

// ── Preferences (this browser only) ──────────────────────────────────────────

let storage: KeyValueStore | null = null;
try {
  storage = window.localStorage;
} catch {
  storage = null;
}
const prefs = loadPrefs(storage);
/** The settings as this page last read or saved them: a save writes only what changed since,
 * so another tab's changes stand (store.ts → mergePrefs). `whole`: write every setting. */
let prefsSeen = structuredClone(prefs);
const savePrefs = (whole = false) => {
  writePrefs(storage, prefs, whole ? undefined : prefsSeen);
  prefsSeen = structuredClone(prefs);
};
const wanted = prefs.lastSong;

// ── State ────────────────────────────────────────────────────────────────────

let songs = new Map<string, Song>(); // the user's own songs
let current!: Song; // the song being shown (set by init)
let parsed: ParsedSong = parseSong('');
/** The song's sections (its headings), worked out with each parse. */
let sections: SongSection[] = [];
let taal: TaalInfo = taalInfo('dadra');
/** Each beat's taal as written: the song's, or a section's own (taal pherta); worked out with each
 * parse. The editor, the checker and the printed sheet show it. */
let ownTaals: Taals = oneTaal(taal, 0);
/** What the top panel sets over every song's own (Rinat, 2026-11-13: "Should persist when song
 * changes"; "goes back to default when the page is refreshed or closed and opened again"): the Sa,
 * tempo, taal and rhythm speed, for every song and rewaz item until the page is refreshed. Kept
 * only here, so a refresh or a new visit starts with each song's own. */
let topNow: ForNow = {};
/** Each beat's taal as played: the taal picked at the top, else as written. */
let taals: Taals = ownTaals;
/** The taal the deck's strip shows. */
let stripTaal: TaalInfo | null = null;
let insOct = 0;
let userPicked = false;
const beatEls = new Map<number, HTMLElement[]>();
const store = new SongStore(storage);
/** Says to this browser's other tabs that the practice log has changed, where the browser can. */
let logTabs: BroadcastChannel | null = null;
try {
  logTabs = new BroadcastChannel('torongini.log');
} catch {
  logTabs = null;
}
/** The practice log: in the browser's database, read into memory as the page opens (store.ts). */
const logStore = new LogStore(storage, typeof indexedDB === 'undefined' ? null : () => LogDB.open(), () => logTabs?.postMessage('changed'));
/** When each song was last practised, from the log. */
let practised = lastPractised(logStore.load());
/** The log is not what it was: it has just been read as the page opened, another tab changed it,
 * or a session could not be kept. Everything drawn from it is drawn again. */
function logChanged(): void {
  practised = lastPractised(logStore.load());
  songsView.render();
  progressView.render();
  renderSongProgress();
  showBackupNote();
}
logStore.onChange = logChanged;
// A newer copy of the app, opened in another tab, has upgraded the browser's database: this page
// can keep no take, session or practice until it is refreshed, so it says so.
whenOutdated(() => showFileBar('A newer copy of the app is open in another tab. Refresh this page, so that what you record and practise here is kept.'));
logTabs?.addEventListener('message', () => void logStore.sync());
/** Whether the browser has agreed to keep what the app stores (null: not known, or it cannot
 * say), and whether it has been asked since the page opened (keep.ts). */
let dataKept: boolean | null = null;
let keepTried = false;
/** Ask the browser to keep what the app stores, once there is something to lose: after a song is
 * saved or a session logged, the first time since the page opened. */
function keepData(): void {
  if (keepTried) return;
  keepTried = true;
  let sm: StorageManager | undefined;
  try {
    sm = navigator.storage;
  } catch {
    sm = undefined;
  }
  const now = Date.now();
  void askToKeep(sm, prefs.keepAsked, now).then((r) => {
    if (r.asked) {
      prefs.keepAsked = now;
      savePrefs();
    }
    dataKept = r.kept;
    showBackupNote();
  });
}
/** The Music library's note of the last backup (backup.ts → backupNote): how long ago Everything
 * was saved, asking for another when work a fortnight old is in no backup; nothing until the
 * user has a song or a session of their own. Its tip says what the browser has agreed to. */
function showBackupNote(): void {
  const el = document.getElementById('bkWhen');
  if (!el) return;
  const log = logStore.load();
  const times = [...Array.from(songs.values(), (s) => s.updatedAt), ...(log.length ? [log[0]!.at, log[log.length - 1]!.at] : [])].filter((t) => t > 0);
  const note = backupNote({ last: prefs.lastBackup, oldest: times.length ? Math.min(...times) : undefined, newest: times.length ? Math.max(...times) : undefined, now: Date.now() });
  el.hidden = !note.text;
  el.textContent = note.text;
  el.classList.toggle('due', note.due);
  el.title =
    (dataKept === true
      ? 'This browser has agreed to keep what the app stores.'
      : dataKept === false
        ? 'This browser may clear what the app stores when the device runs short of space.'
        : 'Your songs and practice are kept in this browser only.') + ' A backup (Back up or export → Everything) is the copy outside it.';
}
/** Why the log could not be written. */
const logError = (r: WriteResult): string =>
  r === 'full' ? 'this browser’s storage for the app is full. Back up everything from the Music library, then delete takes you no longer need on the Voice page.' : 'this browser would not store it.';
/** The Songs view and pitch feedback, wired up by init. */
let songsView: { render(): void } = { render() {} };
/** The song picker at the top of the deck, wired up by init. */
let songPick: SongPick = { render() {} };
let pitchUI: PitchUI = { on: false, startRun() {}, pause() {}, resume() {}, beat() {}, catchUp() {}, endRun: () => null };
/** Rewaz routines and the Progress view, wired up by init. */
let rewaz: Rewaz = { render() {}, active: false, name: '', finished() {}, paused() {}, resumed() {}, cancel() {}, now() {}, beat() {}, rest() {}, left() {} };
let progressView: { render(): void; showSong(id: string): void } = { render() {}, showSong() {} };
let full: Full = { on: false, set() {} };
/** Full screen's background, glowing with the beats and the notes. */
let fx: FullFx = { beat() {} };
/** The notes sounding in each song beat, for the glow's colour (worked out once a song). */
let fxBeats: { P: ParsedSong; by: number[][] } | null = null;
function fxNote(g: number): number | null {
  if (fxBeats?.P !== parsed) fxBeats = { P: parsed, by: eventsByBeat(parsed) };
  return noteAt(parsed, fxBeats.by, g);
}
/** The Practice view's lines, wired up first by init (every parse draws them). */
let lines!: LinesUI;
/** A MIDI keyboard, wired up by init. */
let keyboard: KeyboardUI = { playStarting() {}, playStopped() {} };
/** The Voice view, wired up by init. */
let voiceUI: VoiceUI = { render() {}, stop() {} };
/** The editor's beat boxes, wired up by init. */
let boxes: Boxes = { refresh() {}, render() {}, beat: () => -1, type() {}, newLine() {}, showBeat() {}, restored() {}, linePlaying() {}, markBeat() {} };
/** Undo for the open song's text, whatever changed it (src/app/undo.ts). */
const textUndo = new TextUndo();
/** Where the next change of the text is made, for undo: a beat box, a line of free text, or ''
 * for a step of its own; and, set just before the notation box's input event fires, a key the
 * input is to use instead of the line typed on (a note from the pad, Join, Split, an octave). */
let textKey = '';
let inputKey = '';
let undoing = false;
let editSeq = 0;
const ownStep = () => 'step:' + ++editSeq;
/** The notation box's pause before parsing while typing. */
let parseTimer = 0;
/** The editor shows beat boxes (unless the user chose free text) on the Edit view. */
const boxesMode = () => prefs.editMode !== 'text';
const boxesShown = () => boxesMode() && !$('#edit').hidden;
const routineStore = new RoutineStore(storage);
/** While a rewaz item plays: its own tempo and guide, over the song's and the settings'; while a
 * take plays back, the Sa, tempo and count-in it was sung with. */
let itemOverride: {
  tempo?: number;
  /** A take playing back: the Sa it was sung in. */
  sa?: RoutineSa;
  guide?: GuideLevel;
  guideLoop?: GuideLoop;
  /** A take playing back: the song's tempo then, and its count-in. */
  baseTempo?: number;
  countIn?: boolean;
  /** A take playing back: as it was sung, whatever the top panel now has. */
  asTaken?: true;
} | null = null;
/** Set while the rewaz itself opens a song, which must not stop the rewaz. */
let runnerLoading = false;
const NOTHING: ForNow = Object.freeze({});
/** What the top panel sets that is in force: the same for every song and rewaz item (Rinat,
 * 2026-11-13: "When song changes, whether manually or during rewaz, the key updates to songs own.
 * but if i have a specific key chosen in the top panel - it remains that key"); nothing while a
 * take plays back as it was sung. */
function nowOf(): ForNow {
  if (itemOverride?.asTaken || !current) return NOTHING;
  return topNow;
}
/** The taal picked at the top to play the song in ('' none). */
const pickedTaal = () => nowOf().taal ?? '';

// ── Transport: one clock drives the rhythm, the melody and the highlight ─────

let T: Transport | null = null; // made on the first Play: browsers start audio only after a tap
/** The timer that schedules the sound and the frames that show it (pump.ts): while the page is
 * hidden or covered no frame comes, and the timer shows the beats and ends the run itself. */
const pump = new Pump(tick, frame, {
  now: () => performance.now(),
  every: (fn, ms) => window.setInterval(fn, ms),
  clearEvery: (id) => clearInterval(id),
  frame: (fn) => requestAnimationFrame(fn),
  cancelFrame: (id) => cancelAnimationFrame(id),
});
let curEls: HTMLElement[] = [];
let lastLine = -1;
/** The song beat showing while playing (−1 before the first), for the deck's tempo. */
let deckBeat = -1;
let wakeLock: WakeLockSentinel | null = null;
const playing = () => !!T && T.playing;

/** What to play: lines `from` to `to`, looped (for `rounds` rounds, if given), or once up to
 * `to` (`upTo`, the Lines to practise) or on to the end of the song; `check`: the editor's
 * quick listen to one line. Nothing that plays changes
 * the Lines to practise pickers; only the deck's Play plays them (Rinat, 2026-10-12). */
interface PlayAsk {
  from: number;
  to: number;
  loop: boolean;
  rounds?: number;
  upTo?: boolean;
  /** With a loop: seconds of break between rounds (Rinat, 2026-10-23). */
  gap?: number;
  check?: boolean;
}
/** What is playing, as asked (for Pause). */
let asked: PlayAsk | null = null;
/** Paused: what was playing, and the beat and round to go on from (null: from its start). */
let paused: { ask: PlayAsk; at: { s: number; pass: number } | null } | null = null;
/** Playing, or paused. */
const active = () => playing() || !!paused;
/** The beat showing, for Pause. */
let shownQ: BeatEntry | null = null;
/** A break between rounds showing (until the next round's first beat), and the seconds left
 * shown in its line's box; Pause in it goes on at that round. */
let shownBrk: BreakEntry | null = null;
let brkShown = -1;
/** The time left to play as of a moment on the clock, beside the title (Rinat, 2026-10-31), and
 * the whole seconds last shown (−1: hidden). */
let leftAt: { secs: number; time: number } | null = null;
let leftShown = -1;
/** The round full screen's title bar says (0-based): the last one shown. */
let wherePass = 0;

/** The song as played: what the top panel sets, then a take's Sa or a rewaz item's tempo, over the
 * song's own. */
const songSource = {
  get saKey() {
    return (nowOf().sa ?? itemOverride?.sa ?? current).saKey;
  },
  get saOct() {
    return (nowOf().sa ?? itemOverride?.sa ?? current).saOct;
  },
  get startOn() {
    return current.startOn;
  },
  get tempo() {
    return nowOf().tempo ?? itemOverride?.tempo ?? current.tempo;
  },
};
/** The open song's own sound, as Edit notation shows it: its own rhythm speed, else the device's;
 * everything else about the sound is the device's, the same for every song. */
const savedSound = new Proxy<SoundSettings>(prefs, {
  get(t, k) {
    const own = current?.sound;
    return own && SONG_SOUND_KEYS.includes(k as keyof SongSound) && Object.hasOwn(own, k) ? own[k as keyof SongSound] : Reflect.get(t, k);
  },
});
/** The sound for the open song as the top panel has it: a rhythm speed set there over the song's
 * own. */
const sound = new Proxy<SoundSettings>(prefs, {
  get(_t, k) {
    const n = nowOf().speed;
    return k === 'speed' && n ? n : Reflect.get(savedSound, k);
  },
});
/** The sound settings as played: a rewaz item's guide over the open song's, and the levels of
 * the rhythm and the drone, which are the same for every song (Rinat, 2026-11-09). */
const soundSource = new Proxy<SoundSettings>(prefs, {
  get(_t, k) {
    if (k === 'beat' && prefs.beatMute) return 'off';
    if (k === 'droneVol') return sound.droneVol > 0 ? droneLevelOf(prefs) : 0;
    if (k === 'guide' && itemOverride?.guide) return itemOverride.guide;
    if (k === 'guideLoop' && itemOverride?.guideLoop) return itemOverride.guideLoop;
    if (k === 'countIn' && itemOverride?.countIn != null) return itemOverride.countIn;
    return Reflect.get(sound, k);
  },
});

/** What the transport plays, read live as the prototype read its globals. */
const source: PlaySource = {
  get parsed() {
    return parsed;
  },
  get taal() {
    return taal;
  },
  get song() {
    return songSource;
  },
  get sound() {
    return soundSource;
  },
  tempoAt: (s) => baseTempoAt(s),
  taalAt: (s) => taals.beat(s),
};

/** The tempo a song beat plays at: one set at the top or by a rewaz item, for every beat; else
 * its section's own, else the song's. */
function baseTempoAt(s: number): number {
  const flat = nowOf().tempo ?? itemOverride?.tempo;
  if (flat) return flat;
  return sections[sectionOfLine(sections, parsed.lineOfBeat[s] ?? -1)]?.tempo ?? itemOverride?.baseTempo ?? current.tempo;
}

function ensureAudio(): Transport {
  if (!T) {
    T = new Transport(createEngine(createLiveContext()));
    T.onBeat = (q, spb) => {
      if (runFirst < 0) runFirst = q.time;
      pitchUI.beat(q, spb);
    };
  }
  return T;
}

/** The Lines to practise, as the deck's pickers show them. */
function pickedLines(): PlayAsk {
  const f = select('#fromLine').value;
  const { from, to } = V.linesPicked(f === '' ? null : +f, +select('#toLine').value, parsed.noteLines.length);
  return { from, to, loop: input('#loopChk').checked, upTo: true };
}

/** Play what is asked (the Lines to practise unless told otherwise). `at` goes on from a
 * paused beat. A check of one line leaves the log, takes and pitch scores alone. */
function play(ask: PlayAsk = pickedLines(), at: { s: number; pass: number } | null = null): void {
  if (!parsed.noteLines.length) {
    showMessage('No notes to play yet: open Edit notation and type a line from your diary.');
    return;
  }
  let tr: Transport;
  try {
    tr = ensureAudio();
  } catch (e) {
    showMessage('Sound is unavailable: ' + (e instanceof Error ? e.message : String(e)));
    return;
  }
  const ctx = tr.E.ctx as AudioContext;
  if (ctx.state !== 'running') void ctx.resume();
  voiceUI.stop();
  if (takePlay?.how === 'me') stopTakeAlone();
  // Something else playing, or paused, ends first (going on after a pause has cleared it).
  stop(true);
  const L = parsed.noteLines;
  const from = clamp(ask.from, 0, L.length - 1);
  const to = Math.max(from, clamp(ask.to, 0, L.length - 1));
  const loop = !!ask.check || ask.loop;
  lastLine = -1;
  deckBeat = -1;
  shownQ = null;
  shownBrk = null;
  // The time left stays as it is until the first beat: counted down from the last one shown, it
  // dropped by as long as the pause had been, for a moment, on going on (2026-12-25).
  leftAt = null;
  wherePass = at?.pass ?? 0;
  // Before start: starting schedules the first beat, and pitch feedback must hear of it.
  if (!ask.check) {
    if (at) pitchUI.resume();
    else pitchUI.startRun();
  }
  keyboard.playStarting(tr);
  runFirst = -1;
  const r = tr.start(source, { from, to, loop, rounds: ask.rounds, upTo: ask.upTo, gap: ask.check ? 0 : ask.gap, at: at ?? undefined });
  if (!r) return;
  asked = { ...ask, from: r.from, to: r.to, loop };
  if (!ask.check && !at) {
    countUse(current.example ? PLAY_EXERCISE : PLAY_OWN);
    startRun(r.from, r.to, loop);
    startTakeRun(r.from, loop, playSeconds(parsed, baseTempoAt, r.from, loop || ask.upTo ? r.to : undefined));
  }
  setPlayUI();
  // The figure shows the taal it starts in straightaway, not when the first beat sounds.
  const first = at ? taals.beat(at.s).T : taals.line(r.from).T;
  if (first.id !== stripTaal?.id) renderTaal(first);
  showMessage('');
  setLine(at ? (parsed.lineOfBeat[at.s] ?? r.from) : r.from, r.pre > 0 ? 'In ' + r.pre : 'Now', true);
  pump.start();
  keepAwake();
}

/** Stop playing, or end a pause. `ended`: the song or its rounds came to their end by
 * themselves; `held`: and Pause was pressed then, so a rewaz's next item waits for Play. */
function stop(silent?: boolean, ended = false, held = false): void {
  if (!T || !active()) return;
  const wasPlaying = T.playing;
  paused = null;
  asked = null;
  shownQ = null;
  shownBrk = null;
  if (wasPlaying) endTakeRun(run?.end || T.E.ctx.currentTime, run);
  endRun(T.E.ctx.currentTime, pitchUI.endRun());
  if (wasPlaying) {
    T.stop();
    keyboard.playStopped();
  }
  pump.stop();
  clearHighlight();
  lines.playhead(-1, 0);
  boxes.markBeat(-1);
  if (lineCheck >= 0 || fromHere >= 0) {
    lineCheck = -1;
    fromHere = -1;
    boxes.linePlaying(-1);
  }
  markTaal(-1);
  leftAt = null;
  showLeft(null);
  setPlayUI();
  deckBeat = -1;
  if (takePlay?.how === 'guide') {
    const src = takePlay.src;
    takePlay = null;
    takeBuf = null;
    try {
      src?.stop();
    } catch {
      // already stopped
    }
    void renderTakes();
  }
  if (!silent) showIdle();
  // A rewaz goes on to its next item when this one ended by itself; any other stop ends it.
  if (ended) rewaz.finished(held);
  else rewaz.cancel();
  if (!rewaz.active) clearOverride();
  keepAwake();
}

/** Pause: the sound stops where it is and the beat stays marked; Play goes on from that beat
 * (in the same round), Stop ends it. A take ends at the pause; the practice log counts the
 * time played, without the pause. Paused in the count-in, Play starts again. */
function pause(): void {
  if (!T || !T.playing || !asked) return;
  // In the moment after the song's end, there is nothing left to pause; a rewaz waits there,
  // before its next item (until 2026-12-25 the whole rewaz ended).
  if (T.endAt) {
    if (rewaz.active) stop(true, true, true);
    else stop();
    return;
  }
  const now = T.E.ctx.currentTime;
  const q = shownQ;
  paused = { ask: asked, at: q && q.pass >= 0 ? { s: q.s, pass: q.pass } : shownBrk ? { s: T.secStart, pass: shownBrk.pass } : null };
  asked = null;
  endTakeRun(now, run);
  if (run && run.seg) {
    run.done += now - run.seg;
    run.seg = 0;
  }
  pitchUI.pause(now);
  T.stop();
  keyboard.playStopped();
  pump.stop();
  keepAwake();
  setPlayUI();
  // The line Play goes on from: in the count-in or a break between rounds, the first of the lines
  // (until 2026-12-25 the count-in went on saying "In 3", and a break showed the last line).
  setLine(parsed.lineOfBeat[paused.at ? paused.at.s : T.secStart] ?? 0, 'Paused', true);
  rewaz.paused();
}

/** Go on after a pause. */
function resume(): void {
  const p = paused;
  if (!p) return;
  paused = null;
  const keep = { line: lineCheck, from: fromHere };
  play(p.ask, p.at);
  if (!playing()) return;
  rewaz.resumed();
  lineCheck = keep.line;
  fromHere = keep.from;
  if (keep.line >= 0) boxes.linePlaying(keep.line);
  else if (keep.from >= 0) boxes.linePlaying(keep.from, true);
}

/** The deck's play button and the space bar: play, pause, go on. In the break before a rewaz
 * item, it starts the item now, as Skip and full screen's Start now do (Stop ends the rewaz). */
function userToggle(): void {
  if (playing()) pause();
  else if (paused) resume();
  else if (rewaz.active) rewaz.now();
  else play();
}
/** The deck's Stop button: stops playing, a pause, or a rewaz. */
function userStop(): void {
  stop();
  rewaz.cancel();
  clearOverride();
}
/** Restart: what is playing or paused, again from its start (not in a rewaz). */
function userRestart(): void {
  if (!active() || rewaz.active) return;
  const ask = asked ?? paused?.ask;
  const line = lineCheck;
  const from = fromHere;
  stop(true);
  if (line >= 0) playLine(line);
  else if (from >= 0) userPlay(from);
  else if (ask) play(ask);
}
/** The line the editor's Play is playing on its own, and the line a "play from here" started
 * at, or −1. */
let lineCheck = -1;
let fromHere = -1;
/** The editor's Play on a line: that line once, at its tempo, with no count-in (or Stop). */
function playLine(n: number): void {
  const again = lineCheck === n && active();
  stop(true);
  rewaz.cancel();
  clearOverride();
  if (again) {
    showIdle();
    return;
  }
  // The text may have changed a moment ago (it is parsed after a pause while typing).
  clearTimeout(parseTimer);
  reparse(true);
  itemOverride = { countIn: false };
  play({ from: n, to: n, loop: true, rounds: 1, check: true });
  if (!playing()) {
    clearOverride();
    return;
  }
  lineCheck = n;
  boxes.linePlaying(n);
}

/** Play from line n to the end of the song, once (a line number on the sheet, or the
 * editor's "play from here"), ending any rewaz; the Lines to practise stay as they are. The
 * editor's button stops it again. */
function userPlay(n: number): void {
  const again = fromHere === n && active();
  stop(true);
  rewaz.cancel();
  clearOverride();
  if (again) {
    showIdle();
    return;
  }
  // From the editor, the text may have changed a moment ago.
  if (!$('#edit').hidden) {
    clearTimeout(parseTimer);
    reparse(true);
  }
  play({ from: n, to: parsed.noteLines.length - 1, loop: false });
  if (!playing()) return;
  fromHere = n;
  boxes.linePlaying(n, true);
}

/** The tempo at the top, Default ticked while it is each song's own, and full screen's chip. */
function showTempo(t: number): void {
  input('#tempoNum').value = String(t);
  input('#tempoRange').value = String(t);
  input('#tempoDef').checked = nowOf().tempo == null;
  $('#fullTempo').textContent = 'Tempo ' + t;
  renderLength();
}
function clearOverride(): void {
  if (!itemOverride) return;
  const was = itemOverride;
  itemOverride = null;
  if (!current) return;
  showTempo(shownTempo());
  // What the top panel sets comes back after a take played as it was sung.
  if (was.asTaken || was.sa) showPlayedSa();
  if (was.asTaken) {
    renderSoundControls();
    if (topNow.taal) reparse(true);
  }
}
/** Sa as it plays (a take's, while one plays back), in the deck and on the keys. */
function showPlayedSa(): void {
  showSaPick();
  renderKeys();
}

/** Play a rewaz item: its song, its lines for its rounds, at its tempo, with its guide; in the Sa,
 * tempo, taal and rhythm speed set at the top, where they are. */
function playItem(it: RoutineItem, gap: number): boolean {
  const s = songs.get(it.song) || EXERCISES.find((x) => x.id === it.song);
  if (!s) return false;
  const same = s.id === current.id;
  runnerLoading = true;
  try {
    if (!same) loadSong(s);
  } finally {
    runnerLoading = false;
  }
  switchTab('practice');
  if (!parsed.noteLines.length) return false;
  const [a, b] = itemLines(it, parsed.noteLines.length);
  const g = it.guide;
  itemOverride = { tempo: it.tempo, guide: g === 'off' ? 'off' : g && sound.guide === 'off' ? 'full' : undefined, guideLoop: g && g !== 'off' ? g : undefined };
  showTempo(shownTempo());
  play({ from: a, to: b, loop: true, rounds: it.rounds, gap });
  return playing();
}

/** Each notes line's number and first beats, as the line pickers show them. */
function lineLabels(P: ParsedSong): string[] {
  return P.noteLines.map((l) => l.n + 1 + ' · ' + l.beats.slice(0, 6).map((b) => V.plainBeat(b, prefs.script)).join(' ') + (l.beats.length > 6 ? ' …' : ''));
}
/** A rewaz item's song: its lines, tempo, cycle and title, worked out once per version. */
const itemSongs = new Map<string, { key: string; song: ItemSong }>();
function itemSong(id: string): ItemSong | null {
  const s = songs.get(id) || EXERCISES.find((x) => x.id === id);
  if (!s) return null;
  const key = [s.title, s.taal, s.tempo, prefs.script, s.text].join('\u0000');
  const had = itemSongs.get(id);
  if (had && had.key === key) return had.song;
  const P = parseSong(s.text);
  const song: ItemSong = { tempo: s.tempo, lineBeats: P.noteLines.map((l) => l.beats.length), cycle: taalInfo(s.taal).cycle, labels: lineLabels(P), title: s.title };
  itemSongs.set(id, { key, song });
  return song;
}

function tick(): void {
  T?.tick();
}

/** Each frame: show the latest beat whose time has come, allowing for output latency (Bluetooth),
 * and end the run when its sound has. `late`: from the timer, as the page is not being drawn
 * (hidden, or behind another window), so the pitch check's scoring is kept up here too. */
function frame(late: boolean): void {
  if (!T || !T.playing) return;
  if (late) pitchUI.catchUp();
  const ctx = T.E.ctx as AudioContext;
  const now = ctx.currentTime - ((ctx.outputLatency || 0) + (ctx.baseLatency || 0));
  const cur = T.takeDue(now);
  if (cur) {
    if ('end' in cur) {
      if (run) run.end = cur.time;
      leftAt = { secs: 0, time: cur.time };
      clearHighlight();
      shownQ = null;
      lines.playhead(-1, 0);
      if (lastLine >= 0) setLine(lastLine, 'Done', false);
      markTaal(cur.p);
    } else if ('brk' in cur) {
      // A break between rounds: the first line waits, counting down the seconds.
      shownQ = null;
      shownBrk = cur;
      brkShown = -1;
      leftAt = { secs: cur.until - cur.time + T.secondsLeft(T.secStart, cur.pass, true), time: cur.time };
      clearHighlight();
      lines.playhead(-1, 0);
      markTaal(-1);
      boxes.markBeat(-1);
      if (prefs.showKeys) markKeys(-1, T.secStart);
    } else {
      if (cur.pass >= 0) shownBrk = null;
      // A count-in beat after a break leads to that break's round.
      leftAt = { secs: T.secondsLeft(cur.s, cur.pass >= 0 ? cur.pass : (shownBrk?.pass ?? 0)), time: cur.time };
      trackRun(cur, ctx.currentTime);
      showBeat(cur);
    }
  }
  if (leftAt) showLeft(leftAt.secs - (now - leftAt.time));
  if (shownBrk && !shownQ) {
    const left = Math.max(1, Math.ceil(shownBrk.until - now));
    if (left !== brkShown) {
      brkShown = left;
      setLine(parsed.lineOfBeat[T.secStart] ?? 0, 'Break ' + left, true);
      rewaz.rest(shownBrk.pass, left);
    }
  }
  // The playhead moves through the beat sounding, and the taal figure's edges draw on.
  const q = shownQ;
  if (q) {
    const f = (now - q.time) / (60 / q.tempo);
    if (q.pass >= 0) lines.playhead(q.s, f);
    lines.taalFrac(f);
  }
  if (T.endAt && ctx.currentTime >= T.endAt) stop(true, true);
}

/** The time left beside the title, to the second (null: hidden), and the whole rewaz's in its
 * bar; a loop with no end says it is this round's. Paused, it stays as it was. */
function showLeft(secs: number | null): void {
  const n = secs == null ? -1 : Math.max(0, Math.ceil(secs - 1e-6));
  if (n === leftShown) return;
  leftShown = n;
  const el = $('#songLeft');
  el.hidden = n < 0;
  if (n < 0) return;
  const pass = shownQ && shownQ.pass >= 0 ? shownQ.pass : (shownBrk?.pass ?? 0);
  el.textContent = V.leftText(n, T?.secondsTotal(pass)) + (T && T.loop && !T.rounds ? ' in this round' : '');
  rewaz.left(n);
}

/** The line playing (or that playing would start at) and what its number box says, on the
 * sheet and, for full screen, in the title's bar: the line of the song's lines and the round
 * of the rounds while the lines loop. */
function setLine(n: number, state: string, playing: boolean): void {
  lines.current(n, state, playing);
  if (shownQ && shownQ.pass >= 0) wherePass = shownQ.pass;
  else if (shownBrk) wherePass = shownBrk.pass;
  const t = whereText(n, parsed.noteLines.length, T && active() && T.loop ? { pass: wherePass, rounds: T.rounds } : null);
  const el = $('#fullWhere');
  if (el.textContent !== t) el.textContent = t;
}

/** The screen kept on, and so the computer kept from sleeping (Rinat, 2026-10-31; 2026-11-05:
 * in a rewaz in full screen "the screen turned off. the app should stop the screen being turned
 * off and also prevent pc from falling asleep when playing anything whether fullscreen or not"):
 * while a song or a take plays, through a rewaz and its breaks, and all the while full screen is
 * on. The browser lets go of it whenever the page is hidden, and can refuse it, so it is asked for
 * again every few seconds while it is wanted (until then it was asked for only as playing
 * started, full screen opened or the page came back into view). */
const wantAwake = (): boolean => playing() || full.on || rewaz.active || takePlay?.how === 'me';
let waking = false;
async function wake(): Promise<void> {
  if (waking || (wakeLock && !wakeLock.released) || !navigator.wakeLock || document.visibilityState !== 'visible') return;
  waking = true;
  try {
    const s = await navigator.wakeLock.request('screen');
    if (wantAwake()) {
      wakeLock = s;
      s.addEventListener('release', () => {
        if (wakeLock === s) wakeLock = null;
      });
    } else void s.release();
  } catch {
    wakeLock = null;
  } finally {
    waking = false;
  }
}
/** Ask for the screen to be kept on, or let it go, as wanted now. */
function keepAwake(): void {
  if (wantAwake()) void wake();
  else unwake();
}
function unwake(): void {
  if (wantAwake()) return;
  try {
    if (wakeLock) void wakeLock.release();
  } catch {
    // already released
  }
  wakeLock = null;
}

// ── Practice log: each play is logged when it stops, if it ran long enough ───

interface Run {
  song: string;
  title: string;
  from: number;
  to: number;
  loop: boolean;
  tempo: number;
  top: number;
  /** AudioContext time of the first beat after the count-in (0 until it sounds), and the
   * wall-clock time it matches. */
  first: number;
  wall: number;
  /** When the stretch playing now began (0 until its first beat sounds, and while paused),
   * and the seconds played in stretches before a pause. */
  seg: number;
  done: number;
  /** Furthest round and line reached; when the song ended, the time it did. */
  pass: number;
  line: number;
  end: number;
  /** The song and settings as played, for the session's detail. */
  played: PlayedSong;
  settings: PlayedSettings;
}
let run: Run | null = null;

function startRun(from: number, to: number, loop: boolean): void {
  const t = baseTempoAt(parsed.noteLines[from]?.start ?? 0);
  const s = soundSource;
  run = {
    song: current.id, title: current.title, from, to, loop, tempo: t, top: t, first: 0, wall: 0, seg: 0, done: 0, pass: 0, line: from, end: 0,
    played: { title: current.title, taal: pickedTaal() || current.taal, tempo: songSource.tempo, text: current.text, saHz: saFreq(songSource), sa: V.saWords(songSource) },
    settings: { guide: s.guide, guideLoop: s.guideLoop, countIn: !!s.countIn, ...(T?.gap ? { gap: T.gap } : {}) },
  };
  $('#pAfter').hidden = true;
}

/** The Sa pickers at the top and in full screen's bar: "Song's own", naming the open song's, or
 * the Sa picked there (a take's while one plays back); and full screen's chip, saying the Sa that
 * plays. */
function showSaPick(): void {
  if (!current) return;
  const played = nowOf().sa ?? itemOverride?.sa;
  const ownName = V.saKeyName(current.saKey, current.saOct);
  for (const s of [select('#saPick'), select('#fullSa')]) {
    const first = s.options[0];
    if (first) first.textContent = 'Song’s own (' + ownName + ' · ' + (V.KEYS[current.saKey]?.[1] ?? '') + ')';
    s.value = played ? V.saValue(played) : '';
  }
  $('#fullSaText').textContent = 'Sa ' + V.saKeyName(songSource.saKey, songSource.saOct);
}
/** Sa picked at the top, or in full screen's bar: for every song until the page is refreshed, or
 * each song's own again (''). */
function pickSa(v: string): void {
  setNow({ sa: v === '' ? undefined : V.saFromValue(v) });
  showPlayedSa();
  if (!playing()) showIdle();
  T?.retune();
}

/** A beat is showing: note how far the practice has got. */
function trackRun(q: BeatEntry, ctxNow: number): void {
  if (!run || q.pass < 0) return;
  if (!run.first) {
    run.first = q.time;
    run.wall = Date.now() - (ctxNow - q.time) * 1000;
  }
  if (!run.seg) run.seg = q.time;
  run.pass = Math.max(run.pass, q.pass);
  run.top = Math.max(run.top, q.tempo);
  run.line = Math.max(run.line, parsed.lineOfBeat[q.s] ?? 0);
}

/** Playing stopped at AudioContext time `at`: log it, with any pitch scores, unless it was
 * only a quick listen. */
function endRun(at: number, pitch: { score: number; lines: [number, number][]; detail: PitchDetail | null } | null): void {
  const r = run;
  run = null;
  if (!r || !r.first || takePlay) return;
  const secs = r.done + (r.seg ? (r.end || at) - r.seg : 0);
  if (secs < MIN_LOG_SECS) return;
  const e: LogEntry = {
    at: Math.round(r.wall), secs: Math.round(secs), song: r.song, title: r.title,
    from: r.from, to: r.loop ? r.to : r.line, loop: r.loop, rounds: r.loop ? r.pass + 1 : 1, tempo: r.tempo, top: r.top,
  };
  if (pitch && Number.isFinite(pitch.score)) {
    e.score = pitch.score;
    e.lines = pitch.lines;
    const notes = pitch.detail ? noteTally(pitch.detail.notes) : [];
    if (notes.length) e.notes = notes;
  }
  if (rewaz.active) e.routine = rewaz.name;
  // In the log at once, and kept in the background: if it could not be, that is said, not passed
  // over (until 2026-11-15 a session that could not be stored was dropped without a word).
  const saved = logStore.add(e);
  const shown = logStore.load().some((x) => x.at === e.at);
  practised.set(e.song, e.at);
  songsView.render();
  progressView.render();
  renderSongProgress();
  const d: SessionDetail = { at: e.at, song: e.song, played: r.played, settings: r.settings };
  if (pitch?.detail) d.pitch = pitch.detail;
  void keepSession(d);
  if (d.pitch) {
    lastSession = e.at;
    $('#pAfter').hidden = false;
  }
  void saved.then((res) => {
    if (res === 'ok') {
      if (!shown) logChanged();
      else showBackupNote();
      keepData();
      return;
    }
    logChanged();
    if (lastSession === e.at) {
      lastSession = 0;
      $('#pAfter').hidden = true;
    }
    showFileBar('This session of ‘' + e.title + '’ could not be kept in Progress: ' + logError(res));
  });
}

// ── Sessions: each one's detail, its report and its file for AI ──────────────

/** The session last logged with the pitch check, for the buttons under the lines. */
let lastSession = 0;

/** The sessions' store, opened once; a day's sessions read together all wait for it. */
const sessionsDB = openOnce(() => (typeof indexedDB === 'undefined' ? Promise.resolve(null) : SessionStore.open()));

/** Keep a session's detail (Rinat, 2026-10-20); if the browser will not store it, the log still
 * has its summary, and a run with the pitch check says so under the lines. */
async function keepSession(d: SessionDetail): Promise<void> {
  let kept = false;
  try {
    const db = await sessionsDB();
    if (db) {
      await db.add(d);
      kept = true;
    }
  } catch {
    // Not kept: said below.
  }
  if (!kept && d.pitch) setFileStatus('This run’s note-by-note detail could not be kept: this browser would not store it. The session itself is still in Progress.', '#pMsg');
}

/** All a session's report and file for AI need, by its log entry's `at`. */
async function sessionInput(at: number): Promise<SessionFileInput | null> {
  const log = logStore.load();
  const e = log.find((x) => x.at === at);
  if (!e) return null;
  let detail: SessionDetail | null = null;
  try {
    detail = (await (await sessionsDB())?.get(at)) ?? null;
  } catch {
    detail = null;
  }
  const s = asPlayed(e.song === current.id ? current : songs.get(e.song) || EXERCISES.find((x) => x.id === e.song));
  const songNow = s ? { title: s.title, taal: s.taal, tempo: s.tempo, text: s.text, saHz: saFreq(s), sa: V.saWords(s) } : null;
  return { e, detail, ins: analyse(e, detail, log), songNow, earlier: log.filter((x) => x.song === e.song && x.at < e.at), made: Date.now() };
}

/** A session's report, in a new tab (opened at once, inside the tap, so it is not blocked);
 * where tabs cannot be opened, saved as a file. */
async function openReport(at: number, say: (t: string) => void): Promise<void> {
  let w: Window | null = null;
  try {
    w = window.open('', '_blank');
  } catch {
    w = null;
  }
  say('Making the report…');
  const o = await sessionInput(at);
  if (!o) {
    w?.close();
    say('That session is no longer in the practice log.');
    return;
  }
  const html = reportHTML({ ...o, script: prefs.script });
  if (w) {
    w.location.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    say('The report is open in a new tab.');
  } else {
    void offerFile(exportName(stamp(o.e.at), o.e.title || 'Session', 'Report'), new Blob([html], { type: 'text/html' }), say);
  }
}

/** Sessions logged before the log kept their notes of the scale (2026-10-20) get them from
 * their detail, so that Pitch's note by note counts them. */
async function backfillNotes(): Promise<void> {
  try {
    await logStore.ready;
    const want = logStore.load().filter((e) => e.score != null && !e.notes);
    if (!want.length) return;
    const db = await sessionsDB();
    if (!db) return;
    const kept = new Set(await db.keys());
    const found = new Map<number, NonNullable<LogEntry['notes']>>();
    for (const e of want) {
      if (!kept.has(e.at)) continue;
      const d = await db.get(e.at);
      const notes = d?.pitch ? noteTally(d.pitch.notes) : [];
      if (notes.length) found.set(e.at, notes);
    }
    if (found.size && (await logStore.setNotes(found)) === 'ok') {
      progressView.render();
      renderSongProgress();
    }
  } catch {
    // Nothing lost: note by note leaves those sessions out, and says so.
  }
}

/** All the practice data as one file (Progress): every session's summary, with the detail
 * kept, and a brief for an AI. */
async function exportAll(say: (t: string) => void): Promise<void> {
  say('Gathering your practice data…');
  await logStore.ready;
  const log = logStore.load();
  let sessions: SessionDetail[] = [];
  try {
    sessions = (await (await sessionsDB())?.all()) ?? [];
  } catch {
    sessions = [];
  }
  const now = Date.now();
  void offerFile(exportName(stamp(now), 'All practice', 'Data'), new Blob(practiceFileParts(log, sessions, today(), now), { type: 'application/json' }), say);
}

/** One session deleted (its bin in Progress's History, asked first): its log entry and its
 * detail, for a session that was interrupted. */
async function removeSession(at: number): Promise<void> {
  const say = (t: string) => setFileStatus(t, '#pgStatus');
  const e = logStore.load().find((x) => x.at === at);
  if (!e) return;
  if ((await logStore.remove(at)) !== 'ok') {
    say('That session could not be deleted: this browser blocked it. Nothing has changed.');
    return;
  }
  try {
    await (await sessionsDB())?.remove(at);
  } catch {
    // The log entry is gone, so nothing shows the detail left behind.
  }
  practised = lastPractised(logStore.load());
  if (lastSession === at) {
    lastSession = 0;
    $('#pAfter').hidden = true;
  }
  songsView.render();
  const d = new Date(at);
  say('Deleted the session of ‘' + e.title + '’ at ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + '.');
}

/** Start afresh (Progress, asked first): the practice log and every session's detail deleted.
 * Songs, routines, takes and settings stay. */
async function wipePractice(): Promise<void> {
  const say = (t: string) => setFileStatus(t, '#pgStatus');
  if ((await logStore.clear()) !== 'ok') {
    say('The practice history could not be deleted: this browser blocked it. Nothing has changed.');
    return;
  }
  try {
    await (await sessionsDB())?.clear();
  } catch {
    // The log is gone, so nothing shows a detail left behind; the oldest go past 1,000 anyway.
  }
  practised = lastPractised([]);
  lastSession = 0;
  $('#pAfter').hidden = true;
  songsView.render();
  say('Your practice history is deleted: Progress starts afresh with your next practice.');
}

/** A song as it plays: a built-in exercise in your Sa, as opening it does (2026-10-28: a day's
 * file without its sessions' detail said the exercises were in C, the Sa they are stored in). */
function asPlayed<S extends { example?: boolean }>(found: S | undefined): S | undefined {
  return found?.example && (found as object) !== current && prefs.mySa ? { ...found, ...prefs.mySa } : found;
}

/** All a song's report and its file for AI need: its sessions, with the detail kept of the
 * latest `most`. */
async function songInput(id: string, most = 60): Promise<SongReportInput | null> {
  const entries = logStore.load().filter((e) => e.song === id);
  if (!entries.length) return null;
  const details = new Map<number, SessionDetail>();
  try {
    const db = await sessionsDB();
    if (db) {
      const kept = new Set(await db.keys());
      for (const e of entries.slice(-most)) {
        if (!kept.has(e.at)) continue;
        const d = await db.get(e.at);
        if (d) details.set(e.at, d);
      }
    }
  } catch {
    // The report and the file say what the log has.
  }
  const s = asPlayed(id === current.id ? current : songs.get(id) || EXERCISES.find((x) => x.id === id));
  return {
    song: id, title: s?.title ?? entries[entries.length - 1]!.title, exercise: !!(s && (s.example || s.exercise)),
    songNow: s ? { taal: s.taal, tempo: s.tempo, text: s.text, saKey: s.saKey } : null, entries, details, now: Date.now(), script: prefs.script,
  };
}

/** A song's report, in a new tab (opened inside the tap, so it is not blocked). */
async function openSongReport(id: string, say = (t: string) => setFileStatus(t, '#pgStatus')): Promise<void> {
  let w: Window | null = null;
  try {
    w = window.open('', '_blank');
  } catch {
    w = null;
  }
  say('Making the report…');
  const o = await songInput(id);
  if (!o) {
    w?.close();
    say('That song is no longer in the practice log.');
    return;
  }
  const html = songReportHTML(o);
  const name = songFileName(o.now, o.title, 'Report');
  if (w) {
    w.location.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    say('The report is open in a new tab.');
  } else void offerFile(name, new Blob([html], { type: 'text/html' }), say);
}

/** A song's sessions as a file for AI, with the detail of all of them kept. */
async function saveSongForAI(id: string, say = (t: string) => setFileStatus(t, '#pgStatus')): Promise<void> {
  const o = await songInput(id, Infinity);
  if (!o) {
    say('That song is no longer in the practice log.');
    return;
  }
  void offerFile(songFileName(o.now, o.title, 'Data'), new Blob(practiceFileParts(o.entries, Array.from(o.details.values()), today(), o.now, o.title), { type: 'application/json' }), say);
}

/** All a day's report and file for AI need: each of its sessions, oldest first (by day number,
 * as Progress groups them). */
async function dayInputs(day: number): Promise<SessionFileInput[]> {
  const ats = logStore.load().filter((e) => dayNumber(e.at) === day).map((e) => e.at);
  return (await Promise.all(ats.map(sessionInput))).filter((o): o is SessionFileInput => !!o);
}

/** A day's sessions as one file for AI, saved. */
async function saveDayForAI(day: number): Promise<void> {
  const say = (t: string) => setFileStatus(t, '#pgStatus');
  say('Gathering the day’s sessions…');
  const inputs = await dayInputs(day);
  if (!inputs.length) {
    say('That day is no longer in the practice log.');
    return;
  }
  const d = new Date(inputs[0]!.e.at);
  const date = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  void offerFile(dayFileName(d.getTime(), inputs.length), new Blob(dayFileParts(inputs, date, Date.now()), { type: 'application/json' }), say);
}

/** A day's report, in a new tab (opened inside the tap, so it is not blocked). */
async function openDayReport(day: number): Promise<void> {
  const say = (t: string) => setFileStatus(t, '#pgStatus');
  let w: Window | null = null;
  try {
    w = window.open('', '_blank');
  } catch {
    w = null;
  }
  say('Making the report…');
  const inputs = await dayInputs(day);
  if (!inputs.length) {
    w?.close();
    say('That day is no longer in the practice log.');
    return;
  }
  const html = dayReportHTML({ inputs, now: Date.now(), script: prefs.script });
  if (w) {
    w.location.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    say('The report is open in a new tab.');
  } else void offerFile(dayReportName(inputs), new Blob([html], { type: 'text/html' }), say);
}

/** A day's sessions deleted (the bin on its row in History, asked first): their log entries and
 * their detail. */
async function removeDay(day: number): Promise<void> {
  const say = (t: string) => setFileStatus(t, '#pgStatus');
  const ats = logStore.load().filter((e) => dayNumber(e.at) === day).map((e) => e.at);
  if (!ats.length) return;
  if ((await logStore.remove(ats)) !== 'ok') {
    say('That day could not be deleted: this browser blocked it. Nothing has changed.');
    return;
  }
  try {
    const db = await sessionsDB();
    for (const at of ats) await db?.remove(at);
  } catch {
    // The log entries are gone, so nothing shows the detail left behind.
  }
  practised = lastPractised(logStore.load());
  if (ats.includes(lastSession)) {
    lastSession = 0;
    $('#pAfter').hidden = true;
  }
  songsView.render();
  const d = new Date(ats[0]!);
  say('Deleted ' + (ats.length === 1 ? 'the session' : 'all ' + ats.length + ' sessions') + ' of ' + d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) + '.');
}

/** A session's file for AI, saved. */
async function saveForAI(at: number, say: (t: string) => void): Promise<void> {
  const o = await sessionInput(at);
  if (!o) {
    say('That session is no longer in the practice log.');
    return;
  }
  void offerFile(aiFileName(o.e), aiFileText(o), say);
}

// ── Rendering ────────────────────────────────────────────────────────────────

/** The editor's preview sheet (Free text), and the Practice view's lines. */
function renderSheets(): void {
  $('#sheetE').innerHTML = V.sheetHTML(parsed, ownTaals, 0, current.example, prefs.script);
  beatEls.clear();
  for (const el of $$('#sheetE .beat[data-b]')) {
    const g = +el.dataset.b!;
    if (!beatEls.has(g)) beatEls.set(g, []);
    beatEls.get(g)!.push(el);
  }
  curEls = [];
  lines.render();
}

/** The taal playing would start in: the from-line's. */
const idleTaal = (): TaalInfo => taals.line(+select('#fromLine').value || 0).T;
/** The taal figure beside the line playing: the taal playing, or the one playing would start in. */
function renderTaal(T: TaalInfo = playing() && stripTaal ? stripTaal : idleTaal()): void {
  stripTaal = T;
  lines.taal(T);
  $('#fullTaal').textContent = T.name;
}

function markTaal(p: number): void {
  lines.taalBeat(p);
}
function clearHighlight(): void {
  for (const el of curEls) el.classList.remove('now');
  curEls = [];
  lines.beat(-1);
}
function highlight(g: number): void {
  clearHighlight();
  curEls = beatEls.get(g) || [];
  for (const el of curEls) el.classList.add('now');
  const ln = parsed.lineOfBeat[g];
  if (ln !== lastLine) {
    lastLine = ln ?? -1;
    markSection();
    for (const sheet of [$('#sheetE')]) {
      if (!sheet.offsetParent) continue;
      const row = sheet.querySelector<HTMLElement>('.line[data-n="' + ln + '"]');
      if (!row) continue;
      const top = row.offsetTop;
      const bot = top + row.offsetHeight;
      if (top < sheet.scrollTop || bot > sheet.scrollTop + sheet.clientHeight) {
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        sheet.scrollTo({ top: Math.max(0, top - 24), behavior: reduce ? 'auto' : 'smooth' });
      }
    }
  }
  lines.beat(g);
}

/** A message over the lines, only when there is something wrong (nothing to play, no sound):
 * what is playing shows on the lines themselves. */
function showMessage(text: string): void {
  const el = $('#plMsg');
  el.hidden = !text;
  if (el.textContent !== text) el.textContent = text;
}
/** What the number box of the line playing says: the round when looping, "Your turn" when the
 * guide leaves the line to the singer (every other round), else Now. */
function lineState(q: BeatEntry): string {
  if (T?.loop && !q.guide && soundSource.guide !== 'off') return 'Your turn';
  return T?.loop && q.pass > 0 ? 'Round ' + (q.pass + 1) : 'Now';
}
function showBeat(q: BeatEntry): void {
  shownQ = q;
  // Where the taal changes, the strip changes with it (the count-in is in the first beat's).
  const tq = taals.beat(q.pass < 0 ? (T?.secStart ?? 0) : q.s).T;
  if (tq.id !== stripTaal?.id) renderTaal(tq);
  markTaal(q.p);
  fx.beat(beatKind(tq.markAt.get(q.p)), q.pass < 0 ? null : fxNote(q.s), 60 / q.tempo);
  if (prefs.showKeys) markKeys(q.pass < 0 ? -1 : q.s, q.pass < 0 ? (T?.secStart ?? 0) : nextBeat(q.s));
  if (q.pass < 0) {
    // The count-in: the first line to sing waits, counting down.
    clearHighlight();
    setLine(parsed.lineOfBeat[T?.secStart ?? 0] ?? 0, 'In ' + ((T?.secStart ?? 0) - q.raw), true);
  } else {
    setLine(parsed.lineOfBeat[q.s] ?? 0, lineState(q), true);
    highlight(q.s);
    deckBeat = q.s;
  }
  boxes.markBeat(q.pass < 0 ? -1 : q.s);
  // The deck follows the tempo of the section playing (not while it is being changed).
  const t = shownTempo();
  const busy = document.activeElement === input('#tempoRange') || document.activeElement === input('#tempoNum');
  if (!busy && input('#tempoNum').value !== String(t)) showTempo(t);
  // The count-in after a break is the next round's.
  if (q.pass < 0 && shownBrk) rewaz.rest(shownBrk.pass, 0);
  else rewaz.beat(q.pass);
}
function showIdle(): void {
  // Paused, the lines stay where they were.
  if (paused) return;
  if (idleTaal().id !== stripTaal?.id) renderTaal(idleTaal());
  markTaal(-1);
  lines.playhead(-1, 0);
  if (parsed.noteLines.length) setLine(clamp(+select('#fromLine').value || 0, 0, parsed.noteLines.length - 1), 'Start', false);
  if (prefs.showKeys) {
    const first = parsed.noteLines[+select('#fromLine').value || 0]?.start ?? -1;
    markKeys(-1, first);
  }
  markSection();
  showTempo(shownTempo());
  showMessage('');
}

/** The Lines to practise: "The whole song", or a line picked and "to" another from it on, as a
 * rewaz item's are; kept when the song's text changes (`keep`), else the whole song. */
function renderLineSelects(keep: boolean): void {
  const f = select('#fromLine').value;
  const was = keep && f !== '' ? { from: +f, to: +select('#toLine').value } : null;
  select('#fromLine').innerHTML = '<option value="">The whole song</option>' + (parsed.noteLines.length ? V.lineOptionsHTML(parsed, prefs.script) : '');
  setLinePick(was ? was.from : null, was ? was.to : 0);
}
function setLinePick(from: number | null, to: number): void {
  const p = V.linesPicked(from, to, parsed.noteLines.length);
  select('#fromLine').value = p.whole ? '' : String(p.from);
  select('#toLine').innerHTML = p.whole ? '' : lineLabels(parsed).map((t, n) => (n >= p.from ? '<option value="' + n + '">' + V.esc(t) + '</option>' : '')).join('');
  select('#toLine').value = String(p.to);
  select('#toLine').hidden = $('#toLab').hidden = p.whole;
}

let issueList: V.IssueTarget[] = [];
/** The checker's dismissed warnings listed, to bring one back. */
let showDismissed = false;
/** The checker panel. On one of the user's songs a warning can be dismissed; it stays hidden
 * while its line's notes stay the same (the dismissal is kept with the song). */
function renderIssues(): void {
  const dis = current && !current.example ? { dismissed: new Set(current.dismissed || []), showDismissed } : undefined;
  const r = V.issuesHTML(parsed, ownTaals, 0, prefs.script, dis);
  issueList = r.list;
  $('#issues').innerHTML = r.html;
}
function issueRange(it: V.IssueTarget): [number, number] | null {
  if (it.kind === 'octave') return [it.notes[0]!.cs, it.notes[it.notes.length - 1]!.ce];
  const a = parsed.beatList[it.g];
  const b = parsed.beatList[it.g2];
  return a && b ? [a.a, b.b] : null;
}

function renderNoteButtons(): void {
  $('#padKeys').innerHTML = V.padHTML(insOct, prefs.script, !boxesMode());
  $('#ffKeys').innerHTML = V.dockKeysHTML(insOct, prefs.script, !boxesMode());
  $('#ffNotes').dataset.oct = String(insOct);
  $('#ffOct').textContent = V.padOctaveWord(insOct);
  $('#padOct').textContent = V.PAD_OCTAVES[insOct] ?? '';
  // Each octave has a colour of its own (styles: --oc), the side buttons that of the next.
  $('#pad').dataset.oct = String(insOct);
  const lower = $<HTMLButtonElement>('#padLower');
  const upper = $<HTMLButtonElement>('#padUpper');
  // Each side button names the octave it moves to; at either end it is off and names that end.
  const down = Math.max(insOct - 1, V.PAD_LOWEST);
  const up = Math.min(insOct + 1, V.PAD_HIGHEST);
  lower.disabled = insOct <= V.PAD_LOWEST;
  upper.disabled = insOct >= V.PAD_HIGHEST;
  lower.dataset.oct = String(down);
  upper.dataset.oct = String(up);
  $('#padLowerLab').textContent = V.padOctaveWord(down);
  $('#padUpperLab').textContent = V.padOctaveWord(up);
  lower.setAttribute('aria-label', 'Notes in the ' + V.padOctaveWord(down).toLowerCase() + ' octave');
  upper.setAttribute('aria-label', 'Notes in the ' + V.padOctaveWord(up).toLowerCase() + ' octave');
  // The dock's octave buttons, as the pad's.
  for (const [b, lab] of [[$<HTMLButtonElement>('#ffLower'), $('#ffLowerLab')], [$<HTMLButtonElement>('#ffUpper'), $('#ffUpperLab')]] as const) {
    const of = b.id === 'ffLower' ? lower : upper;
    b.disabled = of.disabled;
    b.dataset.oct = of.dataset.oct!;
    b.setAttribute('aria-label', of.getAttribute('aria-label')!);
    lab.textContent = V.padOctaveWord(+of.dataset.oct!);
  }
  renderPadSummary();
}
function renderStartOn(): void {
  $('#startOn').innerHTML = V.startOnOptionsHTML(taal);
  current.startOn = clamp(current.startOn, 1, taal.cycle);
  select('#startOn').value = String(current.startOn);
}
/** All the user's songs, their own exercises among them, by title. */
const ownSongs = () => Array.from(songs.values()).sort((a, b) => a.title.localeCompare(b.title));
/** The pickers' two groups: the user's songs, then the exercises (their own first); the
 * exercises listed first when the Music library shows them first. */
function pickerGroups(): { own: Song[]; exercises: readonly (Song | Exercise)[]; exFirst: boolean } {
  const all = ownSongs();
  return { own: all.filter((s) => !s.exercise), exercises: [...all.filter((s) => s.exercise), ...EXERCISES], exFirst: (prefs.libOrder ?? LIB_ORDER)[0] === 'ex' };
}
/** "song" or "exercise", for the open one's buttons and notes. */
const what = () => (current.example || current.exercise ? 'exercise' : 'song');
/** The song picker, and the views naming songs when one is showing: the Music library, Rewaz
 * and Progress. (Rewaz was left out: opened on a refresh it was drawn before the songs were
 * read, and said every song of the user's in a routine had been deleted until folded and
 * opened again; Rinat, 2026-10-30.) */
function renderLibrary(): void {
  if (current) songPick.render();
  songsView.render();
  rewaz.render();
  progressView.render();
}
/** The deck's buttons: Play (Pause while playing; Play again goes on after a pause), Stop and
 * Restart (not in a rewaz, which has its own Skip and Stop). */
function setPlayUI(): void {
  const b = $('#playBtn');
  const on = playing();
  b.classList.toggle('on', on);
  b.classList.toggle('paused', !!paused);
  b.setAttribute('aria-label', on ? 'Pause' : paused ? 'Go on' : 'Play');
  b.title = on ? 'Pause' : paused ? 'Go on from here' : 'Play';
  // Stop ends a rewaz in the break between its items too (it was greyed there until 2026-12-25).
  $<HTMLButtonElement>('#stopBtn').disabled = !active() && !rewaz.active;
  $<HTMLButtonElement>('#restartBtn').disabled = !active() || rewaz.active;
  // Sa is not changed while a song plays or is paused (Rinat, 2026-11-05: changed while playing,
  // the guide followed it but the voice line was still judged against the Sa it started in; a
  // run's notes, its report and its file for AI are all against one Sa). In the break between rewaz
  // items it can be (Rinat, 2026-11-13), for the items to come.
  for (const s of [select('#saPick'), select('#fullSa')]) {
    s.dataset.title ??= s.title;
    s.disabled = active();
    s.title = active() ? 'Stop to change Sa' : s.dataset.title;
  }
  $('#fullSaChip').classList.toggle('can', !active());
}
function setSeg(id: string, v: string | number): void {
  for (const b of $$('#' + id + ' button')) b.setAttribute('aria-pressed', String(b.dataset.v === String(v)));
}

// ── The sound: what every song shares, and each song's rhythm speed ──────────

/** The drone picker's value: off, the tanpura with its first string, or the harmonium. */
const droneValue = (s: SoundSettings): string => (s.droneVol <= 0 ? 'off' : s.droneType === 'harmonium' ? 'harmonium' : 'tanpura:' + s.tanTune);

/** The top section's harmonium, drone and rhythm controls: the sound as it will play. */
function renderSoundControls(): void {
  setSeg('reedSeg', sound.reeds);
  select('#droneSel').value = droneValue(sound);
  select('#beatSel').value = sound.beat;
  // The rhythm speed: the open song's own ("Half speed (song's own)": the speed first, so a phone's
  // narrow list still shows it), or one picked for every song.
  const sp = select('#speedSel');
  if (sp.options[0]) sp.options[0].textContent = V.SPEED_NAMES[savedSound.speed] + ' (song’s own)';
  sp.value = nowOf().speed ?? '';
  input('#fillsChk').checked = !!sound.fills;
  // The side instruments the rhythm's instrument can have.
  const r = V.layerChipsHTML(sound.beat, (sound.layers as Record<string, string[] | undefined>)[sound.beat] || []);
  $('#layerRow').hidden = r.hidden;
  $('#layerChips').innerHTML = r.html;
  const dl = input('#droneVol');
  dl.value = String(droneLevelOf(prefs));
  // Greyed with no drone: moving it could not bring one in.
  dl.disabled = sound.droneVol <= 0;
  dl.title = dl.disabled ? 'No drone here: choose one to set how loud it is' : 'How loud the drone is';
  $('#beatMute').setAttribute('aria-pressed', String(!!prefs.beatMute));
  input('#tablaVol').value = String(prefs.tablaVol);
  $('#nowWhat').textContent = what();
}

/** Edit notation's settings for how the song plays: its own, whatever the top panel has. */
function renderSongSettings(): void {
  if (!current) return;
  renderEditSummary();
  select('#edSa').value = V.saValue(current);
  input('#edTempo').value = String(current.tempo);
  select('#edSpeed').value = savedSound.speed;
}

/** The guide's slider and mute button (the device's, the same for every song). */
function renderGuide(): void {
  input('#guideVol').value = String(guideSlider(prefs));
  $('#guideMute').setAttribute('aria-pressed', String(prefs.guide === 'off'));
}

/**
 * The top panel set something, or put it back to each song's own (undefined): for every song and
 * rewaz item until the page is refreshed. Nothing here is saved. A tempo changes how long each
 * rewaz item takes.
 */
function setNow(patch: ForNow): void {
  topNow = withNow(topNow, patch);
  if ('tempo' in patch) redrawRewaz();
}
/** The Rewaz view drawn again on the next frame (its items' lengths follow the tempo at the top). */
let rewazFrame = 0;
function redrawRewaz(): void {
  cancelAnimationFrame(rewazFrame);
  rewazFrame = requestAnimationFrame(() => rewaz.render());
}

/**
 * The reeds, the drone, the instrument, its side instruments and the fills: the same for every
 * song and remembered on the device (Rinat, 2026-11-10: "so they won't change on refresh or on song
 * change"; "They day i want tabla, i would probably want tabla for all").
 */
function setShared(patch: Partial<SoundSettings>): void {
  const tune = sound.tanTune;
  Object.assign(prefs, patch);
  savePrefs();
  renderSoundControls();
  if ('beat' in patch) {
    renderTaal();
    T?.applyBeatLevel();
  }
  if ('reeds' in patch) T?.applyReeds();
  if ('droneVol' in patch) T?.applyDrone();
  if (sound.tanTune !== tune) T?.resetTanpura();
}
/**
 * The rhythm's speed, the one part of the sound a song keeps: at the top for every song until the
 * page is refreshed (undefined: each song's own again), or in Edit notation (`keep`) the song's
 * own, which a speed picked at the top still plays over. On a built-in exercise it goes as its
 * other edits do: not kept.
 */
function setSpeed(speed: SpeedName | undefined, keep: boolean): void {
  if (keep) {
    if (speed) changed('sound', { speed });
  } else setNow({ speed });
  renderSoundControls();
  renderSongSettings();
  renderTaal();
}
function wireSound(): void {
  const value = (e: Event) => (e.target as HTMLSelectElement).value;
  $('#reedSeg').addEventListener('click', (e) => {
    const b = segButton(e);
    if (b) setShared({ reeds: +b.dataset.v! as SoundSettings['reeds'] });
  });
  select('#beatSel').addEventListener('change', (e) => setShared({ beat: value(e) as BeatStyle }));
  input('#fillsChk').addEventListener('change', (e) => setShared({ fills: (e.target as HTMLInputElement).checked }));
  $('#layerChips').addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('button[data-layer]');
    if (!b) return;
    const st = prefs.beat;
    if (st !== 'tabla' && st !== 'dholak' && st !== 'kit') return;
    const list = new Set(prefs.layers[st]);
    if (!list.delete(b.dataset.layer!)) list.add(b.dataset.layer!);
    setShared({ layers: { ...prefs.layers, [st]: Array.from(list) } });
  });
  // The drone: off, the tanpura with its first string, or the harmonium.
  select('#droneSel').addEventListener('change', (e) => {
    const v = value(e);
    const vol = prefs.droneVol > 0 ? prefs.droneVol : 0.5;
    if (v === 'off') setShared({ droneVol: 0 });
    else if (v === 'harmonium') setShared({ droneType: 'harmonium', droneVol: vol });
    else setShared({ droneType: 'tanpura', tanTune: v.slice(-1) as TanTune, droneVol: vol });
  });
  const speedOf = (v: string): SpeedName => (v === 'half' || v === 'double' ? v : 'normal');
  select('#speedSel').addEventListener('change', (e) => setSpeed(value(e) === '' ? undefined : speedOf(value(e)), false));
  select('#edSpeed').addEventListener('change', (e) => setSpeed(speedOf(value(e)), true));
}

/** Set the open song's own Sa (Edit notation, or the Voice page); on an exercise it becomes your
 * Sa. A song playing or paused is stopped first: a run is judged against one Sa. */
function setSa(s: SaChoice): void {
  if (active()) stop();
  changed('saKey', s.saKey);
  changed('saOct', saOctOf(s.saOct));
  rememberExerciseSa();
  showPlayedSa();
  renderSongSettings();
  T?.retune();
  if (!playing()) showIdle();
}
/** A Sa changed on an exercise is kept as your Sa, for every exercise and new song. */
function rememberExerciseSa(): void {
  if (!current.example) return;
  prefs.mySa = { saKey: current.saKey, saOct: current.saOct };
  savePrefs();
}

// ── Takes: record while playing, play back against the guide ──────────────────

let recorder: Recorder | null = null;
/** "Record me" is on: each play is a take. */
let recArmed = false;
/** AudioContext time of the run's first scheduled beat (count-in included), −1 before it. */
let runFirst = -1;
/** What a take being recorded needs from its run. */
/** The take being recorded; `track`: one pass of the lines it plays, seconds. */
let takeRun: Omit<Take, 'id' | 'at' | 'secs' | 'rate' | 'rounds' | 'to'> & { at: number; track: number } | null = null;
/** The take playing back: with the guide (through the transport) or alone. */
let takePlay: { take: Take; how: 'guide' | 'me'; src: AudioBufferSourceNode | null } | null = null;
let takesShown: Take[] = [];
/** Every song's takes, as last listed on the Voice page. */
let allTakesShown: Take[] = [];
/** The Voice page's table: the takes ticked, the groups opened or folded, whether deleting the
 * ticked ones is being asked; and the take last deleted alone, for Undo. */
const takeSel = new Set<string>();
const takeOpen = new Map<string, boolean>();
let takeAsk = false;
let takeUndo: { take: Take; pcm: Int16Array } | null = null;

/** The takes' store, opened once; the lists drawn at the same moment all wait for it. */
const takes = openOnce(() => (typeof indexedDB === 'undefined' ? Promise.resolve(null) : TakeStore.open()));
/** The takes' message, in both lists; `undo` adds an Undo button (a take deleted alone). */
const setTakeStatus = (t: string, undo = false) => {
  for (const el of [$('#takesStatus'), $('#allTakesStatus')]) {
    el.textContent = t;
    if (undo) el.insertAdjacentHTML('beforeend', ' <button type="button" class="ibtn" data-act="undo">Undo</button>');
  }
};

function setRecUI(): void {
  const b = $('#recBtn');
  const live = recArmed && !!recorder?.recording;
  b.setAttribute('aria-pressed', String(recArmed));
  b.classList.toggle('live', live);
  $('#recLab').textContent = !recArmed ? 'Record me' : live ? 'Recording' : 'Recording on';
}

/** "Record me": open the microphone (and keep it open) or close it. */
async function toggleRecord(): Promise<void> {
  if (recArmed) {
    recArmed = false;
    if (recorder?.recording && T) await saveTake(recorder, T.E.ctx.currentTime, run);
    recorder?.close();
    recorder = null;
    setRecUI();
    void renderTakes();
    return;
  }
  const store = await takes();
  if (!store) {
    $('#takesBox').hidden = false;
    setTakeStatus('This browser cannot keep recordings (private browsing, or site data switched off).');
    return;
  }
  let ctx: AudioContext;
  try {
    ctx = ensureAudio().E.ctx as AudioContext;
    if (ctx.state !== 'running') void ctx.resume();
  } catch {
    setTakeStatus('Sound is unavailable in this browser.');
    return;
  }
  $('#recLab').textContent = 'Starting…';
  try {
    recorder = await Recorder.open(ctx);
  } catch (e) {
    recorder = null;
    setRecUI();
    $('#takesBox').hidden = false;
    setTakeStatus(micProblemText(e instanceof MicError ? e.problem : 'other'));
    return;
  }
  recArmed = true;
  setRecUI();
  void renderTakes();
  setTakeStatus('Recording is on: press Play, and each play becomes a take.');
  // Already playing: record from the next play.
}

/** A play has started: record it, if recording is on (not while a take plays back). `track`:
 * one pass of the lines it plays, seconds. */
function startTakeRun(from: number, loop: boolean, track: number): void {
  if (takePlay?.how === 'guide' && takePlay.src === null) startTakeVoice();
  if (!recArmed || !recorder || takePlay || runFirst < 0) {
    takeRun = null;
    return;
  }
  const s = soundSource;
  takeRun = {
    song: current.id, title: current.title, at: Date.now() + (runFirst - recorder.ctx.currentTime) * 1000, from, loop,
    tempo: current.tempo, countIn: !!s.countIn,
    lag: prefs.deviceLag ?? recorder.latency(), sig: textSig(current.text), track,
  };
  const flat = nowOf().tempo ?? itemOverride?.tempo;
  if (flat) takeRun.flat = flat;
  const sa = nowOf().sa ?? itemOverride?.sa;
  if (sa) takeRun.sa = sa;
  if (T?.gap) takeRun.gap = T.gap;
  recorder.begin(runFirst);
  setRecUI();
}

/** A play has stopped (at AudioContext time `at`): keep its take. */
function endTakeRun(at: number, r: typeof run): void {
  if (!recorder?.recording) return;
  void saveTake(recorder, at, r);
}

async function saveTake(rec: Recorder, at: number, r: typeof run): Promise<void> {
  const tr = takeRun;
  takeRun = null;
  const pcm = await rec.end(at + (tr?.lag ?? 0) + 0.3);
  setRecUI();
  if (!tr) return;
  const secs = pcm.length / rec.rate;
  if (!keepsTake(secs, tr.track)) {
    setTakeStatus('That play was too short to keep as a take.');
    return;
  }
  const { at: when, track: _track, ...rest } = tr;
  const take: Take = { ...rest, id: newTakeId(), at: Math.round(when), secs: Math.round(secs * 10) / 10, rate: rec.rate, to: r ? (r.loop ? r.to : r.line) : tr.from, rounds: r && r.loop ? r.pass + 1 : 1 };
  try {
    await (await takes())!.add(take, pcm);
    setTakeStatus('Take saved (' + clockText(take.secs) + ').');
  } catch {
    setTakeStatus('The take could not be saved: this browser’s storage may be full. Delete old takes, or download them first.');
  }
  void renderTakes();
}

/** The open song's takes, under the sheet. */
async function renderTakes(): Promise<void> {
  const store = await takes();
  const song = current.id;
  const list = store ? await store.list(song) : [];
  if (song !== current.id) return; // another song opened meanwhile
  takesShown = list;
  drawTakes();
  if (!$('#voice').hidden) void renderAllTakes();
}
/** Every song's takes, on the Voice page. */
async function renderAllTakes(): Promise<void> {
  const store = await takes();
  allTakesShown = store ? await store.all() : [];
  const song = (id: string) => {
    const s = id === current.id ? current : songs.get(id) || EXERCISES.find((x) => x.id === id);
    return s ? { title: s.title, sig: textSig(s.text) } : null;
  };
  for (const id of Array.from(takeSel)) if (!allTakesShown.some((t) => t.id === id)) takeSel.delete(id);
  if (!takeSel.size) takeAsk = false;
  const box = $('#allTakes');
  box.innerHTML = allTakesHTML(allTakesShown, Date.now(), song, {
    by: prefs.tkGroup ?? 'song', selected: takeSel, open: takeOpen, asking: takeAsk,
    playing: takePlay ? { id: takePlay.take.id, how: takePlay.how } : undefined,
  });
  V.showMixed(box);
}
/** The open song's practice, under its takes (Rinat, 2026-10-31), drawn while the Practice view
 * shows; switching to it draws it. */
function renderSongProgress(): void {
  if ($('#practice').hidden || !current) return;
  const entries = logStore.load().filter((e) => e.song === current.id);
  $('#progCount').textContent = entries.length ? String(entries.length) : '';
  $('#progBody').innerHTML = songProgressHTML(entries, Date.now(), { song: current.id, title: current.title, exercise: !!(current.example || current.exercise), script: prefs.script });
}
/** The takes as last read (the notation changing only changes their notes). */
function drawTakes(): void {
  const list = takesShown;
  $('#takesBox').hidden = !list.length && !recArmed && !$('#takesStatus').textContent;
  $('#takesCount').textContent = list.length ? String(list.length) : '';
  $('#takesList').innerHTML = takesHTML(list, Date.now(), textSig(current.text), { playing: takePlay ? { id: takePlay.take.id, how: takePlay.how } : undefined });
}

async function takeSamples(t: Take): Promise<AudioBuffer | null> {
  const pcm = await (await takes())?.samples(t.id);
  if (!pcm) {
    setTakeStatus('This take’s recording is missing.');
    return null;
  }
  return takeBuffer(ensureAudio().E.ctx, pcm, t.rate);
}

/** Play a take against the guide: its lines, rounds, tempo and count-in as they were, with the
 * guide every round, and the voice in step with it. */
async function playTakeWithGuide(t: Take): Promise<void> {
  const buf = await takeSamples(t);
  if (!buf) return;
  if (active()) stop(true);
  if (takePlay?.how === 'me') stopTakeAlone();
  rewaz.cancel();
  clearOverride();
  itemOverride = {
    baseTempo: t.tempo, countIn: t.countIn, asTaken: true,
    guideLoop: 'all', guide: sound.guide === 'off' ? 'full' : undefined,
  };
  if (t.flat) itemOverride.tempo = t.flat;
  if (t.sa) itemOverride.sa = t.sa;
  showPlayedSa();
  takePlay = { take: t, how: 'guide', src: null };
  takeBuf = buf;
  play({ from: t.from, to: t.to, loop: t.loop, rounds: t.loop ? t.rounds : undefined, gap: t.gap });
  if (!playing()) {
    takePlay = null;
    clearOverride();
  }
  void renderTakes();
}
let takeBuf: AudioBuffer | null = null;

/** The voice of the take playing back, from the run's first beat, skipping its delay. */
function startTakeVoice(): void {
  if (!takePlay || !takeBuf || !T || runFirst < 0) return;
  const src = T.E.ctx.createBufferSource();
  src.buffer = takeBuf;
  src.connect(T.E.master);
  src.start(runFirst, Math.min(takePlay.take.lag, takeBuf.duration));
  takePlay.src = src;
  src.onended = () => {
    if (takePlay?.src === src) stop();
  };
}

async function playTakeAlone(t: Take): Promise<void> {
  const buf = await takeSamples(t);
  if (!buf) return;
  if (active()) stop(true);
  if (takePlay?.how === 'me') stopTakeAlone();
  const E = ensureAudio().E;
  const ctx = E.ctx as AudioContext;
  if (ctx.state !== 'running') void ctx.resume();
  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.connect(E.master);
  src.start(ctx.currentTime + 0.05, Math.min(t.lag, buf.duration));
  takePlay = { take: t, how: 'me', src };
  src.onended = () => {
    if (takePlay?.src === src) {
      takePlay = null;
      void renderTakes();
      keepAwake();
    }
  };
  void renderTakes();
  keepAwake();
}
function stopTakeAlone(): void {
  if (takePlay?.how !== 'me') return;
  const src = takePlay.src;
  takePlay = null;
  try {
    src?.stop();
  } catch {
    // already stopped
  }
  void renderTakes();
  keepAwake();
}

/** A click in a list of takes: the open song's, or every song's on the Voice page. */
async function onTakeClick(e: Event, shown: readonly Take[]): Promise<void> {
  const b = (e.target as Element).closest<HTMLElement>('button[data-act]');
  if (b?.dataset.act === 'open') {
    openInPractice(b.dataset.song ?? '');
    return;
  }
  const t = b && shown.find((x) => x.id === b.dataset.id);
  if (!b || !t) return;
  const act = b.dataset.act;
  if (act === 'guide') {
    if (takePlay?.take.id === t.id && takePlay.how === 'guide') stop();
    else {
      // From the Voice page: the guide plays on the Practice view, with the song's lines.
      if (t.song !== current.id || $('#practice').hidden) openInPractice(t.song);
      if (t.song === current.id) await playTakeWithGuide(t);
    }
  } else if (act === 'me') {
    if (takePlay?.take.id === t.id && takePlay.how === 'me') stopTakeAlone();
    else await playTakeAlone(t);
  } else if (act === 'dl') {
    const pcm = await (await takes())?.samples(t.id);
    if (pcm) void offerFile(takeFileName(t), new Blob([wavFile(pcm, t.rate) as BlobPart], { type: 'audio/wav' }), setTakeStatus);
  } else if (act === 'del') {
    // One take goes at once, with an Undo (Rinat, 2026-10-23: "no need for delete confirmation
    // when deleting just one take").
    const store = await takes();
    const pcm = await store?.samples(t.id);
    stopTakesPlaying([t.id]);
    await store?.remove(t.id);
    takeSel.delete(t.id);
    takeUndo = pcm ? { take: t, pcm } : null;
    setTakeStatus('Deleted a take of ‘' + (t.title || 'a song') + '’ (' + clockText(t.secs) + ').', !!pcm);
    void renderTakes();
  }
}

/** A take playing back that is about to be deleted stops first. */
function stopTakesPlaying(ids: readonly string[]): void {
  if (!takePlay || !ids.includes(takePlay.take.id)) return;
  if (takePlay.how === 'me') stopTakeAlone();
  else stop();
}

/**
 * Save takes as one file (takefile.ts): those ticked on the Voice page, or (`list` null) every
 * take, from Back up or export. Import from file brings them back. Built a take at a time, and
 * handed to the browser as it grows, so that the sound of many takes is not all held at once.
 */
async function saveTakes(list: readonly Take[] | null, say: (t: string) => void): Promise<void> {
  const store = await takes();
  const all = list ?? (await store?.all()) ?? [];
  if (!store || !all.length) {
    say(list ? 'No takes ticked.' : 'No takes yet: switch on Record me at the top, then press Play.');
    return;
  }
  say('Gathering ' + (all.length === 1 ? 'the take' : all.length + ' takes') + '…');
  const zip = new TakesZip();
  let file = new Blob([]);
  let parts: BlobPart[] = [];
  let held = 0;
  try {
    for (const t of all) {
      const pcm = await store.samples(t.id);
      if (!pcm) continue;
      for (const p of zip.add(t, pcm)) {
        parts.push(p as BlobPart);
        held += p.length;
      }
      if (held > 32_000_000) {
        file = new Blob([file, ...parts]);
        parts = [];
        held = 0;
      }
    }
    file = new Blob([file, ...parts, ...(zip.finish() as BlobPart[])], { type: 'application/zip' });
  } catch {
    say('Too much for one file (a file of takes holds up to 4 GB): tick fewer takes on the Voice page and save them in parts.');
    return;
  }
  const n = zip.count;
  const title = list ? (n === 1 ? '1 take' : n + ' takes') : 'All my takes';
  void offerFile(exportName(stamp(Date.now()), title, 'Recordings'), file, (t) =>
    say(t.startsWith('Saved') ? t + ': ' + (n === 1 ? 'one take' : n + ' takes') + ', each a WAV file. Import from file, in the Music library, brings them back.' : t),
  );
}

/** Takes from a file of takes, given to Import from file: those not here already are kept. */
async function restoreTakes(f: File): Promise<string | null> {
  const read = async (at: number, len: number) => new Uint8Array(await f.slice(at, at + len).arrayBuffer());
  const got = await readTakes(read, f.size);
  if (!got) return null;
  const store = await takes();
  if (!store) return f.name + ': takes cannot be kept in this browser';
  const here = new Set((await store.all()).map((t) => t.id));
  let added = 0;
  let had = 0;
  let bad = 0;
  for (const { take, file } of got.takes) {
    if (here.has(take.id)) {
      had++;
      continue;
    }
    const sound = await got.sound(file);
    if (!sound) {
      bad++;
      continue;
    }
    try {
      await store.add({ ...take, rate: sound.rate, secs: sound.samples.length / sound.rate }, sound.samples);
      added++;
    } catch {
      return 'Restored ' + added + ' of the takes in ' + f.name + ', then the browser would not keep more: its storage may be full';
    }
  }
  void renderTakes();
  return takesRestoredWords(f.name, added, had, bad);
}

/** Undo: the take deleted alone comes back, its recording with it. */
async function undoTakeDelete(): Promise<void> {
  const u = takeUndo;
  takeUndo = null;
  if (!u) return;
  try {
    await (await takes())!.add(u.take, u.pcm);
    setTakeStatus('The take is back.');
  } catch {
    setTakeStatus('The take could not be put back: this browser’s storage may be full.');
  }
  void renderTakes();
}

/** The Voice page's table: grouping, folding, deleting the ticked takes; a take's own buttons
 * as in the Practice view's list. */
async function onAllTakesClick(e: Event): Promise<void> {
  const b = (e.target as Element).closest<HTMLElement>('button[data-act]');
  const act = b?.dataset.act;
  if (!b || !act) return;
  if (act === 'by') {
    if (b.dataset.v === 'date') prefs.tkGroup = 'date';
    else delete prefs.tkGroup;
    savePrefs();
    await renderAllTakes();
    $<HTMLElement>('#allTakes [data-act="by"][data-v="' + (prefs.tkGroup ?? 'song') + '"]')?.focus();
  } else if (act === 'fold') {
    const open = b.getAttribute('aria-expanded') !== 'true';
    takeOpen.set(b.dataset.key ?? '', open);
    b.setAttribute('aria-expanded', String(open));
    const list = document.getElementById(b.getAttribute('aria-controls') ?? '');
    if (list) list.hidden = !open;
  } else if (act === 'dlsel') {
    await saveTakes(allTakesShown.filter((t) => takeSel.has(t.id)), setTakeStatus);
  } else if (act === 'clearsel') {
    takeSel.clear();
    await renderAllTakes();
    $<HTMLElement>('#allTakes [data-selall]')?.focus();
  } else if (act === 'delsel' || act === 'delno') {
    takeAsk = act === 'delsel';
    await renderAllTakes();
    $<HTMLElement>('#allTakes [data-act="' + (takeAsk ? 'delno' : 'delsel') + '"]')?.focus();
  } else if (act === 'delyes') {
    const ids = allTakesShown.filter((t) => takeSel.has(t.id)).map((t) => t.id);
    takeAsk = false;
    takeSel.clear();
    stopTakesPlaying(ids);
    await (await takes())?.remove(...ids);
    takeUndo = null;
    setTakeStatus(ids.length === 1 ? 'Deleted 1 take.' : 'Deleted ' + ids.length + ' takes.');
    void renderTakes();
  } else await onTakeClick(e, allTakesShown);
}

/** Ticking a take, a group (all its takes) or all of them. */
function onAllTakesTick(e: Event): void {
  const box = e.target as HTMLInputElement;
  if (box.type !== 'checkbox') return;
  const by = prefs.tkGroup ?? 'song';
  const of = box.dataset.sel ? allTakesShown.filter((t) => t.id === box.dataset.sel)
    : box.dataset.selgroup ? allTakesShown.filter((t) => (by === 'song' ? 's:' + t.song : 'd:' + dayNumber(t.at)) === box.dataset.selgroup)
      : box.dataset.selall ? allTakesShown : [];
  for (const t of of) {
    if (box.checked) takeSel.add(t.id);
    else takeSel.delete(t.id);
  }
  takeAsk = false;
  const focus = box.dataset.sel ? '[data-sel="' + CSS.escape(box.dataset.sel) + '"]' : box.dataset.selgroup ? '[data-selgroup="' + CSS.escape(box.dataset.selgroup) + '"]' : '[data-selall]';
  void renderAllTakes().then(() => $<HTMLElement>('#allTakes input' + focus)?.focus());
}

/** The keyboard on the Practice view, folding in a section of its own (Rinat, 2026-11-10):
 * the song's notes' range in whole octaves, with keys added on both sides to fill the width
 * (keys about 26 px wide, 22 on a phone), never stretched. */
let keysDrawn = '';
let keysShown: [number, number] = [-1, -1];
function renderKeys(): void {
  $('#keysBody').hidden = !prefs.showKeys;
  $('#keysBtn').setAttribute('aria-expanded', String(!!prefs.showKeys));
  $('#keysAct').textContent = prefs.showKeys ? 'Hide' : 'Show';
  if (!prefs.showKeys) return;
  const sa = saMidi(songSource);
  const span = songSpan(parsed) ?? { lo: 0, hi: 12 };
  const [lo, hi] = keyRange(sa + span.lo, sa + span.hi);
  const board = $('#keysBoard');
  const fit = board.clientWidth ? Math.floor(board.clientWidth / (matchMedia('(max-width:520px)').matches ? 22 : 26)) : 0;
  const html = keyboardHTML(...keysToFill(lo, hi, fit), sa);
  if (html === keysDrawn) return;
  keysDrawn = html;
  board.innerHTML = html;
  $('#keyName').textContent = '';
  markKeys(...keysShown);
}
/** The beat after g while playing (inside the loop when looping), or −1. */
function nextBeat(g: number): number {
  if (!T) return -1;
  const n = g + 1;
  if (T.loop && n >= T.secEnd) return T.secStart;
  return n < parsed.total ? n : -1;
}
/** Press the keys of beat `now` and outline the first note of beat `next`. */
function markKeys(now: number, next: number): void {
  keysShown = [now, next];
  const notes = (g: number) => (parsed.beatList[g]?.units ?? []).flatMap((u) => (u.k === 'note' ? [saMidi(songSource) + u.semi + 12 * u.oct] : []));
  const on = new Set(now >= 0 ? notes(now) : []);
  const soon = next >= 0 ? notes(next).slice(0, 1) : [];
  for (const k of $$('#keysBoard [data-m]')) {
    const m = +k.dataset.m!;
    k.classList.toggle('now', on.has(m));
    k.classList.toggle('next', !on.has(m) && soon.includes(m));
  }
  const shown = on.size ? Array.from(on) : soon;
  $('#keyName').textContent = shown.length ? (on.size ? 'Now: ' : 'First: ') + shown.map(keyName).join(', ') : '';
}

/** Day, night, or (unset) as the device says. */
function applyTheme(): void {
  if (prefs.theme) document.documentElement.setAttribute('data-theme', prefs.theme);
  else document.documentElement.removeAttribute('data-theme');
  setSeg('themeSeg', prefs.theme ?? 'auto');
  renderDisp();
}
/** The header's menu button says how notes are written, the colours and the font size when it is
 * not normal: "বাংলা · Auto · Bigger". */
function renderDisp(): void {
  $('#dispSum').textContent = (prefs.script === 'lat' ? 'Sa Re Ga' : 'বাংলা') + ' · ' + (prefs.theme === 'light' ? '☀ Day' : prefs.theme === 'dark' ? '☾ Night' : 'Auto') +
    (prefs.plSize === 'big' ? ' · Bigger' : prefs.plSize === 'small' ? ' · Smaller' : '');
}
function setDispOpen(open: boolean): void {
  $('#dispMenu').hidden = !open;
  $('#dispBtn').setAttribute('aria-expanded', String(open));
}

/** The song's notes above the sheet, when it has any. */
function renderAbout(): void {
  const notes = current.notes;
  $('#aboutBox').hidden = !notes;
  $('#aboutText').textContent = notes || '';
}

/** Edit notation's Settings (the song's details, sound and files), unfolded or not
 * (remembered on the device). */
function setEditSetOpen(open: boolean): void {
  $('#edSetBtn').setAttribute('aria-expanded', String(open));
  $('#edSet').hidden = !open;
  $('#edSetAct').textContent = open ? 'Done' : 'Change';
  if (open) prefs.editSetOpen = true;
  else delete prefs.editSetOpen;
}
/** The Enter notes section, unfolded unless folded away (remembered on the device). */
function setPadOpen(open: boolean): void {
  $('#padBtn').setAttribute('aria-expanded', String(open));
  $('#padBody').hidden = !open;
  $('#padAct').textContent = open ? 'Done' : 'Show';
  if (open) delete prefs.padFold;
  else prefs.padFold = true;
}
/** What the Enter notes bar says: how the notes are written, and in which octave the pad is. */
function renderPadSummary(): void {
  $('#padSum').textContent = (boxesMode() ? 'Beat boxes' : 'Free text') + ' · ' + (V.PAD_OCTAVES[insOct] ?? '').split(' · ')[0]!.toLowerCase();
}
/** The pad's octave, by its side buttons: the notes slide in from the side moved to. */
function setInsOct(o: number): void {
  const to = clamp(o, V.PAD_LOWEST, V.PAD_HIGHEST);
  if (to === insOct) return;
  const from = insOct;
  insOct = to;
  renderNoteButtons();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && typeof Element.prototype.animate === 'function') {
    const dx = to < from ? -28 : 28;
    $('#padKeys').animate([{ transform: 'translateX(' + dx + 'px)', opacity: 0.25 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.2,.8,.3,1)' });
  }
}
/** A heading after the line being written: in the beat boxes, a heading row to type in; in free
 * text, "# " on a line of its own. */
function addHeading(): void {
  if (boxesMode()) {
    setTextFromBoxes(withNewHeading(current.text), false);
    boxes.render();
    const heads = $$<HTMLInputElement>('#boxes .bxh');
    heads[heads.length - 1]?.focus();
    return;
  }
  const ta = notationBox();
  const atStart = ta.selectionStart === 0 || ta.value[ta.selectionStart - 1] === '\n';
  insertText((atStart ? '' : '\n') + '# ');
}
/** What the folded Settings say: the title, the taal (and the beat it starts on), the tags. */
function renderEditSummary(): void {
  if (!current) return;
  const T = taalInfo(current.taal);
  $('#edSum').textContent = [
    current.title,
    T.name + (current.startOn > 1 ? ', from beat ' + current.startOn : ''),
    'Sa ' + V.saKeyName(current.saKey, current.saOct),
    current.tempo + ' a minute',
    ...(parsed.noteLines.length ? [lengthText(playSeconds(parsed, sectionTempoAt(parsed, sections, current.tempo))) + ' long'] : []),
    ...(current.tags && current.tags.length ? [current.tags.join(', ')] : []),
  ].join(' · ');
}

/** How long the song plays at its tempo, its sections' own included and the count-in not
 * (Rinat, 2026-10-20: "show how long each of the song is at its current settings"): beside the
 * Practice view's title, with the lines to practise when they are not the whole song; in Edit
 * notation's Settings; and in the Music library (songLength). */
function renderLength(): void {
  if (!current) return;
  renderEditSummary();
  const el = $('#songLen');
  if (!parsed.noteLines.length) {
    el.textContent = '';
    return;
  }
  const { from, to, loop } = pickedLines();
  let t = lengthText(playSeconds(parsed, baseTempoAt)) + ' long';
  const part = ' · line' + (to > from ? 's ' + (from + 1) + '–' + (to + 1) : ' ' + (from + 1)) + ': ' + lengthText(playSeconds(parsed, baseTempoAt, from, to));
  if (loop) t += part + ' a round';
  else if (from > 0 || to < parsed.noteLines.length - 1) t += part;
  el.textContent = t;
}

/** A song's length at its tempo, worked out once per version, for the Music library. */
const lengths = new Map<string, { key: string; secs: number }>();
function songLength(id: string): number | null {
  const s = id === current?.id ? current : songs.get(id) || EXERCISES.find((x) => x.id === id);
  if (!s) return null;
  const key = s.tempo + '\u0000' + s.text;
  const had = lengths.get(id);
  if (had && had.key === key) return had.secs;
  const P = parseSong(s.text);
  const secs = playSeconds(P, sectionTempoAt(P, songSections(s.text, P), s.tempo));
  lengths.set(id, { key, secs });
  return secs;
}
/** The top section's taal picker: the song's own taal (its sections' too) first, or the taal
 * picked to play it in. */
let taalPickOwn = '';
function renderTaalPick(): void {
  const own = Array.from(new Set(ownTaals.runs.map((r) => r.T.name))).join(', ');
  if (own !== taalPickOwn) {
    taalPickOwn = own;
    select('#taalPick').innerHTML = V.taalPickHTML(own);
  }
  select('#taalPick').value = pickedTaal();
}
/** Play the song in another taal (or its own again, ''), for now. */
function pickTaal(id: string): void {
  setNow({ taal: isTaalId(id) ? id : undefined });
  reparse(true);
  if (!playing()) renderTaal();
}

// ── Song loading and editing ─────────────────────────────────────────────────

function reparse(keepLines: boolean): void {
  parsed = parseSong(current.text);
  sections = songSections(current.text, parsed);
  taal = taalInfo(current.taal);
  ownTaals = taalMap(current.text, parsed, current.taal, current.startOn, sections);
  const picked = pickedTaal();
  taals = picked ? inOneTaal(ownTaals, taalInfo(picked)) : ownTaals;
  renderTaalPick();
  renderSheets();
  renderLineSelects(keepLines);
  renderLength();
  renderIssues();
  renderTaal();
  renderSections();
  renderKeys();
  refreshSelection();
  if (boxesShown()) boxes.refresh();
  if (takesShown.length) drawTakes();
  if (!playing()) showIdle();
}

/** The beat boxes changed the text (made at `key`, for undo): as typing in the notation box
 * does, it stops playing. */
function setTextFromBoxes(text: string, soon: boolean, key = ''): void {
  if (text === current.text) return;
  if (active()) stop(true);
  rewaz.cancel();
  clearOverride();
  textKey = key;
  changed('text', text);
  notationBox().value = text;
  clearTimeout(parseTimer);
  if (soon) parseTimer = window.setTimeout(() => reparse(true), 140);
  else reparse(true);
}

/** Undo, in the beat boxes or free text alike: the text as it was before the last change,
 * the keyboard back where that change was made. */
function undoText(): boolean {
  const step = textUndo.undo();
  if (!step) return false;
  const was = current.text;
  undoing = true;
  try {
    setTextFromBoxes(step.text, false);
  } finally {
    undoing = false;
  }
  if (boxesShown()) boxes.restored(step.key);
  else if (!$('#edit').hidden) {
    const ta = notationBox();
    const at = Math.min(firstDifference(was, step.text), step.text.length);
    if (finePointer()) ta.focus({ preventScroll: true });
    ta.setSelectionRange(at, at);
    scrollTextareaTo(ta, at);
  }
  return true;
}

/** The note pad's keys and the tools that change notes (Undo, the octave, Join, Split), kept in
 * view (Rinat, 2026-10-16): a dock at the foot of the screen while the beat boxes (or the text)
 * are on it and the pad with its tools is not (scrolled away, or folded with Enter notes). Its
 * keys work as the pad's; its tools press the tools' own, and it says what they say. */
function keepToolsInView(): void {
  const bar = $('#fixFloat');
  const tools = document.querySelector('.padwrap')!;
  const info = $('#selInfo');
  const mirror = $('#ffInfo');
  bar.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-ff]');
    if (b) $('#' + b.dataset.ff).click();
  });
  const copy = () => (mirror.innerHTML = info.innerHTML);
  new MutationObserver(copy).observe(info, { childList: true, characterData: true, subtree: true });
  copy();
  // In view: the pad and its tools when at least half of them shows (of the screen's height,
  // if they are taller); the boxes or text when any of them does.
  const seen = new Map<Element, number>();
  const area = [$('#boxes'), notationBox()];
  const update = () => {
    const show = !$('#edit').hidden && area.some((a) => (seen.get(a) ?? 0) > 0) && (seen.get(tools) ?? 0) < 0.5;
    if (bar.hidden === !show) return;
    bar.hidden = !show;
    // Room under the page for the bar, so the last lines can be scrolled above it.
    document.body.style.paddingBottom = show ? bar.offsetHeight + 24 + 'px' : '';
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        const tall = Math.min(en.boundingClientRect.height, en.rootBounds?.height ?? Infinity);
        seen.set(en.target, en.isIntersecting ? Math.max(0.01, tall > 0 ? en.intersectionRect.height / tall : 0) : 0);
      }
      update();
    },
    { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1] },
  );
  for (const el of [tools, ...area]) io.observe(el);
}

/** Beat boxes or free text. */
function setEditMode(m: 'boxes' | 'text'): void {
  if (m === 'text') prefs.editMode = 'text';
  else delete prefs.editMode;
  savePrefs();
  applyEditMode();
}
function applyEditMode(): void {
  const b = boxesMode();
  setSeg('modeSeg', b ? 'boxes' : 'text');
  $('#boxes').hidden = !b;
  notationBox().hidden = b;
  // The beat boxes show what the preview would, so they take the whole width (Rinat, 2026-10-11).
  $('#prevCol').hidden = b;
  $('#bxKey').hidden = !b;
  $('.edgrid').classList.toggle('solo', b);
  for (const el of $$('#edit .tonly')) el.hidden = b;
  for (const el of $$('#edit .bonly')) el.hidden = !b;
  // The pad offers a bar and a line of lyrics in free text.
  renderNoteButtons();
  $('#modeHint').textContent = b
    ? 'Tap a note to put it in the beat box chosen, or type it there: a space goes on to the next box, and notes typed together share a beat (সারা).'
    : 'Tap a note to put it where the cursor is, or type as in your diary: a space between beats, a new line for each line.';
  refreshSelection();
  if (boxesShown()) boxes.render();
}

/** Buttons for the song's sections, when it has more than one: each plays from there; and
 * the section of the line playing over the lines. */
function renderSections(): void {
  const box = $('#secChips');
  box.hidden = sections.length < 2;
  box.innerHTML = sections.length < 2 ? '' : sections.map((sec, i) =>
    '<button type="button" class="chip" data-sec="' + i + '" aria-pressed="false">' +
    V.esc(sec.label || (sec.last > sec.first ? 'Lines ' + (sec.first + 1) + '–' + (sec.last + 1) : 'Line ' + (sec.first + 1))) +
    (sec.taal && sec.taal !== current.taal ? ' <span class="n">' + TAALS[sec.taal].bn + '</span>' : '') +
    (sec.tempo != null ? ' <span class="n">♩' + sec.tempo + '</span>' : '') + '</button>').join('');
  markSection();
}
/** Press the button of the section playing, or the one playing would start in. */
function markSection(): void {
  const line = playing() && lastLine >= 0 ? lastLine : +select('#fromLine').value || 0;
  const k = sectionOfLine(sections, line);
  if (sections.length < 2) return;
  for (const b of $$('#secChips button')) b.setAttribute('aria-pressed', String(+b.dataset.sec! === k));
}

function loadSong(song: Song | Exercise): void {
  flushNow();
  stop(true);
  showDismissed = false;
  if (!runnerLoading) {
    rewaz.cancel();
    clearOverride();
  }
  current = normalize(song);
  // The last run's voice and scores belong to the song that was open, and so does undo.
  lines.clearRun();
  textUndo.clear();
  if (song.example) {
    current.example = true;
    // Exercises sing in your Sa, once you have one (the range finder, or a change on one).
    if (prefs.mySa) Object.assign(current, prefs.mySa);
  }
  prefs.lastSong = current.id;
  savePrefs();
  renderSoundControls();
  renderSongSettings();
  loadSongLabels();
  input('#titleIn').value = current.title;
  input('#tagsIn').value = (current.tags || []).join(', ');
  $('#tagsF').hidden = current.example;
  $<HTMLTextAreaElement>('#notesIn').value = current.notes || '';
  $('#notesF').hidden = current.example;
  renderAbout();
  notationBox().value = current.text;
  showSaPick();
  select('#taalSel').value = current.taal;
  taal = taalInfo(current.taal);
  renderStartOn();
  $('#exNote').hidden = !current.example;
  $('#delBtn').hidden = current.example;
  renderEditSummary();
  $('#delConfirm').hidden = true;
  songPick.render();
  selTouched = false;
  reparse(false);
  songsView.render();
  if (takePlay?.how === 'me') stopTakeAlone();
  setTakeStatus('');
  void renderTakes();
  $('#progStatus').textContent = '';
  renderSongProgress();
}

function changed<K extends keyof Song>(field: K, value: Song[K]): void {
  if (field === 'text' && value !== current.text && !undoing) textUndo.remember(current.text, textKey || ownStep());
  if (field === 'text') textKey = '';
  current[field] = value;
  if (current.example) return;
  current.updatedAt = Date.now();
  songs.set(current.id, { ...current });
  queueSave();
}

// ── Saving ───────────────────────────────────────────────────────────────────

let saveTimer = 0;
let dirty = false;
function setStatus(t: string): void {
  $('#saveStatus').textContent = t;
}
const saveError = (r: WriteResult) =>
  r === 'full' ? 'Not saved: song storage is full. Delete a song you no longer need.' : 'Not saved. This browser blocks storage.';

function queueSave(): void {
  dirty = true;
  setStatus('Saving…');
  clearTimeout(saveTimer);
  saveTimer = window.setTimeout(flush, 900);
}
function flushNow(): void {
  if (saveTimer) {
    clearTimeout(saveTimer);
    flush();
  }
}
function flush(): void {
  saveTimer = 0;
  if (!current || current.example) return;
  const s = { ...current };
  dirty = false;
  writeSongs([s]);
}
/** Save songs; the result says whether they were kept. */
function writeSongs(list: Song[]): WriteResult {
  if (store.mode === 'memory') {
    setStatus('Not saved. Storage is unavailable in this view.');
    return 'blocked';
  }
  const r = store.save(list);
  setStatus(r === 'ok' ? 'Saved in this browser' : saveError(r));
  if (r === 'ok') {
    showBackupNote();
    keepData();
  }
  return r;
}
/** Delete one of the user's songs (asked first, in Edit notation or the Music library); the
 * open one gives way to another song. */
const deleteSong = (id: string) => deleteSongs([id]);
/** Delete the user's songs ticked in the Music library (asked first there), or one. */
function deleteSongs(ids: readonly string[]): void {
  const gone = ids.map((id) => songs.get(id)).filter((s): s is Song => !!s);
  if (!gone.length) return;
  const open = gone.some((s) => s.id === current.id);
  if (open) {
    clearTimeout(saveTimer);
    saveTimer = 0;
    dirty = false;
  }
  for (const s of gone) removeSong(s.id);
  renderLibrary();
  if (open) loadSong(Array.from(songs.values())[0] || EXERCISES[0]!);
  const ex = gone.filter((s) => s.exercise).length;
  setLibStatus(gone.length === 1 ? 'Deleted “' + gone[0]!.title + '”.' : 'Deleted ' + gone.length + ' ' + (ex === 0 ? 'songs' : ex === gone.length ? 'exercises' : 'songs and exercises') + '.');
}
function removeSong(id: string): void {
  songs.delete(id);
  if (store.mode === 'local') {
    const r = store.remove(id);
    setStatus(r === 'ok' ? 'Deleted' : saveError(r));
  }
}
/** Every title in use, the built-in exercises' too, but the song `except`'s. */
const titlesBut = (except = ''): string[] => [...Array.from(songs.values()).filter((s) => s.id !== except).map((s) => s.title), ...EXERCISES.map((x) => x.title)];

function createSong(base: Partial<Song>): Song {
  // A title of its own: "Untitled song (2)", "… (copy) (2)".
  const s = normalize({ ...base, title: uniqueTitle(base.title || 'Untitled song', titlesBut()), example: false, id: newId(), updatedAt: Date.now() });
  songs.set(s.id, s);
  writeSongs([s]);
  userPicked = true;
  renderLibrary();
  loadSong(s);
  return s;
}

/** Songs already sharing a title (from before titles were kept apart, 2026-10-20): the first
 * made keeps it, the others get " (2)" and so on, saved and said once. */
function fixSameTitles(): void {
  const fixes = titleFixes(Array.from(songs.values()), EXERCISES.map((x) => x.title));
  if (!fixes.size) return;
  const list: Song[] = [];
  for (const [id, title] of fixes) {
    const s = songs.get(id);
    if (!s) continue;
    const n: Song = { ...s, title, updatedAt: Date.now() };
    songs.set(id, n);
    list.push(n);
    if (current?.id === id) current.title = title;
  }
  writeSongs(list);
  setLibStatus('Some songs shared a title, so each now has its own: ' + list.map((s) => '‘' + s.title + '’').join(', ') + '.');
}

/** Star or unstar one of the user's songs (the open one through its usual save). */
const setFav = (id: string, fav: boolean) => setFavs([id], fav);
/** Star or unstar several, ticked in the Music library. */
function setFavs(ids: readonly string[], fav: boolean): void {
  const list: Song[] = [];
  for (const id of ids) {
    if (current.id === id && !current.example) {
      changed('fav', fav || undefined);
      flushNow();
      continue;
    }
    const s = songs.get(id);
    if (!s || !!s.fav === fav) continue;
    const n: Song = { ...s, updatedAt: Date.now() };
    if (fav) n.fav = true;
    else delete n.fav;
    songs.set(id, n);
    list.push(n);
  }
  if (list.length) writeSongs(list);
  renderLibrary();
}

/**
 * The user's own songs ticked in the Music library, changed together (Rinat, 2026-11-13: "some bulk
 * edit options when multiple items are selected"): tags added and taken off, the Sa, tempo, rhythm
 * speed, or where each is listed. The open one through its own fields, so Edit notation and the
 * top show it at once (a Sa changed on it stops it playing, as Edit notation's does).
 */
function editSongs(ids: readonly string[], p: BulkPatch): void {
  const list: Song[] = [];
  let n = 0;
  let ex = 0;
  for (const id of ids) {
    const open = current.id === id && !current.example;
    const was = open ? current : songs.get(id);
    if (!was || was.example) continue;
    const next = applyBulk(was, p);
    if (!next) continue;
    n++;
    if (next.exercise) ex++;
    if (!open) {
      next.updatedAt = Date.now();
      songs.set(id, next);
      list.push(next);
      continue;
    }
    if (JSON.stringify(next.tags ?? []) !== JSON.stringify(current.tags ?? [])) {
      changed('tags', next.tags);
      input('#tagsIn').value = (next.tags || []).join(', ');
    }
    if (!!next.exercise !== !!current.exercise) {
      changed('exercise', next.exercise);
      loadSongLabels();
    }
    if (next.tempo !== current.tempo) {
      changed('tempo', next.tempo);
      input('#edTempo').value = String(next.tempo);
      showTempo(shownTempo());
    }
    if (next.sound?.speed && next.sound.speed !== current.sound?.speed) setSpeed(next.sound.speed, true);
    if (next.saKey !== current.saKey || next.saOct !== current.saOct) setSa({ saKey: next.saKey, saOct: next.saOct });
    renderEditSummary();
    flushNow();
  }
  if (list.length) writeSongs(list);
  renderLibrary();
  setLibStatus(n ? 'Changed ' + n + ' ' + (ex === 0 ? (n === 1 ? 'song' : 'songs') : ex === n ? (n === 1 ? 'exercise' : 'exercises') : 'songs and exercises') + '.' : 'Nothing to change: they have that already.');
}

/** The songs and exercises ticked in the Music library, saved to one song file (one alone is
 * named as Export this song names it). */
function exportSongs(ids: readonly string[]): void {
  flushNow();
  const list = ids.map((id) => songs.get(id) ?? EXERCISES.find((x) => x.id === id)).filter((s): s is Song | Exercise => !!s).map((s) => (s.example ? { ...normalize(s), example: true } : s));
  if (!list.length) return;
  const ex = list.filter((s) => s.example || s.exercise).length;
  const name = list.length === 1 ? fileName(stripExamplePrefix(list[0]!.title)) : exportName(stamp(Date.now()), list.length + ' ' + (ex === 0 ? 'songs' : ex === list.length ? 'exercises' : 'songs and exercises'), 'Data');
  void offerFile(name, songFileText(list, today()), showFileBar);
}

/** The rewaz routines to add songs to from the Music library: the ready-made warm-up while it
 * is not saved, then the user's by name. */
function routineChoices(): { id: string; name: string; n: number }[] {
  const saved = Array.from(routineStore.load().values()).sort((a, b) => a.name.localeCompare(b.name));
  return (saved.some((r) => r.id === STARTER.id) ? saved : [STARTER, ...saved]).map((r) => ({ id: r.id, name: r.name, n: r.items.length }));
}
/** Add songs and exercises, ticked in the Music library, to a routine ('' for a new one, opened
 * in Rewaz), two rounds each as Rewaz's own picker adds them. */
function addToRoutine(id: string, ids: readonly string[]): void {
  const had = id ? routineStore.load().get(id) ?? (id === STARTER.id ? STARTER : null) : null;
  if (id && !had) return;
  const r: Routine = had ? structuredClone(had) : { id: newRoutineId(), name: 'My rewaz', items: [], updatedAt: 0 };
  const add = ids.slice(0, Math.max(0, ROUTINE_LIMITS.items - r.items.length));
  for (const song of add) r.items.push({ song, rounds: 2 });
  r.updatedAt = Date.now();
  const w = routineStore.save(r);
  if (w !== 'ok') {
    setLibStatus(w === 'full' ? 'Not added: storage is full.' : 'Not added. This browser blocks storage.');
    return;
  }
  if (!had) {
    prefs.rewazOpen = [...(prefs.rewazOpen ?? []).filter((x) => x !== r.id), r.id];
    savePrefs();
  }
  rewaz.render();
  setLibStatus('Added ' + add.length + (add.length < ids.length ? ' of ' + ids.length + ' (a routine holds ' + ROUTINE_LIMITS.items + ' items)' : '') + ' to ‘' + r.name + '’. Its lines, rounds and tempo are set in Rewaz.');
}

/** What says whether the open one is a song or an exercise: the sheet's title tag, "List
 * under" (one of the user's songs goes under My songs or Exercises; built-in exercises have
 * no choice), the delete button, the sound section. */
function loadSongLabels(): void {
  $('#songTitle').innerHTML = V.esc(current.title) + (what() === 'exercise' ? '<span class="tag">Exercise</span>' : '');
  $('#listF').hidden = current.example;
  setSeg('listSeg', current.exercise ? 'exercise' : 'song');
  $('#delBtn').textContent = 'Delete ' + what();
  $('#expBtn').textContent = 'Export this ' + what();
  $('#delConfirmText').textContent = 'Delete this ' + what() + '?';
}

function newSong(kind: 'song' | 'exercise' = 'song'): void {
  const sa = prefs.mySa ?? { saKey: current.saKey, saOct: current.saOct };
  const base: Partial<Song> = { title: kind === 'exercise' ? 'Untitled exercise' : 'Untitled song', taal: 'dadra', tempo: 100, saKey: sa.saKey, saOct: sa.saOct, startOn: 1, text: '# স্থায়ী\n' };
  if (kind === 'exercise') base.exercise = true;
  createSong(base);
  switchTab('edit');
  setEditSetOpen(true);
  savePrefs();
  const t = input('#titleIn');
  t.focus();
  t.select();
}

function initStore(): void {
  songs = store.load();
  fixSameTitles();
  if (!userPicked && songs.has(wanted)) loadSong(songs.get(wanted)!);
  renderLibrary();
  if (store.mode === 'memory') setStatus('Songs you add will last until you close this page.');
  window.addEventListener('storage', (e) => {
    if (SongStore.isSongKey(e.key)) syncFromStorage();
    // The log in localStorage changed: where it is kept, or a page from before the log moved
    // to the database left a session there, to be taken in (it calls logChanged).
    if (LogStore.isLogKey(e.key)) void logStore.sync();
    if (RoutineStore.isRoutineKey(e.key)) rewaz.render();
  });
}

/** Songs saved in another tab: take them in, keeping unsaved edits here, and reload the
 * open song if it changed there while untouched here. */
function syncFromStorage(): void {
  const m = store.load();
  if (current && !current.example && !m.has(current.id) && (dirty || saveTimer)) m.set(current.id, { ...current });
  songs = m;
  if (current && !current.example && m.has(current.id) && !dirty && !saveTimer) {
    const r = m.get(current.id)!;
    if (r.updatedAt > (current.updatedAt || 0) && document.activeElement !== notationBox() && document.activeElement !== input('#titleIn')) loadSong(r);
  }
  renderLibrary();
}

// ── Octave fixing in the editor ──────────────────────────────────────────────

let selTouched = false;
let selEls: HTMLElement[] = [];
const finePointer = () => matchMedia('(pointer:fine)').matches;
/** How to choose notes to change: a beat box, or (in Free text) the preview. */
const chooseFirst = () => (boxesMode() ? 'Choose a beat box' : 'Tap a beat in the preview');

/** The text the octave, Join and Split buttons work on: in the beat boxes, the beat of the box
 * chosen, read afresh from the text (typing in a box rewrites the hidden text, which moves its
 * selection to the end: the buttons then missed the box; Rinat, 2026-10-16); in free text, the
 * selection. Null: nothing chosen yet. */
function selRange(): [number, number] | null {
  if (!selTouched) return null;
  if (boxesMode()) {
    const b = parseSong(current.text).beatList[boxes.beat()];
    return b ? [b.a, b.b] : null;
  }
  const ta = notationBox();
  return [ta.selectionStart, ta.selectionEnd];
}

/** In the beat boxes, after an octave, Join or Split, the next box (song beat g) is the one
 * chosen (Rinat, 2026-10-16): with a mouse the keyboard goes there, on a phone it is lit for
 * the pad. */
function moveOn(g: number): void {
  boxes.showBeat(Math.min(g, parsed.beatList.length - 1), finePointer());
  refreshSelection();
}
/** A button that could not do its work says why; in the beat boxes the keyboard goes back to
 * the box chosen (song beat g), so typing goes on there. */
function cannot(msg: string, g: number): void {
  if (boxesMode() && g >= 0) boxes.showBeat(g, finePointer());
  $('#selInfo').textContent = msg;
}

function refreshSelection(): void {
  for (const el of selEls) el.classList.remove('sel');
  selEls = [];
  const info = $('#selInfo');
  if (!info) return;
  const range = selRange();
  if (!range) {
    info.textContent = boxesMode() ? 'Choose a beat box' : 'Tap a beat in the preview, or select notes in the box';
    return;
  }
  // The beat boxes' text may be a moment ahead of the parse (typing in a box parses after a
  // pause), so it is read afresh there.
  const P = boxesMode() ? parseSong(current.text) : parsed;
  const r = notesInRange(P, range[0], range[1]);
  const ns = new Set<Unit>(r.notes);
  const beats: Beat[] = [];
  for (const b of P.beatList) if (b && b.units.some((u) => ns.has(u))) beats.push(b);
  for (const b of beats) {
    for (const el of beatEls.get(b.g) || []) {
      if (el.closest('#sheetE')) {
        el.classList.add('sel');
        selEls.push(el);
      }
    }
  }
  if (!r.notes.length) {
    const n = boxesMode() ? P.lineOfBeat[boxes.beat()] : undefined;
    info.textContent = n != null ? 'A beat without notes · line ' + (n + 1) : 'No notes selected. ' + chooseFirst() + '.';
    return;
  }
  const lines = Array.from(new Set(beats.map((b) => P.lineOfBeat[b.g]! + 1)));
  const where = lines.length === 1 ? 'line ' + lines[0] : 'lines ' + lines[0] + '–' + lines[lines.length - 1];
  if (r.notes.length === 1) info.innerHTML = '<b>' + V.beatNoteHTML({ units: [r.notes[0]!] }, prefs.script) + '</b> · ' + where;
  else info.textContent = r.notes.length + ' notes · ' + where;
}

function scrollTextareaTo(ta: HTMLTextAreaElement, pos: number): void {
  const cs = getComputedStyle(ta);
  const lh = parseFloat(cs.lineHeight) || 30;
  const line = ta.value.slice(0, pos).split('\n').length - 1;
  const y = line * lh;
  if (y < ta.scrollTop || y > ta.scrollTop + ta.clientHeight - lh * 2) ta.scrollTop = Math.max(0, y - ta.clientHeight / 3);
}

function applyOctave(delta: number): void {
  const ta = notationBox();
  const range = selRange();
  if (!range) {
    $('#selInfo').textContent = chooseFirst() + ' first, then press ' + (delta > 0 ? '↑' : '↓') + '.';
    return;
  }
  const g = boxes.beat();
  const r = shiftOctaves(ta.value, range[0], range[1], delta);
  if (!r.count) {
    cannot(
      r.capped
        ? delta > 0
          ? 'Already two octaves up, the highest the player goes.'
          : 'Already two octaves down, the lowest the player goes.'
        : boxesMode()
          ? 'This beat has no notes to move.'
          : 'No notes selected. ' + chooseFirst() + '.',
      g,
    );
    return;
  }
  applyTextEdit(r);
  if (boxesMode()) moveOn(g + 1);
}

/** Write an edit into the notation box. With a mouse it goes through the browser's own
 * typing, so Ctrl+Z undoes it. */
function applyTextEdit(r: TextEdit): void {
  const ta = notationBox();
  let done = false;
  if (finePointer() && !boxesMode()) {
    try {
      ta.focus({ preventScroll: true });
      ta.setSelectionRange(r.lo, r.hi);
      inputKey = ownStep();
      done = document.execCommand('insertText', false, r.rep);
    } catch {
      done = false;
    }
    if (done && ta.value !== r.text) {
      ta.value = r.text;
      done = false;
    }
  }
  if (!done) ta.value = r.text;
  ta.setSelectionRange(r.s, r.e);
  if (!done) {
    inputKey = ownStep();
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }
  reparse(true);
}

function applyBeatEdit(kind: 'join' | 'split'): void {
  const ta = notationBox();
  const range = selRange();
  if (!range) {
    $('#selInfo').textContent = chooseFirst() + ' first, then press ' + (kind === 'join' ? 'Join' : 'Split') + '.';
    return;
  }
  const g = boxes.beat();
  const r = (kind === 'join' ? joinBeats : splitBeats)(ta.value, range[0], range[1]);
  if (!r.ok) {
    cannot(r.msg, g);
    return;
  }
  applyTextEdit(r);
  // On past the beat joined, or the beats it was split into.
  if (boxesMode()) moveOn(g + (kind === 'join' ? 1 : r.n));
}

// ── Song files: export, back up, import ──────────────────────────────────────

function setFileStatus(t: string, where = '#fileStatus'): void {
  $(where).textContent = t;
}
const setLibStatus = (t: string) => setFileStatus(t, '#libStatus');
const today = () => localDate(Date.now());

/** Save a file the ordinary way; inside a frame that may block downloads, copy it instead. */
async function offerFile(name: string, text: string | Blob, say: (t: string) => void = setFileStatus): Promise<void> {
  let framed = true;
  try {
    framed = window.top !== window.self;
  } catch {
    framed = true;
  }
  if (!framed) {
    const url = URL.createObjectURL(typeof text === 'string' ? new Blob([text], { type: 'application/json' }) : text);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    say('Saved ' + name);
    return;
  }
  try {
    if (typeof text !== 'string') throw new Error('not text');
    await navigator.clipboard.writeText(text);
    say('Copied the song file to the clipboard. Paste it into a text file to keep it.');
  } catch {
    say('Export is not available in this view.');
  }
}

/** The bar under the top section: what Import found or did, a backup saved, or one waiting to be
 * restored with its buttons; '' hides it. */
function showFileBar(text: string, buttons: { label: string; act: () => void; primary?: boolean }[] = []): void {
  $('#fileBarText').textContent = text;
  const box = $('#fileBarBtns');
  box.innerHTML = '';
  for (const b of buttons) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = b.primary ? 'btn primary' : 'btn';
    el.textContent = b.label;
    el.addEventListener('click', b.act);
    box.appendChild(el);
  }
  $('#fileBar').hidden = !text;
}

/** Back up or export → All my songs: the user's songs and exercises, as a song file. */
function backupSongs(): void {
  flushNow();
  const own = ownSongs();
  if (!own.length) {
    showFileBar('You have no saved songs yet. Backups leave out the built-in exercises.');
    return;
  }
  void offerFile(exportName(stamp(Date.now()), 'All my songs', 'Data'), songFileText(own, today()), showFileBar);
}

/** Back up or export → Everything: songs, routines, the practice log with each session's detail,
 * and the settings, in one file (backup.ts). */
async function backupAll(): Promise<void> {
  flushNow();
  showFileBar('Gathering everything…');
  await logStore.ready;
  // A session at a time, oldest first: all of them read together are hundreds of megabytes.
  const lines: string[] = [];
  try {
    const db = await sessionsDB();
    for (const at of (await db?.keys()) ?? []) {
      const d = await db!.get(at);
      if (d) lines.push(sessionLine(d));
    }
  } catch {
    // What was read is written; the log holds every session's summary.
  }
  const now = Date.now();
  const b = { at: now, songs: ownSongs(), routines: Array.from(routineStore.load().values()), log: logStore.load(), prefs: { ...prefs } };
  const { parts, dropped } = backupFile(b, lines);
  const left = dropped
    ? ' To keep the file small enough to restore, the note-by-note detail of the ' + (dropped === 1 ? 'oldest session' : dropped + ' oldest sessions') + ' was left out; their summaries are in it.'
    : '';
  void offerFile(exportName(stamp(now), 'Everything', 'Backup'), new Blob(parts, { type: 'application/json' }), (t) => {
    const saved = t.startsWith('Saved');
    if (saved) {
      prefs.lastBackup = now;
      savePrefs();
      showBackupNote();
    }
    showFileBar(saved ? t + ': ' + backupWords(b) + '. Import restores it.' + left : t);
  });
}

/** Import from file: songs (a song file, several, or plain text) are added; a backup is offered
 * to restore, as it adds a lot at once. */
async function importFiles(files: File[]): Promise<void> {
  const found: ImportedSong[] = [];
  const problems: string[] = [];
  let backup: { name: string; b: BackupRead } | null = null;
  const takesSaid: string[] = [];
  for (const f of files) {
    // A file of takes (a ZIP, read a part at a time, so it may be bigger than a backup).
    let zip = false;
    try {
      zip = isZip(new Uint8Array(await f.slice(0, 4).arrayBuffer()));
    } catch {
      zip = false;
    }
    if (zip) {
      const said = await restoreTakes(f);
      if (said) takesSaid.push(said);
      else problems.push(f.name + ' is a ZIP file but not one of takes');
      continue;
    }
    if (f.size > BACKUP_BYTES) {
      problems.push(f.name + ' is too large');
      continue;
    }
    let txt: string;
    try {
      txt = await f.text();
    } catch {
      problems.push(f.name + ' could not be read');
      continue;
    }
    const b = mayBeBackup(txt) ? readBackup(txt) : null;
    if (b) {
      if (!backup) backup = { name: f.name, b };
      else problems.push(f.name + ' is a second backup: restore one at a time');
      continue;
    }
    if (f.size > IMPORT_LIMITS.fileBytes) {
      problems.push(f.name + ' is too large');
      continue;
    }
    const got = songsFromFile(txt, f.name);
    if (got.length) found.push(...got);
    else problems.push(f.name + ' has no songs the player can read');
  }
  let said = '';
  if (found.length) {
    const list = found.slice(0, IMPORT_LIMITS.songs);
    // Imports never overwrite, and get titles of their own: a song file imported twice gives "… (2)".
    const taken = titlesBut();
    const made = list.map((s) => {
      const n = normalize({ ...s, example: false, id: newId(), updatedAt: Date.now() });
      n.title = uniqueTitle(n.title, taken);
      taken.push(n.title);
      return n;
    });
    // Where this browser blocks storage, songs last until the page closes (the status says so).
    const kept = store.mode === 'memory' ? 'ok' : writeSongs(made);
    if (kept === 'ok') {
      for (const n of made) songs.set(n.id, n);
      userPicked = true;
      renderLibrary();
      loadSong(made[0]!);
      said = 'Imported ' + list.length + ' song' + (list.length === 1 ? '' : 's') + (found.length > list.length ? ' (the first 200)' : '') + '.';
    } else said = 'Not imported: ' + (kept === 'full' ? 'song storage is full. Delete a song you no longer need.' : 'this browser blocks storage.');
  }
  if (takesSaid.length) said += (said ? ' ' : '') + takesSaid.join('. ') + '.';
  if (problems.length) said += (said ? ' ' : '') + problems.join('. ') + '.';
  if (backup) offerRestore(backup.name, backup.b, said);
  else showFileBar(said || 'Nothing to import.');
}

/** A backup found by Import: what it holds, and Restore (adding what is not here), or Restore with
 * its settings too (then the page opens again to use them). */
function offerRestore(name: string, b: BackupRead, before: string): void {
  const when = b.at ? new Date(b.at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '';
  showFileBar(
    (before ? before + ' ' : '') + '‘' + name + '’ is a backup' + (when ? ' from ' + when : '') + ' of ' + backupWords(b) +
      '. Restoring adds what is not here already; nothing here is changed.',
    [
      { label: 'Restore', act: () => void restore(b, false), primary: true },
      { label: 'Restore with its settings', act: () => void restore(b, true) },
    ],
  );
}

/** Restore a backup: the songs, routines, practice log and sessions not here already (backup.ts);
 * with its settings, they replace these but for this device's own, and the page opens again. */
async function restore(b: BackupRead, withPrefs: boolean): Promise<void> {
  flushNow();
  showFileBar('Restoring…');
  await logStore.ready;
  const db = await sessionsDB();
  let sessionAts: number[] = [];
  try {
    sessionAts = (await db?.keys()) ?? [];
  } catch {
    sessionAts = [];
  }
  const add = restorePlan(b, {
    songIds: new Set(songs.keys()),
    titles: titlesBut(),
    routineIds: new Set(routineStore.load().keys()),
    logAts: new Set(logStore.load().map((e) => e.at)),
    sessionAts: new Set(sessionAts),
  });
  const done = await restoreInto(add, {
    songs: (list) => {
      const w = store.mode === 'memory' ? 'ok' : writeSongs(list);
      if (w === 'ok') for (const s of list) songs.set(s.id, s);
      return w;
    },
    routines: (list) => routineStore.saveAll(list),
    log: (list) => logStore.addAll(list),
    session: async (s) => {
      try {
        // Unpacked here, one at a time, and let go once stored.
        const d = s.read();
        if (!db || !d) return false;
        await db.add(d);
        return true;
      } catch {
        // The rest of the restore stands; that session keeps its summary in the log.
        return false;
      }
    },
  });
  const said = restoredWords(done, logError, b.songs.length + b.routines.length + b.log.length);
  // With its settings the page opens again, unless something could not be kept: then the
  // message stays, and the settings are used at the next refresh.
  const allKept = !Object.keys(done.failed).length;
  if (withPrefs) {
    const own = prefs as unknown as Record<string, unknown>;
    const S = new Map([[STORE_KEYS.prefs as string, JSON.stringify(restoredPrefs(own, b.prefs))]]);
    const clean = loadPrefs({ getItem: (k) => S.get(k) ?? null, setItem: () => {}, removeItem: () => {} });
    for (const k of Object.keys(own)) delete own[k];
    Object.assign(prefs, clean);
    savePrefs(true);
    if (allKept) {
      showFileBar(said + ' Its settings are in use: the app opens again.');
      window.setTimeout(() => location.reload(), 1500);
      return;
    }
  }
  practised = lastPractised(logStore.load());
  renderLibrary();
  rewaz.render();
  progressView.render();
  showFileBar(said + (withPrefs ? ' Its settings are saved: refresh the page to use them.' : ''));
}

// ── Wiring ───────────────────────────────────────────────────────────────────

function insertText(txt: string): void {
  const ta = notationBox();
  const s = ta.selectionStart;
  const e = ta.selectionEnd;
  const v = ta.value;
  let pre = '';
  if (txt !== '\n' && !txt.startsWith('\n') && s > 0 && !/\s/.test(v[s - 1]!)) pre = ' ';
  const ins = pre + txt;
  ta.value = v.slice(0, s) + ins + v.slice(e);
  const p = s + ins.length;
  ta.setSelectionRange(p, p);
  if (matchMedia('(pointer:fine)').matches) ta.focus();
  // Each note from the pad is a step of its own.
  inputKey = ownStep();
  ta.dispatchEvent(new Event('input', { bubbles: true }));
}
function tokenFor(semi: number): string {
  return noteToken(semi, insOct, prefs.script) + ' ';
}
const TAB_BUTTONS: Record<Tab, string> = { practice: '#tabPractice', edit: '#tabEdit', songs: '#tabSongs', rewaz: '#tabRewaz', voice: '#tabVoice', progress: '#tabProgress' };
function switchTab(t: Tab): void {
  if (t !== 'practice') full.set(false);
  prefs.tab = t;
  savePrefs();
  for (const v of TABS) {
    $('#' + v).hidden = v !== t;
    $(TAB_BUTTONS[v]).setAttribute('aria-selected', String(v === t));
  }
  lastLine = -1;
  if (t === 'practice') {
    lines.refresh();
    renderSongProgress();
  }
  songsView.render();
  rewaz.render();
  progressView.render();

  if (boxesShown()) boxes.render();
  if (t === 'voice') {
    voiceUI.render();
    void renderAllTakes();
  } else voiceUI.stop();
}
/** Open a song (or exercise) on the Practice view. */
function openInPractice(id: string): void {
  const s = songs.get(id) || EXERCISES.find((x) => x.id === id);
  if (!s) return;
  userPicked = true;
  if (s.id !== current.id) loadSong(s);
  switchTab('practice');
}
/** The tempo shown on the deck: as changed at the top, or a rewaz item's while one plays, else
 * the section's or the song's. */
const shownTempo = () => nowOf().tempo ?? itemOverride?.tempo ?? deckSection()?.tempo ?? current.tempo;
/** The section the deck's tempo is for: the one playing, or the one playing would start in. */
function deckSection(): SongSection | null {
  const line = playing() && deckBeat >= 0 ? (parsed.lineOfBeat[deckBeat] ?? 0) : +select('#fromLine').value || 0;
  return sections[sectionOfLine(sections, line)] ?? null;
}
/** The deck's tempo changed, for now: every beat plays at it, sections with their own too, as in
 * a rewaz item. */
function setTempo(v: number | string): void {
  const t = clamp(Math.round(+v || 100), 30, 240);
  setNow({ tempo: t });
  showTempo(t);
}
/** The clicked button inside a segmented control. */
const segButton = (e: Event) => (e.target as Element).closest<HTMLElement>('button');
/** Print or save as PDF: the open song, or another from the Music library. */
let printSong: (song?: Song) => void = () => {};
/** Every line open in full screen: a tap on a line there. Expand all is the page's own, so the line
 * being sung has the room when full screen opens. */
let fullOpen = false;
const linesOpen = () => (full.on ? fullOpen : !!prefs.plOpen);
/** Expand all, Collapse all, or a tap on any line, which does the same (Rinat, 2026-12-25: opened
 * alone, a line was gone "so quickly that there isn't a lot of time to grasp the information"). */
function toggleLines(): void {
  if (full.on) {
    fullOpen = !fullOpen;
    lines.refresh();
    return;
  }
  if (prefs.plOpen) delete prefs.plOpen;
  else prefs.plOpen = true;
  savePrefs();
  applyLinesPrefs();
}
/** The lines' settings, as chosen: lines shown and which is the one being sung; and the font size
 * of the song's notes and words (the header's menu), in Practice and Edit notation. */
function applyLinesPrefs(): void {
  setSeg('plRowsSeg', prefs.plRows ?? 7);
  setSeg('plAtSeg', prefs.plAt ?? 3);
  const all = $('#plAllBtn');
  all.textContent = prefs.plOpen ? 'Collapse all' : 'Expand all';
  all.title = prefs.plOpen ? 'Only the line being sung large again (or tap any line)' : 'Every line at full size, with its pitch strip, for every song until collapsed again (or tap any line)';
  setSeg('plSizeSeg', prefs.plSize ?? 'normal');
  $('#pl').dataset.size = prefs.plSize ?? 'normal';
  if (prefs.plSize) document.documentElement.dataset.nsize = prefs.plSize;
  else delete document.documentElement.dataset.nsize;
  lines.refresh();
  if (boxesShown()) boxes.refresh();
}


export function init(): void {
  lines = initLines({
    parsed: () => parsed,
    taals: () => taals,
    script: () => prefs.script,
    shown: () => !$('#practice').hidden,
    rows: () => prefs.plRows ?? 7,
    at: () => prefs.plAt ?? 3,
    full: () => full.on,
    allOpen: linesOpen,
    toggleAll: toggleLines,
    playing,
    loudBox: () => {
      const box = $('#fullLoud');
      return full.on && getComputedStyle(box).display !== 'none' ? box : null;
    },
  });
  applyLinesPrefs();
  // The keyboard fills its section's width: drawn again when that changes (and when it shows).
  new ResizeObserver(() => renderKeys()).observe($('#keysRow'));
  // Sa at the top and in full screen's bar: the song's own first (named as each song opens).
  select('#saPick').innerHTML = select('#fullSa').innerHTML = '<option value="">Song’s own</option>' + V.saOptionsHTML();
  // Nothing plays yet: the buttons as stopped, and full screen's Sa chip shown as a picker.
  setPlayUI();
  select('#edSa').innerHTML = V.saOptionsHTML();
  select('#taalSel').innerHTML = V.taalOptionsHTML();
  // The song's sound controls show each song's sound as it opens (loadSong).
  setSeg('scriptSeg', prefs.script);
  applyTheme();
  renderGuide();
  input('#countIn').checked = !!prefs.countIn;
  select('#guideLoopSel').value = prefs.guideLoop;
  // Loop is until the page is refreshed: off on every visit, whatever the browser kept of the page.
  input('#loopChk').checked = false;
  renderNoteButtons();
  setEditSetOpen(!!prefs.editSetOpen);
  setPadOpen(!prefs.padFold);
  songsView = initSongs({
    ownSongs,
    exercises: EXERCISES,
    currentId: () => current.id,
    practisedAt: (id) => practised.get(id) ?? 0,
    lengthOf: songLength,
    sort: () => prefs.libSort,
    setSort: (s) => {
      prefs.libSort = s;
      savePrefs();
    },
    open: (id, tab) => {
      const s = songs.get(id) || EXERCISES.find((x) => x.id === id);
      if (!s) return;
      userPicked = true;
      if (s.id !== current.id) loadSong(s);
      switchTab(tab);
    },
    setFav,
    folded: () => prefs.libFold ?? {},
    setFolded: (id, fold) => {
      const f = { ...prefs.libFold };
      if (fold) f[id] = true;
      else delete f[id];
      if (f.mine || f.ex) prefs.libFold = f;
      else delete prefs.libFold;
      savePrefs();
    },
    create: newSong,
    remove: deleteSong,
    print: (id) => {
      const s = songs.get(id) || EXERCISES.find((x) => x.id === id);
      if (!s) return;
      if (s.id === current.id) printSong();
      else printSong(s.example ? { ...normalize(s), example: true, ...prefs.mySa } : normalize(s));
    },
    order: () => prefs.libOrder ?? LIB_ORDER,
    setOrder: (o) => {
      if (o.join() === LIB_ORDER.join()) delete prefs.libOrder;
      else prefs.libOrder = o;
      savePrefs();
      renderLibrary();
    },
    removeAll: deleteSongs,
    editAll: editSongs,
    setFavs,
    exportAll: exportSongs,
    routines: routineChoices,
    addTo: addToRoutine,
  });
  initMicPick({
    get: () => prefs.mic,
    set: (m) => {
      if (m) prefs.mic = m;
      else delete prefs.mic;
      savePrefs();
    },
  });
  pitchUI = initPitch({
    audio: () => {
      try {
        const ctx = ensureAudio().E.ctx as AudioContext;
        if (ctx.state !== 'running') void ctx.resume();
        return ctx;
      } catch {
        return null;
      }
    },
    saHz: () => saFreq(songSource),
    script: () => prefs.script,
    parsed: () => parsed,
    beatEls: (g) => lines.cells(g),
    lines,
    panel: initScorePanel(),
    section: () => (T && T.playing ? { secStart: T.secStart, secEnd: T.secEnd, loop: T.loop, listen: T.loop && soundSource.guideLoop === 'alt' && soundSource.guide !== 'off' } : null),
    below: () => soundSource.reeds > 1 && soundSource.guide !== 'off' && (T?.localGuide ?? true),
    octave: {
      get: () => !!prefs.pitchOctave,
      set: (v) => {
        if (v) prefs.pitchOctave = true;
        else delete prefs.pitchOctave;
        savePrefs();
      },
    },
    devLag: {
      get: () => prefs.deviceLag,
      set: (v) => {
        prefs.deviceLag = v;
        savePrefs();
      },
    },
    voiceOct: {
      get: () => (prefs.voiceSa ? octaveFor(prefs.voiceSa, saFreq(songSource)) : prefs.voiceOct),
      set: (v) => {
        const hz = Math.round(saFreq(songSource) * 2 ** v * 100) / 100;
        if (prefs.voiceSa === hz && prefs.voiceOct == null) return;
        prefs.voiceSa = hz;
        delete prefs.voiceOct;
        savePrefs();
      },
    },
  });
  rewaz = initRewaz({
    choices: pickerGroups,
    song: itemSong,
    countIn: () => !!prefs.countIn,
    tempo: () => topNow.tempo,
    currentSongId: () => current.id,
    routines: () => routineStore.load(),
    save: (r) => routineStore.save(r),
    remove: (id) => routineStore.remove(id),
    unfolded: {
      has: (id) => !!prefs.rewazOpen?.includes(id),
      set: (id, open) => {
        const ids = (prefs.rewazOpen ?? []).filter((x) => x !== id);
        if (open) ids.push(id);
        if (ids.length) prefs.rewazOpen = ids;
        else delete prefs.rewazOpen;
        savePrefs();
      },
    },
    play: playItem,
    over: () => {
      clearOverride();
      setPlayUI();
    },
    order: {
      get: () => prefs.rewazOrder,
      set: (next) => {
        prefs.rewazOrder = next;
        savePrefs();
      },
    },
    stop: () => stop(),
    playing: active,
    showPractice: () => switchTab('practice'),
    fullScreen: () => full.set(true),
  });
  // Full screen while practising (Rinat, 2026-10-31): the lines laid out to fill it, and the
  // screen kept on until it is left.
  full = initFull({
    changed() {
      // Each stay in full screen starts with the line being sung large, the rest small.
      fullOpen = false;
      lines.refresh();
      keepAwake();
    },
    practice: () => !$('#practice').hidden,
  });
  fx = initFullFx($('#fullFx'), () => full.on);
  keyboard = initKeyboard({
    saMidi: () => saMidi(songSource),
    editorOpen: () => !$('#edit').hidden,
    type: (token) => {
      if (boxesMode()) boxes.type(token);
      else insertText(token + ' ');
    },
    script: () => prefs.script,
    guide: () => soundSource.guide,
    audio: () => (T ? (T.E.ctx as AudioContext) : null),
    prefs: {
      get: () => prefs.midi ?? { route: 'app', sound: 'keep' },
      set: (m) => {
        prefs.midi = m;
        savePrefs();
      },
    },
  });
  voiceUI = initVoice({
    audio: () => {
      try {
        const tr = ensureAudio();
        const ctx = tr.E.ctx as AudioContext;
        if (ctx.state !== 'running') void ctx.resume();
        return { ctx, E: tr.E };
      } catch {
        return null;
      }
    },
    stopMain: () => {
      if (active()) stop();
      rewaz.cancel();
      clearOverride();
    },
    song: () => ({ title: current.title, own: !current.example, parsed, sa: { saKey: current.saKey, saOct: current.saOct } }),
    setSongSa: setSa,
    mySa: {
      get: () => prefs.mySa,
      set: (s) => {
        prefs.mySa = { saKey: s.saKey, saOct: saOctOf(s.saOct) };
        savePrefs();
        if (current.example) setSa(s);
      },
    },
    range: {
      get: () => prefs.voiceRange,
      set: (r) => {
        prefs.voiceRange = r;
        savePrefs();
      },
    },
    best: {
      get: (note) => prefs.holdBest?.[String(note)],
      set: (note, secs) => {
        prefs.holdBest = { ...prefs.holdBest, [String(note)]: secs };
        savePrefs();
      },
    },
    holdNote: {
      get: () => prefs.holdNote ?? 0,
      set: (c) => {
        prefs.holdNote = c;
        savePrefs();
      },
    },
    sound: () => soundSource,
    script: () => prefs.script,
  });
  progressView = initProgress({
    log: () => logStore.load(),
    song: (id) => {
      const s = asPlayed(id === current?.id ? current : songs.get(id) || EXERCISES.find((x) => x.id === id));
      return s ? { title: s.title, exercise: !!(s.example || s.exercise), saKey: s.saKey } : null;
    },
    open: openInPractice,
    folded: () => prefs.pgFold ?? {},
    setFolded: (id, fold) => {
      const f = { ...prefs.pgFold };
      if (fold) f[id] = true;
      else delete f[id];
      if (Object.keys(f).length) prefs.pgFold = f;
      else delete prefs.pgFold;
      savePrefs();
    },
    order: () => prefs.pgOrder ?? PG_ORDER,
    setOrder: (o) => {
      if (o.join() === PG_ORDER.join()) delete prefs.pgOrder;
      else prefs.pgOrder = o;
      savePrefs();
    },
    exportLog: () => void exportAll((t) => setFileStatus(t, '#pgStatus')),
    wipe: wipePractice,
    removeSession,
    songReport: (id) => void openSongReport(id),
    songForAI: (id) => void saveSongForAI(id),
    script: () => prefs.script,
    report: (at) => void openReport(at, (t) => setFileStatus(t, '#pgStatus')),
    forAI: (at) => void saveForAI(at, (t) => setFileStatus(t, '#pgStatus')),
    dayForAI: (day) => void saveDayForAI(day),
    dayReport: (day) => void openDayReport(day),
    removeDay,
  });
  void backfillNotes();
  showBackupNote();
  // After a run with the pitch check: its report and its file for AI, as in Progress.
  $('#pReport').addEventListener('click', () => {
    if (lastSession) void openReport(lastSession, (t) => setFileStatus(t, '#pMsg'));
  });
  $('#pForAI').addEventListener('click', () => {
    if (lastSession) void saveForAI(lastSession, (t) => setFileStatus(t, '#pMsg'));
  });
  // The open song's practice, under its takes: its Report and For AI, each session's, and
  // Progress for it.
  $('#progBody').addEventListener('click', (ev) => {
    const b = (ev.target as Element).closest<HTMLElement>('button');
    if (!b) return;
    const say = (t: string) => setFileStatus(t, '#progStatus');
    if (b.dataset.sreport) void openSongReport(b.dataset.sreport, say);
    else if (b.dataset.sai) void saveSongForAI(b.dataset.sai, say);
    else if (b.dataset.report) void openReport(+b.dataset.report, say);
    else if (b.dataset.ai) void saveForAI(+b.dataset.ai, say);
    else if (b.dataset.progress) {
      switchTab('progress');
      progressView.showSong(current.id);
    }
  });
  boxes = initBoxes({
    text: () => current.text,
    setText: setTextFromBoxes,
    songTaal: () => ({ taal: current.taal, startOn: current.startOn }),
    focusBeat: (g) => {
      const b = parsed.beatList[g];
      if (!b) return;
      selTouched = true;
      notationBox().setSelectionRange(b.a, b.b);
      refreshSelection();
    },
    playLine,
    playFrom: userPlay,
    undo: undoText,
  });
  applyEditMode();
  printSong = initPrint({ song: () => current, parsed: () => parsed, taals: () => ownTaals, script: () => prefs.script });
  $('#printBtn2').addEventListener('click', () => printSong());
  const startSong = EXERCISES.find((e) => e.id === wanted) || EXERCISES[0]!;
  loadSong(startSong);
  renderLibrary();
  switchTab(prefs.tab);

  $('#playBtn').addEventListener('click', userToggle);
  $('#stopBtn').addEventListener('click', userStop);
  $('#restartBtn').addEventListener('click', userRestart);
  // On a phone: Guide, Rhythm and Keyboard open their panels, one at a time.
  for (const b of $$('.dtab')) {
    b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') !== 'true';
      for (const o of $$('.dtab')) {
        const on = open && o === b;
        o.setAttribute('aria-expanded', String(on));
        $('#' + o.dataset.p).classList.toggle('open', on);
      }
    });
  }
  input('#tempoRange').addEventListener('input', (e) => setTempo((e.target as HTMLInputElement).value));
  input('#tempoNum').addEventListener('change', (e) => setTempo((e.target as HTMLInputElement).value));
  // Sa at the top (and in full screen's bar) is for every song until a refresh; in Edit notation it
  // is the song's own.
  for (const id of ['#saPick', '#fullSa']) select(id).addEventListener('change', (e) => pickSa((e.target as HTMLSelectElement).value));
  // Default under the tempo: each song's own (and each section's) again; unticked, the tempo shown
  // for every song.
  input('#tempoDef').addEventListener('change', (e) => {
    setNow({ tempo: (e.target as HTMLInputElement).checked ? undefined : clamp(Math.round(+input('#tempoNum').value || 100), 30, 240) });
    showTempo(shownTempo());
  });
  select('#edSa').addEventListener('change', (e) => setSa(V.saFromValue((e.target as HTMLSelectElement).value)));
  input('#edTempo').addEventListener('change', (e) => {
    const el = e.target as HTMLInputElement;
    const t = clamp(Math.round(+el.value || current.tempo), 30, 240);
    el.value = String(t);
    changed('tempo', t);
    showTempo(shownTempo());
  });
  $('#nowEdit').addEventListener('click', () => {
    setEditSetOpen(true);
    savePrefs();
    switchTab('edit');
  });
  // Changing the Lines to practise while they play plays the new ones; a pause ends.
  const linesChanged = () => {
    renderLength();
    if (playing() && lineCheck < 0 && fromHere < 0 && !rewaz.active) play();
    else if (paused) stop();
    else if (!playing()) showIdle();
  };
  // A line picked from the whole song plays alone until "to" says more, as in a rewaz item.
  select('#fromLine').addEventListener('change', () => {
    const f = select('#fromLine').value;
    setLinePick(f === '' ? null : +f, select('#toLine').hidden ? +f : Math.max(+f, +select('#toLine').value));
    linesChanged();
  });
  select('#toLine').addEventListener('change', () => {
    setLinePick(+select('#fromLine').value, +select('#toLine').value);
    // The first line to the last is the whole song: "to" goes, so the focus stays on the lines.
    if (select('#toLine').hidden) select('#fromLine').focus();
    linesChanged();
  });
  input('#loopChk').addEventListener('change', linesChanged);

  $('#edSetBtn').addEventListener('click', () => {
    setEditSetOpen(!!$('#edSet').hidden);
    savePrefs();
  });
  $('#padBtn').addEventListener('click', () => {
    setPadOpen(!!$('#padBody').hidden);
    savePrefs();
  });
  // The header's menu: open and close by its button, Escape or a tap anywhere else.
  $('#dispBtn').addEventListener('click', () => setDispOpen(!!$('#dispMenu').hidden));
  document.addEventListener('click', (e) => {
    if (!$('#dispMenu').hidden && !(e.target as Element).closest('.disp')) setDispOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('#dispMenu').hidden) {
      setDispOpen(false);
      $('#dispBtn').focus();
    }
  });
  // The top section: the guide's and the rhythm's volume (moving a slider unmutes), the harmonium,
  // the drone, the rhythm and the taal to play in.
  input('#guideVol').addEventListener('input', (e) => {
    prefs.guideVol = +(e.target as HTMLInputElement).value;
    prefs.guide = 'full';
    savePrefs();
    renderGuide();
    T?.applyGuide();
  });
  $('#guideMute').addEventListener('click', () => {
    if (prefs.guide !== 'off') {
      prefs.guideVol = guideSlider(prefs);
      prefs.guide = 'off';
    } else prefs.guide = 'full';
    savePrefs();
    renderGuide();
    T?.applyGuide();
  });
  wireSound();
  // How loud the rhythm is, and its mute, are every song's, as the guide's are (Rinat, 2026-11-09);
  // moving the slider unmutes it.
  $('#beatMute').addEventListener('click', () => {
    if (prefs.beatMute) delete prefs.beatMute;
    else prefs.beatMute = true;
    savePrefs();
    renderSoundControls();
    T?.applyBeatLevel();
  });
  input('#tablaVol').addEventListener('input', (e) => {
    prefs.tablaVol = +(e.target as HTMLInputElement).value;
    const wasMuted = prefs.beatMute;
    delete prefs.beatMute;
    savePrefs();
    if (wasMuted) renderSoundControls();
    T?.applyBeatLevel();
  });
  input('#droneVol').addEventListener('input', (e) => {
    prefs.droneLevel = +(e.target as HTMLInputElement).value;
    savePrefs();
    T?.applyDrone();
  });
  select('#taalPick').addEventListener('change', (e) => pickTaal((e.target as HTMLSelectElement).value));
  select('#guideLoopSel').addEventListener('change', (e) => {
    const v = (e.target as HTMLSelectElement).value;
    prefs.guideLoop = v === 'first' || v === 'alt' ? v : 'all';
    savePrefs();
  });
  input('#countIn').addEventListener('change', (e) => {
    prefs.countIn = (e.target as HTMLInputElement).checked;
    savePrefs();
    if (!playing()) showIdle();
    redrawRewaz();
  });

  $('#tabPractice').addEventListener('click', () => switchTab('practice'));
  $('#tabEdit').addEventListener('click', () => switchTab('edit'));
  $('#tabSongs').addEventListener('click', () => switchTab('songs'));
  $('#tabRewaz').addEventListener('click', () => switchTab('rewaz'));
  $('#tabProgress').addEventListener('click', () => switchTab('progress'));
  $('#tabVoice').addEventListener('click', () => switchTab('voice'));
  $('#recBtn').addEventListener('click', () => void toggleRecord());
  $('#keysBtn').addEventListener('click', () => {
    if (prefs.showKeys) delete prefs.showKeys;
    else prefs.showKeys = true;
    savePrefs();
    renderKeys();
    if (!playing()) showIdle();
  });
  // The lines' settings: how many lines show, which is the one being sung, and how big the
  // words and notes are.
  $('#plRowsSeg').addEventListener('click', (e) => {
    const b = segButton(e);
    if (!b) return;
    const v = +b.dataset.v!;
    if (v === 5 || v === 9 || v === 12) prefs.plRows = v;
    else delete prefs.plRows;
    savePrefs();
    applyLinesPrefs();
  });
  // Expand all, or Collapse all: every line of the song opened or closed (Rinat, 2026-11-13).
  $('#plAllBtn').addEventListener('click', toggleLines);
  $('#plFullAll').addEventListener('click', toggleLines);
  $('#plAtSeg').addEventListener('click', (e) => {
    const b = segButton(e);
    if (!b) return;
    const v = +b.dataset.v!;
    if (v === 1 || v === 2 || v === 4 || v === 5) prefs.plAt = v;
    else delete prefs.plAt;
    savePrefs();
    applyLinesPrefs();
  });
  $('#plSizeSeg').addEventListener('click', (e) => {
    const b = segButton(e);
    if (!b) return;
    const v = b.dataset.v;
    if (v === 'small' || v === 'big') prefs.plSize = v;
    else delete prefs.plSize;
    savePrefs();
    applyLinesPrefs();
    renderDisp();
  });
  $('#takesList').addEventListener('click', (e) => void onTakeClick(e, takesShown));
  $('#allTakes').addEventListener('click', (e) => void onAllTakesClick(e));
  $('#allTakes').addEventListener('change', onAllTakesTick);
  for (const s of ['#takesStatus', '#allTakesStatus']) {
    $(s).addEventListener('click', (e) => {
      if ((e.target as Element).closest('[data-act="undo"]')) void undoTakeDelete();
    });
  }
  $('#themeSeg').addEventListener('click', (e) => {
    const b = segButton(e);
    if (!b) return;
    const v = b.dataset.v;
    if (v === 'light' || v === 'dark') prefs.theme = v;
    else delete prefs.theme;
    savePrefs();
    applyTheme();
  });
  $('#scriptSeg').addEventListener('click', (e) => {
    const b = segButton(e);
    if (!b) return;
    prefs.script = b.dataset.v === 'lat' ? 'lat' : 'bn';
    savePrefs();
    setSeg('scriptSeg', prefs.script);
    renderDisp();
    renderSheets();
    renderLineSelects(true);
    renderNoteButtons();
    if (!playing()) showIdle();
  });

  songPick = initSongPick({
    choices: pickerGroups,
    current: () => current,
    folded: () => prefs.pickFold ?? {},
    fold: (g, fold) => {
      const f = { ...prefs.pickFold };
      if (fold) f[g] = true;
      else delete f[g];
      if (f.mine || f.ex) prefs.pickFold = f;
      else delete prefs.pickFold;
      savePrefs();
    },
    pick: (id) => {
      const s = songs.get(id) || EXERCISES.find((x) => x.id === id);
      if (s) {
        userPicked = true;
        loadSong(s);
      }
    },
  });
  $('#newBtn').addEventListener('click', () => newSong());
  $('#copyBtn').addEventListener('click', () => {
    const title = current.example ? stripExamplePrefix(current.title) : current.title + ' (copy)';
    // A copy of a built-in exercise stays among the exercises, as the user's own.
    createSong(current.example ? { ...current, title, exercise: true } : { ...current, title });
    switchTab('edit');
  });
  $('#listSeg').addEventListener('click', (e) => {
    const b = segButton(e);
    if (!b || current.example) return;
    changed('exercise', b.dataset.v === 'exercise' ? true : undefined);
    loadSongLabels();
    renderLibrary();
  });
  $('#delBtn').addEventListener('click', () => {
    $('#delConfirm').hidden = false;
    $('#delBtn').hidden = true;
    $('#delNo').focus();
  });
  $('#delNo').addEventListener('click', () => {
    $('#delConfirm').hidden = true;
    $('#delBtn').hidden = false;
  });
  $('#delYes').addEventListener('click', () => {
    if (current.example) return;
    deleteSong(current.id);
  });

  const titleShown = () => {
    renderEditSummary();
    $('#songTitle').innerHTML = V.esc(current.title) + (what() === 'exercise' ? '<span class="tag">Exercise</span>' : '');
    if (!current.example) renderLibrary();
  };
  const titleNote = (t: string) => {
    $('#titleDup').textContent = t;
    $('#titleDup').hidden = !t;
  };
  input('#titleIn').addEventListener('input', (e) => {
    const v = (e.target as HTMLInputElement).value;
    changed('title', v.trim() ? v : 'Untitled ' + what());
    titleShown();
    // Another song with this title: said while typing, made its own on leaving the box.
    const t = current.example ? current.title : uniqueTitle(current.title, titlesBut(current.id));
    titleNote(t === current.title ? '' : 'You already have one called this. Give it another name, or it becomes ‘' + t + '’ when you leave this box.');
  });
  input('#titleIn').addEventListener('change', () => {
    if (current.example) return;
    const was = current.title;
    const t = uniqueTitle(was, titlesBut(current.id));
    if (t === was) return titleNote('');
    changed('title', t);
    input('#titleIn').value = t;
    titleShown();
    titleNote('Renamed ‘' + t + '’: another one is called ‘' + was.trim() + '’.');
  });
  $('#notesIn').addEventListener('input', (e) => {
    changed('notes', cleanNotes((e.target as HTMLTextAreaElement).value));
    renderAbout();
  });
  input('#tagsIn').addEventListener('input', (e) => {
    const t = parseTags((e.target as HTMLInputElement).value);
    changed('tags', t.length ? t : undefined);
    renderEditSummary();
    if (!current.example) renderLibrary();
  });
  select('#taalSel').addEventListener('change', (e) => {
    const v = (e.target as HTMLSelectElement).value;
    changed('taal', isTaalId(v) ? v : 'dadra');
    renderEditSummary();
    taal = taalInfo(current.taal);
    renderStartOn();
    reparse(true);
  });
  select('#startOn').addEventListener('change', (e) => {
    changed('startOn', +(e.target as HTMLSelectElement).value);
    renderEditSummary();
    reparse(true);
  });

  notationBox().addEventListener('input', (e) => {
    if (active()) stop(true);
    rewaz.cancel();
    clearOverride();
    const ta = e.target as HTMLTextAreaElement;
    // Typing on one line is one undo step (until a pause); an edit from a button is its own.
    textKey = inputKey || 'line:' + (ta.value.slice(0, ta.selectionStart).split('\n').length - 1);
    inputKey = '';
    changed('text', ta.value);
    clearTimeout(parseTimer);
    parseTimer = window.setTimeout(() => reparse(true), 140);
  });
  // The note pad: its octave buttons, the notes, and hold, silence, new line, heading (and in
  // free text, bar and lyrics line).
  // (The dock at the foot of the screen has the same keys, and the same octave.)
  const onPad = (e: Event) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('button');
    if (!b || b.disabled) return;
    const step = b.id === 'padLower' || b.id === 'ffLower' ? -1 : b.id === 'padUpper' || b.id === 'ffUpper' ? 1 : 0;
    if (step) {
      setInsOct(insOct + step);
      return;
    }
    if (b.dataset.semi) {
      if (boxesMode()) {
        boxes.type(tokenFor(+b.dataset.semi).trim());
        // The info says the box now lit (the next), which the octave and beat buttons work on.
        refreshSelection();
      } else insertText(tokenFor(+b.dataset.semi));
      return;
    }
    const k = b.dataset.ins;
    if (!k) return;
    if (k === 'head') {
      addHeading();
      return;
    }
    if (boxesMode()) {
      if (k === 'nl') boxes.newLine();
      else if (k === 'hold' || k === 'rest') boxes.type(k === 'hold' ? '-' : 'x');
      refreshSelection();
      return;
    }
    insertText(k === 'hold' ? '- ' : k === 'rest' ? 'x ' : k === 'bar' ? '| ' : k === 'nl' ? '\n' : '\n> ');
  };
  $('#pad').addEventListener('click', onPad);
  $('#ffNotes').addEventListener('click', onPad);
  $('#modeSeg').addEventListener('click', (e) => {
    const b = segButton(e);
    if (b) setEditMode(b.dataset.v === 'text' ? 'text' : 'boxes');
  });
  $('#bxUndo').addEventListener('click', () => {
    if (!undoText()) $('#selInfo').textContent = 'Nothing to undo.';
  });
  keepToolsInView();
  // Ctrl+Z in free text takes back the same steps as Undo (the notes from the pad among them,
  // which the browser's own undo does not know about).
  notationBox().addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      undoText();
    }
  });

  $('#secChips').addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('button[data-sec]');
    const sec = b && sections[+b.dataset.sec!];
    if (!sec) return;
    stop(true);
    rewaz.cancel();
    clearOverride();
    play({ from: sec.first, to: sec.last, loop: input('#loopChk').checked });
  });
  document.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('.ln[data-n],.pln[data-n]');
    if (b) {
      userPlay(+b.dataset.n!);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.code !== 'Space' && e.key !== ' ') return;
    const t = e.target as Element | null;
    if (t && t.closest && t.closest('input,textarea,select,button,[contenteditable="true"]')) return;
    e.preventDefault();
    userToggle();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushNow();
    else keepAwake();
  });
  window.setInterval(keepAwake, 5000);
  // Leaving the page saves the song being edited (a browser that closes the tab without first
  // hiding it would otherwise lose the last second's typing) and stops playing, so the practice
  // so far is logged.
  window.addEventListener('pagehide', () => {
    flushNow();
    stop(true);
  });

  // octave fixing
  const ta = notationBox();
  const touch = () => {
    selTouched = true;
    refreshSelection();
  };
  for (const ev of ['select', 'keyup', 'mouseup', 'touchend']) ta.addEventListener(ev, touch);
  document.addEventListener('selectionchange', () => {
    if (document.activeElement === ta) touch();
  });
  ta.addEventListener('keydown', (e) => {
    if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      e.preventDefault();
      applyOctave(e.key === 'ArrowUp' ? 1 : -1);
    }
  });
  $('#octUp').addEventListener('click', () => applyOctave(1));
  $('#octDown').addEventListener('click', () => applyOctave(-1));
  $('#joinBtn').addEventListener('click', () => applyBeatEdit('join'));
  $('#splitBtn').addEventListener('click', () => applyBeatEdit('split'));
  const selectRange = (s: number, en: number) => {
    selTouched = true;
    if (finePointer() && !boxesMode()) ta.focus({ preventScroll: true });
    ta.setSelectionRange(s, en);
    scrollTextareaTo(ta, s);
    refreshSelection();
  };
  $('#sheetE').addEventListener('click', (e) => {
    const el = (e.target as Element).closest<HTMLElement>('.beat[data-b]');
    if (!el) return;
    const b = parsed.beatList[+el.dataset.b!];
    if (!b) return;
    let s = b.a;
    let en = b.b;
    if (e.shiftKey && selTouched) {
      s = Math.min(s, ta.selectionStart);
      en = Math.max(en, ta.selectionEnd);
    } else if (boxesMode()) {
      boxes.showBeat(b.g);
      return;
    }
    selectRange(s, en);
  });
  $('#issues').addEventListener('click', (e) => {
    const btn = (e.target as Element).closest<HTMLElement>('button[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;
    if (act === 'dismiss' || act === 'undismiss' || act === 'showdis') {
      if (act === 'showdis') showDismissed = !showDismissed;
      else if (!current.example && btn.dataset.k) {
        const k = btn.dataset.k;
        const rest = (current.dismissed || []).filter((x) => x !== k);
        const next = act === 'dismiss' ? cleanDismissed([...rest, k]) : rest;
        changed('dismissed', next.length ? next : undefined);
      }
      renderIssues();
      // Keep the keyboard where it was: the next warning's Dismiss, or the list's toggle.
      const again = $<HTMLElement>('#issues button[data-act="' + (act === 'showdis' ? 'showdis' : 'dismiss') + '"]') || $<HTMLElement>('#issues button[data-act="showdis"]');
      again?.focus();
      return;
    }
    const it = issueList[+btn.dataset.i!];
    const r = it && issueRange(it);
    if (!it || !r) return;
    selectRange(r[0], r[1]);
    if (btn.dataset.act === 'show' && boxesMode()) {
      boxes.showBeat(it.g);
      selectRange(r[0], r[1]);
    } else if (btn.dataset.act === 'show') {
      const row = $('#sheetE .beat[data-b="' + it.g + '"]');
      if (row) {
        const sh = $('#sheetE');
        sh.scrollTop = Math.max(0, row.offsetTop - 40);
      }
    } else if (btn.dataset.act === 'fix' && it.kind === 'octave') applyOctave(it.delta);
  });

  // song files
  $('#expBtn').addEventListener('click', () => {
    flushNow();
    void offerFile(fileName(stripExamplePrefix(current.title)), songFileText([current], today()));
  });
  // Back up or export: a menu under its button, closed by a choice, Escape or a tap elsewhere.
  const setBkOpen = (open: boolean) => {
    $('#bkMenu').hidden = !open;
    $('#bkBtn').setAttribute('aria-expanded', String(open));
  };
  $('#bkBtn').addEventListener('click', () => setBkOpen(!!$('#bkMenu').hidden));
  document.addEventListener('click', (e) => {
    if (!$('#bkMenu').hidden && !(e.target as Element).closest('.dbk')) setBkOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('#bkMenu').hidden) {
      setBkOpen(false);
      $('#bkBtn').focus();
    }
  });
  $('#bkMenu').addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('button[data-bk]');
    if (!b) return;
    setBkOpen(false);
    $('#bkBtn').focus();
    if (b.dataset.bk === 'all') void backupAll();
    else if (b.dataset.bk === 'practice') void exportAll(showFileBar);
    else if (b.dataset.bk === 'takes') void saveTakes(null, showFileBar);
    else backupSongs();
  });
  $('#fileBarClose').addEventListener('click', () => showFileBar(''));
  // Import from file, in the Music library beside Back up or export (Rinat, 2026-10-23; at the
  // top for a day).
  $('#libImpBtn').addEventListener('click', () => input('#impFile').click());
  input('#impFile').addEventListener('change', (e) => {
    const el = e.target as HTMLInputElement;
    const files = Array.from(el.files || []);
    el.value = '';
    if (files.length) void importFiles(files);
  });

  initStore();
}
