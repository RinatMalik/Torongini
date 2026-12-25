# Data: songs, files, settings and storage

Everything the app keeps, where it keeps it, and what moves between devices. There is no
server: the website is only the app's files, and everything a singer makes stays in their
own browser until they export it.

## Where things live, and what travels

The browser keeps each website's data under the site's address
(`torongini.com`), separately for each browser on each device: Chrome and Edge on the
same computer do not share, and a private window forgets everything when it closes.
Clearing a browser's site data ("cookies and site data") deletes it all.

| What | Kept in | Moves to another device or person |
|---|---|---|
| Your songs: notation, title, taal, tempo, Sa, start beat, section tempos and taals, tags, star, notes, the song's own rhythm speed, whether it is listed under Exercises | `localStorage` | Yes: **Export this song** (one), the Music library's **Export** (the ones ticked), **Back up or export → All my songs**, or **→ Everything** (below), then **Import** there |
| The built-in exercises and the starter rewaz | The app itself | Everyone has them |
| Your settings: the sound every song shares, your Sa, the guide and practice settings, script, theme, the editor view, the MIDI choice | `localStorage` | In **Everything**, restored with "Restore with its settings" (not this device's delay or keyboard) |
| Practice log (Progress): each session's summary | IndexedDB (`localStorage` where a browser has no database) | **Download all practice data** (foot of Progress, or the Music library's **Back up or export → All practice data**) saves it, with each session's detail, as one file (below), not importable; **Everything** holds it too and restores it. **Start afresh** in Progress deletes both |
| Each session's detail: the song as played, every note's result, the pitch heard (since 2026-10-20) | IndexedDB, the newest 1,000 sessions | **Report** opens a page on it, **For AI** saves it as a file (below), a day's **For AI** a day's in one, and the downloads above hold them all; **Everything** restores them |
| Rewaz routines | `localStorage` | In **Everything** |
| Takes (recordings) | IndexedDB | Each downloads as a WAV file; those ticked on the Voice page, or **Back up or export → All my takes**, as one file of takes (a ZIP of WAV files, Takes below), which **Import** brings back |
| The microphone | Not kept: analysed as it arrives | Never leaves the device |

So a friend opening the link sees the app as it is for everyone: the exercises, the starter
rewaz, the default sound, and none of anyone else's songs. A song file sent to them imports
as it was set up (its sound and notes included), without the sender's log, takes or settings.

## Song

```json
{
  "id": "song-mv0nc4fn-pdioa",
  "title": "Any text",
  "taal": "dadra",
  "tempo": 100,
  "saKey": 0,
  "saOct": 4,
  "startOn": 1,
  "text": "# স্থায়ী\nসা -া রা | গা -া মা\n> সা ০ রে | গা ০ মা\n",
  "updatedAt": 1791544356355,
  "tags": ["Rabindrasangeet", "Learning"],
  "fav": true,
  "notes": "From Gitabitan. Teacher: slower in the antara.",
  "sound": { "reeds": 3, "droneType": "tanpura", "droneVol": 0.5, "tanTune": "M",
             "beat": "dholak", "speed": "normal", "fills": true,
             "layers": { "tabla": [], "dholak": ["manjira"], "kit": [] } }
}
```

| Field | Meaning |
|---|---|
| `taal` | One of 19 taal ids (ENGINE.md → Taals): `dadra`, `keherwa`, `rupak`, `jhaptal`, `ektal`, `teentaal`, `jhampak`, `shashthi`, `rupakra`, `nabatal`, `ekadashi`, `nabapanchatal`, `khemta`, `deepchandi`, `dhamar`, `jhumra`, `teora`, `kawali`, `garba`. Anything else reads as `dadra` (the prototype also reads the last thirteen as `dadra`). Sections may have their own, in their headings (NOTATION.md → A taal per section); the prototype plays them in this one. |
| `tempo` | Matras per minute, 30–240. Sections may have their own, in their headings (NOTATION.md → Sections). |
| `saKey` | Semitones above C, 0–11. The app shows the CT-X3000 key too ("C · White 1", "C♯ · Black 1", …). |
| `saOct` | 2, 3, 4 or 5 (Lowest, Low, Middle, High; 2 from 2026-11-10); Sa = MIDI 12 × (saOct + 1) + saKey. It is the keyboard's octave number, middle C being C4, and the app names Sa so (Rinat, 2026-10-21): one list, C2 to B5, says "C♯3", and Sa in words is "C♯3 (Black 1), low octave". C3 is the second C from the left on a 61-key keyboard such as the CT-X3000, the third on an 88-key piano. |
| `startOn` | The taal beat (1-based) the first beat lands on. |
| `text` | The notation (NOTATION.md). |
| `updatedAt` | ms epoch; the newer copy wins when two places have the same song. |
| `tags` | Library tags, free text: trimmed, single-spaced, no commas, at most 40 characters each and 20 per song, no two the same apart from case. Absent when there are none. |
| `fav` | `true` for a favourite; absent otherwise. |
| `exercise` | `true` for one of your songs listed under Exercises (your own exercise: "List under" in Edit notation, "+ New exercise", or a copy of a built-in one); absent: under My songs. Never on a built-in exercise, which is `example` in the app and never stored. |
| `notes` | Notes about the song (its meaning, source, a teacher's comments): free text, at most 20 000 characters, shown above the sheet, printed and searched. Absent when empty. |
| `dismissed` | The checker's warnings dismissed on this song, as short fingerprints (base-36, NOTATION.md → Checker → Dismissing), the newest 200; absent when none. Never on a built-in exercise. |
| `sound` | The song's own rhythm speed, `{ speed }`, set in Edit notation → Settings. Absent while the song uses the device's. Reading keeps only a `speed` it can read; what a song saved before 2026-11-10 of its reeds, drone, instrument, side instruments and fills is ignored and goes when the song is next saved, as do a `guide` from before 2026-10-13 and a `tablaVol` from before 2026-11-09. |

`normalize()` runs on every song read or imported and clamps every field, as the prototype's
does. `tags`, `fav`, `exercise`, `notes`, `dismissed` and `sound` are left out when unset, so a prototype song reads
exactly as before.

## Song files (export, backup, import)

```json
{ "format": "torongini", "version": 1, "exported": "2026-10-09",
  "songs": [ { "title": "...", "taal": "...", "tempo": 100, "saKey": 0, "saOct": 4, "startOn": 1, "text": "...",
               "tags": ["..."], "fav": true, "exercise": true, "notes": "...", "sound": { } } ] }
```

- **Export this song** (the editor) writes one song; **Export** in the Music library's bar
  (Rinat, 2026-10-30) writes the songs and exercises ticked, built-in ones too, in one file
  named as Export this song names it for one, else `<when> - 3 songs - Data.json` ("exercises",
  "songs and exercises"); **Back up or export → All my songs** (the
  Music library) writes them all, built-in exercises excluded. `tags`, `fav`, `exercise`, `notes`,
  `dismissed` and `sound` appear only when set; an exercise exported, built-in or your own, carries
  `exercise`, so it imports as an exercise of your own. They are optional, so files stay version 1: the prototype and older readers
  skip them.
- **Import from file** (the Music library, beside Back up or export; at the top of the app too
  on 2026-10-22 and 23) accepts that envelope, a bare array of songs, a single song object, or
  a plain `.txt`, which becomes one song titled from the file name. Limits: 2 MB per file,
  200 songs per import, 200 000 characters per song. Imports always get new ids, so they
  never overwrite; importing the same file twice gives two copies, the second titled
  "… (2)". A backup of everything is told apart and offered to restore (Backups, below).
- **Titles of their own** (Rinat, 2026-10-20: "Is it good to have a check and not have the
  exact same title on multiple songs?"): no two songs or exercises share a title (compared
  without case, extra spaces or Unicode spelling; `titleKey`), so the library, the pickers
  and Progress never show two the same. A new song, a copy or an import whose title is taken
  gets " (2)", " (3)" … (`uniqueTitle`); typing a title in use says so under the box, and it is
  numbered on leaving the box. Songs that already shared a title are numbered once when the
  app opens, the first made (by its id's time) keeping it, and the library says which
  (`titleFixes`). Practice is kept by song id, so a rename never mixes or loses it.
- Files exported before the rename say `"format": "swaralipi-player"`. The importer never
  checks this field, so both import; keep it that way.
- Keep reading version 1 forever. Bump `version` only for breaking changes, with a migration.

## Settings

`torongini.prefs.v1` in `localStorage`, per device. The first time, they start from the
prototype's (`swaralipi.prefs.v1`). Older keys are migrated on load: `extra` → `layers`, and
`dropGuide` → `guideLoop: 'first'`.

**Two tabs (2026-11-16; `mergePrefs` in store.ts).** A tab writes only the settings it has
changed since it last read or saved them, over what is stored, so a setting changed in one tab
is not undone when another tab saves. Until then each tab wrote all its settings, the stale
ones included. Restore with its settings writes them whole.

| Key | Values |
|---|---|
| `script` | `bn` or `lat` |
| `guide` | `full` (on), `off` (muted), or `soft` (from before 2026-10-22: a third of Full while `guideVol` is unset) |
| `guideVol` | The guide's volume, 0–1 of Full, from the top section's slider (2026-10-22); absent: as `guide` says. Moving the slider unmutes; muting keeps it |
| `beat` | `tabla`, `dholak`, `kit`, `click` or `off` (No rhythm, a choice in the instrument picker from 2026-11-09; until then `off` was the mute, which is `beatMute` now) |
| `beatMute` | `true` while the rhythm is muted, for every song and exercise (2026-11-09); absent: not muted. Moving the Rhythm fader unmutes |
| `tablaVol` | The rhythm's level, 0–1, for every song and exercise (a song could keep its own until 2026-11-09) |
| `speed` | `half`, `normal` or `double` |
| `fills` | boolean |
| `layers` | `{ tabla: [...], dholak: [...], kit: [...] }` |
| `reeds` | 1, 2 or 3 |
| `droneType` | `tanpura` or `harmonium` |
| `droneVol` | 0–1. 0 is no drone and any other value a drone; it gives the drone's level only until `droneLevel` is set |
| `droneLevel` | The drone's level, 0–1, for every song and exercise, from the Guide panel's slider (2026-11-09); absent: `droneVol` if above 0, else 0.5 |
| `tanTune` | `P`, `M` or `N` |
| `countIn` | boolean |
| `guideLoop` | `all`, `first` or `alt` |
| `loopGap` | No longer read (2026-10-26): the seconds of break between rounds when looping on the Practice view, set on the Guide panel from 2026-10-23; a rewaz routine's `roundGap` stays |
| `tkGroup` | `date` while the Voice page's takes are grouped by the day taken; absent: by song (2026-10-23) |
| `lastSong` | The song open last |
| `tab` | The view open last: `practice`, `songs` (the Music library), `edit`, `rewaz`, `voice` or `progress` |
| `soundOpen` | No longer read (2026-10-23): whether the Practice settings were unfolded; they are one line at the foot of the Practice view's lines now. (`songSoundOpen`, the song's sound unfolded in Edit notation until 2026-10-22, is no longer read either) |
| `editSetOpen` | `true` while Edit notation's Settings are unfolded; absent: folded |
| `padFold` | `true` while Edit notation's Enter notes section (the note pad) is folded away; absent: unfolded. (`palOpen`, from 2026-10-15's "+ Add notes", is no longer read) |
| `libSort` | How the Music library sorts: `practised`, `changed` or `title` |
| `libFold` | The Music library's sections folded away, `{ mine?: true, ex?: true }`; absent: both open. A search shows every section |
| `libOrder` | The Music library's sections in the order dragged, `["mine", "ex"]`; absent: the exercises first. The song pickers follow it |
| `pickFold` | The song picker's groups folded away (the list at the top of the deck), `{ mine?: true, ex?: true }`; absent: both open. Its find box shows every group (2026-10-26) |
| `pgFold` | Progress's sections folded away, `{ week?, pitch?, songs?, history?: true }`; absent: all open (2026-10-20) |
| `pgOrder` | Progress's sections in the order dragged, all four of `"week"`, `"pitch"`, `"songs"`, `"history"`; absent: that order |
| `pitchOctave` | `true` when pitch feedback counts the octave too |
| `pitchLag` | No longer read (2026-10-19): the delay from a beat to the voice, fitted to the singing, which forgave lateness. The voice is judged at `deviceLag` |
| `deviceLag` | The device's own delay, sound out and back in, as last measured with clicks, seconds (0–0.6); absent until measured (the device's own figure is used then). The voice is judged and drawn at it, when it was sung |
| `mic` | The microphone picked under the lines (2026-11-05), `{ id, label }`: the browser's id for it on this site and its name, shown while it is not plugged in; absent: the computer's own choice |
| `voiceSa` | The Sa the voice sang on in the last run where something was sung, Hz (30–1100: the song's Sa moved by the octave sung in), when any octave counts; the next run, of any song, starts drawing the voice in the octave nearest it (ENGINE.md → The octave sung in). Written in place of `voiceOct` from 2026-10-21 (PH2-33). Absent until a run with the pitch check |
| `voiceOct` | Kept until 2026-10-21 (PH2-33): the octave the voice sang in against the notes at the end of the last run (−2 to 2; −1: an octave below). Read only while `voiceSa` is absent, and dropped when it is written |
| `rewazOpen` | The ids of the rewaz routines unfolded on the Rewaz view; absent: all folded. (`rewazId`, the routine last chosen, is no longer read) |
| `rewazOrder` | The rewaz routines' ids in the order dragged (2026-11-09); absent: by name, the starter first. A routine not in it goes after those that are |
| `theme` | `light` (Day) or `dark` (Night); absent: Auto, as the device says. Read by a line in the page's head before the app runs, so a reload never flashes the other colours |
| `editMode` | `text` when the editor shows free text; absent: beat boxes |
| `mySa` | Your Sa, `{ saKey, saOct }`: from the range finder's "Use as my Sa", or a Sa set in Edit notation on an exercise. Exercises open in it and new songs start in it |
| `voiceRange` | The lowest and highest notes the range finder heard, `{ lo, hi }`, MIDI numbers with fractions |
| `holdNote`, `holdBest` | The hold trainer's note (cents from Sa: −500, −300, −100, 0, 200, 400, 500, 700, 900, 1100 or 1200) and the longest hold on each, `{ "700": 12.4 }` seconds |
| `showKeys` | `true` while the virtual keyboard's section is unfolded on the Practice view (its own heading, Show and Hide, since 2026-11-10; a tick box under the lines to practise before) |
| `plRows`, `plAt` | The Practice view's lines (set in the Practice settings): how many show, `5`, `9` or `12` (absent: 7); which of them, from the top, is the one being sung, `1`, `2`, `4` or `5` (absent: the 3rd) |
| `plOpen` | `true`: every line of the Practice view is open, by Expand all or a tap on a line, for every song (absent: only the line being sung is large). Full screen's own is not kept (Rinat, 2026-11-13 and 2026-12-25) |
| `plSize` | The font size of the song's notes and words, `small` or `big` (absent: normal): in the header's menu since 2026-10-22 (Practice settings before), for the Practice view's lines and Edit notation's beat boxes, preview and free text, not the rest of the screen |
| `midi` | A MIDI keyboard: `{ route: 'app' \| 'kb' \| 'both', sound: 'keep' \| 'organ' \| 'accordion', out?: id }`: where the guide plays, in what sound, on which keyboard |

**What every song shares, and what a song keeps (Rinat, 2026-11-10).** The reeds, the drone and the
rhythm's instrument, side instruments and fills (`reeds`, `droneType`, `droneVol`, `tanTune`, `beat`,
`fills`, `layers`) are the same for every song and exercise: set in the top section, saved here at
once, unchanged by a refresh or another song. A song's `sound` holds only its rhythm speed (`speed`),
set in Edit notation → Settings; a song without one plays at the `speed` here, which nothing changes
any more. On a built-in exercise a speed set there is not kept; a Sa set there becomes your Sa
(`mySa`). The guide and practice settings
(`guide`, `guideVol`, `countIn`, `guideLoop`) are always
the device's: the guide's level is how much help the singer wants that
day, not part of how a song is arranged (2026-10-13). So, from 2026-11-09, are the rhythm's and
the drone's levels and the rhythm's mute (`tablaVol`, `droneLevel`, `beatMute`): moving one
gives a song no sound of its own. A rewaz item's tempo and guide lie over all of these while it
plays.

**What the top of the page sets is kept nowhere (Rinat, 2026-11-10 and 2026-11-13).** A Sa, tempo,
taal or rhythm speed picked at the top plays every song opened after it, by hand or by a rewaz, until
the song's own (the tempo's Default) is picked again or the page is refreshed or opened again
(`topNow` in app.ts, `withNow` in `core/song/fornow.ts`). None of it is written to the song, the
settings, a backup or a file; what Edit notation sets is the song's own, heard once the top is back
on the song's own. A tempo set there plays over a rewaz item's own tempo and a section's. A take
keeps the Sa and tempo it was sung in (`sa`, `flat`).

## Backups (everything, and restoring it)

**Back up or export → Everything** (the Music library, beside the sort; Rinat, 2026-10-22) saves `<when> - Everything - Backup.json` (src/app/backup.ts):

```json
{ "format": "torongini-backup", "version": 1, "exported": "2026-10-22T10:00:00.000Z", "about": "…",
  "songs": [ { "id": "song-…", "updatedAt": 1791544356355, "title": "…", "text": "…", … } ],
  "routines": [ { "id": "rw-…", "name": "…", "items": [ … ], "updatedAt": … } ],
  "prefs": { … }, "log": [ … ],
  "sessions": [ { "at": …, "song": "…", "played": { … }, "settings": { … },
                  "pitch": { "lag": …, …, "lines": [ … ], "beats": [ … ], "notes": [ [ … ], … ], "packed": "…" } } ] }
```

- **What it holds:** your songs and exercises with their ids (so the practice and routines that
  name them still do), the rewaz routines, the practice log, each session's detail (its
  readings to the millisecond and the hundredth of a hertz, their levels to a tenth of a
  decibel) and the settings, but not this
  device's own (`deviceLag`, `pitchLag`, `midi`, `mic`, `lastSong`, `tab`, `lastBackup`,
  `keepAsked`). Takes
  (recordings) are left out: they are large (Rinat chose "no takes"); they have a file of
  their own (Takes, below). Its songs are a song file's, so an import of songs alone reads them.
- **Restoring:** **Import** recognises it (by `format`; up to 200 MB, where song files stop
  at 2 MB) and says what it holds; **Restore** adds the songs, routines, log entries and
  session details that are not here already (by id, or by a session's `at`) and never
  changes anything here: a song here with the backup's id stays as it is here. A song restored
  whose title is taken gets one of its own. **Restore with its settings** does the same, then
  takes the backup's settings over these (this device's own kept) and opens the app again to
  use them. Restoring is not a song import, so songs keep their ids; that is safe because a
  song already here is never written over.
- **It says what was kept (2026-11-16; `restoreInto`, `restoredWords` in backup.ts).** Each
  write is checked: songs or routines the browser would not keep (its storage full or blocked)
  are not counted as restored, and the bar says why ("Restored 1 routine and 2 practice
  sessions. Its 2 songs could not be restored: …"). It names only what it restored, and says
  "the rest were here already" only when there was a rest. With its settings, the app opens
  again only when everything was kept; otherwise the message stays and the settings are used
  at the next refresh. Until then the bar said "Restored 12 songs" whatever the writes did.
- **Its name:** Import reads `format` `torongini-backup` and `gaaner-sathi-backup`, the id it had
  until the storage took the app's new name (Storage, below).
- **A session's line (from 2026-11-15).** Each session is one line of the file, oldest first.
  Its `pitch` is the session's detail (Session detail, below) written small, as what the
  microphone heard was four fifths of a backup:
  - `packed` in place of `readings` and `levels` (core/practice/pack.ts): base64 of whole
    numbers, each in as few bytes as it needs (seven bits to a byte, lowest first, the eighth
    bit set while more follow; a number of either sign as 0, −1, 1, −2 … → 0, 1, 2, 3 …). First
    the layout's number (1), how many readings, and 1 if they have levels; then four columns,
    each number the step from the one before it in its column: the times in milliseconds, the
    pitches in hundredths of a hertz, and, with levels, each reading's level and its loudest
    sample in tenths of a decibel. Unpacked, they are the numbers a backup held before.
  - `notes` as rows of numbers in place of named sets: `[t0, t1, semi, oct, g, line, pass,
    status, score, cents, arrive, wobble]`, the status 0 sung, 1 unsung, 2 short.

  Three minutes with the pitch check take 75 KB so (268 KB before). Import reads both: a line
  with `readings` and named notes is a backup made before. A session whose `packed` cannot be
  read is restored without its readings.
- **Never bigger than Import reads.** The app keeps the detail of 1,000 sessions and Import
  reads 200 MB (`KEEP_SESSIONS`, `BACKUP_BYTES`; a test holds the two together: 1,000
  sessions of five minutes fit). Until 2026-11-15 nothing did: 1,000 sessions of three minutes
  made a file of 270 MB, which Import refused. A file that would still pass 200 MB (sessions
  of eight minutes and more, all with the pitch check) leaves out the oldest sessions' lines
  until it fits, and the bar says how many; their summaries are in `log`, which is always
  whole. Both ways the sessions are handled one at a time (read from the browser's database
  and written; unpacked and stored), so a year's readings are never in memory together.

## Storage

The keys and names here, and the files' `format` ids, took the app's name with the move to
torongini.com (2026-12-25), where the storage starts empty anyway; until then they were
`gaanersathi…` and `gaaner-sathi…`, from its first name, Gaaner Sathi. What was saved under
those is not read from the browser: it crosses in a backup and a file of takes, which Import
reads under both names for good (docs/DECISIONS.md, 2026-11-13 and 2026-12-25).

| Key | Holds |
|---|---|
| `torongini.songs.v1` | This app's songs, `{ [id]: song }`; each save changes only its own song |
| `torongini.hidden.v1` | Ids of prototype songs deleted in this app (hidden, not destroyed) |
| `torongini.prefs.v1` | Settings (above) |
| `torongini.log.v1` | The practice log as it was kept until 2026-11-15, `[entry, …]`, oldest first: moved into the database when found (below), and still the log where a browser has no database (each entry appended to what is stored, so another tab's entries survive) |
| `torongini.routines.v1` | Rewaz routines, `{ [id]: routine }`; each save changes only its own routine |
| `torongini.uncounted.v1` | Set in a browser whose visits are not counted (below); in no backup |
| `swaralipi.songs.v1`, `swaralipi.prefs.v1` | The prototype's songs and settings: read, never written |
| IndexedDB `torongini` (version 2) | Takes: store `takes` (their details, indexed by `song`) and store `audio` (`{ id, pcm }`, the samples), so listing never loads sound. Sessions: store `sessions` (version 2, 2026-10-20), each session's detail keyed by its log entry's `at` (src/app/db.ts) |
| IndexedDB `torongini-log` (version 1) | The practice log (2026-11-15): store `log`, each entry keyed by its `at` (src/app/db.ts → LogDB, src/app/store.ts → LogStore) |

- Songs are saved on edit with a 900 ms pause, flushed when the page is hidden, closed
  (`pagehide`, 2026-11-16: closing a tab within the pause lost the last edit) or another song
  opens. Changes saved in another tab are taken in as they happen; a song open and untouched
  here reloads when another tab changes it.
- **A newer copy of the app in another tab (2026-11-16; db.ts).** When a tab upgrades a
  database, the older tab's connection is closed; until then its stores kept the closed
  connection and every later write failed. Now each write opens the database again if it was
  closed, and the older tab says "A newer copy of the app is open in another tab. Refresh this
  page, so that what you record and practise here is kept."
- The song list is the prototype's songs with this app's on top (the newer `updatedAt`
  wins), less the hidden ones.
- *Why the prototype's keys are only read:* the prototype loads its song list once and writes
  the whole list back on every save, so a prototype tab left open would undo the app's
  changes if they shared a key. Copying its songs once would miss songs saved there later;
  changing the prototype would change the reference. So neither page can overwrite the
  other's work, and nothing in the prototype's storage changes.
- *Why localStorage for songs:* songs are small text, and the prototype already used it.
  Takes are the exception: sound is large, so they went to IndexedDB (2026-10-11); each
  session's detail followed (2026-10-20), as a long run's readings would soon fill
  localStorage's few megabytes. One connection serves both (db.ts); a tab still on version 1
  closes its connection when a newer tab upgrades.
- *Why the practice log is in a database (2026-11-15):* it was one list in localStorage,
  written out whole at every session. An entry with its scores is about 630 characters, and
  localStorage holds about five million for everything the address keeps: at twenty sessions a
  day the log would have filled it in about a year, after which sessions were not logged, and
  without a word, and songs could not be saved. The database has room for a lifetime of
  practice, and an entry is written by itself. The log is read into memory once as the page
  opens, so Progress reads it at once as before; a session shows in the log straightaway and is
  kept in the background, and one that could not be kept is taken back out and said so in the
  bar under the top section. Tabs tell each other of a change (a `BroadcastChannel`,
  `torongini.log`) and read the log again.
- *Moving it across:* what a browser has in `torongini.log.v1` is put into the database as
  the page opens, the database is read back to check that every entry arrived, and only then
  is the old copy removed. If the database will not open or will not take it, nothing is
  removed and the log goes on in localStorage. A page still open from before the change writes
  its sessions to localStorage; the next change or visit takes them in.
- *Why a database of its own:* a third version of `torongini` with one more store would
  have closed that database under any page still open from before, which could then keep no
  take and no session's detail until refreshed. A new database touches nothing an older page
  uses.
- **The browser is asked to keep it (2026-11-15; src/app/keep.ts).** A browser may clear
  everything a site keeps when the device runs short of space, unless the site asked for it to
  be kept and the browser agreed (`navigator.storage.persist()`); until then the app never
  asked. Chrome and Edge answer by themselves, from how much the site is used; Firefox asks the
  user. So it is asked once there is something to lose: after a song is saved or a session
  logged, the first time in a visit, if the browser does not keep it already and was not asked
  in the last 30 days (`keepAsked` in the settings). An agreement is no backup: clearing the
  browser's site data, or losing the device, still takes everything, and Safari's rule of
  clearing a site not visited for seven days is its own.
- **The Music library says when everything was last backed up** (`lastBackup` in the settings,
  set when Back up or export → Everything saves its file; `backupNote` in src/app/backup.ts):
  "Backed up today", "… yesterday", "… 12 days ago", or "Not backed up yet"; nothing until
  there is a song or a session of the user's own. When work a fortnight old is in no backup
  (something sung or changed since a backup 14 days old or more, or never one and the oldest
  work that old) it asks for one, in the warning colour. Its tip says whether the browser has
  agreed to keep the data. Both settings are this browser's own: never written to a backup,
  never taken from one.
- A full browser refuses writes; the status line says so ("Not saved: song storage is
  full…"). IndexedDB can be evicted under storage pressure; a downloaded file is the safe copy
  of a take (Takes, below). In a private window, or with site data off, recording is refused
  with a message.
- Rinat's songs in the claude.ai version of the prototype come across with "Back up all my
  songs" there, then Import here (`reference/README.md`).

## Counting visits

Since 2026-12-25 (src/app/visits.ts) the app sends a message to GoatCounter
(`torongini.goatcounter.com/count`) as it opens at torongini.com, once the page is looked at:
the page (`/`), the app's name, the screen's width, the page that led here, and a random
number against caching. Then, the first time in a visit that a main feature is used, one more with
that feature's name and the screen's width: the list is src/app/uses.ts (playing, an exercise or
a song of the singer's own; the pitch check, recording, loop, full screen; the views opened; writing
notation; rewaz, range and held note; reports, printing, backup and import; and which taal, rhythm,
drone and script are picked). They go one at a time, 0.4 s apart, as GoatCounter takes four a second
from one visitor. Buttons on a report's own page are not counted. GoatCounter reads the browser, the system and the country from the
request; it says it keeps no IP address, and it sets no cookie. No song's name or words, score or
recording is in any of them. The app sends them itself and does not load GoatCounter's script, which
could read everything the page keeps. Nothing is sent from a dev server, a test, a page inside
another page, or a browser told not to: https://torongini.com/#toggle-goatcounter, opened in a
new tab, turns counting off in that browser, and on again. The numbers are at
https://torongini.goatcounter.com, behind Rinat's sign-in.

## Practice log

One entry each time a song or exercise has been practised for at least 10 seconds after the
count-in (a quick listen is not logged). Written when playing stops: Stop, the end of the
song, another song opened, the notation edited, or the page closed. Playing a take back is
not logged.

```json
{ "at": 1791655308398, "secs": 312, "song": "song-mv2pb608-a4kmn", "title": "Purano sei diner kotha",
  "from": 0, "to": 3, "loop": true, "rounds": 4, "tempo": 100, "top": 116,
  "score": 82, "lines": [[0, 88], [1, 76]], "notes": [[0, 12, 90, -3], [12, 4, 61, -22]], "routine": "Daily rewaz" }
```

| Field | Meaning |
|---|---|
| `at` | When the first beat sounded, ms epoch |
| `secs` | Seconds practised, from the first beat to the stop, without any pause (2026-10-12) |
| `song`, `title` | The song or exercise id, and its title at the time (songs get renamed or deleted) |
| `from`, `to`, `loop` | Lines practised (0-based, inclusive; without a loop, `to` is the last line reached) |
| `rounds` | Rounds begun; 1 without a loop |
| `tempo`, `top` | Tempo at the start, and the highest reached (the tempo moved while playing; the tempo trainer too, until 2026-11-10) |
| `score`, `lines` | Pitch score 0–100 for the session and per line, when pitch feedback was on (optional) |
| `notes` | Each note of the scale sung, with pitch feedback (optional, from 2026-10-20): `[semitones from middle Sa, times sung, average score, median cents off]`, lowest first; upper Sa is 12, lower Pa −5. Progress's **Note by note** sums them. Sessions logged earlier that day, before the field, get it from their detail when the app opens |
| `routine` | The rewaz routine it was part of (optional) |

Entries are checked when read (damaged ones skipped, numbers clamped). About 150 bytes each,
400 with `notes`, so years fit.

**Download all practice data** (the foot of Progress, Rinat 2026-10-20: "I assume download log
button exports all data as one file") saves `<yyyy.mm.dd_hh.mm.ss> - All practice - Data.json`:
`{ "format": "torongini-log", "version": 2, "exported", "about_this_file", "file",
"songs_as_played", "sessions" }`. The brief (`PRACTICE_BRIEF`) tells any AI what the app is and
how to read the file (its notation, time and scoring parts are the For AI file's). Each of
`sessions`, oldest first, is the log entry in words (when, seconds, song, lines from 1, rounds,
tempo, routine, score, `line_scores`, `notes_of_the_scale`) and its `detail` (null when not
kept): the version of the song played (`song_as_played`, in `songs_as_played`, so a song's
notation is in the file once per version), settings, equipment, and the `notes`, `beats` and
`pitch_readings` tables of the For AI file. Built in pieces into a Blob, as a long history runs
to megabytes. Version 1 (until 2026-10-20) was the log's summaries only, as `entries`.

**One session** goes with the bin at the end of its row in History (Rinat, 2026-10-20: "have a
button next to each session line to delete that particular session data. as sometimes i might
click play and inturrupted by a call"): asked in the row, it deletes that log entry and that
session's detail; everything else stays.

**A day** has the same three buttons on its row in History, for all its sessions (Rinat,
2026-10-21: "there will be the same three buttons as there are for the individual sessions");
its date folds it. Its bin asks in the row ("Delete all 7 sessions of this day?") and deletes
those log entries and their detail together; other days stay.

**Start afresh** (beside it, Rinat 2026-10-20: "have a button somewhere to delete all current
data and start fresh") asks in place, saying what goes and what stays, offers the download
first, and then deletes the practice log and every session's detail. Songs, exercises, rewaz
routines, takes and settings stay.

## Rewaz routines

```json
{ "routine-mv2pq1x0-k3a9c": { "name": "Morning", "updatedAt": 1791655308398, "gap": 10, "items": [
  { "song": "ex-long-notes", "rounds": 1 },
  { "song": "song-mv2pb608-a4kmn", "from": 0, "to": 1, "rounds": 4, "tempo": 80, "guide": "alt" } ] } }
```

`gap` is the routine's break between items, 0–120 seconds; absent: 4 (Rinat, 2026-10-15).
Until 2026-10-28 a routine's `roundGap` was the break between its items' rounds; it is read as
the `roundGap` of each item without one, and saved there.

From 2026-11-09 to 2026-11-13 a routine could have `sa`, a Sa every item was played in; it is now
read and saved without it (Rinat, 2026-11-13), and each item plays in its song's own Sa or the one
picked at the top.

| Item field | Meaning |
|---|---|
| `song` | A song or exercise id. A song deleted later is skipped when the routine runs |
| `from`, `to` | Lines to practise, 0-based and inclusive; absent: the whole song, as is the first line to the last (2026-10-26) |
| `rounds` | Times through, 1–20 |
| `tempo` | Matras per minute, 30–240; absent: the song's own. It never changes the song |
| `guide` | `all` (every round), `first` (first round only), `alt` (every other round: call and response) or `off`; absent: as set at the top of the app |
| `roundGap` | Seconds of break between its rounds, 1–120, each followed by the count-in again when it is on (Rinat, 2026-10-23; each item its own from 2026-10-28); absent: none |

A routine has at most 40 items. Until one is saved, a starter "Daily warm-up" (exercises 1, 2,
3 and 12) is on offer; it stays on offer like the exercises, and changing it saves it as the
user's own (id `routine-starter`). Routines are checked when read, like songs. A routine runs
hands-free: a break (the routine's `gap`) counts down to what is next, and any play, stop or song change by the user
ends it.

## Takes

A recording of the singer during one play, while "Record me" is on (ENGINE.md → Takes). Kept
in IndexedDB, never in song files; Download writes one as a mono 16-bit WAV file,
`<when> - <title> - Recording.wav`, named as a session's files are (File names, below).

```json
{ "id": "take-mv33v2f4-56twq", "song": "song-…", "title": "…", "at": 1791679736267, "secs": 12.9,
  "rate": 24000, "from": 0, "to": 2, "loop": false, "rounds": 1, "tempo": 110, "countIn": true,
  "lag": 0.18, "sig": "1x3k9q:5c" }
```

| Field | Meaning |
|---|---|
| `at`, `secs`, `rate` | When its first beat sounded; its length; its sample rate (half the device's) |
| `from`, `to`, `loop`, `rounds` | Lines played, whether they looped, rounds begun |
| `tempo`, `flat` | The song's tempo then; a rewaz item's tempo, or one changed at the top of the page, which every beat took, if one played |
| `sa` | The Sa it was sung in, `{ saKey, saOct }`, when one was picked at the top of the page (2026-11-10) or, from 2026-11-09 to 2026-11-13, by a rewaz, so the guide played with it is in that Sa; absent: the song's |
| `countIn` | The count-in as it was, so playback is the same run (an older take's `ramp`, `rampStep` and `rampMax`, the tempo trainer's, are dropped on reading) |
| `gap` | Seconds of break between rounds, when there were any (0–120; absent: none), so playback has the same breaks |
| `lag` | Seconds from a beat to the voice reaching the app; playback skips that much of the take. From 2026-10-19 the device's delay only (`deviceLag`, else its own figure), so a take is heard as it was sung; before, the delay fitted to the singing |
| `sig` | A fingerprint of the notation then, to say when it has changed since |

The samples are 16-bit, at `rate`, starting at the run's first scheduled beat (count-in
included). Takes are checked when read; damaged ones are skipped. Takes shorter than 3 s, or
than 15 % of one pass of the lines they played, are not kept (2026-10-28; ENGINE.md → Takes). A take outlives its song: it keeps the title it was recorded under, and is listed on
the Voice page with every other song's (2026-10-23).

**A file of takes (2026-11-16; src/app/takefile.ts, src/app/zip.ts).** The takes ticked on the
Voice page (Download all N) or every take (Back up or export → All my takes) save as one ZIP:
`<when> - 3 takes - Recordings.zip` or `<when> - All my takes - Recordings.zip`. It holds each
take's WAV, named as a take downloaded alone is (two of the same second get " (2)"), and
`takes.json`:

```json
{ "format": "torongini-takes", "version": 1, "exported": "2026-11-16T00:56:51.000Z",
  "takes": [ { "id": "take-…", "song": "song-…", "title": "…", "at": …, …, "file": "<when> - <title> - Recording.wav" } ] }
```

- Any computer opens it (a ZIP without compression: sound does not shrink, and nothing has to
  be unpacked to read it), and the WAVs play anywhere.
- **Import** recognises it (a ZIP whose `takes.json` has that `format`, or `torongini-takes`)
  and adds the takes not here already (by id) with their recordings, each checked (its CRC and
  its WAV header): a damaged take is left out and said so. The bar says how many were restored,
  were here already or were damaged. It is read a part at a time, so it has no size limit but
  the ZIP's own 4 GB; more than that is refused with a message to save fewer at a time.
- The ZIP is built a take at a time and handed to the browser in parts, so a year of takes is
  not held in memory at once.

## Session detail, reports and the file for AI

Rinat, 2026-10-20: "Have two buttons for each session": **Report** and **For AI** beside each
session in Progress (and under the lines after a run with the pitch check). They need more
than the log's summary, so from 2026-10-20 each logged session also keeps its detail in
IndexedDB (store `sessions`), written when the log entry is. Sessions logged before then have
only the summary: their report and file say so, and show what the log has (score, lines). If
the browser will not store a run's detail, a run with the pitch check says so under the lines.

Each store is opened once (`openOnce` in src/app/db.ts) and every caller waits for that opening.
Until 2026-10-28 a flag was set before the await, so callers at the same moment got no store:
a day's report or file for AI, made first after the page opened, read its sessions together
and had the detail of its first session only (Rinat's file of 2026-10-27: 1 of 29; the detail
itself was kept, and a second save had it all).

```json
{ "at": 1791655308398, "song": "song-mv2pb608-a4kmn",
  "played": { "title": "…", "taal": "keherwa", "tempo": 100, "text": "…", "saHz": 261.63, "sa": "C4 (White 1), middle octave" },
  "settings": { "guide": "full", "guideLoop": "all", "countIn": true },
  "pitch": { "lag": 0.1, "measured": true, "anyOctave": true, "octave": 0,
    "notes": [{ "t0": 0, "t1": 0.6, "semi": 0, "oct": 0, "g": 0, "line": 0, "pass": 0, "status": "sung",
      "score": 88, "cents": -6.2, "arrive": 0.21, "wobble": 7.5 }],
    "lines": [[0, 0, 82, 1]], "readings": [0.031, 262.4, …], "levels": [-17.4, -8.9, …],
    "beats": [[0, 0, 0, 0.6]] } }
```

| Field | What |
|---|---|
| `at`, `song` | The log entry's `at` (the key) and the song's id |
| `played` | The song as it was played (it may change later): title, taal, tempo, notation, Sa |
| `settings` | The guide, the guide when looping, the count-in and `gap`, the break between rounds when there was one (the file for AI's `break_between_rounds_s`, 0 for none) |
| `pitch` | Only with **Check my pitch**: the device's delay and whether it was measured; whether any octave counted, else `below` when the octave below counted too (the guide's bass reed; from 2026-10-28), and the octave sung in; every judged note's result (the scores shown while singing, never worked out again); each line's score per round; every reading as `[t, Hz]` pairs (0: no voice; a glitch is 0); `levels`, from 2026-11-05, how loud each reading was, in pairs as `readings` are: `[level, loudest sample]`, dB of full scale to a tenth (the level the RMS of the 43 ms or so around it; 0 the most the microphone's input can carry; −120 silence), left out when it does not match the readings (Rinat, 2026-11-05: "add loudness data when export"); every beat `[t, song beat, round, seconds a beat]` |

Times are seconds from the first beat after the count-in. A note at `t0` is heard at `t0`; a
reading at `t` was sung at `t − lag`. Readings and levels are stored as 32-bit floats: a session
with the pitch check is about three quarters of a kilobyte a second of singing (half, before
the levels). The newest 1,000 sessions' detail is
kept; an older one's goes, and its summary stays in the log. Details are checked when read
(`cleanSession`).

- **Report** (src/app/report.ts) is one HTML page, built in the browser and opened in a new
  tab (where a tab cannot open, saved as `<when> - <title> - Report.html`). It has
  the score and the session in a sentence, tiles, what went well and what to work on
  (src/core/practice/insights.ts, docs/ENGINE.md → Session reports), when new notes were
  reached, how far off the notes were, note by note, each line with the voice drawn over its
  notes, the rounds, the song's earlier scores, and what to bear in mind. **Save this report**
  and **Print or save as PDF** are on the page. It asks for
  nothing from any other address.
- **For AI** (src/app/aifile.ts) saves `<when> - <title> - Data.json`
  ("it should be AI friendly so any llm can read and analyse them better ... a brief of how it
  all works should be included"). One object, the brief first:

| Field | What |
|---|---|
| `about_this_file` | The brief (`AI_BRIEF`): what to do, the app, the notation, time, scoring, being behind the music, the parts of the file, how to analyse, caveats |
| `file` | `{ kind: "Torongini practice session, for AI analysis", version: 1, made }` |
| `session` | When (ISO with the offset), seconds, title, lines, looped, rounds, tempo, tempo reached, routine, whether the pitch check was on, score, share sung, whether detail was kept |
| `song` | Title, taal in words, tempo, Sa and its Hz, whether as played, the notation, and each line's notes and words as text |
| `settings`, `equipment` | As played; the device's delay, measured or not, any octave; when not, `octave_below_counts` (the guide's bass reed; from 2026-10-28); octave sung |
| `findings_by_the_app` | The headline, what went well, what to work on, what to bear in mind, and the numbers behind them |
| `lines`, `rounds`, `notes_of_the_scale` | Summaries (lines and rounds from 1) |
| `loudness` | From 2026-11-05 (null before, or with no voice): over the readings with voice, the level's median, 10th and 90th percentiles, the loudest samples' median, 10th and 90th percentiles and the loudest of all, dB of full scale; the shares of those readings the loudness gauge showed just right (its needle on the loudest samples, moved as in the app, within 3 dB of its middle, −12), louder, too loud (over 6 dB), softer, too soft, and cut off (a sample at −0.1 dB or more); `about` says what each means. From round fifty-six; in round fifty-five the shares were of the level against −18 |
| `earlier_sessions_of_this_song` | Each earlier log entry of the song: when, seconds, lines, rounds, tempo, score |
| `notes` | `{ columns, rows }`: each judged note: line, round, song beat, note, Bengali, octave, cents above Sa, start, end, status, score, cents off, reached after, wobble |
| `beats` | `{ columns, rows }`: start, song beat, round, seconds a beat |
| `pitch_readings` | `{ columns: [time_s, cents_above_sa], rows }`: when sung (the delay taken off), at the pitch sung, to 10 ms and the whole cent (since 2026-10-21; before, 1 ms and a tenth of a cent); null with no voice. From 2026-11-05 also `level_db` and `peak_db` (the session's `levels`, to a tenth of a decibel); `about` says when a session was kept without them |

Long tables have one row to a line, and come last (since 2026-10-21; `earlier_sessions_of_this_song`
was after them). Rinat asked whether a local LLM would cope with several such files: the readings
are most of a file (57–68 % of Rinat's of 2026-10-20, which ran to 30–300 KB, about 10,000 to
100,000 tokens each), useful to a program but not to a model reading the file as text. So the
brief says the last parts are for checking with a program, and that a model that can take only
part of the file should take the beginning; a file cut short loses only them.

**File names** (Rinat, 2026-10-21: "YYYY.MM.DD_HH.mm.SS - Title maxchar90 - Data.json",
"YYYY.MM.DD_HH.mm.SS - Title maxchar90 - Report.html", the length left to Claude): every file
Progress and Practice save is `<when> - <title> - <kind>` (src/app/filenames.ts), so a folder
lists them in time order with a session's files together: `<when>` is when the session (or the
take) began, `2026.10.20_19.35.49`, or the date alone for a day's, which then come just before
its sessions'; a song's and all the practice's are when they were made. `<title>` keeps at most
60 letters (a consonant and its vowel sign are one), cut at a space near the end with "…", and
no character a computer refuses: the longest songs' first lines fit, and a whole path stays
well inside Windows' 260 characters even in a deep folder. `<kind>` is `Data.json` (For AI),
`Report.html`, `Recording.wav` (a take) or `Recordings.zip` (a file of takes). Song files
(Export, Back up) keep their own names. Every date the app writes, in a name or inside a song
or practice file, is the device's own (`localDate`; until 2026-11-16 the date inside those
files was the UTC one: a day behind in the small hours east of Greenwich, as in Dhaka until
6 am, and a day ahead late in the evening west of it).

**A day's sessions in one file** (Rinat, 2026-10-21: "It would've been good to be able to
export a day's data in one go"): **For AI** on each day's row in Progress's History saves
`<yyyy.mm.dd> - Whole day (<n> sessions) - Data.json`
(`dayFileParts`): `about_this_file` (`DAY_BRIEF`, the session brief's parts with the day's own
first words, parts and ways to analyse), `file` (`{ kind: "Torongini practice of one day,
for AI analysis", version: 1, made, day, sessions, sessions_with_detail }`), `day` (date,
sessions, seconds, songs, average score), `sessions` (each numbered in order, `session_number`,
with `song_as_played` and the session file's parts before its long tables), `songs_as_played`
(each song once for each way it was played; `as_played` false where the session kept no detail
and the song is shown as it is now), `earlier_sessions_of_each_song` (before the day), then the
long tables: `notes` and `for_programs` (`beats`, `pitch_readings`), each by `session_number`.
**Report** on the same row opens a page on the day (src/app/dayreport.ts): the day's average
and how many sessions, tiles (time, sessions, songs and exercises, the best, timing, tendency),
what went well and what to work on across the day (the best and weakest session, a song sung
again better or worse, the surest and weakest notes, coming in late, singing flat or sharp),
the score through the day, the day's notes of the scale on the keys, and each session with the
app's findings and its lines' scores; saved as `<yyyy.mm.dd> - Whole day (<n> sessions) -
Report.html`.

These files hold the notation, so treat them like song files; no sound is in them. It replaced "Download the pitch data" (2026-10-20, one day old), whose
contents it holds in a form an AI can read without the app; Rinat's files for Claude still go
in `feedback/`, which git ignores.

**Report** and **For AI** on each row of Progress's Songs and exercises (Rinat, 2026-10-20:
"is it worth having a button next to each song to generate a combined report of that song?")
do the same for all of one song's practice. Its report (src/app/songreport.ts) has where it
stands in a number and a sentence, tiles, what is going well and what to work on, the score of
each session placed by date, each line session by session (the last 12, coloured, with its
average over the last five), the notes of the scale on the keys, how far behind the music the
voice came (from the newest 60 sessions' detail), and every session. Its file is the practice
data file (Practice log, above) for that song alone: `<when> - <title> (all sessions) - Data.json`
(and `… - Report.html`).

## Built-in exercises

`reference/exercises.json`: 12 original exercises on standard alankar patterns, generated and
validated by `reference/tests/exercises.gen.js` (edit the generator, not the JSON), plus a
13th, the Sa Re Ga typing example, in the app only. They are read-only: a change made to one
lasts until another song opens; copy one to keep changes.

| # | Exercise | Taal |
|---|---|---|
| 1 | Long notes | Dadra |
| 2 | Aroha-avaroha | Keherwa |
| 3 | Three-note groups | Dadra |
| 4 | Four-note groups | Keherwa |
| 5 | Skip a note | Keherwa |
| 6 | Single, double and quadruple speed | Keherwa |
| 7 | Leaps from Sa | Keherwa |
| 8 | Lower to upper octave | Keherwa |
| 9 | Alankar | Rupak |
| 10 | Bhairav thaat (komal ঋ and ধ) | Keherwa |
| 11 | Kalyan thaat (tivra মা) | Keherwa |
| 12 | Akar on one "আ" | Dadra |

Each has a Bengali practice tip as its first heading and sargam syllables as lyrics. The
checker must report nothing on any of them. They open in your Sa (`mySa`) when one is set.
