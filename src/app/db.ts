/**
 * This browser's IndexedDB, for what localStorage cannot hold (docs/DATA.md → Storage): takes
 * (their details in one store, their sound in another), each practice session's detail
 * (since 2026-10-20) and, in a database of its own, the practice log (since 2026-11-15). One
 * connection to each, opened on first use; null where IndexedDB is not available.
 */
import type { LogEntry } from '../core/practice/log';
import { cleanSession, type SessionDetail } from '../core/practice/session';
import type { LogBackend } from './store';

const DB = 'torongini';
/** 1: takes and audio; 2: sessions. */
const DB_VERSION = 2;
/**
 * The practice log's database. Its own, rather than a third version of `torongini` with one
 * more store: upgrading a database closes it under every page still open from before, and such
 * a page could then keep no take and no session's detail until it was refreshed. A new database
 * touches nothing an older page uses.
 */
const LOG_DB = 'torongini-log';

let outdated: (() => void) | null = null;
/** `fn` is called when a page opened later, of a newer copy of the app, has upgraded a database
 * this page uses: this page can keep nothing more in it until it is refreshed. */
export function whenOutdated(fn: () => void): void {
  outdated = fn;
}

/**
 * Open a database, making its stores the first time; `closed` when it has been shut, so that the
 * next use opens it again. The stores below ask for their connection at every use rather than
 * keeping the one they opened with: until 2026-11-16 a connection shut for another tab stayed
 * theirs, and every later read or write failed until the page was refreshed.
 */
function open(name: string, version: number, upgrade: (db: IDBDatabase) => void, closed: () => void): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    let req: IDBOpenDBRequest;
    try {
      req = indexedDB.open(name, version);
    } catch {
      resolve(null);
      return;
    }
    req.onupgradeneeded = () => upgrade(req.result);
    req.onsuccess = () => {
      const db = req.result;
      // Another tab needs to upgrade or delete the database: let it, rather than block it. Once
      // deleted it is opened afresh at the next use; once upgraded, this page is out of date.
      db.onversionchange = (e: IDBVersionChangeEvent) => {
        db.close();
        closed();
        if (e.newVersion !== null) outdated?.();
      };
      // Shut by the browser (its data cleared, say): opened again at the next use.
      db.onclose = () => closed();
      resolve(db);
    };
    req.onerror = () => resolve(null);
    // Blocked by another tab's older connection: wait for it (it closes on versionchange).
  });
}

let opening: Promise<IDBDatabase | null> | null = null;

export function openDB(): Promise<IDBDatabase | null> {
  opening ??= open(
    DB,
    DB_VERSION,
    (db) => {
      if (!db.objectStoreNames.contains('takes')) db.createObjectStore('takes', { keyPath: 'id' }).createIndex('song', 'song');
      if (!db.objectStoreNames.contains('audio')) db.createObjectStore('audio', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('sessions')) db.createObjectStore('sessions', { keyPath: 'at' });
    },
    () => (opening = null),
  );
  return opening;
}

let openingLog: Promise<IDBDatabase | null> | null = null;

/** A connection for one use: the open one, or the database opened again. */
export async function connection(get: () => Promise<IDBDatabase | null>): Promise<IDBDatabase> {
  const db = await get();
  if (!db) throw new Error('This browser’s database could not be opened.');
  return db;
}

function openLogDB(): Promise<IDBDatabase | null> {
  openingLog ??= open(
    LOG_DB,
    1,
    (db) => {
      if (!db.objectStoreNames.contains('log')) db.createObjectStore('log', { keyPath: 'at' });
    },
    () => (openingLog = null),
  );
  return openingLog;
}

/** `open` run once, on first use; every caller, at the same moment or later, waits for that one
 * opening and gets what it gave. (A flag set before the await let callers at the same moment
 * through with nothing yet: a day's sessions, read together, got their detail for the first
 * session only.) */
export function openOnce<T>(open: () => Promise<T>): () => Promise<T> {
  let p: Promise<T> | null = null;
  return () => (p ??= open());
}

/** One transaction: `fn` makes its requests; the result of the one it returns. */
export function inTx<T>(db: IDBDatabase, stores: string[], mode: IDBTransactionMode, fn: (tx: IDBTransaction) => IDBRequest<T> | void): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(stores, mode);
    let out: T | undefined;
    const r = fn(tx);
    if (r) r.onsuccess = () => (out = r.result);
    tx.oncomplete = () => resolve(out);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

/** The detail of this many sessions is kept, the newest; older sessions keep their summary in
 * the practice log. A session with the pitch check is about 1 KB a second of singing. */
export const KEEP_SESSIONS = 1000;

/** Each practice session's detail, by its log entry's `at`. */
export class SessionStore {
  private constructor() {}

  static async open(): Promise<SessionStore | null> {
    return (await openDB()) ? new SessionStore() : null;
  }

  private async run<T>(mode: IDBTransactionMode, fn: (tx: IDBTransaction) => IDBRequest<T> | void): Promise<T | undefined> {
    return inTx(await connection(openDB), ['sessions'], mode, fn);
  }

  async get(at: number): Promise<SessionDetail | null> {
    return cleanSession(await this.run<unknown>('readonly', (tx) => tx.objectStore('sessions').get(at)));
  }

  /** Every session kept, oldest first. */
  async all(): Promise<SessionDetail[]> {
    const rows = (await this.run<unknown[]>('readonly', (tx) => tx.objectStore('sessions').getAll())) ?? [];
    return rows.map(cleanSession).filter((d): d is SessionDetail => !!d);
  }

  /** The `at` of every session kept. */
  async keys(): Promise<number[]> {
    return ((await this.run<IDBValidKey[]>('readonly', (tx) => tx.objectStore('sessions').getAllKeys())) ?? []).filter((k): k is number => typeof k === 'number');
  }

  /** Delete one session's detail (its bin, in Progress's History). */
  async remove(at: number): Promise<void> {
    await this.run('readwrite', (tx) => {
      tx.objectStore('sessions').delete(at);
    });
  }

  /** Delete every session kept (Start afresh, in Progress). */
  async clear(): Promise<void> {
    await this.run('readwrite', (tx) => {
      tx.objectStore('sessions').clear();
    });
  }

  /** Keep a session's detail (the readings as 32-bit floats, half the size), and let the oldest
   * go past KEEP_SESSIONS. */
  async add(d: SessionDetail): Promise<void> {
    const stored = d.pitch ? { ...d, pitch: { ...d.pitch, readings: Float32Array.from(d.pitch.readings), ...(d.pitch.levels ? { levels: Float32Array.from(d.pitch.levels) } : {}) } } : d;
    await this.run('readwrite', (tx) => {
      const os = tx.objectStore('sessions');
      os.put(stored);
      const count = os.count();
      count.onsuccess = () => {
        let extra = count.result - KEEP_SESSIONS;
        if (extra <= 0) return;
        const cur = os.openCursor();
        cur.onsuccess = () => {
          const c = cur.result;
          if (!c || extra-- <= 0) return;
          c.delete();
          c.continue();
        };
      };
    });
  }
}

/** The practice log's entries, by their `at` (store.ts → LogStore reads them all once and
 * holds them in memory). A write is one transaction: all of it is kept, or none. */
export class LogDB implements LogBackend {
  private constructor() {}

  static async open(): Promise<LogDB | null> {
    return (await openLogDB()) ? new LogDB() : null;
  }

  private async run<T>(mode: IDBTransactionMode, fn: (tx: IDBTransaction) => IDBRequest<T> | void): Promise<T | undefined> {
    return inTx(await connection(openLogDB), ['log'], mode, fn);
  }

  async all(): Promise<unknown[]> {
    return (await this.run<unknown[]>('readonly', (tx) => tx.objectStore('log').getAll())) ?? [];
  }

  async put(entries: readonly LogEntry[]): Promise<void> {
    await this.run('readwrite', (tx) => {
      const os = tx.objectStore('log');
      for (const e of entries) os.put(e);
    });
  }

  async remove(ats: readonly number[]): Promise<void> {
    await this.run('readwrite', (tx) => {
      const os = tx.objectStore('log');
      for (const at of ats) os.delete(at);
    });
  }

  async clear(): Promise<void> {
    await this.run('readwrite', (tx) => {
      tx.objectStore('log').clear();
    });
  }
}
