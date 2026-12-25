# History

> What is no longer current, kept word for word from `CONTEXT.md` so the reasons behind
> things can be traced: finished work items, work items in Review with their evidence,
> decisions no longer in force, the current state as it stood, and older work log entries
> (newest first). Git history holds every earlier version of every file.
>
> **Search it; do not read it whole** (Grep for the work item, the round, the file or the date).

## Finished work items

| ID | Owner | Status | Scope / paths | Acceptance evidence | Notes |
|---|---|---|---|---|---|
| PH0-01 | Claude | Done | framework docs, `docs/`, `reference/`, CI; remove `handover/` | Handover merged and removed; reference suites green locally and in CI run `38001060696`; pushed (`c0b057c`) | Framework and repo setup |
| PH0-02 | Claude | Done | `src/core/`, `src/audio/dsp/`, `tests/`, `package.json`, configs, CI | 69 reference tests and 12 exercises ported one-for-one and green; differential tests against the prototype green and shown to catch injected bugs; `src/core` type-checks with no DOM library; CI run `38005291130` green (`8b5b933`) | Core port |
| PH0-03 | Claude | Done | `src/audio/`, `tests/differential/`, `dev/` | Identical recorded Web Audio calls to the prototype for 16 sessions, every lane, closing strokes and live controls (17 tests, 5 injected bugs caught); Chromium offline renders match the prototype within its own run-to-run variation; commits `ded3ee4`, `218467a` | Audio engine and transport |
| PH0-04 | Claude | Done | `src/app/`, `index.html`, `vite.config.ts`, `tests/` | 69 of 71 `docs/PARITY.md` items Done and 2 Ported (Bluetooth latency, wake lock: need a phone); rendering identical to the prototype's in differential tests; every view checked at 360 px in both themes in headless Edge (Work log 2026-10-10 12:00); Rinat tried it on a phone and a laptop and kept the folding Sound settings | The prototype's screen, plus foldable Sound settings |
| PH0-05 | Claude | Done | CI deploy job | CI run `38073368085` (`ee7bf13`) green; the live root serves the new app and `/new/` forwards to it; in headless Edge the live page loads exercise 3, plays with the highlight moving, no console errors (Work log 2026-10-10 20:00) | The new app at the site's root |

## Work items in Review

Every item built from Phase 1 to 2026-11-15, as its row stood in `CONTEXT.md` → Active work
when the rows were moved here on 2026-11-16: built and live, in Review until Rinat has used
it. Rinat, 2026-11-16: all of them taken as tried and fine, so Done. From that day an item has
no row: its Work log entry is its record.

| ID | Owner | Status | Scope | Evidence | Notes |
|---|---|---|---|---|---|
| PH1-01 | Claude | Review | Song library and practice log | 24 unit tests; headless Edge on the built site (HISTORY → Work log 2026-10-10 20:00) | Waiting for Rinat's use |
| PH1-02 | Claude | Review | Pitch feedback | Detector within 0.03 / 1.3 cents; end to end in Node and in Edge with WAV microphones (HISTORY → 2026-10-10 20:00) | Waiting for Rinat to sing with it |
| PH1-03 | Claude | Review | Rewaz routines and Progress | 12 unit tests; a routine ran hands-free to "Rewaz done" in Edge (HISTORY → 2026-10-10 20:00) | Waiting for Rinat's use |
| PH1-04 | Claude | Review | Each song's own sound | 8 unit tests; Edge scenarios through reloads, copies, export and import, rewaz (HISTORY → 2026-10-11 00:40) | Waiting for Rinat's use |
| PH1-05 | Claude | Review | Ten more taals | 10 unit tests; offline renders; picker, strip, checker and playing in Edge (HISTORY → 2026-10-11 00:40) | Waiting for Rinat's ears |
| PH1-06 | Claude | Review | Rinat's ten picks | 59 unit tests; Edge scenarios with real events, WAV microphones and a stand-in MIDI keyboard (HISTORY → Work log 2026-10-11 02:20) | Waiting for Rinat's use; the CT-X3000 not tried |
| PH1-07 | Claude | Review | Beat boxes: drag, copy, notes in a beat; lean docs | 3 new unit tests; Edge scenarios `move` (31 checks) and `boxes` (29) (HISTORY → Work log 2026-10-11 08:57) | Rinat: "all works", happy with the choices made (2026-10-11) |
| PH1-08 | Claude | Review | Beat boxes round three: ▶ Play per line, Copy to the end, several rows selected and copied, × at the top, Enter for a second verse, smaller editor fonts | Edge scenario `edit3` (27 checks) locally and on the live site; `move` and `boxes` still pass (Work log 2026-10-11 10:35) | Waiting for Rinat's use |
| PH1-09 | Claude | Review | Words pasted and split into syllables under the notes; Teora, Kawali, Garba | 4 lyrics tests, taal tests; Edge scenario `words` (17 checks) with a real Ctrl+V; offline renders of the three taals (Work log 2026-10-11 13:36) | Waiting for Rinat's use and ears; taal pherta waits on Open question 6 |
| PH1-10 | Claude | Review | Taal pherta: a section's heading names a taal of its own (a taal picker beside each heading in the beat boxes); it plays, is checked, laid out and shown in it, from its sam | 16 unit tests (a Kaharwa section's Web Audio calls equal a Kaharwa song's); Edge scenario `pherta` (25 checks) locally and live (Work log 2026-10-11 14:10) | Waiting for Rinat's songs in taal pherta |
| PH1-11 | Claude | Review | Beat boxes round four: Copy keeps lines and Paste puts them after the row selected (in any song); the rows selected are dragged and moved together; smaller boxes and preview (an 8-beat line in one row from a 1024 px window); a gentle ending (the last note and the tail fade over a quarter second) | 5 unit tests; Edge scenarios `paste` (27 checks) and `widths`, locally and live; offline renders of the ending (Work log 2026-10-11 17:53) | Waiting for Rinat's use and ears |
| PH2-01 | Claude | Review | Design, round one: ▶ under each line's number (icons only), no Copy on a line and no Done (select, Copy, Paste as often as wanted), a heading's × at its top right, no preview beside the beat boxes (full width: 16 beats on a row), a note before silence fades out | 1 unit test and the boxes' HTML test; Edge scenario `round5` (32 checks); offline renders (Work log 2026-10-11 18:56) | Waiting for Rinat's use, ears and next comments |
| PH2-02 | Claude | Review | Design, round two: Pause and a separate Stop; nothing that plays changes the Lines to practise (play from here, sheet line numbers, sections, rewaz, takes); "Check my pitch" listens only while playing; beat box rows with the number and buttons (play this line, play from here, ×) full height, vibhag starts coloured instead of X/0, a tap anywhere on a row selects it, hover | 5 unit tests and the boxes' HTML tests; Edge scenarios `round6` (42 checks) and `rewaz6` (5), with a WAV microphone (Work log 2026-10-12 16:43) | Waiting for Rinat's use and two answers |
| PH2-03 | Claude | Review | Design, round three: the harmonium, drone and rhythm in Edit notation (Sound of this song); the deck's bar becomes Practice settings (the guide, now the device's, and the rest), with a link to the song's sound; Songs → Music library, second after Practice; library rows lit on hover with full-height Practise / Edit buttons; My songs and Exercises bigger and folding | 4 new unit tests and 3 rewritten; the browser pane on `npm run dev` at 1200 and 360 px, night and day (Work log 2026-10-13 01:30) | Waiting for Rinat's use (Open question 6 answered: built in PH2-04) |
| PH2-04 | Claude | Review | Design, round four: your own exercises ("List under" in Edit notation, "+ New exercise", copies of built-in ones stay exercises); Practice settings at the top of the Practice view; library headings fold wherever their row is tapped; a Songs chip; "Recently added or changed"; every rewaz routine a folding row with a full-height Start, its items rows like the beat boxes' | 11 new unit tests and 3 rewritten; the browser pane on `npm run dev` at 1200 and 360 px, night and day (Work log 2026-10-13 02:40) | Waiting for Rinat's use |
| PH2-45 | Claude | Review | The time left, a song's progress where it is practised, the library first, the notes in ink (Rinat, 2026-10-31): while playing, the time left beside the title, to the second, the rounds, breaks and count-ins to come included, "in this round" for a loop with no end, held while paused, gone on Stop (`secondsLeft` in transport.ts; `leftAt`, `showLeft` in app.ts; `leftText` in view.ts; `.songleft`); the whole rewaz's in its bar, "0:14 left in all", the item's own and the items after it with the breaks between them, counted through the break before an item (`rewazLeft`, `showLeft` and `Rewaz.left` in rewaz.ts; `routineSeconds` from an item; `#rwLeft`); My progress under My takes for the open song: tiles, where it stands, going well and to work on, the score each session, the latest five sessions with Report and For AI, and its Report, For AI and See all in Progress (`songProgressHTML`, `showSong` in progress.ts; `songHeadline` from songreport.ts; `renderSongProgress` in app.ts; `#progBox`); the Music library's tab before Practice (index.html, `TABS`); the Practice sheet's notes in `--ink` (styles.css `.pnt`) | Tests: 43 files, 490 passed (10 new in timeleft.test.ts); headless Edge on `npm run dev` at 1280 px day and 360 px night: the title 0:15 → 0:10 a second a second, held at 0:10 paused, hidden on Stop, "0:13 left in this round" looping; a two-item rewaz 0:14 → 0:00 left in all through rounds and a 3 s break, hidden at "Rewaz done"; My progress with 7 seeded sessions; See all in Progress opening Pitch for the song; page 360 px wide; no console errors (Work log 2026-10-31, PH2-45) | Waiting for Rinat to play, run a rewaz and open My progress |
| FIX-02 | Claude | Review | The review's findings 4 and 5 (Rinat: "Fix 4 and 5"): a held-up page does not sound the beats it missed at once (`LATE`, `RESUME` in `src/audio/transport.ts`); the browser asked to keep what the app stores (`src/app/keep.ts`); the Music library says when everything was last backed up (`backupNote` in `src/app/backup.ts`, `#bkWhen`) | Type-check clean, 620 tests (12 new), build; in the browser pane: the page held 3 s while playing and no sound scheduled in the past; the note at 360 px by day and by night (5.74:1 and 11.03:1 when one is due); the browser asked once on the first save of a visit (Work log 2026-11-15, FIX-02) | Waiting for Rinat's look at the note's place and words |
| FIX-01 | Claude | Review | The review of 2026-11-14's first three findings (Rinat: "Fix top three"): a run ends by itself while the page is not drawn (`src/app/pump.ts`); a backup's sessions packed, the file never bigger than Import reads (`src/core/practice/pack.ts`, `src/app/backup.ts`); the practice log in the browser's database, moved from localStorage (`LogStore` in `src/app/store.ts`, `LogDB` in `src/app/db.ts`) | Type-check clean, 608 tests (24 new), build, reference suites; in the browser pane while it drew one frame in two minutes: a 1 min 59 s exercise ended and was logged whole, a two-item rewaz ran to its end; a backup of 31 sessions made, the stores emptied, and restored through Import, readings equal; three seeded sessions moved from localStorage to the database (Work log 2026-11-15) | Waiting for Rinat's use (Next single action); the review's other findings wait for Rinat's pick |
| PH2-62 | Claude | Review | The name Torongini (তরঙ্গিণী) (Rinat, 2026-11-13): the visible name everywhere (title, header, reports, print, backups, the files for AI, README, the package), the identifiers kept; twenty logos and twenty taglines to choose from (`docs/brand/logo-choices.html`, https://claude.ai/artifact/W87BrvNwBPxLVpb8PPFdZS); moving the address, repository and folder assessed (Open question 3) | Type-check clean, 574 tests, build; the tab and header in the browser pane at 360 px (Work log 2026-11-13, PH2-62) | Logo 36 (its river lowered twice, a quarter wider) and tagline 16 in the buttons' gold in the header (`src/app/logo.ts`; type-check clean, 580 tests, build, the header in headless Edge at 360 and 1200 px, day and night); icon 10, a gold ত on rosewood, built in as the tab's and home screen's icon (`public/icons/`, drawn by `dev/icon.html`; 584 tests); waiting for Rinat's look; the storage renamed once Rinat has exported the songs to keep; the move waiting for a go-ahead |
| PH2-61 | Claude | Review | Expand all (Rinat, 2026-11-13): a button first in the Practice lines' settings opens every line to full size with its pitch strip, or Collapse all closes them; kept for every song, through runs and refreshes (setting `plOpen`), not in full screen; the lines shown counted at the opened size (lines.ts `applyAll`, `allShown`, `layout`; app.ts `#plAllBtn`, `applyLinesPrefs`) | 574 unit tests (2 in the new expandall.test.ts); headless Edge `run61` (42 checks at 1280 px day and 360 px night) and `layout61` (25 checks at 360, 800, 1280 px and 3840 × 2160) (Work log 2026-11-13, PH2-61) | Waiting for Rinat's use; not tried on a real touch screen |
| PH2-60 | Claude | Review | The top's Sa, tempo, taal and rhythm speed for every song until a refresh (Rinat, 2026-11-13): one overlay in memory (`topNow`, `withNow` in core/song/fornow.ts; `nowOf`, `setNow`, `pickSa` in app.ts), each list's first choice the song's own, Default under the tempo (`#tempoDef`), Revert gone; no Sa on a rewaz routine (`Routine.sa` read and saved without); the Sa enabled in the break between rewaz items (`setPlayUI`); each rewaz item's time beside "Song" (`itemSeconds`, `itemTempo`, `durText`), at the top's tempo where set, said in an open routine (`.rwflat`); Edit for the songs ticked in the Music library (`applyBulk`, `bulkEditHTML`, `editSongs`); the Sa, taal and tempo chips in full screen's bar, the Sa's a picker while nothing plays (`#fullChips`) | 572 unit tests (15 in the new untilrefresh.test.ts); headless Edge `run60` (75 checks, the oscillators measured) and `layout60` (123 checks at 360, 800, 1280 px day and night, and 3840 × 2160) (Work log 2026-11-13, PH2-60) | Waiting for Rinat's use and ears; not tried on a real touch screen |
| PH2-59 | Claude | Review | What every song shares (Rinat, 2026-11-10): the reeds, drone, instrument, side instruments and fills saved on the device and the same for every song (`setShared` in app.ts; `SoundSettings`); a song's `sound` only its rhythm speed (`SongSound`, `cleanSound`, `setSpeed`); gone from Edit notation with "Use my usual sound"; White and Black back in the Sa list (`saOptionsHTML`); Reeds beside the Sa (`.dsareeds`), Octave must match beside Loop | 559 unit tests; headless Edge `run59` (44 checks, the oscillators measured) and `layout58` (60 checks at 360, 800, 1280 px day and night, and 3840 × 2160) (Work log 2026-11-10, PH2-59) | Waiting for Rinat's use and ears; not tried on a real touch screen |
| PH2-58 | Claude | Review | Everything at the top of the page for now (Rinat, 2026-11-10): the Sa, tempo, taal, reeds, drone, instrument, side instruments, rhythm speed and fills change what plays and are never saved, each song keeping its own until a refresh or Revert (`core/song/fornow.ts`; `forNow`, `nowOf`, `setNow`, `revertNow` in app.ts); Revert to this song's settings and a sentence pointing to Edit notation at the foot of the top panel; every setting of how a song plays in Edit notation's Settings; one list of Sa, C2 to B5 (`saOptionsHTML`, `saFromValue`, `SaOct` with 2), at the top, in Edit notation and on a routine; the virtual keyboard folding, its tick box gone; no tags; the speed-up setting removed | 561 unit tests (17 in the new fornow.test.ts); headless Edge `run58` (94 checks, the oscillators measured) and `layout58` (78 checks at 360, 800, 1280 px day and night, and 3840 × 2160) (Work log 2026-11-10) | Waiting for Rinat's use and ears; not tried on a real touch screen; a take sung with a Sa changed at the top not tried with a microphone |
| PH2-57 | Claude | Review | Which settings are the song's, and saying so: a Sa on each rewaz routine, the rhythm's and the drone's levels and the rhythm's mute the same for every song, small tags in the top section, routines dragged into order, the time left with its total (Rinat, 2026-11-09) | 548 unit tests (20 in the new scope.test.ts); headless Edge `run57` (67 checks, the oscillators measured) and `layout57` (61 checks at 360, 800, 1280 px, day and night, and full screen at 3840 × 2160) (Work log 2026-11-09) | Waiting for Rinat's use and ears; not tried on a real touch screen |
| PH2-56 | Claude | Review | The loudness gauge on the voice's loudest moments, its top the mic limit, a border round its scale, the voice line one width (Rinat, 2026-11-05: "if i increase the gain enough to have the app show just right, it is too high for scarlett … I guess i have to tune things to they match"; "the mic limit slightly moves up and down when singing - why is that?"; "Put a thin border around the scale of the loudness gauge"; "Get rid of the voice line thickness"): the needle on each reading's loudest sample, as a peak meter's, against −12 dB of full scale (`GAUGE_MIDDLE`, `GaugeLevel`); the mic limit fixed at the scale's top; the scale bordered; the thickness gone (`widthStep`, `LevelRef`, `micLimit` removed); the files for AI's loudness with the loudest samples' spread, its shares as the gauge moved | Tests: 46 files, 524 passed (loudness.test.ts, session.test.ts); headless Edge on `npm run dev` with a fake voice whose loudest samples go from −28 to −5 dB of full scale, cut off at −0.2, and back: "Too soft" and blue to about −17, "Just right" from about −14, red from about −8, the needle at the top when cut off, the same back down, on Practice and in full screen by day and by night, at 3840 × 2160 and at 360 × 780; the voice line 2.6 px throughout; the For AI file's `loudness` with `median_peak_db`; no console errors (Work log 2026-11-05, PH2-56) | Waiting for Rinat: whether the gauge and the Scarlett's ring now agree, where GAIN 01 ends up, whether the needle's speed suits, whether the border makes the scale stand out, a For AI file with loudness |
| PH2-55 | Claude | Review | The loudness gauge against −18 dB of full scale, its panel tinted, loudness in the files for AI (Rinat, 2026-11-05: "Taking last 10 seconds as the reference loudness makes it so that if I am being too loud for ten or more seconds, it becomes the norm … maybe a fixed range of db? That would also help me understand if I am too far or too close to the mic"; "if it is to loud, the background colour of the panel will go progressively red to bright red. and blue when its to flat"; "add loudness data when export"): the gauge's middle fixed at −18 dB of full scale (`GAUGE_MIDDLE`; the zones, the needle and the mic limit against it; the voice line's thickness still against the last 10 s); outside the green the gauge's column on Practice and full screen's panel turning red or blue, from 22 % at the zone's edge to 85 % at the gauge's end, the words white once strong (`loudTint`, `tint`); each reading's level and loudest sample kept with the session (`levels`), backed up, and in the files for AI (`level_db`, `peak_db`, a `loudness` summary in each session's parts) | Tests: 46 files, 527 passed (loudness.test.ts, session.test.ts, topsection.test.ts); headless Edge on `npm run dev` with a fake voice from −34 to −10 dB of full scale and back: "Too soft" and blue to −24, "A little soft", clear from about −20 ("Just right"), red from −15, 85 % red at the top, the same back down, on Practice and in full screen by day and by night, at 3840 × 2160 and at 360 × 780; the For AI file's `pitch_readings` with `level_db` and `peak_db`, `loudness` after `notes_of_the_scale`; no console errors (Work log 2026-11-05, PH2-55) | Waiting for Rinat: where a song sits on the gauge now, the gain or distance changed to bring it to the green, whether the red and blue catch the eye without being too much, a For AI file with loudness |
| PH2-54 | Claude | Review | The screen kept on, round 1 of 1, Sa while playing, the microphone named (Rinat, 2026-11-05: in a rewaz in full screen "the screen turned off. the app should stop the screen being turned off and also prevent pc from falling asleep when playing anything whether fullscreen or not"; "when there is only one round, i would still like to see round 1 of 1"; Sa changed while playing, "the voice line was still expecting me sound like the previous scale … just have the scale change drop down greyed out"; the Scarlett's gain "set to lowest now, absolute lowest. the mic still hears me"): the screen wake lock wanted while a song or a take plays, through a rewaz and its breaks and all the while full screen is on (`wantAwake`), asked for or let go after each change and every 5 s (`keepAwake`, `wake`, `unwake`); "round 1 of 1" in the rewaz bar and full screen's title line (`roundText`, `whereText`); the Sa pickers greyed while a song plays or is paused ("Stop to change Sa"), a Sa set from the Voice page stopping the song first (`setSa`); under the lines, while the pitch check is on, which microphone is heard and another picked (`chooseMic`, `listMics`, `onMicHeard`, `openStream`; micpick.ts; prefs `mic`, not backed up) | Tests: 46 files, 522 passed (micpick.test.ts new; full.test.ts and picker.test.ts for one round); headless Edge on `npm run dev`: a real wake lock took Windows' execution state from 0x0 to 0x3 and back; a two-item routine in full screen at 1280 × 800 held the lock from the first beat, through the 6 s break and after "Rewaz done", asked for it again 0.8 s after the browser let go, let go on leaving full screen; not in full screen, held while playing, let go on pause and Stop; "round 1 of 1" and "Line 1 of 2 · Round 1 of 1"; Sa disabled while playing and paused; a fake microphone picked and heard from the next play, kept after a reload; the practice settings still one line; 360 × 780 by night 345 px wide; no console errors (Work log 2026-11-05, PH2-54) | Waiting for Rinat: the Microphone line naming the Scarlett, GAIN 01's ring while singing, a take at the lowest gain to measure, the screen staying on through a rewaz |
| PH2-53 | Claude | Review | The loudness gauge in place of loudness by note (Rinat, 2026-11-04: "don't like the loudness panel one bit … let's try the same design as the pitch gauge - have the centre as what ideal loudness should be"; of eight designs on the Claude Design canvas "Loudness panel designs", "go with 2 but use green instead of gold. you can also show mic limit in number 2"): while the pitch check is on, at the end of the line being sung (60 px; 24 on a phone) and in full screen's right panel (`#fullLoud`), an upright scale, louder above its middle, its middle the level the voice has been singing at (`LevelRef`, the last 10 s), 12 dB to each end (`GAUGE_REACH`, `gaugeY`); five zones, green within 3 dB, light red or light blue to 6, red or blue beyond, each held a decibel past its edge (`loudZone`, `ZONE_EDGES`, `ZONE_WORD`: "Just right", "A little loud", "Too loud", "A little soft", "Too soft"); a needle steadied over 0.35 s (`GaugeLevel`), faint after 0.4 s without the voice; the mic limit, a red line hatched above, where the voice's peaks reach full scale (`micLimit`, from each reading's loudest sample, mic.ts `peak`, `peakOf`; pitch.ts `crestRef`); in full screen "louder", "softer", "mic limit", the zone in words and "Too loud for the microphone: turn down its Gain knob" (lines.ts `loudHTML`, `loud`, `loudClear`, `placeLoud`; pitch.ts `hear`, `showLoud`; styles.css `.ldm`, `.ldg`, `.ldz`, `.ldmid`, `.ldlim`, `.ldnd`, `.ldw`, `.ldc`); the rows, the bars and the rise an octave (`LineLevels`, `lineLevel`, `risePerOctave`, `riseWord`, `riseText`, `loudRowsHTML`, `loudBar`) removed; the gauge no longer stays "too loud for the microphone" after Stop (`Overload.now` with no reading yet) | Tests: 45 files, 520 passed (the per-note tests replaced by six for the gauge in loudness.test.ts and two in lines.test.ts); headless Edge on `npm run dev`, round fifty-one's fake voice (rising, cut off, falling) with each block reaching 0.97 scaled to full scale, আরোহ-অবরোহ line 1 looping at tempo 96: "Just right" → "A little loud" (11.5 s) → "Too loud" (15.3 s) rising; the needle at the top, the mic limit from 1 % and the warning while cut off; "A little soft" (22.3 s) → "Too soft" (24.1 s) falling, the mic limit rising off the scale as the voice softened; Practice at 1280 × 800 by day (column 60 × 215 px, scale 14 × 191), full screen by day and by night (panel 141 × 575, scale 28 × 409, "mic limit" inside the panel), 3840 × 2160 (zoom 2.4, loudness 11.3 % of the width), 360 × 780 by night (column 24 px, page 345 px); the warning gone on pause and Stop; no console errors (Work log 2026-11-04, PH2-53) | Waiting for Rinat to sing with it and say whether it reads at a glance, and whether the needle's speed, the green middle and the mic limit are right |
| PH2-52 | Claude | Review | The overload warning only when it matters, with the right knob (Rinat, 2026-11-04: "I kept reducing the mic volume but i kep getting notification that it is still too loud … setting it to lowest still captures too loud"): told once the voice has been cut off in three blocks within 2 s, only blocks with the voice in them, and for 3 s after the last (loudness.ts `Overload`, `OVERLOAD_BLOCKS`, `OVERLOAD_WITHIN`, `OVERLOAD_HOLD`; `blockClip` in place of `blockClipped`, telling `'full'` from `'down'`; mic.ts `clip`; pitch.ts `hear`, `CLIPPING`, `isClipping`): "Too loud for the microphone: turn down the Gain knob on your audio interface or microphone, not the computer's input level." or, cut off below full scale, "Too loud for the microphone, before the computer's input level: turn down the Gain knob on your audio interface or microphone instead."; the panel's line "Too loud for the microphone: turn down its Gain knob" | Tests: 45 files, 522 passed (2 new in loudness.test.ts); headless Edge on `npm run dev`, round fifty-one's fake voice with each block reaching 0.97 scaled to full scale, then, in a second run, cut off at 0.8 of its peak and halved: each message from 16.3 s until 3 s after the loud stretch (24.4 s, 24.2 s); the 44 full takes of 25–27 Oct measured (Work log 2026-11-04, PH2-52 and PH2-53) | Waiting for Rinat to turn the Scarlett's Gain knob down and say whether it still shows |
| PH2-51 | Claude | Review | Loudness by note in place of the pitch gauge (Rinat, 2026-11-04: the gauge "moves too quickly for me to take that as feedback", the voice line "already tells me the same information but better"; "I automatically take it as higher pitches comes with louder volume … a loudness gauge or some sort of visualisation of my loudness might be better"; "Yes, build it"): while the pitch check is on, at the end of the line being sung (80 px; 24 on a phone, without names) and in full screen's right panel (`#fullLoud`, "Loudness"), a row for each note of the line, high to low, its bar as long as the voice was loud on it against the line's own level (the tick at 55 %, 3.75 % a dB), filling as it is sung, the note sounding in brass, a red end where the microphone overloaded; in full screen the line's rise for each octave up in words and as a number, the line or round before's, the overload warning, and how to turn the pitch check on while it is off (lines.ts `loudHTML`, `loudRowsHTML`, `loudBar`, `placeLoud`, `loudOn`, `loud`; app.ts `loudBox`; pitch.ts `hear`, `showLoud`; src/core/pitch/loudness.ts `levelDb`, `LineLevels`, `lineLevel`, `risePerOctave`, `riseWord`, `riseText`, `LevelRef`, `widthStep`, `blockClipped`); the voice line in five widths against the level of the last 10 s (`.vt.w0`–`.w4`); "Too loud for the microphone: turn its input gain down a little." under the lines for 3 s after a block cut off (mic.ts `clip`); the gauge (`gaugeHTML`, `gaugeY`, `showGauge`, `.pgauge`, `#fullGauge`) removed | Tests: 45 files, 520 passed (14 new in loudness.test.ts, 3 new in lines.test.ts, the gauge's scale test gone); headless Edge on `npm run dev`, a fake voice on Sa rising 1.5 dB a second, cut off, then falling, আরোহ-অবরোহ line 1 looping at tempo 96: the bars filling note by note, "Louder going up +6 dB an octave" rising, "Even +4" at the top, "Softer going up −6 to −16" falling, "Last round: …" each round; the voice line's widths w0–w4; full screen at 1280 × 800 by day and by night and at 3840 × 2160 (zoom 2.4: score 13.8 %, lines 67.5 %, loudness 11.3 % of the width); 360 × 780 by night; with blocks scaled to full scale in the page, red ends on the notes sung and the warning, gone 3 s after; no console errors (Work log 2026-11-04, PH2-51) | Rinat, 2026-11-04: "don't like the loudness panel one bit. Its complicated and unintuitive and doesn't help when looking at during singing": its rows replaced by the loudness gauge (PH2-53, 2026-11-04); the voice line's widths stay for now ("leave it for now") |
| PH2-50 | Claude | Review | Full screen's glow and score list (Rinat, 2026-11-01: the glow "not noticeable enough, although i don't want it to be distracting either. maybe increase the fade out time just a tad longer"; "The score panel lists all the past line scores … could it be scrollable to see the rest?"): each flash fades over 1.25 beats, not 0.92, on a curve that lingers bright a little before it fades, its peak as it was (fullfx.ts); the list of lines scrolls (the mouse wheel, a finger; along the strip on a phone), every line of the run kept (up to 500, was the latest 40), fading at an end only when there is more past it; scrolled back to older lines they stay in view as new ones come in at the top, and at the top each new one is seen (fullscore.ts `edges`, styles.css `.fslines`) | Tests: 44 files, 504 passed; headless Edge on `npm run dev`: আরোহ-অবরোহ at tempo 96, each flash 781 ms (was 575), above half way from rest to its peak for 183 ms (was 91), back to 0.20–0.21 by the next beat, peaks unchanged (0.35, 0.43 on khali); লম্বা স্বর line 1 looping at 1280 × 640 with the pitch check on: 6 rows in a 78 px list, the wheel scrolled it 78 px and not the page, a new row while scrolled moved it 27 px on (one row) so the rows in view stayed, at the top a new row stayed in view; at 360 × 780 the strip scrolled sideways (175 px in 93); fades by `up` and `over`; no console errors (Work log 2026-11-01, PH2-50) | Waiting for Rinat to sing with it |
| PH2-49 | Claude | Review | Full screen on a big screen (Rinat, 2026-11-01: "in my 49inch 4k tv which i use as my monitor, the main panel takes up all the space and the panels on the sides and top and bottom are relatively as lot thinner"): the side panels, the room between them, the bars' text and buttons all stop growing at a laptop's size, so on a big screen the lines took the rest; full screen is now drawn as a 1440 × 900 screen's and scaled up to fill a bigger one (CSS `zoom` on `.pview`; full.ts `fullZoom`, `scale`), never smaller, at most 3 times, following the window as it changes; a laptop's is as it was | Tests: 44 files, 504 passed (1 new in full.test.ts); headless Edge on `npm run dev`, playing with the pitch check on: at 1280 × 800, 1920 × 1080, 2560 × 1440 and 3840 × 2160 the zoom 1, 1.2, 1.6, 2.4; the score panel 13.8–14.0 % of the width, the lines 67.5 %, the gauge 11.0–11.3 %, the top bar 5.6–6.4 % of the height, the controls 8.7–9.8 %, at every size; the page never wider or taller than the screen; clicks land on the buttons in the zoomed bar; a window grown while on (2560 × 1300 to 3840 × 2160) went from 1.44 to 2.4; leaving full screen takes the zoom off; no console errors (Work log 2026-11-01, PH2-49) | Waiting for Rinat to see it on the TV |
| PH2-48 | Claude | Review | Full screen's room, gauge, score and glow (Rinat, 2026-11-01: "more empty space between each panels, wider pitch gauge, scoring content vertically centre aligned"; "The empty spaces could have like animated colour intentisty chagne based on the beats and the notes … its the background, behind all the panels, so you can only see this effect between the panels"): the room between and round the panels 3 % of the screen's shorter side, 16–30 px (10 on a phone, 8 on a short screen); the gauge's panel 11 % wide, 130–180 px, its scale 44 px, its names bigger; the score panel's content centred up and down, its name at the top, the list of lines fading at its foot only when it overflows (styles.css; fullscore.ts `over`); a glow behind the panels (`#fullFx`, fullfx.ts: `initFullFx`, `beatKind`, `beatGlow`, `noteHue`, `noteAt`; app.ts `showBeat` → `fx.beat`): on each beat it flashes, sam brightest, then a tali, a khali and the beats between, and fades back over the beat; its colour the note starting in the beat (Sa gold, each semitone 30° on round the colour wheel), the count-in and silences keeping the last; faint while nothing plays; no flashing with reduced motion; the phone's title without the Exercise tag, so its top bar stays one row | Tests: 44 files, 503 passed (3 new in full.test.ts); headless Edge on `npm run dev`: at 1280 × 800 24 px between and round every panel, the gauge 141 px with a 44 px scale, the score's content centred (its middle 399 px, the panel's 398.5); every animation on the glow logged for আরোহ-অবরোহ at tempo 96: one per beat, 616–634 ms apart, 0.75 on sam, 0.43 on khali, 0.35 between, fading to 0.20 within 0.5 s; the count-in gold, then hues 40, 100, 160, 190, 250, 310, 10, 40 for S R G M P D N S'; by night peaks 0.90; stopped: 0.20, still; 360 × 780 the top bar one row; 780 × 360 the line being sung whole; no console errors (Work log 2026-11-01, PH2-48) | Waiting for Rinat to see it while singing |
| PH2-47 | Claude | Review | Full screen as five panels (Rinat, 2026-11-01: a sketch of a top panel "with title, other details, remaining time, rewaz details", a "Scoring section, cumulative score and fun animated graphics" on the left, the "Main window with lines, notes etc." in the middle, a "Pitch guage" on the right and a panel "with play, pause, stop, restart, pitch, record etc" at the foot; "The percentages are not rigid"): the rewaz bar and the title's bar together in `.ptop`; `#fullScore`, `#fullGauge`; a grid of cards on `:root[data-full] .pview` (styles.css); Record me moved to the foot with the rest (full.ts). The score panel (fullscore.ts: `initScorePanel`, `scoreWord`, `streakOf`; fed by pitch.ts `panel`): the average in a ring filling and counting up to it, tinted by it, "This run" at the end; the latest line's score and a word springing up; a burst of sparks for a line in tune (85 or more); lines in tune in a row from 2; each line's score, the latest first, its bar growing, the best starred; Check my pitch asked for while it is off, the panel cleared when it is turned off. The gauge in its own panel as tall as the lines, the note expected by its middle, ♯ and ♭ (lines.ts `gaugeBox`, `.pgx`; pitch.ts `showGauge`). A phone or tablet held upright: lines, a score strip, controls, the gauge at the line's end. A wrapped line's strip down to 28 px where the line being sung would not fit whole (`fit`); fitted again after a resize settles | Tests: 44 files, 500 passed (3 new in full.test.ts); headless Edge on `npm run dev`, a fake voice on Sa: at 1280 × 800 the five panels (top 51 px, score 179 × 623, lines 944 × 623, gauge 109 × 623, foot 78 px), লম্বা স্বর's Sa line looping: "100 Superb!", the burst, "4 in a row", the best starred, then Re at 0 ending the streak, "50 This run"; the pitch check off: the ring faint with how to turn it on, the gauge faint; a rewaz's bar in the top panel (109 px); 360 × 780 night: the score strip and the gauge in the line; 780 × 360: the line being sung whole (strip 47 px); 768 × 1024: stacked, 7 lines; no console errors (Work log 2026-11-01, PH2-47) | Waiting for Rinat to sing with it on a laptop and a phone |
| PH2-46 | Claude | Review | Full screen while practising (Rinat, 2026-10-31: "an option to go full screen when a song is playing or a rewaz is ongoing"; the plan agreed with "pitch drawn choise - A", "Rewaz to not open full screen by default", the lines as Practice shows them and the scores kept): a Full screen button by the title and in the rewaz bar, F and Esc, the browser's own full screen where it has one, the deck's Restart, Play, Stop and Check my pitch moved into a strip of the deck at the foot (`initFull` in full.ts; `#fullBtn`, `#rwFull`, `#fullCtl`, `:root[data-full]` in styles.css); the title's bar with the line and round (`whereText`; `setLine`, `wherePass` in app.ts); the lines shown and the place of the line being sung as on Practice, the others compact (no strip, number, Next and score in a row), the line being sung's strip as tall as the screen leaves room for with its notes named up its side, the gauge bigger, the line being sung kept whole in view on a short screen (`fit`, `axis`, `axisNotes`, `scrollTo` in lines.ts); the screen kept on while it is open (`wake`, `unwake`); in a rewaz, kept through every item, the break before one large with Start now (`showCard`, `itemWhat` in rewaz.ts; `#fullBreak`), and Play in a break starting the next item (`Rewaz.now`) | Tests: 44 files, 497 passed (7 new in full.test.ts); headless Edge on `npm run dev` with a fake microphone: at 1280 × 800 day 7 lines in view with a 175 px strip (Practice's 120), 279 px at 5 lines with the line being sung 2nd, line scores and the average live; 360 × 780 night 7 lines and a 313 px strip; 780 × 360 the line being sung whole; a rewaz through its break, Play starting item 2, full screen still on at "Rewaz done"; the screen lock held paused and let go on leaving; no console errors (Work log 2026-10-31, PH2-46) | Waiting for Rinat to use it on a phone and a laptop |
| PH2-44 | Claude | Review | Rewaz and the Music library as tables (Rinat, 2026-10-30): the rewaz and Progress drawn again once the songs are read (`renderLibrary` in app.ts: on a refresh the tab was drawn before the songs were, and Rewaz said every song of the user's in a routine had been deleted); rewaz items dragged by their number (pointer events, the page scrolling near the screen's edges; ↑ ↓ on a focused number), the up and down buttons gone; a tick box on each with Tick all, the ticked dragged and removed together, asked in the bar (`moveItems`, `stepAt` in routine.ts; `itemRowHTML`, `tickBarHTML` in rewaz.ts); the add list with each song's tags and taal after its title, found by them (`detailsOf`); each item's fields in columns of fixed widths from a list 860 px wide (1000 px with a "to" column), on a phone one under another with Rounds, Break and Tempo side by side (styles.css); the Music library a table: a tick box on each row and section heading (`tickHTML`, `showMixed` in view.ts, shared with My takes), a tap on a row ticking it, Shift for a run, only Practise opening it; a bar, at the top of the screen while any are ticked: Tick all, Add to rewaz (a routine or a new one), Favourite or Unfavourite, Export, Delete asked in the bar, Untick, Escape (`libSelHTML` in songs.ts; `deleteSongs`, `setFavs`, `exportSongs`, `routineChoices`, `addToRoutine` in app.ts) | Tests: 42 files, 480 passed; headless Edge on `npm run dev`: a refresh on Rewaz saying only a song truly gone is deleted; items dragged, ticked and removed together at 1150 px, the song 223 px wide in every row; the library at 1280 px day: ticks, a run, the menu, added to a routine, starred, Delete asked; at 360 px night: 2 songs exported, a new routine made, rewaz rows 269 px, no sideways scroll (Work log 2026-10-30, PH2-44) | Waiting for Rinat to refresh, drag, tick and try the library's bar |
| PH2-43 | Claude | Review | A grid for each line, Sa on its key, a break for each item, fader caps (Rinat, 2026-10-28): the Practice view's pitch strip for each line from its lowest note to its highest, a semitone beyond, 600 cents at least (`lineRange`, `MIN_SPAN` in lines.ts); Note by note with Sa on the key it was played in, a phone's black keys named (`keyOfHz`, `mainKey`, `saOnText` in notekeys.ts; progress.ts, report.ts, dayreport.ts, songreport.ts; `asPlayed` in app.ts); the break between rounds on each rewaz item (`roundGap` on RoutineItem, a routine's own read onto its items; rewaz.ts, store.ts); the deck's sliders with fader caps (styles.css) | Tests: 42 files, 476 passed; headless Edge at 1280 px day and 360 px night: the caps pressed and moving; a fake voice on C♯3, each line's range (−300..300 cents for Sa alone) and the voice on its grid; a 3 s break on one item counted down in the rewaz bar; an old routine's 6 s on both items; the keys on C♯ (Work log 2026-10-28, PH2-43) | Waiting for Rinat to sing with the new grid and try the caps, the keys and a break per item |
| PH2-42 | Claude | Review | The octave the guide is heard in, short takes, bigger knobs (Rinat, 2026-10-28): with a guide of 2 or 3 reeds (on the device, not off), "Octave must match" counts the octave below the notes too, where the bass reed sounds (`judged`, the tracker's `below` in track.ts; `host.below()` in pitch.ts and app.ts; the detail's `below`, the report's note, the AI file's `octave_below_counts`; the tooltip and scoring note); a take kept only from 3 s and 15 % of one pass of the lines it played (`keepsTake` in take.ts, `track` from `playSeconds` in app.ts); the deck's slider knobs 30 px (styles.css); a day's file gives a built-in exercise without its session's detail your Sa (`sessionInput`) | Tests: 42 files, 472 passed (5 new or extended); headless Edge with a fake microphone on C♯3 and Sa C♯4, Octave must match: 3 reeds Sa 100 (the old build, live: 0 at −1200 cents), 1 reed 0; takes of 20 s kept, 6 s of the whole exercise not, 5 s of one looped line kept; the day file's exercise C♯4; the knobs at 1280 px day and 360 px night, pressed and moving (Work log 2026-10-28, PH2-42) | Waiting for Rinat to sing with Octave must match, and to try the knobs |
| PH2-41 | Claude | Review | A day's sessions read whole (Rinat, 2026-10-28, "Yes, fix it", after the review of 25–27 Oct): `openOnce` in src/app/db.ts; app.ts's `sessionsDB` and `takes` opened once, every caller waiting (a flag set before the await let callers at the same moment through with no store: a day's report or For AI made first after the page opened had its first session's detail only, and the takes list could be drawn empty); `keepSession` says under the lines (`#pMsg`) when a run with the pitch check could not keep its detail | Tests: 42 files, 469 passed (2 new in db.test.ts; the first failed on the old pattern, "1 of 29"); the browser pane on `npm run dev`: two sessions both in IndexedDB, a day's For AI as the first use after a reload gave 1 of 2 before the fix, 2 of 2 after (and a second save 2 of 2 before); headless Edge with a fake microphone and the sessions' `put` refusing: the run logged, its detail not kept, the message shown (360 px night, page 360 px wide; 1280 px day); with `put` working, kept and not said (Work log 2026-10-28) | Waiting for Rinat to save 27 Oct's For AI again |
| PH2-40 | Claude | Review | Rewaz breaks counted, the lines as in a rewaz, a song list that folds (Rinat, 2026-10-26): the Guide panel's break between rounds removed (prefs `loopGap` no longer read; a routine's `roundGap` stays); the rewaz bar counting a round's break down (`roundText`, `Rewaz.rest` in src/app/rewaz.ts); the Lines to practise "The whole song" or from one line to another, the first to the last the whole song again (`linesPicked` in view.ts, `setLinePick` in app.ts; a rewaz item's `wholeIfAll` in routine.ts); the song picker a list under the title folding by My songs and Exercises, with a find box (src/app/songpick.ts, prefs `pickFold`) | Tests: 41 files, 467 passed (8 new in picker.test.ts; the prototype comparison of the old song picker removed; breaks.test.ts's prefs test rewritten); headless Edge on `npm run dev` (the pane hidden), all measured and screenshots seen: a routine of 3 rounds with 3 s breaks, its bar "round 2 of 3 starting in 3 s" … "1 s", then "round 2 of 3" through the count-in; the Guide panel without the break; the lines whole → line 3 (to offering lines 3 on) → 3–5 → the whole song again at 1 to the last, lines 2–3 looped with no break; a rewaz item's first to last line kept as the whole song; the list: two groups, the open one focused and ticked, arrows, Home, End, a letter into the find box, Enter opening the first found, Exercises folded and kept after a reload, Escape, a tap elsewhere and Tab out closing it; 1280 px day and night, 360 px night (the list inside the panel, no sideways scroll); no console errors (Work log 2026-10-26, round forty) | Waiting for Rinat's use |
| PH2-39 | Claude | Review | Breaks and a table of takes (Rinat, 2026-10-23): a break between rounds (src/audio/transport.ts: `gap`, `BreakEntry`, the count-in and pickup again, the note before it fading; the Guide panel's `#loopGap`, prefs `loopGap`, live on a loop playing; a routine's `roundGap` beside its break between items, `routineSeconds` counting it; takes, session settings and the file for AI keep it; "Break 3" in the line's box, a pause in a break going on with the next round); My takes as a table (src/app/takes.ts: `takeGroups`, `allTakesHTML` by song or date, folding, tick boxes on takes, groups and all, Delete all N asked in the bar; app.ts: `takeSel`, `takeOpen`, `onAllTakesClick`, `onAllTakesTick`, `TakeStore.remove` of several); one take deleted unasked with Undo (both lists); the routine picker's head sticky with Add and Cancel, its lists not scrolling on their own (`.rwr` `overflow: clip`); `RoutineStore.save` keeping `roundGap` | Tests: 40 files, 460 passed (6 new in breaks.test.ts: the break's timings, no count-in at sam, the pickup again, none without a loop or on resume, the routine's length and records, prefs; takes.test.ts rewritten for the table: groups by song and date, three open, ticks and asking; rewaz.test.ts: `roundGap` stored); headless Edge on `npm run dev` (the pane hidden), all measured and screenshots seen: six stand-in takes, by song and by date, a day ticked (4) plus one (group "some"), Delete all 5 asked, Keep, then Delete → 1 left; the last deleted unasked with Undo, put back and playing; a group folded; Practice looping line 1 at 200 with a 4 s break: In 6 … Now, Break 4 … 1, In 6 … Round 2, paused in the second break and going on with Round 3; a routine of 3 rounds with 3 s breaks: Break 3 … 1, the count-in, Round 2, Round 3, then the 2 s break between items; the picker's head at the top while the page scrolled (lists 539/539, no inner scroll); 1280 px day and night, 360 px night, page 345 px wide; no console errors (Work log 2026-10-23, round thirty-nine) | Waiting for Rinat's use |
| PH2-38 | Claude | Review | Small fixes (Rinat, 2026-10-23): the practice settings line (`.psets`) moved from under the title to the foot of the Practice view's lines, inside `#pl`'s frame, under the pitch check's line; the delay's messages say where (pitch.ts, insights.ts, the scoring help); "No physical keyboard connected: plug it in with a USB cable." (keyboard.ts); the beat boxes' block width (`--bxw`) measured again by `refresh()` and when web fonts load (boxes.ts), as a font size change left it at the old size and an 8-beat line broke in two; the Voice page's microphone note removed | Tests: 39 files, 452 passed (no new unit test: the beat boxes' layout has no DOM in Node; the check is a headless Edge scenario); headless Edge on `npm run dev`, 1280 px: before the fix, Bigger left `--bxw` 286 px for 334 px of boxes, rows on 2 lines in a 1131 px box; after, `--bxw` 374 → 442 → 324 px at Normal, Bigger, Smaller and again after Smaller, a reload and Normal, no row wrapped; the settings line the last thing in `#pl`, its bottom 1 px above the frame's; Connect with a stand-in MIDI and no keyboard gives the new words; 1280 px day and 360 px night (no sideways scroll) (Work log 2026-10-23, round thirty-eight) | Waiting for Rinat's use |
| PH2-37 | Claude | Review | Every take in one place (Rinat, 2026-10-23): My takes on the Voice page (`#allTakes`; `TakeStore.all`, `allTakesHTML` in src/app/takes.ts; `renderAllTakes`, `openInPractice` in app.ts): the count, length and room taken, then song by song, newest first, Open the song, a take alone or With the guide on the Practice view, a deleted song's takes kept under their title; the Practice title's hint gone | Tests: 39 files, 452 passed (1 new: the list song by song, a deleted song's); the browser pane on `npm run dev` with four stand-in takes: grouped, Just me playing, Delete asked and kept, With the guide opening the Practice view and playing, Open the song, Delete removing one; 360 px night no sideways scroll; no console errors (Work log 2026-10-23, round thirty-seven) | Waiting for Rinat's use |
| PH2-36 | Claude | Review | Tidier still (Rinat, 2026-10-23): Import leaves the header (the library's Import from file stays); the Practice settings bar (fold, Done, summary, `soundOpen`, `practiceSummary`) becomes one line under the title (`.psets`: lines shown, line being sung, Measure the delay with a shorter message); the keyboard's line at the foot of the song panel (`#kbLine`: status and Connect), and once one is found a Keyboard strip across the deck (`#midiOpts`, `#midiConn`; keyboard.ts) | Tests: 39 files, 451 passed (the practice summary's test removed with it); the browser pane on `npm run dev`, 1280 px day and 360 px night: the settings one line (39 px) under the title, the keyboard's line, a stand-in MIDI keyboard's strip (48 px) with the line gone, no sideways scroll; every wired id in the page (Work log 2026-10-23, round thirty-six) | Waiting for Rinat's use |
| PH2-35 | Claude | Review | The top section in three panels (Rinat, 2026-10-23): the tempo's column like the others (slider, number at the foot; − + gone); Lines to practise "from … to …" on one line (`upTo` in transport.ts: once to the last line without Loop), Loop and Octave must match, Show virtual keyboard, a MIDI keyboard's settings shown once one is found (keyboard.ts); "When looping, play the guide"; Measure the delay and Connect a keyboard (MIDI) in Practice settings (its summary says the delay, `practiceSummary`); Back up or export in the Music library, Import from file beside it (and at the top); Font size in the header's menu (`plSize`, `--ns` for Edit notation's boxes, preview and free text); Enter notes 462 → 316 px (keys 41 px, the octave's name 16 px, the hint beside Write in); under 900 px the song's panel with Guide and Rhythm | 1 new unit test (the lines to practise stop at the last without a loop; elsewhere on to the end) and 1 rewritten (the practice summary); the browser pane on `npm run dev` at 1280 px day and 360 px night: three panels (deck 334 px), lines 2–3 played and stopped, Loop no longer ticked by "to", a stand-in MIDI keyboard's settings appearing, font size Bigger (boxes 16 → 19.2 px), the library's menu, Practice settings (Work log 2026-10-23, round thirty-five) | Waiting for Rinat's use |
| PH2-34 | Claude | Review | The top section in four panels (Rinat's sketch, 2026-10-22), index.html and styles.css (`.deck`, `.dpanel`): song and playing it (picker, + New, Import, Play, Stop, Restart `userRestart`, Check my pitch, Record me, lines to practise, the octave rule); guide and melody (the guide's volume `guideVol`/`guideLevel` as a tall slider with mute, Sa, count-in, reeds, drone `droneSel`, the guide when looping, speed up each round); rhythm (its volume with mute, `beatWas`; the tempo as a tall slider; a taal to play the song in until another opens, `taalPick`, `inOneTaal` in taalmap.ts; instrument, side instruments, speed, fills, "Use my usual sound"); keyboard and device (keys, keyboard with its options always shown, Measure the delay, Back up or export). Two to a row under 1100 px; under 640 px the song's panel and Guide, Rhythm, Keyboard one at a time. Sound of this song left Edit notation; Practice settings keep the lines' settings (`linesSummary`); the library's Import and Back up moved up. Back up everything and its restore (src/app/backup.ts; `LogStore.addAll`) | 10 new unit tests (tests/unit/topsection.test.ts: the taal picked, sam kept; the guide's level and slider, `guideVol` kept; a backup read back, told from a song file, damaged parts skipped, the restore plan, settings restored with this device's kept) and 2 rewritten (store.test.ts); the browser pane on `npm run dev` at 1280 px day and night, 900 px and 360 px night: the taal picked and reset, mutes, Restart, a backup made, part of it deleted and restored (Work log 2026-10-22, round thirty-four) | Waiting for Rinat's use |
| PH2-33 | Claude | Review | The voice line's last jumps: a key maximum at 2, 3 or 4 times the lag McLeod's rule chose that is more than 0.02 higher is the period (`HARMONIC_LEAD`, src/audio/dsp/mpm.ts; a loud low voice's 2nd or 3rd harmonic 24–33 dB above its fundamental); each song starts drawing the voice in the octave nearest the Sa it sang on last time (`octaveFor` in track.ts, prefs `voiceSa` in store.ts and app.ts, kept only from a run with singing in pitch.ts); a round under half sung left out of the rounds compared and said so, and a pitch check that heard no singing says so (insights.ts) | 5 new unit tests (Rinat's two spectra at 44.1 and 48 kHz, steady and with vibrato, failing before; high voices left alone; `octaveFor`; `voiceSa` kept; a round hardly sung; no singing heard, both failing before). Rinat's two takes of 2026-10-21 replayed (the old detector matching the app's own line scores to within 3 on all 86 lines): over 600 cents off 181/270 → 22/85, jumps of an octave or more drawn 10/5 → 0/0 at 44.1 kHz, scores 55 → 56, 59 → 59. Headless Edge with session 5's take as the microphone, live site against `npm run dev`: 8 jumps and 104 points at the strip's edge → 0 and 9 (score so far 49 → 55); a song at Sa C♯3 after C♯4: 2 jumps and 51 at the edge → 0 and 0, `voiceSa` 138.59 kept, an old `voiceOct` replaced (Work log 2026-10-21, round thirty-three) | Waiting for Rinat to sing with it |
| PH2-32 | Claude | Review | Sa's octave named as a keyboard names it: `saKeyName`, `saWords`, `octOptionsHTML(saKey)` in src/app/view.ts; the deck's octave picker "C♯3 · low", "C♯4 · middle", "C♯5 · high", relabelled when the key changes (`showSa` in app.ts), with a tooltip on where C3 is; Sa in words "C♯3 (Black 1), low octave" in the range finder, the printed sheet, a session's detail and file for AI; "Sa C♯3" in library rows (`LibrarySong.saOct`) | 5 tests changed (the octave picker against the prototype's values and order, and with C♯; the range finder's and the printed sheet's Sa; the library row); headless Edge on `npm run dev`: C · White 1 with C3 · low, C4 · middle, C5 · high; C♯ low chosen; G relabels to G3/G4/G5 keeping low; the tooltip; 1280 px day and 360 px night (360 px wide) (Work log 2026-10-21, round thirty-two) | Waiting for Rinat's use |
| PH2-31 | Claude | Review | A day's three buttons; files named by when: each History day's row has Report (src/app/dayreport.ts: the day's average, tiles, findings across the day, the score through the day, note by note, each session with its findings and line scores), For AI (the day's file) and the bin, asked in the row ("Delete all 7 sessions of this day?", Escape keeps), deleting the day's log entries (`LogStore.remove` of several) and detail; the date folds the day (a button, `aria-expanded`), the separate day bar gone. Every file saved named `<when> - <title> - <kind>` (src/app/filenames.ts: `stamp`, `fileTitle` to 60 letters at a space, `exportName`): session, day, song and all-practice data and reports, and takes (`Recording.wav`) | 4 new unit tests (names; titles cut; a day's sums and findings; the day's page) and 4 changed (the day's row and its asking; the days kept open; the names of a session's, a day's and a take's files; several log entries deleted); headless Edge on `npm run dev` with seeded sessions (two details in IndexedDB): 16 days with three buttons each, the date folding and unfolding with the keyboard kept, the day's report (6 sections, 4 sessions, saved as "2026.10.20 - Whole day (4 sessions) - Report.html"), the day's and a session's files ("2026.10.20 - Whole day (4 sessions) - Data.json", "2026.10.20_08.37.02 - আমার সোনার বাংলা - Data.json"), the bin asking, Escape back to the bin, Delete removing 4 entries and 2 details; the report at 1280 px day and 360 px night (360 px wide), History at 360 px night (Work log 2026-10-21, round thirty-one) | Waiting for Rinat's use |
| PH2-30 | Claude | Review | No jumps in the voice line; a day in one file for AI: after the glitch rule, a stretch of voice of up to 8 readings (about 185 ms) that leaps 1000 cents or more from a longer stretch next to it, within 0.25 s, is read as no voice (`SlipFilter` in src/core/pitch/track.ts; the detector catching the 2nd, 3rd or 4th harmonic of a low voice, or the guide); the octave sung in starts as last time (`voiceOct`) and changes on 20 readings and twice the old octave's. For AI at the top of each History day of two or more sessions saves `Practice <date> (<n> sessions) for AI.json` (`dayFileParts`, `DAY_BRIEF`); the session file's long tables come last, readings to 10 ms and the cent, the brief saying what to skip, "short" notes, readings at the pitch sung and overtone slips | 7 new unit tests (slips in a note, at an onset, at the end, two in a row, after a pause; the singing left alone; the octave kept and changed; `voiceOct` kept; the long tables last; the day's file; the day's button); Rinat's six sessions of 2026-10-20 replayed through the tracker (jumps over 600 cents 45/22/55/148/30/122 → 10/1/3/11/5/16); headless Edge with a WAV singer an octave below with 25 overtone slips, the live site against `npm run dev`: 29 jumps and 191 points at the strip's edge → 1 and 20 (0 with the octave kept), `voiceOct` −1 saved; a day's For AI on seeded sessions: the file's parts, 4 sessions, 2 songs as played; 1280 px day, 360 px night (Work log 2026-10-21, round thirty) | Waiting for Rinat to sing with it |
| PH2-29 | Claude | Review | One session deleted: a bin at the end of each History session asks "Delete this session?" in its row (Delete, Keep; Escape keeps, the keyboard back on the bin) and deletes its log entry (`LogStore.remove`) and its detail (`SessionStore.remove`), the library's last-practised dates and the buttons after a run following; History's days stay opened or closed as the user left them when Progress is drawn again | 1 new unit test (asked in the row; the days kept) and 2 extended (the bin; `remove`); headless Edge on `npm run dev` with seeded sessions and two details in IndexedDB: the bin asked, Escape back to the bin, Delete removed the entry and its detail (2 kept → 1) with "Deleted the session of ‘আমার সোনার বাংলা’ at 13:11.", a sixth day opened stayed open; 360 px night: the row asking, 360 px wide (Work log 2026-10-20, round twenty-nine) | Waiting for Rinat's use |
| PH2-28 | Claude | Review | The notes on the keys, a report per song, titles of their own: Note by note as a harmonium's keys from the lowest note sung to the highest (Sa as C, so komal and tivra are the black keys), each sung key coloured by its average score with the score on it and ▲ ▼ when usually sharp or flat, under 5 times hatched, the octaves named under them; in Progress a key tapped says its numbers, the numbers folded under the keys; the session report shows the keys above its table (src/app/notekeys.ts, its styles shared). Songs and exercises rows: Report (songreport.ts: the trend, tiles, going well and to work on, score by date, line by line session by session, the keys, timing, every session) and For AI (`practiceFileParts` for one song). Titles: `uniqueTitle` for new songs, copies and imports; a note while typing a title in use, numbered on leaving the box; `titleFixes` on opening for songs already sharing one. Start afresh "(delete all practice data)", Delete it all disabled for 20 s with a countdown | 7 new unit tests (the keys; titles: compared, numbered, fixed; the song report: sums, findings, the page, a deleted song) and 4 extended; headless Edge on `npm run dev` with 42 seeded sessions (komal Ga and Ni sung, a third song sharing a title): the shared title numbered on load and said; keys with komal Ga and Ni black; a key tapped; a song's report (7 sections, opened from its row); Delete it all disabled and counting, refusing a click, enabled at 20 s and deleting; a new song typed to a title in use, said, then numbered; 1280 px day and 360 px night (no sideways scrolling) (Work log 2026-10-20, round twenty-eight) | Waiting for Rinat's use |
| PH2-27 | Claude | Review | Pitch song by song and note by note; the data in one file; Start afresh: Progress's Pitch section (was Pitch over time) for all songs and exercises or one (a picker, or a song's scores in its row), over the last 30 or 90 days, the last year or all time; each day's score placed by date, from the first day with a score to the last; Note by note: each note of the scale from the highest down, by octave, a bar of its average score and how sharp or flat it usually is, the best and weakest in a sentence, notes sung under 5 times paler. The log keeps each session's notes (`notes`; filled in from the kept detail for sessions logged earlier). At the foot of Progress: Download all practice data (every session with its detail, a brief for AI; version 2) and Start afresh (asked in place; the log and every session's detail deleted, songs and the rest kept); Download the log left History's heading | 6 new unit tests (log: the notes kept and checked, summed, each day for a song or all; storage: notes filled in, cleared; Progress: pitch by song and time, note by note, asking to start afresh; the file of all practice) and 3 extended; headless Edge on `npm run dev` with 42 seeded sessions over 34 days: two sessions' notes filled in from IndexedDB on load, the picker, a song's scores, the download (42 sessions, 2 with detail), Escape, Start afresh (log and sessions empty, songs kept, still empty after a reload); 1280 px day and 360 px night (Work log 2026-10-20, round twenty-seven) | Waiting for Rinat's use |
| PH2-26 | Claude | Review | Progress redone: four sections that fold by their heading and move by a grip or the arrow keys, kept (`pgFold`, `pgOrder`): This week (days in a row and the best run, the last 7 days' time and pitch against the week before, all time; the days' bars), Pitch over time (each day's average score over 30 days), Songs and exercises (library rows, latest first, opening to practise; the scores' trend, latest and best; the weakest line; deleted songs said), History (days folding with their time, sessions and pitch; sessions as rows with Report and For AI at their end; Download the log in its heading). The library's section builder and drag code shared (fold.ts) | 3 new unit tests (sections, order and folds; the sums; prefs) and 2 rewritten; the library's tests unchanged but for its body's class; headless Edge on `npm run dev` with 40 seeded sessions over 12 days: 1280 px day and 360 px night; fold, drag, ↑, reload, Practise; the library's drag, ↑, fold and search unchanged (Work log 2026-10-20, round twenty-six) | Waiting for Rinat's use |
| PH2-25 | Claude | Review | Session reports and songs' lengths: **Report** (a page in a new tab: the score and a sentence, tiles, what went well and what to work on, timing, how close to the notes, note by note, each line drawn, rounds, the song over time; Save and Print) and **For AI** (JSON, a brief for any AI first, then the session, the song as played, the app's findings, every note, beat and reading) beside each Progress session and under the lines after a run, replacing "Download the pitch data"; each session's detail kept in IndexedDB (`sessions`, version 2, newest 1,000); how long a song plays at its tempo after the Practice title (with the lines to practise), in Edit notation's Settings and in each library row | 15 new unit tests (session.test.ts: lengths, the detail read back, findings for a singer in tune but 200 ms late, in time, flat on Ga, earlier sessions, no detail; the AI file and the report; Progress buttons) and 1 in sections.test.ts (the transport's beats take exactly the length said); headless Edge on `npm run dev` with a WAV singer: a run logged with its detail, its report in a new tab (7 sections, 4 lines drawn), its AI file (26 notes, 717 readings), Progress's buttons, lengths changing with lines and tempo; 360 px night: Progress, an old session's report, Practice, library, Edit (Work log 2026-10-20, round twenty-five) | Waiting for Rinat's use |
| PH2-24 | Claude | Review | Fair scoring: readings without voice and slides into a note left out (`sliding`), notes with voice under half their length not sung and left out of scores; glitches read as no voice (`isGlitch`, one reading held back); the voice drawn in the octave it sings in (`octave`), no flips; a slide drawn grey; "How your singing is scored" (a folding note at the foot of Practice, in plain words since `2d94aed`); "Download the pitch data" (JSON) after a run; `feedback/` ignored by git | Unit tests (pitch-track: silence and a consonant gap left out, under half not sung, a slide left out and its arrival kept, glitches, the octave sung); headless Edge: the WAV singer, the file (718 readings, 26 notes, 26 results, 26 beats for 16 s, 15 KB), the note's 12 rows; 360 px phone (Work log 2026-10-20, round twenty-four) | Waiting for Rinat's pitch data |
| PH2-23 | Claude | Review | Judged when it was sung: nothing fitted to the singing; voice, colours, gauge, marks and scores at `t − deviceLag` (else the device's figure); a note scored on all its readings (25 ms edges), silence 0, unsung notes 0 in lines and runs; its cents once reached, its lateness kept and shown; how far behind the guide said; takes at the device's delay. One pitch strip per song, lowest note to highest, a semitone beyond | Unit tests rewritten and added (pitch-track: late start ~80 and 150 ms late, the end and silence counted, behind 150 ms measured and not taken off, the chain 110 ms behind over 10 points lower; lines: `songRange`); headless Edge with the WAV singer 240 ms behind: lines 57, 45, 22, 58, each beat ~265 ms late with its cents as sung; 360 px phone (Work log 2026-10-19, round twenty-three) | Waiting for Rinat to sing with it |
| PH2-22 | Claude | Review | The device's delay measured: "Measure the delay" (Practice settings, Pitch) plays eight clicks and times them through the microphone; kept as `deviceLag`; the delay under the lines split into the device's and the voice's; once measured the voice drawn when it was sung | 4 new unit tests (clicks: delays of 12–420 ms to within 0.5 ms, quiet and lost clicks, too few or disagreeing; store: the delays kept or dropped); headless Edge: a WAV of clicks as the microphone, 8 of 8 heard, 91 ms kept; the synthesised singer with 50 ms measured: "Delay 280 ms: the device 50 ms, your voice 230 ms behind the guide", the voice drawn ~0.38 of a beat behind its notes and its head at the playhead; 360 px phone (Work log 2026-10-19, round twenty-two) | Waiting for Rinat to measure with the Scarlett |
| PH2-21 | Claude | Review | Looking back at a run: a tap or click opens a line to full size with each beat's cents (a focus-only button for the keyboard), closed on a new run; sung lines no longer stay faded; the footer without "Listening", the average first, after a run how to look back, the delay with the device's part; the gauge's median ~100 ms (was ~200) and a 60 ms glide | 1 new unit test (lines: the open button); headless Edge with the synthesised singer: 1280 px day and night (lines 2 and 3 opened while playing and after Stop, cents +22…+29 and −43…−48 against +25 and −45 sung; Enter on the focused button), 360 px phone night (Work log 2026-10-19, round twenty-one) | Waiting for Rinat's use and their headphones or speakers |
| PH2-20 | Claude | Superseded | The pitch gauge (replaced by loudness by note, PH2-51, 2026-11-04): in place of the text under the lines, a column at the end of every line while the pitch check is on, filled in the line being sung: the note sung, a scale (green within 15 cents, amber within 35, red to 50) with the note expected across its middle, a marker sliding up when sharp and down when flat, the cents (not on a phone) | 3 new unit tests (lines: `gaugeY`, `centsText`, `gaugeHTML`, `closeness`); headless Edge with a synthesised singer as the microphone (lines sung +5, +25, −45, 0, +10 cents read +4, +25, −44, +1, +10), 1280 px day and night, 360 px phone night (Work log 2026-10-19, round twenty) | Waiting for Rinat to sing with it |
| PH2-19 | Claude | Review | The next line readable ahead: in Practice the line after the one being sung has its words and notes as big (its strip, tint and figure stay small or absent); the view's height counts it at that size. The pitch readout's new place and form proposed in chat, not built | Headless Edge, a Keherwa song playing: 1280 px (7 and 12 lines shown) and a 360 px phone, night (Work log 2026-10-19, round nineteen) | Waiting for Rinat's use |
| PH2-18 | Claude | Review | The note pad's keys in the dock at the foot of the screen: Sa to Ni, komal and tivra, Hold, Silence, New line (Bar in free text) between octave buttons, above the info and tools; the pad's octave and colours shared; shown while the pad (with its tools) is out of view; the info names the box lit after a note | 1 new unit test (pad: `dockKeysHTML`); headless Edge at 1280 px (day, night) and a 360 px touch phone (day, night): notes, octave, hold and a new line from the dock on line 22 and line 6 of a 29-line song (Work log 2026-10-16, round eighteen) | Waiting for Rinat's use |
| PH2-17 | Claude | Review | The tools kept in view: a bar at the foot of the screen with Undo, Lower, Higher, Join and Split and the chosen beat, while the beat boxes or text are on screen and the tools beside the pad are not (scrolled away or folded); its buttons press the tools' own | Headless Edge at 1280 px (day, night) and a 360 px touch phone (both): shown and hidden as it should be, its Split, Higher and Undo on line 22 of a 29-line song (Work log 2026-10-16, round seventeen) | Waiting for Rinat's use |
| PH2-16 | Claude | Review | Beat box fixes: Join, Split, Higher and Lower on the chosen box's beat read afresh (after typing in it they acted at the end of the song), then on to the next box (focused with a mouse, lit on a phone; refused ones say why and go back to the box); New line focuses the new line with a mouse; each line's boxes centred in a block as wide as the longest line's | Headless Edge with real typing and clicks on a 29-line Dadra song and a Keherwa one, 1280 px and a 360 px touch phone; free text unchanged (Work log 2026-10-16, round sixteen) | Waiting for Rinat's use |
| PH2-15 | Claude | Reverted | (Reverted 2026-10-16, `084274c`: too crowded for Rinat.) Two lines to a row in the beat boxes: lines that both fit in half the width side by side in reading order (headings and longer lines whole; one left over in half a row), measured after each draw and when the width changes, the line being typed in keeping its pair; dragging by reading order with left/right drops; the row buttons 36 px | 2 new unit tests (boxes: `pairRuns`, `goesBefore`); headless Edge at 1280 (day, night), 1440, 1024 and 360 px: pairs, drags both ways, ↑ ↓, undo, the pad, tab and mode switches (Work log 2026-10-16, round fifteen) | None: a line to a row stays |
| PH2-14 | Claude | Reverted | (Reverted 2026-10-16, `c277a8c`: Rinat meant Edit notation, and Practice is best a line to a row.) Two short lines to a row in the Practice view: lines that fit in half the width paired within a section (one left over in half a row), each keeping its number box, score and highlight; the row being sung large; sliding a row at a time; a Lines setting to keep one line to a row (`plOne`) | 3 new unit tests (lines: `rowsOf`; store: `plOne`, its summary); headless Edge at 1280 and 1024 px (day, night) while playing, and 360 px (Work log 2026-10-16) | Done in the beat boxes instead (PH2-15) |
| PH2-13 | Claude | Review | The pad in colour (a faint colour per octave, komal and tivra stronger, the side buttons in the colour they lead to); Undo, Lower/Higher and Join/Split in sections beside the pad (under it when narrow, one row each on a phone); Bengali two octaves up shown as two dots and written `সা''`; Lower/Higher keeps one note's after-marks before the next note's before-marks | Unit tests (pad, midi); the prototype comparisons accept the new spelling and order when the notes come out the same or as intended; headless Edge at 1280 and 360 px, day and night (Work log 2026-10-15, round thirteen) | Waiting for Rinat's use |
| PH2-12 | Claude | Review | The note pad two octaves either side (lowest অতিমন্দ্র to highest অতিতার), each side button naming the octave it moves to; two dots for a note two octaves away (sheets, boxes, pad); an upper tivra Ma in Sa Re Ga shows its dot | 1 new unit test (pad.test.ts); the prototype comparison allows the second dot; headless Edge at 1280 and 360 px (Work log 2026-10-15, the pad's octaves) | Waiting for Rinat's use |
| PH2-11 | Claude | Review | One undo for the song's text (src/app/undo.ts): every change recorded where the text changes, typing in one box or one line within 4 s one step, buttons each a step; Undo and Ctrl+Z the same in beat boxes and free text; emptied when another song opens (it was not: Undo could write the previous song's text into the next) | 4 new unit tests (undo.test.ts); headless Edge (Work log 2026-10-15, round eleven) | Waiting for Rinat's use |
| PH2-10 | Claude | Review | Design, round ten: an Enter notes section (Write in, a hint, the note pad: Sa Re Ga Ma; Pa Dha Ni; komal and tivra; Hold, Silence, New line, Heading) between full-height octave buttons; Undo, octave, Join, Split in a row under it; the song's sound its own section again; "+ Add notes" undone | 3 new unit tests (pad.test.ts), the old row's prototype comparison dropped; headless Edge at 1280 and 360 px (Work log 2026-10-15, round ten) | Waiting for Rinat's use |
| PH2-09 | Claude | Review | Design, round nine: Edit notation's details, sound and file buttons in a folding Settings bar and its note buttons behind "+ Add notes" (undone in round ten); বাংলা / Sa Re Ga and the colours in one header menu; delete on each of the user's Music library rows, asked in the row; a break between rewaz items per routine, counted down | 2 new unit tests and 3 extended; headless Edge at 1280 and 360 px, night and day (Work log 2026-10-15, round nine) | Waiting for Rinat's use |
| PH2-08 | Claude | Review | Design, round eight: the last 10 % of each note left out of its score; the taal figure's shapes one under another (at least 40 px, 30 on a phone); the keys to press in a full-width section of their own, keys added on both sides, taller, light and dark keys in both schemes | 3 new or rewritten unit tests (one fails on the old scoring); headless Edge at 1280 and 360 px, night and day (Work log 2026-10-15, round eight) | Waiting for Rinat's use |
| PH2-07 | Claude | Review | Design, round seven: each line's number box wider, the button itself, tinted red to green by the line's score; the taal figure as wide as the box, its edges drawn on through each beat, the corner popping, sam pulsing; the run's average under the lines as it goes; the line over the lines removed (the box says Now, Round 2, Your turn, In 3, Paused, Done); lines shown (5, 7, 9, 12), the line being sung (1st to 5th) and the size of words in the Practice settings; taller keys | 1 new unit test, 4 rewritten, 3 prototype comparisons removed with the builders; headless Edge at 1280 and 360 px, night and day, with a fake singer (Work log 2026-10-15, round seven) | Waiting for Rinat to sing with it, and Open question 6 |
| PH2-06 | Claude | Review | Design, round six: the Practice view redone as the song line by line (about seven lines, the line being sung third and large, sliding on as each plays): the words big with the notes small above, a pitch strip under every line with a bar for each note and the voice drawn over it, the beat lit with a playhead, each line's score by its number; the taal as a figure beside the line being sung (a shape per vibhag, a corner per beat); a settings button over the lines; Print or save as PDF on each Music library row | 13 new unit tests and 1 rewritten; headless Edge at 1200, 1280 and 360 px, night and day, with a fake singer (Work log 2026-10-15) | Waiting for Rinat to sing with it |
| PH2-05 | Claude | Review | Design, round five: Rinat's 12 built-in exercises, unnumbered (the prototype's kept as the tests' fixture); Dismiss on each checker warning, kept with the song while its line's notes stay the same; Exercises first in the Music library, sections dragged by a handle or moved with the arrow keys; "+ Add songs and exercises" ticks several at once | 15 new unit tests and 8 rewritten; the browser pane on `npm run dev` at 1200 and 360 px, night and day (Work log 2026-10-14) | Waiting for Rinat's use and ears |

## Decisions no longer in force

Superseded by a later row (in `docs/DECISIONS.md`, or below), or done and only of
historical interest.

| Date | Decision | Authority / evidence | Consequence |
|---|---|---|---|
| 2026-10-10 | Skip the Work log entry and the commit when a prompt changes no code or project structure; new user decisions are still recorded. | Rinat, chat 2026-10-10 | Settles "write every prompt" versus "no noisy commits"; CLAUDE.md and AGENTS.md updated. |
| 2026-11-04 | **The voice line drawn thicker when louder,** thinner when softer: five widths (0.55, 0.78, 1, 1.5 and 2.1 times the usual), from the level, smoothed, against the median of the last 10 s of voice (edges at −6, −2, +2 and +6 dB, each step held for a decibel more, so it does not flicker); its dot with it. | Claude's proposal, in the plan Rinat approved 2026-11-04 | `widthStep`, `LevelRef`; `.vt.w0`–`.w4`. |
| 2026-11-05 | **The loudness gauge's middle fixed at −18 dB of full scale,** a usual level to record a voice at (where a desk's meter reads 0 VU), no longer the level the voice has been singing at; the rest of the gauge as picked on 2026-11-04: while the pitch check is on, at the end of the line being sung and in full screen's right panel, an upright scale, louder above its middle, 12 dB to each end (−30 to −6); within 3 dB green, "Just right"; 3–6 dB "A little loud" (light red) or "A little soft" (light blue); beyond, "Too loud" (red) or "Too soft" (blue); each zone held a decibel past its edge; a needle steadied over 0.35 s, faint where it was when no voice has been heard for 0.4 s; a red line, hatched above, where the voice's peaks reach full scale (its peaks over its level, the median of the last 10 s), shown within 12 dB above the middle; in full screen also "louder", "softer", "mic limit" and the zone in words. The voice line's thickness stays against the voice's own last 10 s. | Rinat, chat 2026-11-05 ("Taking last 10 seconds as the reference loudness makes it so that if I am being too loud for ten or more seconds, it becomes the norm. Is there a better way to calculate this? Is there a industry standard for loudness? maybe a fixed range of db? That would also help me understand if I am too far or too close to the mic"); the gauge itself Rinat's pick of 2026-11-04; −18 dB of full scale, not a LUFS target (for finished programmes, measured over minutes), is Claude's | Supersedes the 2026-11-04 row "The loudness gauge in place of loudness by note" (its middle the level of the last 10 s), moved to HISTORY.md. loudness.ts `GAUGE_MIDDLE`, `micLimit`; pitch.ts `showLoud`, `hear`; ENGINE.md → The loudness gauge. |
| 2026-11-04 | **The loudness gauge in place of loudness by note** (Rinat's pick, design 2 of eight, green where it was gold, the microphone's limit shown on it): while the pitch check is on, at the end of the line being sung and in full screen's right panel, an upright scale, louder above its middle; its middle the level the voice has been singing at (the median of the last 10 s), 12 dB to each end; within 3 dB green, "Just right"; 3–6 dB "A little loud" (light red) or "A little soft" (light blue); beyond, "Too loud" (red) or "Too soft" (blue); each zone held a decibel past its edge; a needle steadied over 0.35 s, faint where it was when no voice has been heard for 0.4 s; a red line, hatched above, where the voice's peaks reach full scale (its peaks over its level, the median of the last 10 s), shown within 12 dB above the middle. In full screen also "louder", "softer", "mic limit" and the zone in words. Nothing is set up: the middle follows the voice. Replaces the red end on a note's bar in the overload row above (the mic limit line instead). | Rinat, chat 2026-11-04 ("go with 2 but use green instead of gold. you can also show mic limit in number 2", of the eight designs on the Claude Design canvas "Loudness panel designs"); the reach, the zones' edges and words, blue for soft, the steadying and how the limit is measured are Claude's | Its two rows of the same day (loudness by note; the panel to be redesigned) moved to HISTORY.md. loudness.ts `gaugeY`, `loudZone`, `GaugeLevel`, `micLimit`; lines.ts `loudHTML`, `loud`; pitch.ts `showLoud`; ENGINE.md → The loudness gauge. |
| 2026-11-04 | **The loudness panel is to be redesigned,** from eight designs on a Claude Design canvas, Rinat's needle dial among them (its middle the level Rinat has been singing at); round fifty-one's panel stays until Rinat picks. The voice line's widths stay as built for now. | Rinat, chat 2026-11-04 ("don't like the loudness panel one bit …"; "The thickness of the voice line also feel less intuitive but maybe i need to get used to it so leave it for now") | PH2-53. |
| 2026-11-04 | **Loudness by note in place of the pitch gauge:** the gauge is taken out, at the end of the line and from full screen's right panel. In its place, while the pitch check is on, a row for each note of the line being sung, high to low, its bar as long as the voice was loud on that note against the line's own level (each note's median level; the line's, the mean of its notes, each once), filling as it is sung, the note sounding highlighted; in full screen, under the rows, the line's rise for each octave up in words (within 4 dB "Even", else "Louder going up" or "Softer going up") and as a number ("+8 dB an octave"), and the line before's or, when one line loops, the round before's. Nothing is set up: each line is measured against itself, so the singer may move about between lines, not within one. | Rinat, chat 2026-11-04 ("Yes, build it", to Claude's proposal after "The pitch guage on the right doesn't really help me in any meaningful way. It moves too quickly for me to take that as feedback", "I automatically take it as higher pitches comes with louder volume" and "does it mean i have a setup overhead … i may have to accept not to do that and that's fine"); the measures, thresholds and words are Claude's | Open question 6 answered and removed; the gauge's two decision rows moved to HISTORY.md; ENGINE.md → Loudness by note. |
| 2026-11-04 | **A warning when the microphone overloads:** "Too loud for the microphone: turn its input gain down a little." under the lines (and in full screen's loudness panel) for 3 s after a block of samples was cut off at the top, and a red end on the bar of the note sung then. Cut off: a sample at 0.99 of full scale or more, or, from a quarter of full scale, six or more in a row at the block's loudest (a volume after the cut). | Claude's proposal, in the plan Rinat approved 2026-11-04; Rinat's takes of 25–27 Oct reached full scale in 0.5–4 % of the voice's windows | `blockClipped` in loudness.ts, on each block in mic.ts. Checked in headless Edge only with blocks scaled in the page (its fake microphone limits). |
| 2026-11-01 | **Full screen's gauge has its own panel,** as tall as the lines: the note sung above, the note expected named beside its middle, ♯ above and ♭ below, the cents under it; faint while the pitch check is off. | Rinat, chat 2026-11-01 (the sketch's "Pitch guage height 75% Width 10%"); the note expected and the signs, Claude's | lines.ts `gaugeBox`, `gaugeHTML`; pitch.ts `showGauge`. |
| 2026-10-19 | **The pitch gauge:** how close the voice is shows as a vertical gauge at the end of the line being sung, in place of the text under the lines ("In tune", "12 cents sharp", "You: সা"). While the pitch check is on every line has the gauge's column (60 px, 22 px on a phone), so beats stay one under another; on a phone a beat may be 30 px wide so eight still go across. The gauge: the note sung on top, coloured by how close; a scale with the note expected across its middle, green within 15 cents, amber within 35, red to 50, the marker held at the end beyond; the marker slides up when sharp and down when flat, as on the strip; the cents under it (not on a phone). The text under the lines keeps the status, the average and the hints. | Rinat, chat 2026-10-19 ("This is not a very good visual representation … maybe showing the cents vertically. tell me where can it go"; to Claude's proposal and mock-up: "Yes, build the vertical pitch gauge at the end of the line being sung, as in the mock-up"); the place, the bands and the phone form are Claude's | src/app/lines.ts (`gaugeHTML`, `gaugeOn`, `gauge`), pitch.ts (`showGauge`). docs/ENGINE.md → The gauge. |
| 2026-10-28 | **The sliders' knobs 30 px,** brass on a groove, each slider 32 px across (the browser's own knob was about 16 px). | Rinat, chat 2026-10-28 ("make the slider handles a lot bigger so they are easy to click on") | The deck's four sliders; drawn by hand for Chromium, Safari and Firefox. |
| 2026-10-09 | Handover pack merged into the framework: kickoff → this file, `docs/ROADMAP.md`, `docs/PARITY.md`; specs → `docs/`; prototype and suites → `reference/`; `handover/` deleted. | Rinat, chat 2026-10-09 | The original pack stays in git history at `e0ea8d8`. This file is the hot path; `docs/` is cold. |
| 2026-10-09 | Stack and architecture baseline: TypeScript, React, Vite, Vitest, Playwright, Node 24 LTS; one package with a DOM-free core. | Kickoff §5 defaults; `docs/adr/ADR-001-stack.md` | Node 24 needed on every dev machine; core tests run in plain Node. |
| 2026-10-09 | Decision records: every decision gets a row here; one with a real architectural trade-off also gets a short ADR in `docs/adr/`, linked from its row. | Claude, reconciling kickoff §2 with this log; confirmed by Rinat 2026-10-10 | One index of decisions, with depth where it is needed. |
| 2026-10-09 | `CHANGELOG.md` holds the user-facing notes; the Work log stays agent-facing. | Kickoff §8 | Superseded 2026-10-10 (no changelog). |
| 2026-10-09 | Licence GPL-3.0. | Rinat, when creating the repo (initial commit `4dfc1e2`) | Superseded 2026-10-10 (no licence for now). |
| 2026-10-10 | Clean project folder: removed `bootstrap.bat`, `CHANGELOG.md`, `.env.example` (no keys used), the empty `.agents/`, `reference/tests/README.md` (folded into `reference/README.md`), unused `.editorconfig` and `.gitignore` sections. | Rinat, chat 2026-10-10 ("remove anything unnecessary or obsolete") | All recoverable from git history. |
| 2026-10-10 | Roadmap trimmed: v1 is Phase 0 (port) and Phase 1 (publish); pitch feedback, recorded instruments, ornaments, riyaz routine and log, error reporting, accounts and native apps are parked ideas needing Rinat's go-ahead. | Claude, following Rinat's direction; `docs/ROADMAP.md`. Rinat can veto | Nothing lost: the kickoff's notes on parked ideas are kept. Partly superseded the same day (Phase 2 row below). |
| 2026-10-10 | Planned, not parked: pitch feedback from the microphone, then a daily rewaz routine with a practice log (Phase 2, in that order). Each song remembering its own rhythm, speed and drone settings stays in Phase 1. Recorded instruments, ornaments, error reporting, accounts and native apps stay parked. | Rinat, chat 2026-10-10 | `docs/ROADMAP.md` Phase 2 restored with the kickoff's design notes; the microphone privacy invariant is back. |
| 2026-10-10 | Continue the TypeScript port rather than grow the single HTML file. | Rinat, chat 2026-10-10 ("yes") | PH0-03 and PH0-04 go ahead. |
| 2026-10-10 | Publish the prototype on GitHub Pages now, as an interim, until the new app has a screen. | Rinat, chat 2026-10-10 ("yes") | A CI deploy job publishes `reference/gaaner-sathi.html` as the site after the tests pass; it needs Pages switched on once. |
| 2026-10-10 | The new app keeps the prototype's screen with one layout change, for Rinat to keep or undo: the Sound settings (Melody, Rhythm, Practice) fold away behind a bar that says what is on. They start folded on narrow screens and open on wide ones, then stay as the user leaves them. | Claude's proposal. Rinat (chat 2026-10-10) is unsure that an extra step is simpler: "only do the UI change that you want and let me decide after looking at it". Measured at 360 × 780: the prototype's settings fill 602 px before the song (sheet at 1,675 px); folded, the sheet starts at 1,131 px | Open question 5. Undoing it means removing the bar: the `.sound` wrapper in `index.html`, its CSS block and two functions in `app.ts`. |
| 2026-10-10 | The new app is published at `/Gaaner-Sathi/new/` beside the prototype until Rinat has looked at it; then it takes over the main address. | Claude, so Rinat can try it on a phone before deciding (Rinat asked to look first) | The deploy job builds the app and copies it to `_site/new/`. |
| 2026-10-22 | **A taal picked at the top lasts until another song opens.** The top section's taal picker shows the song's own taal first ("Song's own"); another taal picked there plays the whole song in it, over the song's and its sections' taals, until another song opens. The song's taal is still set in Edit notation, its sections' in their headings; the beat boxes and the checker keep to them. The song's first beat stays the same number of beats before sam. | Rinat, chat 2026-10-22 ("I found myself playing with it by choosing different ones so it is good to have it there always … the top section will override it if something else is selected"; to Claude's question, "Until another song opens"); keeping the beats before sam and leaving the editor on the song's taals are Claude's | src/core/notation/taalmap.ts, src/app/app.ts. |
| 2026-11-09 | **Small tags say what each control changes:** "this song" in brass (on a built-in exercise "all exercises", its tempo "for now"), "all songs", "for now", each with a longer title. So they read, the Guide panel is regrouped (Sa, reeds and the drone picker under "this song", then the drone's level, the count-in and looping), Octave must match has a row of its own and the Rhythm panel an "Instrument" label. | Rinat, chat 2026-11-09 ("there is no way for the user to know which ones are global and which ones aren't - would be good if there was a way to indicate this"); the tags, their words and the regrouping are Claude's | `scopeWords` in view.ts. |
| 2026-11-10 | **Edit notation's Settings holds every setting of how a song plays:** the Sa, tempo, reeds, drone, instrument, rhythm speed, side instruments and fills join the taal there, and "Use my usual sound" moves there. What is set there replaces a change of that setting made at the top. On a built-in exercise, whose edits are not kept, the Sa and sound set there become your usual ones, as the top section's used to. | Needed by Rinat's request of 2026-11-10 (only the taal was there); which controls, their order and the exercise rule are Claude's | index.html `#edSet`; app.ts `wireSound`, `renderSongSettings`, `setSa`; `#exNote`. |
| 2026-11-09 | **A Sa on each rewaz routine:** "Sa for every item" in its settings ("Each song's own" until a key is picked), said beside its name. While the routine runs every item is played in it, the Sa at the top shows it and is held, and the song's own comes back when the routine ends or is stopped; no song is changed; a take sung in it keeps it. | Rinat, chat 2026-11-09 ("I have designed a rewaz which I wanted to sing in a different scale, so I chose C on the top panel, but the later songs played in c#"; "ok, go ahead with both changes"); its place in the routine's settings, the octave starting at the open song's and the label "Sa · this rewaz's" are Claude's | `sa` on routines and takes (DATA.md). |
| 2026-11-10 | **The top of the page is for now; a song's own settings are in Edit notation.** The Sa, tempo, taal, reeds, drone, instrument, side instruments, rhythm speed and fills changed at the top change what plays and are saved nowhere. Each song keeps its own changes until the page is refreshed or Revert is pressed: another song opens with its own settings, and coming back the changes are still there. A sentence at the foot of the top panel points to Edit notation, with a link. | Rinat, chat 2026-11-10 ("all settings in the header panel could be the "For now" type - so whatever i change in here doesn't effect any song specific settings. So if I change the taal in header panel, that will affect what is playing now until the page is refreshed"; "to change the song sepcific settings, please go to Edit Notation page"; on another song, "Each song keeps its own (Recommended)"); the overlay in memory and the link are Claude's | Supersedes the 2026-10-22 row "A taal picked at the top lasts until another song opens", moved to HISTORY.md. Narrows the 2026-10-22 row on the sound being set in the top section. `core/song/fornow.ts`; app.ts `forNow`, `nowOf`, `setNow`. DATA.md → Each song's own sound. |
| 2026-11-10 | **Revert to this song's settings,** at the foot of the top panel: greyed until something has been changed; it puts back the Sa, tempo, taal and sound, leaves the levels, the mutes and the Lines to practise alone, and stops a song playing in a changed Sa (the song is built in its Sa). | Rinat, chat 2026-11-10 ("There will be a revert to default settings for this song button in the header as well"); greying it, what it leaves and the stop are Claude's | app.ts `renderRevert`, `revertNow`. |
| 2026-11-10 | **A rewaz plays each song's own settings,** not what was changed at the top. A change made during an item lasts for that item alone, and the changes made at the top come back after. A tempo changed at the top plays every beat, over a section's own tempo (a section's own tempo is changed in its heading or beat boxes). A take plays back as it was taken. | Claude, building the 2026-11-10 request; told to Rinat | app.ts `itemOverride.now`, `asTaken`. Take `sa`, `flat`. |
| 2026-11-10 | **A song keeps its rhythm speed and no other sound:** set in Edit notation's Settings, beside its Sa and tempo; at the top it is for now and Revert puts it back. A song without one plays at the device's `speed`. On a built-in exercise a speed set there is not kept, so it cannot change any other song. | Rinat, chat 2026-11-10 ("Leave the rythm speed as song specific though as I found it varies between songs"); the exercise rule is Claude's | core/song/sound.ts `SongSound`, `cleanSound`; app.ts `setSpeed`; `#exNote`. |

## Files removed

- 2026-10-11, making the docs lean (Rinat): `SECURITY.md` (generic framework rules, now in
  `CONTEXT.md` → Working rules → Secrets, privacy and safety); `docs/PARITY.md` (the Phase 0
  checklist: 69 of 71 prototype features Done, 2 Ported but needing a phone, wake lock and
  Bluetooth latency, now in `CONTEXT.md` → Current state); `docs/adr/ADR-001-stack.md`,
  `ADR-002-storage.md`, `ADR-003-pitch-feedback.md`, `ADR-004-takes.md`,
  `ADR-005-midi.md` (folded into `CONTEXT.md` → Conventions and the NOTATION, ENGINE and
  DATA docs). Last in commit `8170085`.
- 2026-10-10: `bootstrap.bat`, `CHANGELOG.md`, `LICENSE` (GPL-3.0), `.env.example`, the
  empty `.agents/`, `reference/tests/README.md` (Decisions above).
- 2026-10-09: `handover/`, merged into the framework (the original pack is at `e0ea8d8`).

## Current state, as it stood until 2026-11-15

Two items of `CONTEXT.md` → Current state, moved here word for word when that section was cut
to a few lines: the milestone round by round (`docs/ROADMAP.md` → Phase 2 lists the rounds
too), and the review of the takes of 25–27 October.

- **Milestone:** Phase 2, the design (ROADMAP.md → Phase 2), begun 2026-10-11 with Rinat's
  comments on the screen as it is; rounds one (PH2-01: the beat boxes, a fade before silence),
  two (PH2-02: Pause and Stop, the Lines to practise left alone, the microphone only while
  playing, the rows redesigned), three (PH2-03: a song's sound in Edit notation, Practice
  settings, the Music library), four (PH2-04: your own exercises, Practice settings in
  the Practice view, Rewaz routines as folding rows), five (PH2-05: Rinat's 12 exercises,
  dismissing warnings, sections dragged, many songs added to a routine at once), six (PH2-06:
  the Practice view redone as the song line by line with a pitch strip, the taal as a figure,
  Print in the Music library), seven (PH2-07: the lines' number boxes tinted by score, the
  figure drawn round, the run's average, the lines' settings in Practice settings), eight
  (PH2-08: the last 10 % of each note unscored, the figure's shapes stacked, the keys in a
  full-width section), nine (PH2-09: Edit notation's Settings, one header menu for notes and
  colours, delete in the Music library, a break between rewaz items), ten (PH2-10: an Enter
  notes section with a note pad between octave buttons, the song's sound its own section
  again), eleven (PH2-11: one undo for the song's text), twelve (PH2-12: the pad two
  octaves either side) and thirteen (PH2-13: the pad in colour, its tools beside it) are
  built and live; fourteen (PH2-14: two short lines to a Practice row) was reverted the same
  day, as Rinat wanted it in Edit notation, and fifteen (PH2-15: two lines to a row in the
  beat boxes) was reverted the same day too, as too crowded: both views keep a line to a
  row. Sixteen (PH2-16: Join, Split and the octave on the box chosen, on to the next box,
  New line's keyboard, the beat boxes centred), seventeen (PH2-17: the tools kept in view
  at the foot of the screen), eighteen (PH2-18: the note pad's keys in that dock),
  nineteen (PH2-19: the next Practice line's words as big as the line being sung's),
  twenty (PH2-20: a vertical pitch gauge at the end of the line being sung), twenty-one
  (PH2-21: a line opened to look back at a run, each beat's cents), twenty-two (PH2-22:
  the device's delay measured with clicks), twenty-three (PH2-23: everything judged when it
  was sung, nothing fitted; one pitch grid per song) and twenty-four (PH2-24: silence and
  slides left out, unsung notes left out again, no glitch spikes, the scoring note, the pitch
  data download), twenty-five (PH2-25: a Report and a file For AI for each session, each
  session's detail kept, songs' lengths), twenty-six (PH2-26: Progress redone, its
  sections folding and moving as the library's), twenty-seven (PH2-27: pitch song by song
  and note by note, all the practice data in one file, Start afresh), twenty-eight (PH2-28:
  the notes on a harmonium's keys, a report and an AI file per song, titles of their own, a
  20-second wait before deleting), twenty-nine (PH2-29: one session deleted from History),
  thirty (PH2-30: no jumps in the voice line; a day's sessions in one file for AI) and
  thirty-one (PH2-31: a day's Report, For AI and bin on its row; files named by when, title and
  kind), thirty-two (PH2-32: Sa's octave named as a keyboard names it, C♯3) and thirty-three
  (PH2-33: the voice line's last jumps, the detector's harmonics and each song's first octave;
  a round hardly sung left out), thirty-four (PH2-34: the top section in four panels, from
  Rinat's sketch; a taal picked to play a song in; Back up everything and restore it) and
  thirty-five (PH2-35: three panels; the lines to practise from one line to another; the font
  size in the header's menu; a shorter note pad), thirty-six (PH2-36: Import in the library
  only; the practice settings one line under the title; the keyboard's line and strip),
  thirty-seven (PH2-37: every song's takes on the Voice page), thirty-eight (PH2-38: the
  practice settings at the foot of the lines; the beat boxes on one row at every font size) and
  thirty-nine (PH2-39: a break between rounds, looping and in a rewaz; My takes as a table,
  ticked and deleted together; the routine picker's buttons at its top) and forty (PH2-40: the
  break between rounds only in a rewaz, counted down in its bar; the lines to practise as a rewaz
  item's; the song list folding by My songs and Exercises) and forty-one (PH2-41: a day's
  sessions read whole, the stores opened once; a detail not kept said) and forty-two (PH2-42: the
  octave below counted with the guide's bass reed; takes from 15 % of the lines; 30 px slider
  knobs) and forty-three (PH2-43: a pitch grid for each line; Note by note with Sa on its key; a
  break between rounds for each rewaz item; fader caps) and forty-four (PH2-44: the rewaz drawn
  right on a refresh; its items dragged and ticked, their fields in columns; the Music library a
  table, the ticked added to a rewaz, starred, exported or deleted together) and forty-five
  (PH2-45: the time left beside the title and in the rewaz bar; My progress under My takes; the
  Music library's tab first; the notes in full ink) and forty-six (PH2-46: full screen while
  practising, the lines as Practice shows them with a tall strip, the deck's controls at the foot,
  kept through a rewaz with its breaks shown large) and forty-seven (PH2-47: full screen as
  Rinat's five panels, a score panel with the average in a ring, each line's score, a word, a
  burst and a streak, and the gauge in its own tall panel) and forty-eight (PH2-48: more room
  between the panels, a wider gauge, the score centred, and a glow behind the panels that
  flashes with each beat in the colour of the note) and forty-nine (PH2-49: full screen drawn
  larger on a big screen, so on a 4K TV its panels keep the shares they have on a laptop) and
  fifty (PH2-50: the glow's fade a little longer, and the score panel's list of lines scrolling
  to every line of the run) and fifty-one (PH2-51: loudness by note in place of the pitch gauge,
  the voice line thicker when louder, a warning when the microphone overloads) and fifty-two
  (PH2-52: that warning only when the singing is cut off again and again, naming the Gain knob
  on the interface, not the computer's input level) and fifty-three (PH2-53: Rinat's pick of
  eight designs, an upright loudness gauge in place of loudness by note, green in its middle,
  the microphone's limit marked on it) and fifty-four (PH2-54: the screen kept on through a
  rewaz and whatever plays, "round 1 of 1", Sa greyed while a song plays, the microphone heard
  named under the lines and another picked) and fifty-five (PH2-55: the loudness gauge against
  −18 dB of full scale, its panel tinted red when too loud and blue when too soft, each
  reading's loudness in the files for AI) and fifty-six (PH2-56: the loudness gauge on the
  voice's loudest moments, as the ring round the Gain knob reads, against −12 dB of full scale,
  its top the mic limit, a thin border round its scale, the voice line one width again) and
  fifty-seven (PH2-57: a Sa on each rewaz routine, the rhythm's and the drone's levels and the
  rhythm's mute the same for every song, small tags saying what each control changes, routines
  dragged into order, the time left with its total) and fifty-eight (PH2-58: everything at the top
  of the page for now, a song's own settings in Edit notation, Revert to this song's settings, one
  list of Sa from C2 to B5, the virtual keyboard folding, no tags, no speed-up setting) and fifty-nine
  (PH2-59: the reeds, drone, instrument, side instruments and fills the same for every song and
  remembered, a song keeping only its rhythm speed; White and Black back in the Sa list; Reeds beside
  the Sa, Octave must match beside Loop) and sixty (PH2-60: the Sa, tempo, taal and rhythm speed at
  the top for every song until a refresh, each list's first choice the song's own and Default under
  the tempo, no Revert; no Sa on a rewaz routine; the Sa changed in the break between rewaz items;
  how long each rewaz item takes; Edit for the songs ticked in the Music library; the Sa, taal and
  tempo in full screen's bar) and sixty-one (PH2-61: Expand all, every line of the Practice view
  opened at once) are
  built and live. On 2026-11-13 the app was renamed **Torongini (তরঙ্গিণী)** (PH2-62); its header
  shows the logo Rinat chose (তরঙ্গিণী with a river through it) and the tagline প্রতিদিনের
  রেওয়াজের সাথী; its icon, in the browser tab and on a phone's home screen, is a gold ত on
  rosewood.
  Phase 1, features, was closed by Rinat ("That's it for features",
  2026-10-11): everything asked for is built and live (PH1-01 to PH1-11, all in Review).
- **Review of 25–27 Oct (Claude, 2026-10-28, in chat):** the three day files and 52 takes in
  `feedback/` read (levels of all 52 measured); four takes re-run through the app's detector
  (bundled with rolldown) matched their sessions' readings (99.3–99.7 % within 30 cents), so
  the Data.json carries the pitch and the takes add levels only. Found, for Rinat: (1) **27
  Oct's file had the detail of 1 of 29 sessions:** the detail was kept; the file, made first
  after the page opened, read its sessions before the store had opened (fixed in round
  forty-one, PH2-41); (2) ~~the four built-in exercises played in C4 that day~~: the file's mistake, not the
  playing (without a session's detail a built-in exercise was given the Sa it is stored in; with
  every detail, C♯4; fixed in round forty-two); (3) the Scarlett's gain
  still too high (every full take reaches 0 dBFS; লম্বা স্বর 81 of 248 s with a clipped sample).

## Work log, older entries

### 2026-12-25 GMT — Claude (Opus 5.6) — PUB-06 what a pasted link shows

- **Goal:** Rinat: "yes, build the preview"; and whether GitHub has something like WordPress's
  plugins, above all "some analytics in the back end" (answered in chat; Open question 7).
- **Changed:** `feat(share)`: index.html's title, description and sharing tags; the picture
  `public/share.jpg` (1200 × 630, 91 KB: the logo and tagline on the diary's sheet, over
  rosewood and the Play button), drawn by `dev/share.html`; `robots.txt`; `sitemap.xml`.
- **Tests / verification:** `npm run typecheck` clean; `npm test` 648 passed (59 files; new:
  `tests/unit/share.test.ts`); build and `npm run test:app` no error; `run-all.sh` green.
- **Decisions made:** one row.
- **Risks:** not yet seen in WhatsApp or Facebook themselves. The English lines are Claude's.
- **After:** Rinat opened a GoatCounter account (PUB-12).

### 2026-12-25 GMT — Claude (Opus 5.6) — PUB-05 the app at torongini.com

- **Goal:** Rinat: "publish this into a proper domain and hosting", with "a convenient ci/cd
  pipeline"; the data in Rinat's Chrome backed up, and restored at the new address.
- **Changed:** `feat(storage)`: keys, databases and file ids named `torongini`, old files still
  read. GitHub: torongini.com verified, set as the site's domain, HTTPS enforced. Porkbun: root
  (ALIAS) and `www` (CNAME) to `rinatmalik.github.io`; email forwarding untouched. Docs.
- **Tests / verification:** `npm run typecheck` clean; `npm test` 645 passed (58 files); build,
  `npm run test:app` no error; `run-all.sh` 31/11/10/12/5, 12 valid. Rinat's backup (28 songs,
  3 routines, 435 log entries, 434 sessions) restored at https://torongini.com in a throwaway
  headless profile: every song's text identical, all counts and settings the same, no request
  to another address. http, `www` and the old address all end at https://torongini.com.
- **Decisions made:** two rows (GitHub Pages stays the host; the address and storage names).
- **Risks:** the microphone was not tried at the new address (Chrome will ask to allow it again).
- **After:** Rinat restored the backup in Chrome: "all seems to be there, checked briefly". Next:
  Rinat's pick (Next single action).

### 2026-12-07 GMT — Claude (Opus 5.5) — the repository's new name; the folder move checked

- **Goal:** Rinat renamed the repository: "check everything again … past chats, all references
  are intact, no broken link". **Found:** it is `RinatMalik/Torongini`, the app at `/Torongini/`;
  `/Gaaner-Sathi/` answers 404. All 80 of Claude's chats in the nine moved folders open on a
  folder that exists, transcript found (17 here). Old paths left, other projects only: two
  saved environments, an ELVTR folder grant, four Promethean task cards (and the filesystem
  extension's folder, which is off and whose folder is gone).
- **Changed:** `origin` set to the new name (fetch works). Docs: README, ROADMAP, CONTEXT,
  DECISIONS (two rows), a comment in `vite.config.ts`.
- **Tests / verification:** `npm run typecheck` clean; `npm test` 643 passed (58 files); build;
  `npm run test:app` no error; `run-all.sh` 31/11/10/12/5 passed, 12 valid. The live app in the
  browser pane: no console error, no failed request, both typefaces. 119 paths named in the
  docs: the missing ones are retired or future files. CI's deploy failed once (`47693506368`).
- **Decided:** the old address stays broken (Rinat: never shared); songs are safe (same origin).
- **After:** Rinat ran the fix: the ELVTR grant and Promethean cards now right; the app wrote back
  the two saved environments (change them in the app). Script and backups deleted. Nothing next.

### 2026-12-06 GMT — Claude (Opus 5.5) — the folder's new name: Claude's chats pointed at it

- **Goal:** Rinat moved and renamed this folder, and renamed its `~/.claude/projects` folder to
  match: "rename/re-connect everything so its like i never changed the project folder name".
- **Found:** the chats' transcripts and `memory/` were already under the new key. What broke is
  the Claude app's own record of each chat (`%LOCALAPPDATA%\Claude-Data\…\claude-code-sessions`),
  still naming the old folder, so 14 chats failed to open ("cwd_not_found"); also the sidebar's
  order, trusted folders and preview server in `claude_desktop_config.json`, and a Cowork grant.
- **Changed:** in the repository, these docs only. Outside it, at Rinat's "Yes, add them",
  `~/.claude/fix-folder-move/fix-moved-projects.mjs` re-points this project and the six others
  moved that day (73 chats), run with the app quit; backups, and the old chat store, go beside it.
- **Tests / verification:** `--dry-run` on the real files: 73 chats moved, 3 tidied, 78 files.
  A full run on copies: a key-by-key comparison shows only the intended fields changed, every
  file otherwise byte for byte, no old path left; a second run changes nothing.
- **Risks:** not yet run on the real files. Past turns still name the old paths (each moved chat
  gets a one-time note). "Neuron Galaxy 3D visualization (fork)" has no history anywhere.
- **Next handoff:** Rinat quits Claude, runs the script, starts Claude again.

### 2026-11-17 GMT — Claude (Opus 5.5) — PUB-02 the film's second cut

- **Goal:** Rinat: "very boring. The example I shared is fast and punchy … doesn't highlight some
  of the coolest features of the app. Use a more interesting instrument set, better music and redo".
- **Changed:** `feat(film)`: a new song and arrangement at 128, double speed (`score.ts`,
  `sound.ts`); shots of one to four matras on the beat, the deck changed on the sam, the taals
  drawn, a made-up singer in the app's microphone path, full screen, a wall of views (`film.ts`,
  `film.css`, `index.html`). `docs`: ROADMAP (the film, PUB-02, PUB-02b), DECISIONS (three rows).
- **Tests / verification:** `npm run typecheck` clean; `npm test` 643 passed (58 files). `node
  dev/film/capture.mjs --fps 60`: 42.55 s, 1920 × 1080, 18 MB; first beat lit 7.8 s and sounding
  7.8 s, line 5 22.8 both, line 8 34.05 both; the pitch check "98 Superb!", average 87; sound
  −13.9 LUFS, true peak −1.3 dB. Stills of every shot read at full size; the film as 64 frames.
- **Risks:** nobody has heard it (tune, arrangement and levels unheard); the song's new words are
  Claude's; the singer and the Progress view's three weeks are made up (ROADMAP → The film).
- **Next handoff:** Rinat watches and listens; then PUB-02b.

### 2026-11-16 GMT — Claude (Fable 5.2) — PUB-01 the film; Phase 2 closed, Phase 3 (going public) opened

- **Goal:** Rinat: "close the current phase (design, was it?) and start a new phase of publishing,
  marketing , PR, distribution"; of Anthropic's Claude Design film, "I would like the same thing
  done for torongini. Can you make that in one go?"; tasks in the roadmap, a session each.
- **Changed:** `feat(film)`: `dev/film/` (the song and clock, the soundtrack, the stage, the
  render), `npm run film`. `docs`: ROADMAP (Phase 3: who it is for, the film and its brief,
  PUB-01 to PUB-11; the native app is Phase 4), DECISIONS (three rows), README, HISTORY.
- **Tests / verification:** `npm run typecheck` clean; `npm test` 643 passed (58 files).
  `npm run film`: 53.33 s, 1920 × 1080 at 60 frames a second, 21 MB; the first beat lit at
  13.167 s and sounding at 13.157 s, the second round's at 30.300 s both; sound −14.3 LUFS,
  true peak −1.2 dB. Stills of every shot read at full size, and a frame a second of the whole.
- **Risks:** nobody has heard it (the tune is Claude's; the tanpura's level is a guess); the
  moves between shots were judged from stills; the bols' spelling and "রে ওয়া জের" are Claude's;
  the last card names torongini.com before the app is there; Anthropic's film was seen as 41
  stills, unheard.
- **Next handoff:** Rinat watches and listens; then PUB-02 (ROADMAP.md → Phase 3 → The tasks).

### 2026-11-16 GMT — Claude (Opus 5.5) — FIX-03 the rest of the review; WAITING.md and the 45 KB rule gone

- **Goal:** Rinat: WAITING.md "pointless", everything "tried and fine"; the 45 KB rule "rigid
  and frankly quite dumb … remove it"; the review's findings 6–8 and the rest "see if you can do
  them all now. if not then just add them to roadmap".
- **Changed:** commits by idea (`git log`): restore checks its writes; local dates, `pagehide`,
  prefs merged per key, the database reopened; one file of takes (`zip.ts`, `takefile.ts`);
  fonts in `src/app/fonts/`; the tagline's `--brass-text`; `tests/app/load.mjs` in CI; docs.
- **Tests / verification:** `npm run typecheck` clean; `npm test` 643 passed (58 files); `npm run
  build`; `npm run test:app` passed (15 requests, all to the app, 10 typeface files), and failed
  as it should on a planted throw and request; `npm run test:reference` all green. Dev server,
  360 px, both themes: no request off the page's address; tagline #8a6514 by day, #d3a843 by
  night; two takes downloaded (Voice page, then All my takes), deleted, imported back sample for
  sample; a backup under `torongini-backup` restored "Restored 1 song; the rest were here
  already." The test data removed again.
- **Decisions made:** eight rows. **Next handoff:** none waiting; Rinat asks for the next change.

### 2026-11-16 GMT — Claude (Fable 5.2, finished by Opus 5.5) — DOC-01 this file made short; the reading and handover rules; the roadmap

- **Goal:** Rinat (2026-11-15): the unused parts of this file in other files, the last three
  work log entries kept; read once per fresh session, a recorded handover on a change, a direct
  answer to a by-the-way question; less overhead; the roadmap's song as a link out, six ideas in.
- **Changed:** one docs commit. This file from 275 KB to 40 KB, moved word for word: decisions
  to `docs/DECISIONS.md`, what waits for Rinat to `docs/WAITING.md` (both new), the 75 Active
  work rows and the milestone round by round to HISTORY.md. CLAUDE.md, AGENTS.md, README and the
  pointers in ROADMAP, DATA, NOTATION and `tests/differential/prototype.ts` brought into line.
- **Tests / verification:** a script compared each line of the old file with the new files:
  every line is there word for word except the 40 rewritten on purpose (the old rules, the
  tables' notes, the next action cut into a bullet a round, no word lost). `npm run typecheck`
  clean; `npm test` 620 passed (56 files).
- **Risks:** four rules are Claude's own, for Rinat to strike out: the 45 KB budget, this
  15-line limit, no Active work row for work done in one prompt, no commit only for green CI.
- **Next handoff:** Rinat reads How to use this file and says if a rule is wrong.

### 2026-11-15 GMT — Claude (Fable 5.2) — FIX-02 the review's findings 4 and 5: a held-up page, the browser asked to keep the data, the last backup said

- **Goal:** Rinat: "Fix 4 and 5" (the review's: a burst of notes after a freeze; nothing asks the
  browser to keep the data, "ask once on first save, and show 'last backed up N days ago'").
  Also asked: "is the backup a third of the size smaller because it is recording less data or
  being compressed? How would it affect restore in different machines and different
  environments?" (answered in chat: the same numbers, written compactly by the app's own code
  rather than by a general compressor, so every browser that runs the app reads them; a copy of
  the app from before 2026-11-15 would restore such a backup's sessions without their readings).
- **Inspected:** `Transport.tick` (its loop schedules every beat up to 160 ms ahead of now,
  however far behind it starts; measured in the review, a 30 s hold scheduled 60 beats, 59 in
  the past); `navigator.storage`, used nowhere; the Music library's top rows.
- **Changed:** `8f0bc9a` fix(play): `transport.ts` (`LATE` 30 ms, `RESUME` 50 ms: a tick more
  overdue than that starts again from now), `tests/unit/freeze.test.ts` (3 tests), ENGINE.md →
  One clock. `af93f74` feat(storage): `src/app/keep.ts` (`askToKeep`), `backupNote` in
  `backup.ts`, `lastBackup` and `keepAsked` in the settings and in `DEVICE_PREFS`, `#bkWhen` in
  `index.html` with its style, `app.ts` (`keepData` after a song is saved or a session logged;
  `showBackupNote`; Everything saved sets `lastBackup`), `tests/unit/keep.test.ts` (9 tests),
  DATA.md → Storage and Backups. This commit: this file and HISTORY.md (the older work log
  entry moved).
- **Tests / verification:** `npm run typecheck` clean; `npm test` 620 passed (56 files);
  `npm run build` built (JS 419.71 kB, 145.49 kB gzipped); `npm run test:reference` parser 31,
  checker 11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Dev server in the browser
  pane. An exercise playing and the page held for 3 s by a busy loop: of the 37 sounds scheduled
  after it none was in the past (the first four 50 ms ahead), and the time left went on from
  where it was. The note at 360 px: on the count's row, at its right, no sideways scroll; "Not
  backed up yet: save a copy with Back up or export" in the warning colour, 5.74:1 by day and
  11.03:1 by night (`--warn` alone measured 4.44:1 by day, so it is mixed a fifth with the ink);
  Everything saved: "Backed up today", in the row's own grey. With the browser's storage manager
  stood in for: on the first save of a visit `persisted()` once and `persist()` once, `keepAsked`
  set, the tip "This browser has agreed…"; a second save asked nothing. No error in the console.
  What was added to the dev copy's storage was removed again.
- **Decisions made:** two rows (a held-up page; the browser asked and the last backup said).
- **Risks or disagreements:** what Rinat's own browser answers when asked is not known (the
  pane's said no, as a little-used address gets); Firefox's own question was not seen; Safari's
  clearing of a site not visited for seven days is not changed by any of this. The note counts
  only Everything as a backup, not All my songs. A hold-up moves the song later, so a take
  recorded across one parts from its guide there on playback. Not heard: how the restart 50 ms
  after a hold-up sounds.
- **Next handoff:** Rinat looks at the note (Next single action). Left of the review: (6) takes
  have no bulk download and are in no backup; (7) Restore says "Restored" without checking that
  the songs and routines were written; (8) the smaller ones; and what does not add up and the
  friction, all as listed in the entry below.

### 2026-11-15 GMT — Claude (Fable 5.2) — FIX-01 the review's top three: a run ending unseen, the backup's size, the practice log's store

- **Goal:** Rinat: "do a full review of this project … check everything" (2026-11-14, answered in
  chat), then "Fix top three".
- **Inspected:** for the review, all of `src/app/app.ts` and the storage, backup, transport,
  microphone, pitch tracking, parser and checker; type-check, 584 tests, the build and the
  reference suites, all green; the app in the browser pane at 360 px. Reproduced there before
  fixing: with frames held back, a 3-second line still said Pause ten seconds on; a three-minute
  session with the pitch check 271,827 bytes in a backup (1,000 kept, 200 MB read); a scored log
  entry about 632 characters in localStorage's five million.
- **Changed:** `313f569` fix(play): `src/app/pump.ts` (the timer and the frames; with no frame for
  200 ms the timer does the frame's work), wired into `app.ts` in place of its own timer and
  frame, `catchUp()` on the pitch check, ENGINE.md → One clock, 5 tests. `dbbd8ff` fix(backup):
  `src/core/practice/pack.ts` (readings packed, base64), `backup.ts` (`sessionLine`,
  `backupFile` with its limit, `readBackup` giving each session to be read when restored),
  `app.ts` (sessions read and restored one at a time; the bar says what was left out), DATA.md →
  Backups, 11 tests and the older ones moved to the new calls. `02d20ea` fix(log): `LogStore`
  over a database with the log in memory, `LogDB` and the database `gaanersathi-log` in
  `db.ts`, `app.ts` (the log's writes awaited or their failure said; tabs told through a
  `BroadcastChannel`), DATA.md → Storage, 8 more tests. This commit: this file, HISTORY.md (the
  older work log entry moved), README's line on moving songs (it named a menu since renamed).
- **Tests / verification:** `npm run typecheck` clean; `npm test` 608 passed (54 files);
  `npm run build` built (JS 417.80 kB, 144.78 kB gzipped); `npm run test:reference` parser 31,
  checker 11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Each of the first two
  commits alone in a scratch worktree: type-check clean, 589 and 600 tests. Dev server in the
  browser pane, which drew one frame in two minutes (the fault's own condition): লম্বা স্বর,
  1 min 59 s, ended by itself with the button back to Play and was logged whole (115 s, to line
  16, its detail kept); a rewaz of two items went item, 4 s break, item, "Rewaz done · 2 items in
  25 s". Thirty sessions of three minutes put in the stores, Back up or export → Everything
  pressed: 2,232,447 bytes for 31 sessions (73.9 KB each) in 0.2 s; read back, one session's
  readings, levels, notes and beats equal to what was stored; the stores emptied, the file given
  to Import from file and Restore pressed: 31 sessions' detail and 36 log entries back, Progress
  showing them. Three sessions seeded in `gaanersathi.log.v1`: after a reload, in the database
  with the two there, the key gone, Progress showing five. No error from the app in the console.
  What was added to the dev copy's storage was removed again.
- **Decisions made:** three rows (the timer ends a run unseen; a backup never bigger than Import
  reads; the log in the browser's database).
- **Risks or disagreements:** not heard: whether a hidden rewaz item starts cleanly (a hidden
  page's timers can be slowed once nothing has sounded for a while, and the transport has no
  guard against a late tick: the review's finding 4). The move of the log was run on the dev
  copy and in tests, not yet on Rinat's own browser with its real history: if the database will
  not take it, nothing is removed and the log goes on as before. A page still open from before
  the change shows only its own new sessions until refreshed. Not tried on a phone, Safari or
  Firefox. **The local repository had lost one object** (`git fsck`: missing blob `d2c14dee`,
  `reference/tests/run-all.sh` as committed; found when a scratch worktree would not check out):
  the working file hashed to the same id, so it was written back (`git hash-object -w`) and
  `git fsck` is clean; GitHub's copy was never affected. The repository's objects are files that
  OneDrive syncs, which is the likeliest cause: one more reason to move the folder out of
  OneDrive when it is renamed (Open question 3).
- **Next handoff:** Rinat tries the three (Next single action) and picks what comes next. The
  review's findings not yet fixed, most serious first: (4) a burst of notes after a freeze
  (`Transport.tick` schedules every beat it missed at once); (5) nothing asks the browser to keep
  the data (`navigator.storage.persist()`), and nothing reminds of a backup; (6) takes have no
  bulk download and are in no backup; (7) Restore says "Restored" without checking that the
  songs and routines were written; (8) closing the tab does not flush a pending song save
  (`pagehide`), file dates are UTC (`today()`), a second tab's settings overwrite the first's,
  and the stores keep a closed database after a version change. Things that do not add up:
  Google Fonts are fetched on every load and in every saved report, against "nothing leaves the
  device"; the storage rename is best done in the release that moves to torongini.com (a new
  address starts empty whatever the keys are called) and `readBackup` must then read both
  `format` ids; this file is 262 KB against its own "keep it lean"; no test loads `app.ts`.
  Friction: the song's lines start below the first screen; looping one line takes three
  controls; the tagline's gold by day is 2.34:1; small touch targets on the deck; the interface
  is English only.

### 2026-11-13 GMT — Claude (Opus 5.5) — PH2-62 icon 10 built in as the app's icon

- **Goal:** Rinat: "Yes, build icon 10" (the gold ত alone on rosewood).
- **Inspected:** `index.html`'s head (no icon at all before); the non-goals ("an offline, installable
  web app"), so no web app manifest; how Vite treats `/icons/…` links to `public/` with `base: './'`
  (the build writes `./icons/…` and copies the files).
- **Changed:** new `dev/icon.html`: icon 10 drawn at each size (fixed colours, Tiro Bangla italic,
  centred on the letter's ink; rounded corners for the tab and Android, square for Apple; the letter
  56 units instead of 50 at 16 px, after five 16 px trials: a bolder stroke filled in the curl, a
  bigger letter kept it open). New `public/icons/`: `icon-16.png`, `icon-32.png`, `icon-192.png`
  (with see-through corners) and `apple-touch-icon.png` (180, square), shot from it in headless Edge
  at scale 1 on a transparent background. `index.html`: the four links. New `tests/unit/icon.test.ts`
  (3 tests: the links, each file's size from its PNG header, see-through corners but none for
  Apple). `vite.config.ts` imports `./src/app/logo.ts` with its extension and `tsconfig.json`
  allows that, which ends the build's warning about Vite's native config loader.
  `docs/brand/icon-choices.html`: the pick noted, and no longer promising an installed app's icon;
  republished (version 3).
- **Tests / verification:** `npm run typecheck` clean; `npm test` 584 passed (52 files);
  `npm run build` built with no warning; `dist/index.html` links `./icons/…`, `dist/icons/` holds the
  four. Dev server in headless Edge: every linked icon fetched from the page, 200, image/png, and
  decoded at 16, 32, 192 and 180 px. Each PNG looked at enlarged pixel by pixel and at real size on
  light and dark. The browser's own tab strip can't be seen headless.
- **Decisions made:** one row (the app's icon is icon 10).
- **Risks or disagreements:** browsers keep an old tab icon for a while; a hard refresh shows the new
  one. Android's "Add to Home screen" without a manifest may still frame the icon its own way.
- **Next handoff:** Rinat looks at the icon in the tab and on the phone (Next single action); the
  storage rename still waits for Rinat's export.

### 2026-11-13 GMT — Claude (Opus 5.5) — PH2-62 icon 10, icon 2 without the river; the tagline under র

- **Goal:** Rinat: "icon 2 without the river"; then "start the tagline vertically aligned from the
  "Ro" of torongini".
- **Inspected:** in headless Edge (canvas `measureText` and a pixel scan), Tiro Bangla italic's ত:
  ink 0.74 em wide and 0.59 em high, advance 0.673 em; its র: left edge 0.03 em in, the same from
  its top line to its foot; the tagline's first letter 0.03 em into its box. In the app's logo, র
  starts at 61.85 of the text's units (`getStartPositionOfChar(1)`), as the advance predicts.
- **Changed:** `docs/brand/icon-choices.html`: icon 10, "Gold letter": ত alone in the buttons'
  gold (a gradient from `--brass-hi` to `--brass`) on rosewood, at 50 units in the 48-unit square
  (37 wide, 29.5 high), centred on its ink; republished at the same address (version 2).
  `src/app/logo.ts`: `logoParts()` also gives `roX`, where র begins (78.9 px); `styles.css`: the
  tagline `margin-left:79px`; `tests/unit/logo.test.ts`: a test holding the two together;
  `vitest.config.ts`: Vitest passes `styles.css` through (it blanks CSS otherwise, even as
  `?raw`). CONTEXT.md: Last known-good `9093fbd`.
- **Tests / verification:** `npm run typecheck` clean; `npm test` 581 passed (51 files);
  `npm run build` built. Dev server in headless Edge: the header at 360 px by day and by night and at
  1200 px: the tagline's box at 95 px, its ink at 95.5 px, র's ink at 95.3 px; no sideways scroll
  (scroll width 360 at 360), the header no taller. Icon 10 read at 16 px in light and dark tabs, at
  32 px and on the home screen: a clear gold letter, its top bar apart from its body as Tiro draws
  it. CI run `43441857169` on `9093fbd`: success; the live site served `index-5dGChkbp.js`.
- **Decisions made:** one row (the tagline starts under র).
- **Risks or disagreements:** the alignment holds for Tiro Bangla; if another font stands in, the
  logo is held to Tiro's width but র may start a pixel or two elsewhere. On a screen narrower than
  277 px the logo shrinks and the tagline no longer lines up exactly.
- **Next handoff:** Rinat says whether icon 10 is the one (Next single action); Claude then makes it
  at each size and builds it in; the storage rename still waits for Rinat's export.

### 2026-11-13 GMT — Claude (Opus 5.5) — PH2-62 the logo wider, the tagline gold, nine icons to choose from

- **Goal:** Rinat: "i like the icons in 11 and 20. make some from the current logo but also include
  those or variations of those"; "The font colour of the tagline - make it same gold/yellow as the
  buttons"; "Make the logo 25% wider"; "In small icons, it's important to make them less details and
  on memorable noticeable thing".
- **Inspected:** round one's icons 11 (the boat) and 20 (the bellows) in
  `docs/brand/logo-choices.html`; the buttons' gold in `styles.css` (`--brass`, the play button's
  gradient). A render test of Tiro Bangla's ত: its top line is drawn apart from the letter's body,
  upright and italic, so icons 1 and 2 show it that way.
- **Changed:** `src/app/logo.ts`: `LOGO_WIDEN` 1.25, the whole logo stretched sideways in a
  `scale(1.25 1)` group (237 × 65 px); `styles.css`: the tagline in `--brass`;
  `tests/unit/logo.test.ts`: the size test for the wider logo; `vite.config.ts`: the logo plugin
  leaves pages other than the app's alone (design pages the dev server serves from `.tmp/`). New
  `docs/brand/icon-choices.html` (https://claude.ai/artifact/F3Vdrh8oStZp6cpFXyGkwF): nine icons,
  each big, on a phone's home screen and in light and dark browser tabs at 16 and 32 px: 1 ত crossed
  by the river, 2 the same in gold on rosewood, 3 the river alone; 4 the boat as in 11, 5 its gold
  sail made bold, 6 the boat on the logo's river (redrawn as one bold blue band after the first
  draft's thin banks blurred at 16 px); 7 the bellows as in 20, 8 made bold, 9 the folds turning into
  the logo's river.
- **Tests / verification:** `npm run typecheck` clean; `npm test` 580 passed (51 files);
  `npm run build` built. Dev server in headless Edge (the browser pane hidden): the header at 360 px
  by day and by night and at 1200 px: the logo 237 × 65 px, the tagline rgb(196, 149, 43) by day and
  rgb(211, 168, 67) by night, no sideways scroll (scroll width 360 at 360). Each icon card shot at
  1200 px and looked at.
- **Decisions made:** two rows (the logo wider and the tagline gold; small icons with one bold thing).
- **Risks or disagreements:** the tagline's gold is about 2.3:1 by day, fainter than the page's
  text; `--brass-text` is ready if Rinat wants it deeper. "Wider" was taken as a sideways stretch,
  the height unchanged. The chosen icon is not yet in the app (no favicon or home-screen icon).
- **Next handoff:** Rinat picks an icon (Next single action); Claude then makes it at each size
  (favicon, home-screen icon) and builds it in; the storage rename still waits for Rinat's export.

### 2026-11-13 GMT — Claude (Opus 5.5) — PH2-62 logo 36 and tagline 16 in the header

- **Goal:** Rinat: "lower the river the same amount again and then go ahead with the build".
- **Inspected:** the header (`index.html`: `<h1>Torongini</h1>` and "তরঙ্গিণী · harmonium and rhythm
  from your own notation"), its styles, and the fonts the page loads (Tiro Bangla, upright and
  italic, already). Tiro Bangla italic measured in headless Edge: তরঙ্গিণী 2.904 em wide, 0.91 em
  above the baseline, 0.08 below.
- **Changed:** new `src/app/logo.ts`: logo 36 drawn as SVG markup from those measurements (the
  river's middle at 0.26 em above the baseline at the name's centre, lowered from 0.38 by 0.06
  twice; its angle and width as Rinat chose), in the page's colours, the name in Tiro Bangla italic
  held to Tiro's width by `textLength`; `vite.config.ts`: a plugin writes it into `index.html`
  where it says `<!-- logo -->` (the build fails if that is missing); `index.html`: the heading
  is the logo, read to screen readers as "Torongini (তরঙ্গিণী)", and the line under it tagline 16;
  `styles.css`: the logo's styles, the tagline in Tiro Bangla at 16 px, and `--river` (#2569ad,
  #6fa8e8 by night); new `tests/unit/logo.test.ts` (6 tests). `docs/brand/river-logos.html`: 36 at
  0.26, republished at the same address (version 3).
- **Tests / verification:** `npm run typecheck` clean; `npm test` 580 passed (51 files);
  `npm run build` built, `dist/index.html` has the logo and no `<!-- logo -->` left. Dev server in
  headless Edge (the browser pane hidden): the header at 360 px by day and by night and at 1200 px:
  the logo 190 × 65 px at the top left with the tagline under it, Tiro Bangla loaded, no sideways
  scroll (scroll width 360 at 360).
- **Decisions made:** one row (the header shows logo 36 and tagline 16).
- **Risks or disagreements:** if Tiro Bangla fails to load, another Bengali font stands in, held
  to the same width so the river still crosses the same letters. The tab's and home screen's icons
  are not made yet.
- **Next handoff:** Rinat looks at the header (Next single action); then the icons, and the storage
  rename once Rinat has exported the songs to keep.

### 2026-11-13 GMT — Claude (Opus 5.5) — PH2-62 logo 36 picked, in Tiro Bangla italic; its river lowered

- **Goal:** Rinat: "Logo 36 (River through the name), seen in Like logo 11 … font is like logo 11.
  Make the waves just slightly lower than they are currently. still the same angle and width,
  just very slightly lower".
- **Inspected:** logo 36's drawing in `docs/brand/river-logos.html`: the river's middle line at
  0.38 of the type size above the baseline at the name's centre, sloping by half the type size
  across the name, the river 0.34 of the type size wide.
- **Changed:** `docs/brand/river-logos.html`: logo 36 drawn by `riverThrough(mid)`, now 0.32
  (lower by 0.06 of the type size, about 2.5 px at the page's 42 px), the slope and width as they
  were; 36 as it was (0.38) added under "To compare"; the page opens on 36 in the typeface like
  logo 11 and says it is the pick. Republished at the same address,
  https://claude.ai/artifact/22qGdQwqaH1fPeyy22RRaA (version 2).
- **Tests / verification:** headless Edge through the DevTools protocol on the dev server (the
  browser pane hidden): 36 and 36-as-it-was side by side, day and night, in Tiro Bangla italic,
  and the preview in the app's header with tagline 16. The screenshot script had left 35 headless
  Edge processes on its port (it stopped only the launcher), so one run read an old profile's
  saved pick; stopped them all and re-shot from a fresh profile.
- **Decisions made:** one row (logo 36 in Tiro Bangla italic, lowered).
- **Risks or disagreements:** "very slightly" is a judgement; the step is easy to change.
- **Next handoff:** Rinat looks at it and says whether to build it into the header with tagline
  16 (Next single action); the storage rename still waits for Rinat's export.

### 2026-11-13 GMT — Claude (Opus 5.5) — PH2-62 round three: 21 and 24 combined six ways; tagline 16

- **Goal:** Rinat: "combine 21 and 24 and create 5 or 6 more examples to choose from. Tagline
  let's go with 16 for now … Don't write torongini underneath in any of them. I would still
  like to choose different fonts later".
- **Inspected:** how 21 (four waves rotated -13° behind the name, a paper-coloured halo round the
  letters) and 24 (a wavy water line; the letters clipped above it in ink, below it in river blue
  through a turbulence ripple) are drawn in `docs/brand/wave-logos.html`.
- **Changed:** new `docs/brand/river-logos.html`, published as
  https://claude.ai/artifact/22qGdQwqaH1fPeyy22RRaA: logos 31 Wading in the current (24's river,
  21's waves rising out of it behind the dry half), 32 Rising tide (the water line at an angle, two
  waves following it), 33 Deepening (three angled waves, each band of the letters a step bluer, the
  last rippling), 34 The swell (one steep-fronted swell under the middle letters, two fine lines
  riding its crest), 35 Drawn in the water (under the surface the letters are fine flowing lines),
  36 River through the name (an angled river crosses the name, blue and rippling inside it); 21 and
  24 unchanged below to compare; no English name under any; the ripple gentler and scaled to each
  typeface's weight (3 px Tiro, 2 the slender ones, 1.3 the hairline) so thin letters do not break
  up; the preview carries tagline 16; Copy my pick names the logo and the typeface looked at.
- **Tests / verification:** the browser pane was hidden (drew nothing), so headless Edge through the
  DevTools protocol on the dev server (`/.tmp/river.html`, a copy): every card shot at twice the
  size in all four typefaces, day and night; fixed from those shots: a missing `<meta charset>`
  (the Bengali garbled when served raw), the ripple shredding thin strokes, 34's fine lines hidden
  behind the letters (lifted to ride over the crest), 36's river too dark by night. At 375 px wide
  the page's scroll width is 375 (no sideways scroll).
- **Decisions made:** two rows (the logo's direction and the typeface later; tagline 16).
- **Risks or disagreements:** none taken from Rinat's words beyond the six designs; the tagline is
  not in the app yet (it goes in with the logo).
- **Next handoff:** Rinat picks a logo (Next single action), and exports the songs to keep; then
  Claude renames the storage and builds the logo and tagline 16 into the header.

### 2026-11-13 GMT — Claude (Opus 5.5) — PH2-62 round two: ten wave logos in four typefaces, ten Bengali taglines; the storage plan

- **Goal:** Rinat turned down logos 1–20 (one by one: 9 "the closest", "if the waves were at an
  angle and had gone through the name itself", a thinner typeface "like the one in 11"; 4
  "can work with it") and asked for "logos with lines representing waves, overlapping with the
  name, going through the name or behind the name … 10 more unique logos", and ten more
  taglines "all in bangla" (16 and 15 liked). Rinat will export the 10–12 songs to keep, then
  wants the storage renamed ("don't do anything just yet"), and asked whether renaming the
  folder of past conversations relinks them.
- **Inspected:** slender Bengali typefaces on Google Fonts in the browser pane: Noto Serif Bengali
  and Anek Bangla have a width axis (তরঙ্গিণী 2.75 em wide at 300, 2.27 em at 75 %; Anek 3.20 to
  2.15 em). Where the conversations live: `~/.claude/projects/<key>` (the transcripts) and
  `%LOCALAPPDATA%\Claude-Data\…\claude-code-sessions` (the desktop app's list: 12 records name
  this folder in `cwd`, `originCwd`, `commonDir`, `realPath`; its README: "Do not delete, move,
  or rename this folder or anything in it").
- **Changed:** new `docs/brand/wave-logos.html`, published as
  https://claude.ai/artifact/P9XQe3XChnDfprSNUkjYG8: logos 21–30 (diagonal current, silk
  ribbons, woven thread, half in the river, reflection, cut by waves, plucked headline, engraved
  river, swash, paper-cut waves), drawn from each typeface's own measurements (its width from the
  rendered text, its height and headline from a canvas scan) so the waves meet the letters in any
  of the four typefaces; a bar switches the typeface for every logo; Bengali taglines 21–30 with
  15 and 16 beside them; a preview in the app's header by day, by night and on a phone. Nothing
  in the app changed.
- **Tests / verification:** in the browser pane through the dev server: no script errors after a
  name clash was fixed; all 20 panes drawn; each logo looked at, day and night, at twice the size
  (27's vibration made stronger, 30's water faded at the bottom); the slender serif checked on
  27, 29 and 30 (the string meets the headline); at 375 px no sideways scroll (after the
  preview's logo was let shrink: it had pushed the page to 395 px).
- **Decisions made:** two rows (the logo's direction; the storage renamed after Rinat's export).
- **Risks or disagreements:** the Bengali taglines are Claude's, for Rinat to check. The logos are
  drawn live from fonts; the chosen one goes into the app as a drawing.
- **Next handoff:** Rinat picks a logo, a typeface and a tagline, and exports the songs to keep
  (Next single action); then Claude renames the storage and builds the logo into the header.

### 2026-11-13 GMT — Claude (Opus 5.5) — PH2-62 the name Torongini (তরঙ্গিণী); twenty logos and twenty taglines; what moving would take

- **Goal:** Rinat: "I have purchased torongini.com for this app. I would like the name to be
  changed to Torongini", with 15–20 logo choices (তরঙ্গিণী "somewhere on the top left corner"),
  20 taglines, and "the impact of changing the name": the project folder and the git repository
  renamed too, "how much of a risk/work is this? will all the connections, dependencies be lost?"
- **Inspected:** every mention of the old name (`git grep -n -i -I -E "gaaner|sathi|গানের|সাথী"`):
  the visible ones (the page's title and header, the reports, print, the backup's `about`, the AI
  files' `kind` and briefs, README, CI's `/new/` page, the package's name) and the identifiers
  (storage keys `gaanersathi.*`, IndexedDB `gaanersathi`, the files' `format` ids; `readBackup`
  refuses any other `format`). No absolute path of the folder in the repository; Claude Code
  keeps its per-folder state in `~/.claude/projects/<the folder's path as a key>` (292 MB of
  session transcripts, an empty `memory/`); Codex's config names no project path. GitHub's docs
  on renaming a repository: git and web addresses forward, a project's Pages address does not,
  and a custom domain takes the repository's name out of the address.
- **Changed:** the visible name only, by a one-off script: `index.html` (title, description,
  header: "Torongini", তরঙ্গিণী in the line under it), the three reports' brand line and
  footer, print's footer and title, the backup's `about`, the AI files' `kind` and briefs,
  README, CI's `/new/` forward page, `package.json` and `package-lock.json` (`torongini`).
  Kept on purpose: the storage keys, the IndexedDB name and the `format` ids (Decisions).
  New `docs/brand/logo-choices.html`: twenty logos, each in the header by day and by night with
  its icon at 48 and 20 px, and twenty taglines, with a preview of the pair and Copy my picks;
  published as https://claude.ai/artifact/W87BrvNwBPxLVpb8PPFdZS. Tiro Bangla's headline
  measured in Chromium (0.57–0.62 em above the baseline, ending 2.81 em along তরঙ্গিণী, 0.67 em
  along ত) so logo 1's wave meets it.
- **Tests / verification:** `npm run typecheck` clean; `npm test` 574 passed; `npm run build`
  built. Dev server in the browser pane: the tab reads "Torongini", the header "Torongini /
  তরঙ্গিণী · harmonium and rhythm from your own notation", no sideways scroll at 360 px (dark).
  The logo page checked card by card at 438 px, day and night; then logo 4's keys redrawn, the
  underlines of 9 and 19 fitted to the word (93 and 102 px, as the word), icon edges added.
- **Decisions made:** two rows (the name; the identifiers kept).
- **Risks or disagreements:** the spelling তরঙ্গিণী (with ণ, as the dictionaries have it) and the
  Bengali taglines are Claude's: Rinat to confirm. The AI files' `kind` now reads "Torongini
  practice session, for AI analysis"; nothing reads it back. Nothing outside the repository is
  renamed; the live address is unchanged.
- **Next handoff:** Rinat picks a logo and a tagline and decides on the domain, the repository
  and the folder (Next single action); then Claude builds the logo into the header, the tab's
  icon and the home-screen icon.

### 2026-11-13 GMT — Claude (Opus 5.5) — PH2-61 Expand all on the Practice lines

- **Goal:** Rinat, 2026-11-13: "In practice page, currently when a line is clicked it expands.
  would like to have a way, maybe a button, to expand all."
- **Inspected:** lines.ts (`opened`, `setOpen`, `build`, `layout`, `fit`, `clearRun`, the click that
  opens a line), app.ts (`applyLinesPrefs`, the lines' settings, `loadSong`), index.html's `.psets`,
  store.ts (`plRows`, `plAt`).
- **Changed:** `feat(practice): Expand all, every line opened at once` — src/app/lines.ts
  (`allOpen` in the host; `applyAll`, `allShown`; a line's usual height an opened one's when all are
  open; a new song keeps them open); app/app.ts (`#plAllBtn`, Expand all or Collapse all in
  `applyLinesPrefs`); app/store.ts (`plOpen`); index.html (the button first in `.psets`);
  tests/unit/expandall.test.ts (new); docs/DATA.md, ROADMAP.md (row 61), HISTORY.md (the PH2-59
  entry); this file.
- **Tests / verification:** `npx tsc --noEmit` exit 0; `npx vitest run` → 50 files, 574 passed; `npm
  run build` → 410.88 kB JS, 95.52 kB CSS; `bash reference/tests/run-all.sh` → parser 31, checker
  11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Headless Edge on `npm run dev`,
  scratchpad `run61.mjs` (42 checks at 1280 × 950 day and 360 × 780 night, all pass): a song of six
  lines in two sections, none open; Expand all opens all six with their pitch grids, says Collapse
  all and is remembered; the view as tall as the screen allows; while playing all stay open and the
  line being sung stays in view; Play again keeps them; a tap closes one; another song and a refresh
  open all again; full screen shows none open and all open again on leaving; Collapse all closes
  them and forgets; a tap opens one, Play leaves it, another song closes it, as before; no sideways
  scroll, no page errors. `layout61.mjs` (25 checks, all pass) at 360 × 780 day and night, 800 ×
  1000 day, 1280 × 950 night and 3840 × 2160 day: the button inside the settings row; screenshots
  looked at. Pushed as `cfcef42`; CI run `43360362267` green; the site serves `index-apGxzuzp.js`,
  and in headless Edge at 360 × 780 it shows Expand all, opens all 8 lines of the first exercise,
  keeps them open after a refresh as Collapse all, closes them, with no sideways scroll and no page
  errors (scratchpad `live61.mjs`).
- **Decisions made:** one 2026-11-13 row.
- **Risks or disagreements:** no real touch screen. With every line open, the room left after the
  last line (so it can be sung in its place) is counted at an opened line's height, so there is
  more blank space below the song's end when scrolled there.
- **Next handoff:** Rinat tries it (Next single action).

### 2026-11-13 GMT — Claude (Opus 5.5) — PH2-60 the top's four settings until a refresh; no Sa on a routine; each rewaz item's time; Edit in the Music library; full screen's chips

- **Goal:** Rinat, 2026-11-13: "the four settings - your key, tempo, taal, rhythm speed. In the top
  panel make them "Until Refresh". For your key, add "Song's own" option in the dropdown. * In the
  tempo, below text box, add a checkbox "Default" which will make it go back to songs own. * Have
  the "until refresh" behaviour updated so it goes back to default when the page is refreshed or
  closed and opened again. Should persist when song changes. * Get rid of the revert button … *
  Get rid of the option to add "Sa for every item" from the rewaz section … * During break between
  items, it would be good if I could change the "Your Key" - but remains disabled when any song is
  playing … * In rewaz section, above the title of each song (or somewhere appropriate) mentione
  the duration of the song. * in the music library, would be good if there were some bulk edit
  options when multiple items are selected. * In full screen mode, at the top bar, would be good to
  see some of the settings like maybe a chip showing which key the song is playing at, taal and
  tempo". Before it, the same day, Rinat asked for every setting and how it behaves; answered in
  chat from the live site (scratchpad `settings60.mjs`), no code changed.
- **Inspected:** app.ts (`forNow`, `nowOf`, `itemOverride`, `setPlayUI`, `showSa`, `renderRevert`,
  the rewaz host), core/song/fornow.ts, core/practice/routine.ts (`routineSeconds`), rewaz.ts,
  songs.ts (the ticked bar), full.ts, index.html's deck and `.sheetHead`.
- **Changed:** `feat(top): the Sa, tempo, taal and rhythm speed at the top for every song until a
  refresh, no Revert, no Sa on a routine, the Sa between rewaz items, each item's time, Edit in the
  Music library, full screen's chips` — src/core/song/fornow.ts (`withNow` in place of
  `trimForNow`); core/practice/routine.ts (`sa` gone; `itemTempo`, `itemSeconds`; `routineSeconds`
  with the top's tempo); core/song/library.ts (`BulkPatch`, `applyBulk`); app/app.ts (`topNow`,
  `setNow`, `pickSa`, `showSaPick`, `redrawRewaz`, `editSongs`, `#tempoDef`, full screen's chips,
  `setPlayUI` at start; `renderRevert`, `revertNow`, `showNow`, `nowToChange` gone); app/rewaz.ts
  (`durText`, `.rwdur`, `.rwflat`; `saFieldHTML` gone); app/songs.ts (`bulkEditHTML`, `bulkPatch`,
  `tagsOf`, Edit in the bar); app/view.ts (`SPEED_NAMES`, the taal's own first); app/store.ts;
  index.html (Default, the speed's own, `#fullChips`, Revert gone); app/styles.css;
  tests/unit/untilrefresh.test.ts (new), fornow, scope and topsection tests; docs/DATA.md,
  ROADMAP.md (row 60), HISTORY.md (five decisions, the PH2-58 entry); this file.
- **Tests / verification:** `npx tsc --noEmit` exit 0; `npx vitest run` → 49 files, 572 passed; `npm
  run build` → 410.32 kB JS, 95.52 kB CSS; `bash reference/tests/run-all.sh` → parser 31, checker
  11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Headless Edge on `npm run dev`,
  scratchpad `run60.mjs` (75 checks, all pass; Web Audio's oscillators recorded): at the start
  each list on the song's own ("Song’s own (C♯4 · Black 1)", "Keherwa (song’s own)", "Normal speed
  (song’s own)"), Default ticked, no Revert, Loop off; Sa D4 picked: 293.66 Hz on that song and on
  another (not 196), nothing saved, the song's own G3 again after "Song's own"; a tempo moved holds
  on another song, Default puts each song's own back, unticked keeps the tempo showing; taal and
  speed held across songs over a song's own half speed; all four and Loop gone after a refresh; a
  routine saved with a Sa plays its first item in the song's own C♯4 (277.18 Hz, no 130.81); each
  item's time beside "Song" (2 s, 8 s at tempo 60 set at the top, 2 s again with Default); the Sa
  greyed while an item plays ("Stop to change Sa"), on in the break; E4 picked in the break and the
  next item heard at 329.63 Hz (not its song's 196 or 392), kept after the rewaz; full screen's chips
  "Sa C♯4", "Keherwa", "Tempo 200", the Sa chip a picker when stopped and greyed while playing, the
  tempo chip following; Edit on two songs and a built-in exercise ticked: tags, tempo 100, double
  speed, Sa D3 and Exercises applied ("Changed 2 exercises."), the third song and the built-in
  unchanged, the open song's fields following, a tag taken off and back under My songs, "Nothing to
  change" when they have it; no page errors. `layout60.mjs` (123 checks, all pass) at 360 × 780 day
  and night, 800 × 1000 day, 1280 × 950 day and night, 3840 × 2160 night: Default inside the tempo
  column under its box, full screen's chips in the bar clear of its button, the rewaz times and the
  top's tempo said, the Edit panel inside the screen, no sideways scroll; screenshots looked at.
  Found and fixed by them: the Sa chip looked like a plain label until the first Play
  (`setPlayUI` now runs at start); the Edit panel's tag chips and Cancel lost their outline to the
  menu style (`dmenu` taken off it); the taal's and speed's own cut to "Song’s own (Kehe…" on a
  phone (now named first). Pushed as `0b12202`; CI run `43359541771` green; the site serves
  `index-DPFCJ2n_.js`, and in headless Edge at 360 × 780 by night it shows the Sa's own first, no
  Revert, Default ticked, the taal's and speed's own named first, Default unticked by a tempo moved
  and ticked again after a refresh, full screen's chips, no sideways scroll, no page errors
  (scratchpad `live60.mjs`).
- **Decisions made:** seven 2026-11-13 rows; five earlier rows moved to HISTORY.md.
- **Risks or disagreements:** nobody on the build side can hear. No real touch screen. A tempo set
  at the top now plays over each rewaz item's own tempo, which an open routine says; Rinat may want
  the items' own to win. A song's Sa, tempo, taal or speed changed in Edit notation is not heard
  while the top has one picked. Edit in the Music library does not change the taal.
- **Next handoff:** Rinat tries it and listens (Next single action).

### 2026-11-10 GMT — Claude (Opus 5.5) — PH2-59 what every song shares; a song's rhythm speed; White and Black in the Sa list; two rows side by side

- **Goal:** Rinat, 2026-11-10: "in the your key drop down, you had some sort of indicator like the
  white key, black key etc - it's not there anymore, put those back in * Reed choice can be side by
  side with the your key dropdown * reeds settings and drone are not song specific settings i thinK?
  I don't thing these are required in the edit notation page. These two make them global settings -
  so they won't change on refresh or on song change * Instrument and the supporting instruments and
  the checkbox with fill every 4th cycle also feels like they should be global. They day i want
  tabla, i would probably want tabla for all and same for another day with drums. So they can be
  removed from song specific setting. Leave the rythm speed as song specific though as I found it
  varies between songs * Loop and OCtave must match checkboxes can be side by side".
- **Inspected:** core/song/sound.ts, fornow.ts, audio/sound.ts, app.ts (`savedSound`, `sound`,
  `changeSound`, `wireSound`, `changed`), index.html's deck and `#edSet`, store.ts (`loadPrefs`).
- **Changed:** `feat(top): the reeds, drone, instrument, side instruments and fills the same for
  every song, a song keeping only its rhythm speed, White and Black back in the Sa list, two rows
  side by side` — src/core/song/sound.ts (`SongSound` the speed, `SPEED_CHOICES`, `cleanSound`,
  `soundOf`); audio/sound.ts (the rest in `SoundSettings`); app/app.ts (`setShared`, `setSpeed`,
  `wireSound` once; `changeSound`, `drawSound`, `forgetSound`, `renderUsualSound`, `DECK_SOUND`,
  `EDIT_SOUND` gone); app/view.ts (`saOptionsHTML`; `songSoundSummary` gone); index.html
  (`.dsareeds`, `.dchks`, Edit notation's fields); app/styles.css; tests/unit/sound.test.ts
  (rewritten), fornow, scope, store and topsection tests; docs/DATA.md, ROADMAP.md (row 59),
  HISTORY.md (a decision, the PH2-57 entry); README.md; this file.
- **Tests / verification:** `npx tsc --noEmit` exit 0; `npx vitest run` → 48 files, 559 passed; `npm
  run build` → 405.10 kB JS, 93.70 kB CSS; `bash reference/tests/run-all.sh` → parser 31, checker
  11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Headless Edge on `npm run dev`,
  scratchpad `run59.mjs` (44 checks, all pass; Web Audio's oscillators recorded): the Sa list "C2 ·
  White 1" to "B5 · White 7", the same in Edit notation; Reeds beside the Sa and Octave must match
  beside Loop, by their boxes; Edit notation's old fields gone; reeds, drone, instrument, a side
  instrument and fills changed at the top: Revert stays off, the song unchanged, saved in the
  settings, the same on another song, on a song that had saved its own and after a refresh; 1 reed
  sounded 277.18 Hz and no 138.59 or 554.37 from the notes, 3 reeds all three; a song that saved
  half speed keeps it; speed at the top for now, Revert puts it back and leaves the shared ones;
  speed in Edit notation saved as `{ speed }` alone, the top following, the device's not changed;
  an older song's saved sound cut to its speed when next saved; a built-in exercise's speed not
  kept and no other song changed; a rewaz using the shared reeds; no page errors. `layout58.mjs`
  (60 checks, all pass) at 360 × 780 day and night, 800 × 1000 day, 1280 × 950 day and night, 3840 ×
  2160 night; screenshots looked at. Pushed as `3b6c5c2`; CI run `42818936675` green; the site serves
  `index-CQ-pQBDm.js`, and in headless Edge at 360 × 780 it shows the Sa list with White and Black,
  Reeds beside the Sa, Octave must match in Loop's row, Edit notation without the shared settings, no
  sideways scroll, no page errors (scratchpad `live59.mjs`).
- **Decisions made:** four 2026-11-10 rows; one earlier row moved to HISTORY.md.
- **Risks or disagreements:** nobody on the build side can hear. No real touch screen. The first
  time this opens, what the top shows is what the device's settings already held, not what any one
  song had saved: a drone or instrument a song had of its own needs picking once. What songs saved
  of those goes when each song is next saved; a backup from before keeps it.
- **Next handoff:** Rinat tries it and listens (Next single action).

### 2026-11-10 GMT — Claude (Opus 5.5) — PH2-58 the top of the page for now; one list of Sa; the keyboard folding; no tags, no speed-up

- **Goal:** Rinat, 2026-11-10: "the for now, this song all of these mark ups made it complicated
  and difficult - remove all these tags. I am thinking to revamp a bit more the front panel. * this
  setting of speed up each round by N up to X - didn't work when i tried just now and I never used
  it in the past and can be replicated with a rewaz routine - so delete it … * Where i select my
  key and also the c3 low, c4 medium , c5 high etc - can we combine this so the one drop down will
  list c2, c#2, d2....c#3, d3....up to B5? * Make the virtual keyboard collapsible and remove the
  settings checkbox of "Show virtual keyboard" * all settings in the header panel could be the "For
  now" type - so whatever i change in here doesn't effect any song specific settings. So if I
  change the taal in header panel, that will affect what is playing now until the page is
  refreshed. There will be a revert to default settings for this song button in the header as well.
  There can be one sentence somewhere that says something like "to change the song sepcific
  settings, please go to Edit Notation page". Let me know if you see any conflict or something
  doesn't make sense". Asked two questions; answered "Keep remembering them (Recommended)" (the
  levels, mutes, Octave must match, Count in and looping) and "Each song keeps its own
  (Recommended)".
- **Inspected:** app.ts (`sound`, `savedSound`, `songSource`, `itemOverride`, `playItem`,
  `renderSoundControls`, `setTempo`, `taalPick`, `renderScope`, `renderKeys`), index.html's deck
  and `#edSet`, view.ts, rewaz.ts, store.ts, core/song/model.ts, sound.ts, audio/transport.ts
  (`liveTempo`), core/practice/take.ts, session.ts, routine.ts.
- **Changed:** `feat(top): everything at the top for now, a song's own settings in Edit notation,
  Revert, one list of Sa from C2 to B5, the keyboard folding, no tags, no speed-up` —
  src/core/song/fornow.ts (new: `ForNow`, `trimForNow`); core/song/model.ts (`SaOct`, `isSaOct`,
  `saOctOf`); core/practice/routine.ts, take.ts (`sa`), session.ts and audio/sound.ts, app/store.ts,
  aifile.ts, voice.ts (the trainer gone); audio/transport.ts (`liveTempo` flat); app/view.ts
  (`saOptionsHTML`, `saValue`, `saFromValue`; `scopeWords`, `keyOptionsHTML`, `octOptionsHTML`
  gone); app/rewaz.ts (one Sa field); app/app.ts (`forNow`, `nowOf`, `setNow`, `showNow`,
  `revertNow`, `renderRevert`, `changeSound`, `wireSound`, `renderSongSettings`; takes keeping `sa`
  and `flat`; `taalPick`, `renderScope`, `setSound`, `setText` gone); index.html (`#saPick`, the
  `.dnow` strip, `#keysBtn`, Edit notation's new fields; tags, `#keysChk` and the ramp row gone);
  app/styles.css (`.dnow`, `.keyscard`, `.edtempo`, `.edchk`; `.scope`, `.vscope`, `.dnext`,
  `.rwsa` gone); tests/unit/fornow.test.ts (new), scope, full, sections, timeleft, sound, store,
  session, takes and topsection tests, tests/differential/audio, data and view tests; docs/DATA.md,
  ENGINE.md, ROADMAP.md (row 58), HISTORY.md (two decisions, the PH2-56 entry); this file.
- **Tests / verification:** `npx tsc --noEmit` exit 0; `npx vitest run` → 48 files, 561 passed; `npm
  run build` → 407.52 kB JS, 93.62 kB CSS; `bash reference/tests/run-all.sh` → parser 31, checker
  11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Headless Edge on `npm run dev`,
  scratchpad `run58.mjs` (94 checks, all pass; real mouse and key events by the DevTools protocol,
  Web Audio's oscillators recorded): the tags, the ramp row and the tick box gone; 48 options C2 to
  B5; Revert greyed, then on; Sa C3 at the top played 65.41, 130.81 and 261.63 Hz and no C♯; nothing
  saved to the song or the usual sound; song B opens with its own, song A's changes there on coming
  back; Revert restores every one; a refresh forgets them; the levels stay; Edit notation saves the
  Sa, tempo and sound and the top follows; Use my usual sound; the link opens Edit notation;
  exercises; a rewaz uses the songs' own and restores the changes after; a routine's Sa C2 saved
  and sounding 65.41 Hz with a 32.7 Hz bass reed; the keyboard folds and is remembered; no page
  errors. `layout58.mjs` (78 checks, all pass) at 360 × 780 day and night, 800 × 1000 day, 1280 ×
  950 day and night, 3840 × 2160 night: no sideways scroll on the deck, the Guide and Rhythm panels
  or Edit notation; the strip inside the deck, Edit notation's fields inside Settings, the keyboard
  inside its section; screenshots looked at. The first layout run's day shots came out dark (the
  harness only set dark, and this machine's Windows is dark): it now sets the scheme each way.
  Pushed as `94c98aa`; CI run `42814053303` green; the site serves `index-DRlh0cP7.js`, and in
  headless Edge at 360 × 780 it shows Revert greyed, the sentence, one list of 48 from C2 to B5, no
  tags, no speed-up and no tick box, no sideways scroll, no page errors (scratchpad `live58.mjs`).
- **Decisions made:** eight 2026-11-10 rows; two earlier rows moved to HISTORY.md.
- **Risks or disagreements:** nobody on the build side can hear: the Sa and its octaves are
  measured, not listened to. No real touch screen, and no take recorded with a Sa or tempo changed
  at the top (it needs a microphone; the code path is the same as a rewaz's, which the tests cover).
  At Sa C2 the pitch check's floor (60 Hz) lies just under Sa, so anything sung below it is not
  read. A section's own tempo is now changed only in its heading or beat boxes, as the slider at
  the top plays every beat over it.
- **Next handoff:** Rinat tries it and listens (Next single action).

### 2026-11-09 GMT — Claude (Opus 5.5) — PH2-57 which settings are the song's; a Sa for a rewaz; routines dragged; the time with its total

- **Goal:** Rinat, 2026-11-09: "I am at a dilemma with which settings should be song specific and
  which should be global. I have designed a rewaz which I wanted to sing in a different scale, so
  I chose C on the top panel, but the later songs played in c# … the beat speed being half, single
  double etc - keping that song specific helps a lot". Then, after Claude's advice (a Sa on the
  routine; the rhythm's and drone's levels global): "ok, go ahead with both changes. But there is
  no way for the user to know which ones are global and which ones aren't - would be good if there
  was a way to indicate this. also add the option to drag and reorder rewaz items … i also want to
  be able to sort/reorder the routines themselves. Currently when showing time remaining (both
  rewaz and sing) it counts down the time. I would also like to see the total it is counting down
  from. so for example, 3:25/4:30".
- **Inspected:** app.ts (`sound`, `soundSource`, `songSource`, `itemOverride`, `playItem`,
  `renderSoundControls`, `showLeft`), rewaz.ts, fold.ts (`initSectionDrag`), store.ts (`Prefs`,
  `RoutineStore`), core/song/sound.ts, audio/sound.ts, audio/transport.ts (`secondsLeft`),
  core/practice/routine.ts and take.ts, index.html's deck.
- **Changed:** `feat(rewaz): a Sa on each routine, routines dragged into order, levels the same
  for every song, tags saying what each control changes, the time left with its total` —
  src/core/song/sound.ts (`tablaVol` out of a song's sound, `droneVol` only whether it has a
  drone); src/audio/sound.ts (`SoundSettings.tablaVol`, `droneLevelOf`); src/audio/transport.ts
  (`secondsTotal`); src/core/practice/routine.ts (`RoutineSa`, `cleanSa`); take.ts (`sa`);
  src/app/store.ts (`rewazOrder`, `droneLevel`, `beatMute`; the routine's `sa` saved);
  src/app/view.ts (`leftText` with a total, `scopeWords`, `SCOPE_ALL`, `SCOPE_NOW`);
  src/app/fold.ts (`DragParts`; the page follows the section held); src/app/rewaz.ts (the Sa
  field, the grip, `routinesInOrder`, `run.total`, `host.play` with a Sa, `over`, `openSa`,
  `order`); src/app/app.ts (the Sa laid over and put back, held pickers, `showPlayedSa`,
  `renderScope`, levels from the prefs, `soundSource` with the mute and the level); index.html
  (the tags, the Guide panel regrouped, No rhythm, "Instrument"); src/app/styles.css (`.scope`,
  `.vscope`, `.dnext`, `.rwgrip`, `.rwsa`, `.sorting .rwbody`, a phone's chevron beside the name);
  tests/unit/scope.test.ts (new), sound.test.ts, timeleft.test.ts; docs/DATA.md, ENGINE.md,
  ROADMAP.md (row 57), HISTORY.md (the PH2-55 entry); this file.
- **Tests / verification:** `npm run typecheck` exit 0; `npm test` → 47 files, 548 passed; `npm
  run build` → 408.11 kB JS, 93.79 kB CSS; `bash reference/tests/run-all.sh` → parser 31, checker
  11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Headless Edge on `npm run dev`
  (edits checked with `curl` first), scratchpad `run57.mjs` (67 checks, all pass; real mouse and
  key events by the DevTools protocol, Web Audio's oscillators and gains recorded): a routine with
  Sa C3, the songs at C♯4: the Sa pickers show C3, held, labelled "Sa · this rewaz's", through the
  break and the second song; the oscillators heard 65.41, 98, 130.81, 261.63 Hz and none at
  138.59 or 277.18; after it ended and after stopping in a break, C♯4 and free; no song's Sa
  changed. Song time "0:03/0:06 left"; bar "0:11/0:14 left in all", "0:08/0:14 left in all" in
  the break; an endless loop "0:05/0:06 left in this round", its second round with the trainer
  "0:03/0:04". The rhythm's level and mute carried across songs, no `sound` saved on the song; a
  song with an old `tablaVol` of 0.2 ignores it and keeps its half speed and dholak; the drone's
  gain measured 0.225 (the level 0.25 × 0.9), not 0.81. Routines: Zeta dragged from last to first,
  saved in `rewazOrder`; an arrow key moves it, the focus stays on its grip; kept after a reload;
  an item dragged within its routine moves only the item. `layout57.mjs` (61 checks, all pass) at
  360 × 780 day and night, 800 × 1000 day, 1280 × 950 day, 3840 × 2160 night: no sideways scroll on
  the deck, the Guide and Rhythm panels, Rewaz with a long-named routine open, or a rewaz running;
  no tag or Sa picker cut off; while moving, each routine is only its heading (height less
  heading ≤ 2 px), the one above still on the screen; a Music library section still moves; full
  screen at 3840 × 2160 shows "0:25/0:28 left" and "0:55/0:58 left in all"; screenshots looked at.
  No console errors but the dev page's missing favicon. Found by these runs and fixed:
  `RoutineStore.save` dropped `sa`; the routines stretched while moving (the grid filled the
  height the list is held at); on a phone the other headings jumped off the top when a routine
  above was open; a long name fell under its chevron on a phone.
  Pushed as `f2c5233`; CI run `42692971913` green; the site serves `index-3Ns8eRar.js`, and in
  headless Edge at 360 × 780 it shows the tags and the routines' grips, no sideways scroll, no
  console errors (scratchpad `live57.mjs`).
- **Decisions made:** six 2026-11-09 rows; Open question 7 closed.
- **Risks or disagreements:** nobody on the build side can hear: Sa and the levels are measured,
  not listened to. A song that had its own rhythm or drone level now plays at the device's, so
  some may sound louder or softer than before (the old value is ignored, and goes when the song's
  sound is next saved). Dragging was driven with a mouse at phone width; no real touch screen was
  used (the grip has `touch-action: none`, as the Music library's has). In headless Edge the
  browser's own full screen does not engage; the app's full-screen layout was what was checked.
- **Next handoff:** Rinat tries it and listens (Next single action).

### 2026-11-05 GMT — Claude (Opus 5.5) — PH2-56 the gauge on the loudest moments, its top the mic limit, a border, one width

- **Goal:** Rinat, 2026-11-05: (1) "now there is a discrepancy between the gauge in app and the
  gain indicator in scarlett. The app is showing my voice to be too flat most of the time. if i
  increase the gain enough to have the app show just right, it is too high for scarlett. is that
  normal? I guess i have to tune things to they match."; (2) "Also the mic limit slightly moves
  up and down when singing - why is that?"; (3) "Put a thin border around the scale of the
  loudness gauge - currently the panel colour blends in with the scale colour when too loud or
  too flat."; (4) "Get rid of the voice line thickness. it's too much information to process and
  confuses me."
- **Inspected:** loudness.ts, pitch.ts (`hear`, `showLoud`), lines.ts (`loudHTML`, `loud`,
  `voice`), styles.css (`.ldg`, `.ldlim`, `.vt`, `.pldot`), aifile.ts (`loudnessPart`); the two
  files of 2026-11-05 in `feedback/` (saved before round fifty-five: no levels). Rinat's takes of
  25–27 Oct measured as the app reads (scratchpad `crest56.mjs`: windows of 4096 samples every
  2048): a window's loudest sample a median 8.1–9.1 dB over its level; the level's 90th
  percentile 4–5 dB over its median; the takes cut off at full scale (peaks' median −0.2 to
  −4.4). Turned down 10 dB (`needle56.mjs`, four songs): the needle on the level against −18
  "Too soft" 30–51 % of the singing, "Just right" 24–43 %; a needle on the loudest samples
  (rising over 0.05 s, falling 8 dB a second) against −12 "Just right" 66–83 %, "Too soft"
  6–13 %; moving a median 0.5–0.7 dB a tenth of a second (90th percentile 0.9–1.2), the needle
  on the level 0.5 (1.5). Focusrite's guides (web search): the ring lights green, then amber
  as the input nears clipping, then red; Rinat's 2i2 is not a 4th generation (Open question 6).
- **Changed:** `feat(practice): the loudness gauge on the loudest moments, its top the mic
  limit, a border round its scale, the voice line one width` — src/core/pitch/loudness.ts
  (`GAUGE_MIDDLE` −12, `GaugeLevel` as a peak meter's needle; `LevelRef`, `micLimit`,
  `widthStep` removed); src/app/pitch.ts (the needle fed each reading's loudest sample; the
  crest, the level of the last 10 s and the thickness gone); src/app/lines.ts (`LoudState`
  without `limit`, `voice` without `thick`, the label and comments); src/app/styles.css (`.ldg`
  bordered, `.ldlim` a fixed red bar on the scale's top, "mic limit" on two lines in full
  screen, `.vt` one width, the `w0`–`w4` rules gone); src/app/aifile.ts (`loudnessPart`: the
  loudest samples' median and percentiles, the shares as the gauge's needle moved;
  `LEVELS_ABOUT`); tests/unit/loudness.test.ts, session.test.ts; docs/ENGINE.md (the gauge, why
  the loudest moments, the voice line one width); docs/DATA.md (`loudness`); docs/ROADMAP.md
  (row 56); docs/HISTORY.md (the two superseded decision rows, the PH2-54 entry); this file.
- **Tests / verification:** `npx tsc --noEmit -p .` exit 0; `npx vitest run` → 46 files, 524
  passed; `npm run build` → 404.49 kB JS, 92.90 kB CSS; `bash reference/tests/run-all.sh` →
  parser 31, checker 11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Headless Edge
  on `npm run dev`, restarted and checked with `curl` first (scratchpad `cdp56.mjs`; the fake
  microphone `loud51.wav`: its loudest samples −27.9 to −5.3 dB of full scale over 16 s, 5 s
  at −0.2, back down, then −17.3). On Practice at 1280 × 800 by day: "Too soft" with the column
  blue at 61 %, "A little soft" from about −17, "Just right" from about −14 (the needle 57.5 %
  down), "A little loud" from about −8, "Too loud" from about −5 (each zone held a decibel past
  its edge), the needle at 1 % from the top when cut off, the column 85 % red; the same back
  down, blue to 85 % at the bottom; the last −17.3 stayed "Too soft", rising from the bottom
  (held a decibel past −18). The scale's border `rgb(251, 251, 248) 0 0 0 2px, rgb(27, 28, 36) 0 0 0
  3.5px`; the mic limit 6 px above the scale, 4 px tall, 26 px wide over the scale's 14; the
  voice line 2.6 px in the line being sung throughout, no `w0`–`w4`. In full screen by day the
  same zones, the needle 1 % from the top when cut off, the panel at its reddest and the words
  white; by night the same; at 3840 × 2160 by night; at 360 × 780 by night on Practice (page
  345 px wide) and in full screen (360). A first run showed "mic limit" in full screen on one
  line, against the panel's edge and under "louder": now on two lines beside the bar, the scale
  10 px lower; run again, the same zones, no console errors. The session's
  For AI file: `loudness` after `notes_of_the_scale`, median level −21.8, loudest samples'
  median −17.2, 10th −27.2, 90th −0.2, loudest −0.2, shares just right 0.192, louder 0.237, too
  loud 0.147, softer 0.571, too soft 0.475, cut off 0. No console errors.
- **Decisions made:** three 2026-11-05 rows (the gauge on the loudest moments against −12, its
  top the mic limit, superseding the −18 row; the border round the scale; the voice line one
  width, superseding the 2026-11-04 thickness row; both moved to HISTORY.md); Open question 6
  brought up to date.
- **Risks or disagreements:** −12 for the loudest moments is a usual aim, not measured on
  Rinat's voice at today's gain (no file with levels yet); a voice with loud consonants may read
  louder on the gauge than it sounds. The needle no longer shows the average loudness a
  listener hears, only how near the top the voice comes. Shares in files of sessions sung with
  round fifty-five are worked out against the gauge as it is now, not as it was shown. The
  Scarlett 2i2's ring (not 4th generation) may light amber or red at a level the guides do not
  say; the gauge's "Too loud" starts at −6.
- **Next handoff:** Rinat sings with the gauge on the loudest moments, sets GAIN 01 by it, says
  whether it agrees with the ring, and saves a For AI file with loudness (Next single action).

### 2026-11-05 GMT — Claude (Opus 5.5) — PH2-55 the gauge against −18 dB, its panel tinted, loudness in the files for AI

- **Goal:** Rinat, 2026-11-05: (1) "add loudness data when export"; (2) "I have selected scarlett
  instead of computer's own in the app and it seems a lot more realistic now … scarlett was the
  default option anyway … i don't understand why" (answered in chat; Open question 6); (3) "The
  loudness colour coding could be more eye-catching. Have the panel's background colour change
  (Leave the scale/meter as it is for now). So if it is to loud, the background colour of the
  panel will go progressively red to bright red. and blue when its to flat"; (4) "Taking last 10
  seconds as the reference loudness makes it so that if I am being too loud for ten or more
  seconds, it becomes the norm. Is there a better way to calculate this? Is there a industry
  standard for loudness? maybe a fixed range of db? That would also help me understand if I am
  too far or too close to the mic."
- **Inspected:** pitch.ts `showLoud`, `hear`, `take`, `runDetail` (the gauge against `LevelRef`;
  each reading's rms and peak heard but not kept); session.ts `cleanSession`; db.ts `add`;
  backup.ts `sessionForFile`; aifile.ts (`sessionParts`, `readingsTable`, the briefs). Round
  fifty-four's measurement of Rinat's 26–27 Oct takes (voiced level's median −12.1 to −13.8 dB of
  full scale, peaks about 9 dB over): against −18 the needle would sit 4–6 dB up, "A little
  loud", the mic limit about 9 dB up. On Rinat's PC, Windows' Core Audio through PowerShell
  (scratchpad `ca55.ps1`, reads only): the default recording device for apps and for calls both
  "Microphone (2- Scarlett 2i2 USB)" (`{ec025a47-…}`), 54 % = 0.0 dB; live inputs now the Scarlett,
  Stereo Mix and Voicemeeter's outputs (the BRIO webcam's microphone, live in round fifty-four, no
  longer). Rinat's own browser not looked at.
- **Changed:** `feat(practice): the loudness gauge against −18 dB of full scale, its panel tinted
  red and blue, loudness in the files for AI` — src/core/pitch/loudness.ts (`GAUGE_MIDDLE` −18,
  `loudTint`; comments against the middle); src/app/pitch.ts (the gauge's zone, needle and mic
  limit against `GAUGE_MIDDLE`, shown from the first reading with voice; each reading's level and
  loudest sample logged, kept as `levels`, silence −120); src/app/lines.ts (`tint` on the
  gauge's column and `#fullLoud`; the label and comments); src/app/styles.css (`.ldwarm`,
  `.ldcool`, `.ldstrong`, `--tint`, `--ld-hot` #e0322b, `--ld-cold` #2a6be0); src/core/practice/
  session.ts (`PitchDetail.levels`, `SILENT_DB`, kept when it matches the readings); src/app/db.ts
  (levels as 32-bit floats); src/app/backup.ts (levels to a tenth); src/app/aifile.ts
  (`level_db`, `peak_db` in `pitch_readings`, `loudnessPart` in `sessionParts` and the whole
  practice's detail, the three briefs); tests/unit/loudness.test.ts, session.test.ts,
  topsection.test.ts; docs/ENGINE.md (the fixed middle and why, the tint, the voice line still
  relative); docs/DATA.md (`levels`, `loudness`, `level_db`, `peak_db`, the backup);
  docs/ROADMAP.md (row 55); docs/HISTORY.md (the 2026-11-04 gauge row, the PH2-53 entry); this
  file.
- **Tests / verification:** `npx tsc --noEmit -p .` exit 0; `npx vitest run` → 46 files, 527
  passed; `npm run build` → 405.12 kB JS, 92.96 kB CSS; `bash reference/tests/run-all.sh` →
  parser 31, checker 11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Headless Edge
  on `npm run dev` (scratchpad `cdp55.mjs`; the fake microphone `loud51.wav`: −34 to −10 dB of
  full scale over 16 s, 5 s at −4.9, back down to −34, then −22). On Practice at 1280 × 800 by
  day: "Too soft" with the column blue at 54 %, easing to 22 % at "A little soft", clear at "Just
  right" from about −19.8 dB (the needle 57.5 % down, held a decibel past −21), "A little loud"
  22–43 % red, "Too loud" 50 % and 85 % at the top, white words from 57 %; the same on the way
  down, blue to 85 % at −34. In full screen by day the panel from rgb(251, 251, 248) to
  srgb(0.894, 0.314, 0.289) at its reddest, the words white when strong (else the zone's
  colour); by night the same from rgb(25, 25, 31); at 3840 × 2160 by night; at 360 × 780 by night
  on Practice (page 345 px wide) and in full screen (360). The session's For AI file: keys in
  order with `loudness` after `notes_of_the_scale`; `pitch_readings` columns time_s,
  cents_above_sa, level_db, peak_db; 1,798 rows, the first with voice [−5.13, 3, −38.7, −29.3],
  silence [−5.15, null, −120, −120]; `loudness` median −21.9, 10th −31.9, 90th −4.9 dB, loudest
  peak −0.2, shares just right 0.195, louder 0.278, too loud 0.183, softer 0.527, too soft 0.36,
  cut off 0. No console errors. The first run's file had no levels: the dev server was serving
  session.ts as it was midway through the edits (it missed a later write; Environment gotchas);
  restarted, it served the files on disk, checked with `curl`, and the run was repeated.
  Pushed as `c745c3a`; CI run `42029695859` green; the site serves `index-B9gRyPYO.js`
  (`level_db`, the tint's `ldwarm` and the brief's loudness in it).
- **Decisions made:** three 2026-11-05 rows (the gauge's middle fixed at −18, superseding the
  2026-11-04 gauge row, moved to HISTORY.md; the panel tinted; each reading's loudness kept and in
  the files for AI); Open question 6 brought up to date.
- **Risks or disagreements:** −18 dB of full scale assumes the setup should bring a voice there;
  a quiet microphone at full gain may never reach it, and Rinat's takes sat about 5 dB over it,
  so the gauge may read "A little loud" for most of a song until the gain or the distance
  changes. The mic limit no longer moves with the Gain knob (only the needle does). The tint on
  Practice is the gauge's own 60 px column, not a larger panel (there is none there). Why
  picking the Scarlett read "more realistic" is not known for certain: today Windows' default
  for apps and calls is that same Scarlett at 0 dB. A file's `share_cut_off` counts samples at
  −0.1 dB of full scale or more; the overload warning's own test (`blockClip`) is finer.
- **Next handoff:** Rinat sings with the gauge against −18, brings a song to the green with the
  Gain knob or the distance, says whether the tint catches the eye, and saves a For AI file with
  loudness (Next single action).

### 2026-11-05 GMT — Claude (Opus 5.5) — PH2-54 the screen kept on, round 1 of 1, Sa while playing, the microphone named

- **Goal:** Rinat, 2026-11-05: (1) "i am talking about the gain knob in scarlett. I have it set
  to lowest now, absolute lowest. the mic still hears me … the app shows mic limit as low as
  what should be ideal volume as soon as i start a song" (with a photo of the Scarlett 2i2,
  GAIN 01 at its lowest, 48V on, and a screenshot of the gauge, the mic limit about 2 dB above
  its middle); (2) "i was doing rewaz in full screen … the screen turned off. the app should
  stop the screen being turned off and also prevent pc from falling asleep when playing
  anything whether fullscreen or not"; (3) "when there is only one round, i would still like to
  see round 1 of 1"; (4) Sa changed while playing: "The scale changed and guide sound updated
  perfectly. But the voice line was still expecting me sound like the previous scale … if
  fixing this issue makes the code more delicate … just have the scale change drop down greyed
  out"; (5) going public on a domain of Rinat's own (answered in chat; Open question 3).
- **Inspected:** app.ts's wake lock (`wake`, `unwake`: asked for only as playing started, full
  screen opened or the page came back into view; never again if the browser let go or refused);
  full.ts `whereText` and rewaz.ts `roundText` (the round left out at one round); the tracker
  (`PitchTracker.saHz` fixed at the run's start; a session's `played.saHz`, its report and file
  for AI against one Sa); mic.ts `openStream` (voice processing and automatic gain already off;
  no device chosen, none named). Rinat's two Data.json of 2026-11-05 (pitch only, no levels).
  Rinat's takes of 26–27 Oct measured (scratchpad `lvl54.py`, 43 ms windows as the app's): the
  voiced level's median −12.1 to −13.8 dB of full scale, windows' peaks' median −3.1 to −4.7,
  their crest 8.6–8.9 dB, a sample at full scale in 2.5–4.9 % of voiced windows; the gauge's mic
  limit worked out the app's way, 3.6–4.7 dB above the middle (its 10th percentile +0.7 to +1.2):
  the gauge agrees with the recordings. On Rinat's PC (Windows' Core Audio through PowerShell):
  the default recording device, for apps and calls, "Microphone (2- Scarlett 2i2 USB)", two
  channels, its level 54 % = 0.0 dB, its range −96 to +30 dB (above 54 % Windows boosts it);
  other live inputs: the BRIO 4K webcam's microphone, Stereo Mix, Voicemeeter's and VB-Cable's
  outputs (Voicemeeter not running); the display off after 300 s and sleep after 600 s on mains
  (`powercfg /query`), no screen saver set. Focusrite's figures for the first generation (spec
  comparisons): the mic input full at +4 dBu at its lowest gain.
- **Changed:** `feat(practice): the screen kept on through a rewaz, round 1 of 1, Sa held while
  playing, the microphone named and picked` — src/app/app.ts (`wantAwake`, `keepAwake`, `wake`
  one request at a time and kept only while wanted, its `release` listened to, `unwake`; asked
  for after each play, pause, stop, full screen on or off, a take played alone, the page coming
  back into view and every 5 s; the Sa pickers disabled while `active()`, titled "Stop to change
  Sa"; `setSa` stops a song playing first; `initMicPick`); src/app/rewaz.ts and src/app/full.ts
  ("round 1 of 1"); src/audio/mic.ts (`chooseMic`, `listMics`, `micHeard`, `onMicHeard`;
  `openStream` opens the one picked, else the computer's own); src/app/micpick.ts (new:
  `micName`, `heardText`, `initMicPick`); src/app/store.ts (prefs `mic`); src/app/backup.ts
  (`mic` a device setting, not backed up); index.html (Microphone under the lines, with the
  pitch check's row); src/app/styles.css (`.pmic`, the Sa pickers greyed); tests/unit/
  micpick.test.ts (new), full.test.ts, picker.test.ts; docs/ENGINE.md (The screen kept on, The
  microphone, Sa while playing, round 1 of 1); docs/DATA.md (`mic`); docs/ROADMAP.md (row 54);
  docs/HISTORY.md (the PH2-52 entry); this file.
- **Tests / verification:** `npx tsc --noEmit -p .` exit 0; `npx vitest run` → 46 files, 522
  passed; `npm run build` → 402.13 kB JS, 92.29 kB CSS; `bash reference/tests/run-all.sh` →
  parser 31, checker 11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Headless Edge
  on `npm run dev` (scratchpad `cdp54.mjs`, `es54.ps1`; the fake microphone `loud51.wav`):
  a real screen wake lock held in headless Edge took Windows' execution state
  (`CallNtPowerInformation(SystemExecutionState)`) from 0x0 to 0x3 (system and display
  required) and back to 0x0 on release. With the lock counted in the page: a routine of
  আরোহ-অবরোহ line 1 once, a 6 s break, then twice, in full screen at 1280 × 800 by day: held
  from the first beat; the bar "Test 54 · 1 of 2 · আরোহ-অবরোহ · round 1 of 1", the title line
  "Line 1 of 2 · Round 1 of 1"; the lock let go of by the browser (simulated), asked for again
  0.8 s later; held through the break (6 … 1), item 2's "round 1 of 2", "round 2 of 2", and
  after "Rewaz done" while full screen stayed; let go on leaving full screen. Not in full
  screen: held while playing, let go on pause and Stop. The Sa pickers disabled while playing
  and paused ("Stop to change Sa"), enabled in the break between items and after Stop. The
  Microphone list: the computer's own, "Fake Audio Input 1", "Fake Audio Input 2"; "Hearing Fake
  Default Audio Input." once the microphone was on; Fake Audio Input 1 picked, "Used from the
  next time the microphone comes on.", then "Hearing Fake Audio Input 1." at the next play;
  prefs `mic` `{ id, label }`; still picked after a reload. The practice settings one line
  (56 px tall), the pitch check's row two (72 px); the picker hidden in full screen; at 360 × 780
  by night the page 345 px wide (its scrollbar), the picker 152 px. No console errors.
- **Decisions made:** four 2026-11-05 rows (the screen kept on; round 1 of 1; Sa not changed while
  playing; the microphone named and picked); Open questions 3 and 6 brought up to date.
- **Risks or disagreements:** why the screen went off in Rinat's rewaz is not known for certain:
  with the lock held, Windows keeps the display on (measured here, in headless Edge), so it was
  dropped or refused and not asked for again; the 5 s asking covers that, but Rinat's own
  browser has not been watched. Paused, the screen may go off (nothing plays). The mic limit's
  cause is not settled: the gauge agrees with the 26–27 Oct takes, but no take at the lowest
  gain has been measured; with a studio condenser (Rode), a strong voice close to it can still
  overload a 2i2 at its lowest gain, or the browser may hear another input (the new line says
  which). The overload message says "not the computer's input level", which is wrong when
  Windows' level for the Scarlett is above 54 % (a boost of up to +30 dB). Windows keeps a level
  for each USB port the Scarlett has been in ("Scarlett 2i2 USB" and "2- Scarlett 2i2 USB").
- **Next handoff:** Rinat checks that the Microphone line under the lines names the Scarlett,
  watches GAIN 01's ring while singing loudest, records one take at the lowest gain with Record
  me for Claude to measure, and does a rewaz in full screen to see the screen stay on (Next
  single action).

### 2026-11-04 GMT — Claude (Opus 5.5) — PH2-53 the loudness gauge in place of loudness by note

- **Goal:** Rinat, of the eight designs on the Claude Design canvas "Loudness panel designs":
  "go with 2 but use green instead of gold. you can also show mic limit in number 2" (design 2,
  the upright needle; Rinat had first asked for a gauge like the pitch gauge, "have the centre
  as what ideal loudness should be. if i go higher or lower, then the needle moves").
- **Inspected:** the canvas's design 2 (`.tmp/design52/`, ignored); round fifty-one's
  lines.ts, pitch.ts and loudness.ts (what loudness by note needed and what the gauge does
  not); mic.ts (each reading's samples, for its loudest).
- **Changed:** `feat(practice): an upright loudness gauge in place of loudness by note, green
  in the middle, the microphone's limit marked` — src/core/pitch/loudness.ts (`GAUGE_REACH`,
  `gaugeY`, `LoudZone`, `ZONES`, `ZONE_EDGES`, `ZONE_WORD`, `loudZone`, `GaugeLevel`,
  `micLimit` in place of `NoteLevel`, `LineLevels`, `lineLevel`, `risePerOctave`, `riseWord`,
  `riseText`; `Overload.now` null with no reading yet, so Stop no longer leaves the gauge
  saying the microphone overloads); src/audio/mic.ts (`peak`, `peakOf`); src/app/pitch.ts
  (`hear`, `showLoud`, `crestRef`, `gaugeLv`, `zone`, `voicedAt`); src/app/lines.ts
  (`loudHTML`, `LoudState`, `loud`, `loudClear`; `loudRowsHTML`, `loudBar` gone);
  src/app/styles.css (`.ldm` as an upright scale: `.ldg`, `.ldz`, `.ldmid`, `.ldlim`,
  `.ldnd`, `.ldt`, `.ldw`, `.ldc`; the column 60 px, 24 on a phone; full screen's sizes);
  index.html (`#fullLoud`'s name and idle line); tests/unit/loudness.test.ts, lines.test.ts,
  full.test.ts; docs/ENGINE.md (The loudness gauge); docs/ROADMAP.md (row 53);
  docs/HISTORY.md (two decisions, the PH2-51 entry); this file. Not changed: the canvas (its
  design 2 is still gold).
- **Tests / verification:** `npx tsc --noEmit -p .` exit 0; `npx vitest run` → 45 files, 520
  passed; `npm run build` → 399.73 kB JS, 92.07 kB CSS; `bash reference/tests/run-all.sh` →
  parser 31, checker 11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Headless Edge
  on `npm run dev` (scratchpad `cdp53.mjs`, `cdp53b.mjs`, `cdp53c.mjs`; round fifty-one's fake
  voice `loud51.wav`: 16 s rising from −34 to −10 dB of full scale, 5 s cut off, 16 s falling,
  3 s at −22; each block reaching 0.97 scaled by 1.03 in the page; আরোহ-অবরোহ line 1 looping at
  tempo 96, Sa C♯4, the pitch check on). Practice at 1280 × 800 by day: faint in the middle
  until the voice is heard; rising, "Just right" from 5.3 s, the needle 50 % → 34 %, "A little
  loud" from 11.5 s, "Too loud" from 15.3 s (21 %); cut off, the needle at 3.5–5 %, the mic
  limit from 1 % (16.8 s) moving down with the needle, the warning under the lines from 16.3 s
  to 24.1 s; falling, "A little soft" from 22.3 s, "Too soft" from 24.1 s, steady at 79 % as
  the middle followed the voice down, the mic limit rising to 1.5 % and off the scale (30.7 s);
  the column 60 × 215 px, its scale 14 × 191, the line 216 tall, the zones red, light red,
  green `rgb(46, 125, 50)`, light blue, blue; the page 1265 px wide. Full screen at 1280 × 800:
  faint with how to turn the pitch check on while it is off; the panel 141 × 575, the scale
  28 × 409, the needle 52 × 6, the word 19.2 px, "mic limit" beside its line inside the panel
  (1138–1160 of 1115–1256 px), "Too loud for the microphone: turn down its Gain knob" under
  the word while overloaded; every zone, the limit and the overload seen, by day and by night.
  At 3840 × 2160: zoom 2.4, score 13.8 %, lines 67.5 %, loudness 11.3 % of the width, the page
  3840 × 2160. At 360 × 780 by night: the column 24 px, the scale 8, the page 345 px wide (the
  scrollbar); full screen keeps it at the line's end (30 px), its panel hidden, the page 360.
  Paused, going on and stopped in full screen: the warning gone on pause and on Stop (until
  this fix, Stop left the panel's line showing), back on going on within 3 s of the last cut;
  no console errors.
- **Decisions made:** a 2026-11-04 row (the loudness gauge); the rows "Loudness by note in
  place of the pitch gauge" and "The loudness panel is to be redesigned" moved to HISTORY.md.
- **Risks or disagreements:** the middle follows the voice over 10 s, so a long crescendo
  reads "A little loud" and then "Just right" again as the middle catches up, and a long soft
  stretch drifts back to the middle; the zones (3 and 6 dB) and the needle's 0.35 s are
  guesses until Rinat sings with them. The mic limit is from the voice's peaks against its
  level and assumes the interface cuts off at full scale; when the computer's level turns the
  sound down after the cut, the line stands too high (the warning still says so). Not heard or
  seen on a real voice; the fake microphone is a steady tone.
- **Next handoff:** Rinat sings with the gauge and answers Open question 6 (Next single
  action); Claude adjusts.

### 2026-11-04 GMT — Claude (Opus 5.5) — PH2-52 the overload warning; PH2-53 loudness panel designs

- **Goal:** Rinat: "don't like the loudness panel one bit. Its complicated and unintuitive and
  doesn't help when looking at during singing. I don't know if you can summon claude design
  through here. if you can, get it to generate 5 or 10 designs for this panel which are
  effective for its purpose. If you can't get claude design then let's try the same design as
  the pitch gauge - have the centre as what ideal loudness should be … Also, I kept reducing
  the mic volume but i kep getting notification that it is still too loud … setting it to
  lowest still captures too loud. The thickness of the voice line also feel less intuitive but
  maybe i need to get used to it so leave it for now."
- **Inspected:** the 44 full takes of 25–27 Oct in `feedback/` (scratchpad `hot51.py`,
  `agc51.py`): the voice's median level −8.5 to −13.3 dB of full scale in every take, its 10th
  and 90th percentiles 5.5–13.1 dB apart (the songs spread as widely as ever: no sign of an
  automatic gain); samples at 32700 or more in every take (3–197; the takes are kept at
  22 050 Hz, filtered, so fewer than came in). pitch.ts `hear`, which counted a cut on any
  block, with the voice or not (a knock, a breath, a "p"), and told it for 3 s after one
  block; mic.ts's constraints (`autoGainControl`, `echoCancellation`, `noiseSuppression` all
  false). A web search (Focusrite's guide, forums): the Scarlett's gain is set by its Gain
  knob (or Focusrite Control), not by Windows' input slider.
- **Changed:** `fix(practice): the overload warning only when the singing is cut off again and
  again, naming the Gain knob` — src/core/pitch/loudness.ts (`Clip`, `blockClip` in place of
  `blockClipped`, `Overload`, `OVERLOAD_BLOCKS`, `OVERLOAD_WITHIN`, `OVERLOAD_HOLD`);
  src/audio/mic.ts (`clip` says how); src/app/pitch.ts (`hear`, `CLIPPING`, `isClipping`);
  src/app/lines.ts (the panel's line); tests/unit/loudness.test.ts; docs/ENGINE.md (Loudness
  by note: the warning); docs/ROADMAP.md (row 52); docs/HISTORY.md (the round-51 overload
  decision; the PH2-50 entry); this file. Not in the repo: the Claude Design canvas "Loudness
  panel designs" in Rinat's claude.ai artifacts, nine artboards (full screen at 1440 × 900 with
  the needle dial in place; eight panels at 180 × 600, each with Tweaks for the simulated level
  and night; panel 5 also for the usual level), its files in the ignored `.tmp/design52/`.
- **Tests / verification:** `npx tsc --noEmit -p .` exit 0; `npx vitest run` → 45 files, 522
  passed; `npm run build` → 400.53 kB JS, 91.30 kB CSS; `bash reference/tests/run-all.sh` →
  parser 31, checker 11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Headless Edge
  on `npm run dev` (scratchpad `cdp52.mjs`; round fifty-one's fake voice `loud51.wav`;
  আরোহ-অবরোহ line 1 looping at tempo 96, the pitch check on): with each block that reached
  0.97 scaled by 1.03, "Too loud for the microphone: turn down the Gain knob on your audio
  interface or microphone, not the computer's input level." from 16.3 s to 24.4 s; with each
  such block cut off at 0.8 of its peak and halved, "Too loud for the microphone, before the
  computer's input level: turn down the Gain knob on your audio interface or microphone
  instead." from 16.3 s to 24.2 s. The canvas was not opened or looked at after publishing
  (the Design type's rule: only when asked).
- **Decisions made:** two 2026-11-04 rows (the overload warning; the panel to be redesigned);
  round fifty-one's overload row moved to HISTORY.md; Open question 6 (the microphone setup).
- **Risks or disagreements:** why the warning still showed with Windows' slider at its lowest
  is not settled: had that slider turned the sound down, the app would have heard less than a
  quarter of full scale and said nothing, so either it does not act on the Scarlett's input or
  another knob was turned (Open question 6). Three cut blocks within 2 s is a guess; the rule
  is checked only with blocks changed in the page. The canvas's artboards are unseen.
- **Next handoff:** Rinat picks a panel and answers Open question 6 (Next single action);
  Claude builds the pick (PH2-53).

### 2026-11-04 GMT — Claude (Opus 5.5) — PH2-51 loudness by note in place of the pitch gauge

- **Goal:** Rinat: "Yes, build it", to Claude's proposal answering "The pitch guage on the right
  doesn't really help me in any meaningful way. It moves too quickly for me to take that as
  feedback … I automatically take it as higher pitches comes with louder volume … is that
  possible without introducing any hardware? and ill it help do you think? How to best
  implement it? A gauge? Also does it mean i have a setup overhead everytime i start to
  practice".
- **Inspected:** the 44 takes of 25–27 Oct in `feedback/` (the prompt before: the level rose
  with pitch in every take); pitch.ts (readings through the glitch rule and the slip filter,
  `take`, `drawVoice`); lines.ts (the gauge moved by `placeGauge` between the line and full
  screen's panel); mic.ts (each hop's samples); pitch.ts `clearMarks`, which deletes every
  `data-c` on the page as a run starts: the rows first kept their note in `data-c` and lost it
  (seen in headless Edge, now `data-note`).
- **Changed:** `feat(practice): loudness by note in place of the pitch gauge, the voice thicker
  when louder` — src/core/pitch/loudness.ts (new); src/audio/mic.ts (`clip` on each reading);
  src/app/pitch.ts (`hear`, `showLoud`, the warning; `steady`, `showGauge` gone); src/app/
  lines.ts (`loudHTML`, `loudRowsHTML`, `loudBar`, `placeLoud`, `loudOn`, `loud`; a new piece
  of the voice where its width changes; `gaugeHTML`, `gaugeY` gone); src/app/app.ts
  (`loudBox`); index.html (`#fullLoud`); src/app/styles.css (`.ldm` and its rows in place of
  `.pgauge`, `.pl.checking`, `.floud`, the grid area `loud`, `--vw`); comments in full.ts and
  insights.ts; tests/unit/loudness.test.ts (new), lines.test.ts, full.test.ts; docs/ENGINE.md
  (Loudness by note; the voice thicker when louder; the gauge's section gone); docs/ROADMAP.md
  (row 51); docs/HISTORY.md (the PH2-49 entry; the gauge's two decisions); this file.
- **Tests / verification:** `npx tsc --noEmit -p .` exit 0; `npx vitest run` → 45 files, 520
  passed; `npm run build` → 399.97 kB JS, 91.30 kB CSS; `bash reference/tests/run-all.sh` →
  parser 31, checker 11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Headless Edge
  on `npm run dev` (scratchpad `cdp51.mjs`, `cdp51clip.mjs`; a fake voice on Sa from
  `genwav51.mjs`: 16 s rising from −34 to −10 dB of full scale, 5 s cut off, 16 s falling, 3 s
  at −22), আরোহ-অবরোহ line 1 looping at tempo 96, Sa C♯4, the pitch check on. Practice at 1280
  × 800 by day: the column 64 px wide and as tall as the line (216 px), rows 18 px; widened to
  80 px after the screenshots (bars 46 px); the bars filling note by note (on the way up Sa
  48.3 %, Re 51.4 %, Ga 55.1 %, Ma 58.6 %, Pa 61.6 %), the note sounding in brass; "Louder going
  up +6 dB an octave" on the way up, "Even +4" at the top, "Softer going up" −6 to −16 on the
  way down, and each round "Last round: louder going up, +6 dB an octave" and so on; the voice
  line's pieces stepping w2 → w3 → w4 up and w1 → w0 down (drawn 2.03 px at w1, 2.6 at w2 on
  the line being sung). Full screen at 1280 × 800: the panel 141 × 575, rows 115 × 34, bars 68
  × 14, names 20.5 px; with the pitch check off faint, with how to turn it on; the words as on
  Practice; by night the same. At 3840 × 2160: zoom 2.4, score 13.8 %, lines 67.5 %, loudness
  11.3 % of the width, the page 3840 × 2160. At 360 × 780 by night: Practice's column 24 px
  without names, the page 345 px wide (the scrollbar); full screen's 30 px. The fake microphone
  limits a file's loudest moments (the cut-off stretch came in as a smooth peak at 0.9757, no
  two samples the same), so no warning showed; with each block that reached 0.97 scaled by
  1.03 in the page (a stand-in for an interface cutting off at full scale): red ends on the
  notes sung then (from Re to upper Sa as the round went on), the warning under the lines and
  in full screen's panel, gone 3 s after the stretch ended; no console errors. A first run
  was cut short by a page reload: lines.ts edited while it ran (Vite).
- **Decisions made:** three 2026-11-04 rows (loudness by note in place of the gauge; the voice
  thicker when louder; the overload warning); Open question 6 removed; the gauge's two rows
  moved to HISTORY.md.
- **Risks or disagreements:** a real voice's level moves within a note more than a steady
  tone's (the median steadies the bar, not the voice line's width). The rise needs three
  notes a fourth apart, so a line on two or three neighbouring notes shows no word. Moving
  nearer the microphone within a line skews it. The warning is checked only with scaled
  samples. The Practice column takes 80 px from the beats (the gauge took 60).
- **Next handoff:** Rinat sings with it (Next single action); Claude adjusts.

### 2026-11-01 GMT — Claude (Opus 5.5) — PH2-50 full screen's glow and score list

- **Goal:** Rinat: "the glow effect on beat is also ok, but not noticeable enough, although i
  don't want it to be distracting either. maybe increase the fade out time just a tad longer.
  The score panel lists allt he past line scores. when there is a lot of lines, it show as much
  as it can fit. could it be scrollable to see the rest?"
- **Inspected:** fullfx.ts (each flash 0.92 of a beat on `cubic-bezier(.15,.6,.3,1)`: above
  half way for only the first 15 % of it); fullscore.ts (the latest 40 rows kept, newest
  prepended, `over` set only as a row came in); styles.css `.fslines` (`overflow:hidden`; on a
  phone a strip with a fade always on its right).
- **Changed:** `feat(practice): full screen's glow lingers a little longer, the score list
  scrolls` — src/app/fullfx.ts (1.25 beats, at least 220 ms, `cubic-bezier(.2,.5,.4,1)`);
  src/app/fullscore.ts (`KEEP` 500, `edges` on scroll and resize, rows in view kept as a new
  one is prepended); src/app/styles.css (`.fslines` scrolls, thin scrollbar, `overflow-anchor:
  none`, fades by `up` and `over` down the panel and along the phone's strip); docs/ROADMAP.md
  (row 50); docs/HISTORY.md (the PH2-48 entry); this file (also the Definition of done: 4K).
- **Tests / verification:** `npx tsc --noEmit -p .` exit 0; `npx vitest run` → 44 files, 504
  passed; `npm run build` → 397.09 kB JS, 91.24 kB CSS; `bash reference/tests/run-all.sh` →
  parser 31, checker 11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Headless Edge
  on `npm run dev` (scratchpad `cdp50.mjs`, the glow's `animate` calls logged and its opacity
  read each frame): আরোহ-অবরোহ at tempo 96, each flash 781 ms; first with the old curve, above
  half way for 116 ms; with the new, 183 ms (the old 575 ms flash: 91 ms, worked out from its
  curve), back to 0.20–0.21 by the next beat, peaks 0.35 and 0.43 (khali) as before. লম্বা
  স্বর line 1 looping at tempo 240, Sa on C♯4 and the fake voice on it, at 1280 × 640: with 6
  rows the list 78 px tall of 156, `over`; a mouse wheel over it scrolled it to 78 (`up`), the
  page not at all; a new row while scrolled took it to 105 (one row on, the rows in view kept);
  wheeled to the top, the next new row stayed in view at 0; at 360 × 780 the strip 175 px in
  93, scrolled along 60 px, `up over`; no console errors. A second run, cut short by a pipe
  after the glow, left a headless Edge, stopped by hand.
- **Decisions made:** three 2026-11-01 rows (the glow lingers; the list scrolls; 4K checked).
- **Risks or disagreements:** whether the glow is now enough or too much is Rinat's to see
  while singing. On a short laptop screen the list has room for only 3 rows before it scrolls
  (78 px at 1280 × 640; more at 800 tall).
- **Next handoff:** Rinat sings with it (Next single action); Claude adjusts.

### 2026-11-01 GMT — Claude (Opus 5.5) — PH2-49 full screen on a big screen

- **Goal:** Rinat: "i see in your screenshots that the proportions are good, they look good and
  all. but in my 49inch 4k tv which i use as my monitor, the main panel takes up all the space
  and the panels on the sides and top and bottom are relatively as lot thinner. not sure wht to
  do about this, i guess I just need to acccept it."
- **Inspected:** the full screen styles: the score panel at most 220 px wide, the gauge 180, the
  room 30, the title 22 px, Play 60 px, the buttons 44, the ring 150, so past a laptop's size
  only the lines grew; app code reading positions (`getBoundingClientRect`: boxes.ts, fold.ts,
  rewaz.ts, none of them inside full screen; lines.ts `fit` measures only inside `.pview`).
- **Changed:** `feat(practice): full screen drawn larger on a big screen, its panels keeping
  their shares` — src/app/full.ts (`fullZoom`; `scale` sets `zoom` on `.pview` while full
  screen is on, on each resize); tests/unit/full.test.ts (1 new); docs/ROADMAP.md (row 49);
  docs/HISTORY.md (the PH2-47 entry); this file.
- **Tests / verification:** `npx tsc --noEmit -p .` exit 0; `npx vitest run` → 44 files, 504
  passed; `npm run build` → 396.72 kB JS, 90.51 kB CSS; `bash reference/tests/run-all.sh` →
  parser 31, checker 11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Headless Edge
  on `npm run dev` (scratchpad `cdp49.mjs`), কোমল ঋ ও ধ, তীব্র মা playing from line 4 with the
  pitch check on, at 1280 × 800 / 1920 × 1080 / 2560 × 1440 / 3840 × 2160: zoom 1 / 1.2 / 1.6 /
  2.4; score panel 14.0 / 13.8 / 13.8 / 13.8 % of the width, lines 67.5 % at each, gauge 11.0 /
  11.3 / 11.3 / 11.3 %, top bar 6.4 / 5.6 / 5.6 / 5.6 % of the height, controls 9.8 / 8.7 / 8.7
  / 8.7 %; the title drawn 22 / 26 / 35 / 53 px, Play 60 / 72 / 96 / 144 px; the page the
  screen's size at each; 7 lines in view with the line being sung third (6 counted at 4K: the
  eighth's foot within 2 screen px of the panel's, whole in the screenshot); each click checked
  with `elementFromPoint` landed on its button; grown while on from 2560 × 1300 to 3840 × 2160
  the zoom went 1.44 → 2.4; after Esc no zoom; no console errors.
- **Decisions made:** one 2026-11-01 row (full screen drawn larger on a big screen).
- **Risks or disagreements:** not seen on Rinat's TV: at 2.4 times everything may look too big
  from close up, or still too small from a sofa (the 1440 × 900 base is easy to change). CSS
  `zoom` needs Chrome or Edge 128, Firefox 126 or Safari; an older browser draws it as before.
- **Next handoff:** Rinat looks at it on the TV (Next single action); Claude adjusts.

### 2026-11-01 GMT — Claude (Opus 5.5) — PH2-48 full screen's room, gauge, score and glow

- **Goal:** Rinat: "more empty space between each panels, wider pitch gauge, scoring content
  vertically centre aligned. The empty spaces could have like animated colour intentisty chagne
  based on the beats and the notes. So, an animated effect where the brightness changes based on
  the beats but its the background, behind all the panels, so you can only see this effect
  between the panels int he empty section."
- **Inspected:** app.ts (`showBeat`, `markTaal`, `highlight`: every beat shown passes through
  `showBeat` with its taal beat `q.p`, song beat `q.s`, round and tempo); taals.ts (`markAt`:
  X sam, 0 khali, a number a tali); track.ts (`eventsByBeat`); the full screen styles and
  fullscore.ts from round forty-seven.
- **Changed:** `feat(practice): full screen's panels spaced, a wider gauge, the score centred,
  a glow with the beats` — src/app/fullfx.ts (new: `initFullFx`, `beatKind`, `beatGlow`,
  `noteHue`, `noteAt`); app.ts (`fx`, `fxNote`, `fx.beat` in `showBeat`); fullscore.ts (`over`
  on the list when it overflows); index.html (`#fullFx` first in `.pview`); styles.css (the
  room, the gauge's sizes, the score centred, `.fullfx` by day and night, the phone's title
  tag hidden); tests/unit/full.test.ts (3 new); docs/ROADMAP.md (row 48); docs/HISTORY.md (the
  PH2-46 entry); this file.
- **Tests / verification:** `npx tsc --noEmit -p .` exit 0; `npx vitest run` → 44 files, 503
  passed; `npm run build` → 396.47 kB JS, 90.51 kB CSS; `bash reference/tests/run-all.sh` →
  parser 31, checker 11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Headless Edge
  on `npm run dev` (scratchpad `cdp48.mjs`, `cdp48dbg.mjs`): at 1280 × 800 day 24 px between
  and round every panel, the gauge's panel 141 px with a 44 px scale, the score's content
  centred (its middle 399 px, the panel's content box 398.5) with 1 line and with 4; the glow's
  animations logged while আরোহ-অবরোহ played at tempo 96: 17 in 10.5 s, one per beat 616–634
  ms apart, 0.75 on sam, 0.43 on khali, 0.35 between, falling to 0.20 within 0.5 s (sampled each
  frame); the count-in's 8 beats gold, then hues 40, 100, 160, 190, 250, 310, 10, 40 for S R G M
  P D N S'; stopped, 0.20 and still. The first try started the flash at the end of the beat (a
  single keyframe is the last); fixed with offset 0. By night peaks of 0.90, Ga's teal-green
  round the panels; 360 × 780 the top bar one row (two, with the Exercise tag, before hiding
  it); 780 × 360 the line being sung whole (strip 46 px); no console errors.
- **Decisions made:** two 2026-11-01 rows (the room, gauge and centred score; the glow).
- **Risks or disagreements:** not seen by Rinat or on a real phone: whether the flashes are
  pleasant or too much while singing (strengths and the resting glow are easy to change), and
  whether they keep time on a phone (they start when each beat is shown, as the lines light).
  The 24 px of room and the wider gauge leave the lines 864 px of a 1280 px laptop: a 16-beat
  line still fits on one row there.
- **Next handoff:** Rinat looks at it while singing (Next single action); Claude adjusts.

### 2026-11-01 GMT — Claude (Opus 5.5) — PH2-47 full screen as five panels

- **Goal:** Rinat sent a sketch of full screen: a top "Panel with title, other details,
  remaining time, rewaz details, remaining time for rewaz etc."; on the left a "Scoring section,
  cumulative score and fun animated graphics"; the "Main window with lines, notes etc." in the
  middle; a "Pitch guage" on the right; at the foot a "Panel with play, pause, stop, restart,
  pitch, record etc"; "Use common sense as well in making it look good, interesting, engaging
  and fun. If any of the things i mentioned here doesn't make sense, tell me. The percentages
  are not rigid."
- **Inspected:** pitch.ts (`showAverage`, `lineDone`, `startRun`, `turnOff`, `showGauge`,
  `draw` and the note expected from `tracker.live()`); lines.ts (`gaugeHTML`, `placeGauge`,
  `gaugeOn`, `gauge`, `layout`'s `--gw`, `fit`, the ResizeObserver, the taal figure's size);
  track.ts (`summary`: no average under 4 notes sung); index.html (`.pview`, the deck's
  `#recBtn`); styles.css (the full screen block, `.pgauge`, `.tf`, the colour tokens); the
  screenshots of round forty-six.
- **Changed:** `feat(practice): full screen as five panels, a score panel and a tall gauge` —
  src/app/fullscore.ts (new: `initScorePanel`, `scoreWord`, `streakOf`); pitch.ts (`panel` on
  the host: each line's score, the average, cleared on a new run and on turning the check off;
  the note expected to the gauge); lines.ts (`gaugeBox` on the host, `.pgx` in `gaugeHTML`, the
  gauge placed in its panel and faint while off, `fit`'s least strip for a wrapped line, the
  ResizeObserver fitting again in full screen); app.ts (`initScorePanel`, `gaugeBox`); full.ts
  (Record me moved too; the header comment); index.html (`.ptop` round the two bars,
  `#fullScore`, `#fullGauge`); styles.css (the full screen block rewritten as a grid of
  cards; the score panel; the gauge's panel; upright, phone and short screens);
  tests/unit/full.test.ts (3 new, 1 changed); docs/ENGINE.md (the gauge); docs/ROADMAP.md
  (row 47); docs/HISTORY.md (the PH2-45 entry); this file.
- **Tests / verification:** `npx tsc --noEmit -p .` exit 0; `npx vitest run` → 44 files, 500
  passed; `npm run build` → 395.50 kB JS, 89.64 kB CSS; `bash reference/tests/run-all.sh` →
  parser 31, checker 11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Headless Edge
  (the browser pane hidden) on `npm run dev`, scratchpad `cdp47.mjs`, a stand-in screen lock
  and a fake microphone playing a steady C♯4 with Sa set to C♯4: at 1280 × 800 day the top
  panel 1256 × 51, the score panel 179 × 623, the lines 944 × 623, the gauge 109 × 623, the foot
  78 px with Check my pitch, Restart, Play, Stop and Record me; the pitch check off: "Turn on
  Check my pitch", the ring and gauge faint; কোমল ঋ ও ধ, তীব্র মা from line 6: line 6 13, "13
  Average", the note expected গা by the gauge's middle, "8 This run" on Stop; লম্বা স্বর line 1
  looping at tempo 200: four lines at 100, "100 Superb!", the burst, "4 in a row", the first
  starred; lines 1–2: Re at 0 ending the streak, "50 This run"; a rewaz from its bar: its bar
  in the top panel (109 px), the panel cleared, the break shown. 360 × 780 night: the score
  strip 344 × 66 under the lines, the gauge in the line; 780 × 360: the line being sung whole,
  strip 47 px (56 and cut before the change); 768 × 1024: stacked, 7 lines; 1280 night: 7 lines;
  Esc: the deck's Play, Check my pitch and Record me back. No console errors.
- **Decisions made:** five 2026-11-01 rows (the five panels; the score panel; the gauge's
  panel; stacking upright; a wrapped line's strip).
- **Risks or disagreements:** not tried on a real phone or with a real voice: whether the
  animations distract while singing (they move only as a line ends), whether the words suit
  Rinat, and whether 85 is the right line for a streak. The average needs 4 notes sung, so a
  song of long held notes shows "–" for its first lines. With the side panels, the lines are
  narrower: a 16-beat line wraps sooner on a small laptop. On a phone held upright the score
  strip takes about 70 px from the lines.
- **Next handoff:** Rinat sings with it on a laptop and a phone (Next single action); Claude
  adjusts what Rinat says.

### 2026-10-31 GMT — Claude (Opus 5.5) — PH2-46 full screen while practising

- **Goal:** Rinat: "an option to go full screen when a song is playing or a rewaz is ongoing …
  just the practice window with notes, the play, pause, stop, restart button. and a much larger
  area to show the vertical pitch visualisation. What else should be there? Let's plan first";
  then, on Claude's plan: "pitch drawn choise - A", "Rewaz to not open full screen by default",
  "even in full screen view, show the practice page notes window … whatever is chosen in the
  practice page, have the full screen show the same thing", "it is important to see the scroes of
  each lines and the cumulative scroe live as i sing", "The rest is all ok, please go ahead".
- **Inspected:** index.html (the deck's `.transport` and `#micBtn`, `.sheetHead`, `#rwBar`,
  `#pl` and its foot); lines.ts (`layout`: `--plh` from the line being sung, the next and the
  median small line; `scrollTo`, `current`, `gridFor`, the gauge as the line's third column; the
  number box's taal figure, whose min-height sets the line's height when the strip is short);
  app.ts (`lines.current` at 7 places, `wake`/`unwake`, `userToggle`, `switchTab`); rewaz.ts
  (`next`'s break countdown, Skip); pitch.ts (`#pScores`, `gaugeOn`); styles.css (deck, `.play`,
  `.tbtn`, `.micbtn`, `.dense`).
- **Changed:** `feat(practice, rewaz): full screen while practising` — src/app/full.ts (new:
  `initFull`, `whereText`); lines.ts (`full()` on the host, `fit`, `axis`, `axisNotes`, `dense`
  set before measuring and in full screen, `scrollTo` keeping the line being sung whole);
  app.ts (`setLine`, `wherePass`, `full`, `wake` asking once, `unwake` held while full screen is
  on, `switchTab` leaving it, `userToggle` → `rewaz.now()`); rewaz.ts (`showCard`, `itemWhat`,
  `now`); index.html (`.pview` for the inline grid, `#fullBtn`, `#fullWhere`, `#rwFull`,
  `#fullBreak`, `#fullCtl`); styles.css (the full screen block, a short screen's); tests/unit/
  full.test.ts (7); docs/ENGINE.md (the wake lock); docs/ROADMAP.md (row 46); docs/HISTORY.md
  (the 2026-10-30 entry); this file. Also in it, this file's earlier row on the line numbers
  staying grey (a decision with no code).
- **Tests / verification:** `npx tsc --noEmit -p .` exit 0; `npx vitest run` → 44 files, 497
  passed; `npm run build` → 392.70 kB JS, 81.85 kB CSS; `bash reference/tests/run-all.sh` →
  parser 31, checker 11, join-split 10, rhythm 12, tanpura 5, exercises 12 valid. Headless Edge
  (the browser pane was hidden) on `npm run dev`, scratchpad `cdp46.mjs`, a stand-in screen lock
  and a fake microphone playing a steady tone (`--use-file-for-fake-audio-capture`), an exercise
  of 13 lines at 7 lines shown: at 1280 × 800 day, full screen 1280 × 800 exactly, the header,
  deck, tabs, settings, takes and progress hidden, the deck's four buttons in the foot strip
  (72 px) and back in the deck after Esc; 7 lines in view with the line being sung 3rd (lines
  4–10 playing from line 6, "Line 6 of 13", "0:46 left"), its strip 175 px (Practice's at that
  size: 120), names up its side; with the pitch check on, "6 · Average so far", lines 6 and 7
  scored 0 and 12, the gauge 84 px wide, the strip 116–126 px; F on and off; 5 lines with the
  2nd being sung: 279 px; the screen lock held while paused and stopped in full screen, let go
  after Esc. A two-item rewaz put full screen from its bar (the focus moving to Exit full
  screen): the strip 350 px, the break card "Next · 2 of 2", the title, "Lines 1–2 · 2 rounds ·
  tempo 240", "4", Play in it starting item 2, full screen still on at "Rewaz done · 2 items in
  15 s". 360 × 780 night: 360 wide, 7 lines with the line being sung 3rd, the strip 313 px, the
  foot strip 70 px in one row; 780 × 360: the line being sung whole (strip 56 px). 1280 × 800
  night: the strip 135 px. No console errors.
- **Decisions made:** five 2026-10-31 rows (full screen; the tall strip; the lines as Practice
  shows them, the others compact; the rewaz and its breaks; Play in a break).
- **Risks or disagreements:** not tried on a real phone: the browser's own full screen (Android
  Chrome), the iPhone filling the window instead, the back gesture leaving it, the screen kept
  on while paused. Headless Edge cannot show whether the browser went truly full screen. On a
  1280 × 800 laptop at 7 lines with the pitch check on, the strip is about 120 px; 5 lines give
  about 280; a phone on its side leaves room for the line being sung alone. The other lines'
  own strips are hidden in full screen (a line tapped open still shows its voice); if Rinat
  misses them, they could come back small. Play in a rewaz break now starts the next item
  everywhere, not only in full screen.
- **Next handoff:** Rinat uses full screen on a phone and a laptop (Next single action); Claude
  adjusts what Rinat says.

### 2026-10-31 GMT — Claude (Opus 5.5) — PH2-45 the time left; My progress under the takes; the library first; notes in ink

- **Goal:** Rinat: "add total remaining time on rewaz bar and the songs remaining time next to
  the title in practice page when a sog is playing"; "Re-order pages - bring Music library at
  first and then practice"; "At the end of the practice page where my takes section is - similar
  to that, have a way to show the data/progress of that song as well there"; "the notes sa re ga
  ma etc in the practice window - make them high contrast so they are more visible. so instead
  of grey, make them white/black depending on the day/night mode. maybe the same colour as the
  line numbers".
- **Inspected:** transport.ts (`start`, `tick`: the section, rounds, `gap`, `brkPre`, the
  count-in after a break, `liveTempo`); app.ts's `frame()` (beats, breaks and the end taken from
  the queue), `stop`, `pause`; rewaz.ts's runner (`go`, `next`, `showBar`); routine.ts's
  `routineSeconds`; progress.ts and songreport.ts (`songSummary`, `songFindings`); the takes box
  in index.html; styles.css's `.pnt` (`--ink-2`) and `.pln` (`--ink-2`, the line being sung
  `--ink`); `clockText` in take.ts (reused).
- **Changed:** `feat(practice, rewaz)` b117050: transport.ts (`secondsLeft`), routine.ts
  (`routineSeconds` from an item), rewaz.ts (`rewazLeft`, `#rwLeft`, `Rewaz.left`), view.ts
  (`leftText`), app.ts (`leftAt`, `showLeft`, `renderSongProgress`, the section's buttons;
  `openSongReport` and `saveSongForAI` saying where asked), progress.ts (`songProgressHTML`,
  `showSong`), songreport.ts (`songHeadline` taken out of the page), store.ts (`TABS`),
  index.html (the tabs, `#songLeft`, `#rwLeft`, `#progBox`), styles.css, timeleft.test.ts. This
  commit: ENGINE.md (Transport → The time left), ROADMAP row 45, HISTORY (the 2026-10-28 entry),
  this file.
- **Tests / verification:** `npm run typecheck` exit 0; `npm test` → 43 files, 490 passed (10
  new: every beat's and break's time plus its time left equals the end entry's, with 3 rounds
  and 2 s breaks, the tempo trainer, a line at half speed, a song not looped and the lines to
  practise; a loop with no end; `leftText`; `rewazLeft`; My progress empty, full and without
  scores; the tab order); `npm run build` → 388.31 kB JS; `bash reference/tests/run-all.sh` →
  parser 31, checker 11, join-split 10, rhythm 12, tanpura 5 passed, 12 exercises valid. The
  browser pane (hidden, so no frames drawn): the tabs Music library | Practice | …, the notes
  `rgb(236, 235, 229)` at night. Headless Edge on `npm run dev` (scratchpad `cdp45.mjs`), with
  Scale open and 7 seeded sessions, screenshots seen: at 1280 px day the notes and the line
  being sung's number both `rgb(27, 28, 36)`; playing, the title 0:15, 0:14 … 0:10 left a second
  apart; paused 0:10 and 0:10 1.5 s later; Stop hid it; Loop ticked, "0:13 left in this round";
  a rewaz of two items (2 rounds and 1, tempo 220, a 3 s break) sampled each second: 0:14 … 0:08
  left in all with the song 0:06 … 0:00, then 0:08, 0:07, 0:06 through "Next … starting in 3 s",
  then 0:05 … 0:00 with the song the same, hidden at "Rewaz done · 2 items in 17 s"; My progress:
  "Sessions 7 on 7 days", "18 min", "Latest score 81 best 85", "Getting better: from about 66
  to about 82.", the chart, the latest 5 sessions. At 360 px night: the page 360 px wide, the
  section 328 px, the rewaz bar "0:12 left in all" with Skip and Stop rewaz on its second line;
  See all in Progress opened Progress with Pitch on Scale. No console errors.
- **Decisions made:** five rows (the time left beside the title; the rewaz's in its bar; My
  progress; the tab order; the notes in ink).
- **Risks or disagreements:** the rewaz's total is exact for the item playing but estimated for
  those after it (each song at its own tempo, as the routine's length is), so it can jump a
  second or two when the next item starts (here it did not). The countdown follows a tempo
  change at the next beat. Not seen in Firefox or Safari, nor on a real phone. The line numbers
  stay grey but for the line being sung: Rinat said "maybe the same colour as the line numbers",
  and the one being sung is already in ink, so the others were left; asked in the reply.
- **Next handoff:** Rinat plays a song and runs a rewaz to see the times; opens My progress;
  says whether the line numbers should be in ink too.

### 2026-10-30 GMT — Claude (Opus 5.5) — PH2-44 the rewaz on a refresh; items dragged and ticked; the library as a table

- **Goal:** Rinat, with a screenshot of two routines' items saying "This song has been
  deleted": "if i refresh the page, the rewaz initially shows as all songs were deleted. if i
  collapse/uncollapse it all comes back. so, no data is lost but something is not wired up
  correctly"; "Rewaz songs have up and down buttons to re-order but it would be much better if
  it was possible to drag and drop to reorder"; "Add selection checkbox on each entry of Rewaz
  so they can be deleted together"; "When adding songs in rewaz, the list appears with the
  titles, but other details like tags/labels etc could be writtent lightly net to the title so
  they are easy to find"; "Add selection checkbox on each line in the music library as well -
  basically add all the bells and whistle of tables in the music library ... Click the title
  should not take it to practice, only the practice button should. clicking the line should
  just select it, so the checkboax gets checked"; "In the each song of Rewaz, the width of the
  title varies. this makes it chaotic and sometimes the line bleeds into a second line. keep
  the title dropdown width a fixed amount".
- **Inspected:** app.ts's `init()` (`switchTab(prefs.tab)` draws the tab before `initStore()`
  reads the songs, and `renderLibrary` redrew only the picker and the library, so Rewaz and
  Progress kept a drawing made with no songs until drawn again); rewaz.ts (items moved by up
  and down buttons, no ids); songs.ts (the title a button that opened the song); takes.ts's tick
  boxes; styles.css's `.rwfields` (a wrapping row, each select as wide as its text).
- **Changed:** `feat(library, rewaz)`: app.ts (`renderLibrary` draws Rewaz and Progress too;
  `deleteSongs`, `setFavs`, `exportSongs`, `routineChoices`, `addToRoutine`), routine.ts
  (`moveItems`, `stepAt`), rewaz.ts (the tick box and the number as a drag handle on each item;
  `tickBarHTML`; dragging by pointer events; the picker's `detailsOf`), songs.ts (`lrow ltk`
  rows, the headings' tick boxes, `libSelHTML`, the bar's wiring), view.ts (`tickHTML`,
  `showMixed`, shared with takes.ts), fold.ts (`lead` before a heading's grip), index.html
  (`#libSel`), styles.css (the item's columns by container queries, the phone layout, the
  library's ticks and bar), rewaz and library tests. This commit: DATA.md (Export of the
  ticked), ROADMAP row 44, HISTORY, this file.
- **Tests / verification:** `npm run typecheck` exit 0; `npm test` → 42 files, 480 passed (new:
  the tick bar; moving items and the ticked ones; the picker's details and find text; the "to"
  column's class; the library's rows and heading ticks; the bar's states); `npm run build` →
  381.96 kB JS; `bash reference/tests/run-all.sh` → parser 31, checker 11, join-split 10,
  rhythm 12, tanpura 5 passed, 12 exercises valid. Headless Edge on `npm run dev` (the pane
  hidden), measured and screenshots seen: a refresh on Rewaz with two routines saying only the
  item whose song is gone is deleted (before: every one of the user's); at 1150 px (list 1073
  px) the fields in columns, the song 223 px wide in every row (352 px with no "to" column),
  rows 77 px; two ticked, item 4 dragged to the top (t3, t0, t1, ex, gone; the ticks
  following), the ticked pair dragged to the end, ↓ and ↑ on a number; Remove asked, Keep,
  Remove ("Removed 2 items from the routine."); the add list "Tagore · slow · Keherwa",
  "tagore" finding 2; columns at 1082 and 1280 px, wrapping at 900 px. The library at 1280 px
  day: a tap on a title ticking its row, Shift and a tap ticking a run (no text selected), a
  tick box unticking; Add to rewaz listing Daily warm-up, Song practice and A new routine,
  "Added 2 to ‘Song practice’…"; a tap elsewhere closing the menu; Favourite, then
  Unfavourite; the Exercises heading ticking 12; Delete asked "Delete these 2 songs? The
  built-in exercises stay.", Escape, Delete → "Deleted 2 songs."; the bar at the top while
  scrolled; Escape unticking; Practise opening Practice. At 360 px night: Export saving
  "2026.10.30_17.15.50 - 2 songs - Data.json" with the 2 songs; the menu 16–344 px; A new
  routine "My rewaz" made and opened; rewaz rows 269, 326, 270 px (312, 369, 313 before the
  phone layout); the page 360 px wide. Both views at 1280 px day and night; no console errors.
- **Decisions made:** five rows (rewaz items dragged; ticked and removed together; the add
  list's tags and taal; the fields in columns; the library as a table).
- **Risks or disagreements:** dragging was tried with a mouse in Edge (Chromium) through the
  DevTools protocol, not with a finger on a real phone (the number has `touch-action: none`, so
  a drag there should not scroll). Ticks are kept by place, not saved: a reload clears them.
  On a phone an item is still about 270 px tall (seven fields). A tap on a library row now
  ticks it where it used to open the song.
- **Next handoff:** Rinat refreshes on Rewaz; drags an item, ticks and removes some; adds songs
  to a routine from the library's bar; says whether the library works better as a table.

### 2026-10-28 GMT — Claude (Opus 5.5) — PH2-43 a grid for each line; Sa on its key; a break for each item; fader caps

- **Goal:** Rinat: "make the sliders like a sliding know similar to reaper of FL studio instead
  of the circle" (with screenshots of FL Studio's and Reaper's faders); "I got a notification
  from github saying something failed?"; "is there MCP for reaper or FL studio?"; "The note by
  note shows my Sa as c not c#"; "in rewaz page, make it so that the break between rounds can be
  set for each song/exercises. so put the text box in each line instead of at the top. Break
  between items can stay where it is"; "the upper and lower notes and the voice line is not
  demonstrating my performance properly ... please make it so that the grid is more zoomed in.
  Maybe the logic could be that for each line, the grid covers a little more than the highest
  and lowest note in that line and it changes with each line. if there is a better logic, then
  tell me or just go with that."
- **Inspected:** the public API's runs: `40680802173` (`80aca47`) failed at the type-check, the
  test fixed in `f6f9e3e`; `40681066615` and `40681294442` green since. The registry of
  connectors (nothing for either); a web search: community MCP servers for REAPER (OSC,
  ReaScript or python-reapy) and FL Studio (its MIDI scripting, a virtual MIDI cable), none
  installed. lines.ts (`songRange`: one strip per song since 2026-10-19), notekeys.ts (Sa as C),
  routine.ts and rewaz.ts (`roundGap` the routine's), the deck's slider rules in styles.css.
- **Changed:** `feat(practice)`: lines.ts `lineRange` and `MIN_SPAN` (each line's strip from its
  lowest note sounding to its highest, a semitone beyond, 600 cents at least, widened evenly by
  semitones), lines tests. `feat(progress)`: notekeys.ts (`keyOfHz`, `mainKey`, `saOnText`; the
  keys drawn with Sa on key `saKey`; a phone's black keys named, 11 px), progress.ts (a song's
  `saKey`, the most-sung key), report.ts, dayreport.ts and songreport.ts (each session's played
  Sa, or the song's now), app.ts (`asPlayed`: a built-in exercise in your Sa, shared by
  sessionInput, songInput and Progress's host), session tests. `feat(rewaz)`: routine.ts
  (`roundGap` on RoutineItem; a routine's own read onto its items; `roundGapOf(item)`,
  `routineSeconds`), rewaz.ts (the field on each item after Rounds, the routine's taken out),
  store.ts, breaks and rewaz tests. `feat(deck)`: styles.css (fader caps, the slot). This
  commit: ENGINE.md, DATA.md, ROADMAP row 43, HISTORY, this file.
- **Tests / verification:** `npm run typecheck` exit 0; `npx vitest run` → 42 files, 476 passed
  (new: each line's range, widened and held over; the keys on C♯ and C, `keyOfHz`, `mainKey`,
  `saOnText`, Progress's, a session's and a day's keys on C♯; an item's break, its field, an
  old routine's read onto its items and saved there); `npm run build` → 370.47 kB JS; `bash
  reference/tests/run-all.sh` → parser 31, checker 11, join-split 10, rhythm 12, tanpura 5
  passed, 12 exercises valid. Headless Edge on `npm run dev` (the pane hidden), 1280 px day and
  360 px night (page 1265 and 360 px wide): the sliders' fader caps, a press near each end
  moving it (rhythm 0.7 → 0.96, tempo 110 → 232, drone 0 → 0.89); a fake microphone wandering
  ±25 cents round C♯3, the long-notes exercise at Sa C♯4: the lines' ranges −300..300,
  −100..500, 100..700, 200..800, 400..1000, 600..1200 cents, the line being sung with 5
  semitone lines and the voice drawn on them; a routine with a 3 s break on item 1 (line 1, 2
  rounds at 240): the bar "round 2 of 2 starting in 3 s", 2 s, 1 s, then "round 2 of 2", then
  "Next: … 2 of 2 · লম্বা স্বর · starting in 2 s"; an old routine's break of 6 s shown on both
  its items, no routine-wide field; item 2 set to 5 stored on the item; Progress's Note by note
  "with Sa on C♯, the key they were played in", the keys w4 w11 b0 b2 b5 b7 b9 b12.
- **Decisions made:** four rows (a strip for each line; Sa on its key; a break for each item;
  fader caps), the knobs row moved to HISTORY.
- **Risks or disagreements:** a voice more than a semitone beyond a line's notes is drawn at
  the strip's edge; notes move height from one line to the next, as they did before
  2026-10-19. Progress takes a song's Sa as it is now (the log keeps no Sa); the reports use
  each session's own. On C♯ most notes are black keys, narrower than white ones. The fader
  caps were seen in Edge (Chromium) only, not Firefox or Safari (their own rules are in place).
  No MCP server was installed: each is third-party code to run on Rinat's computer.
- **Next handoff:** Rinat sings with the new grid and says whether it shows the voice's ups and
  downs; tries the fader caps, Note by note on C♯ and a break on one rewaz item; says whether
  to set up a REAPER or FL Studio MCP server.

### 2026-10-28 GMT — Claude (Opus 5.5) — PH2-42 the octave the guide is heard in; short takes; bigger knobs; 27 Oct whole

- **Goal:** Rinat: "make the slider handles a lot bigger so they are easy to click on"; "if
  the length of the recording is less than 15% of the length of the track that is being sang,
  then discard that recording. If such logic is not possible, then just discard anything less
  than 5 seconds"; "there is definitely something wrong with the scale. I hear myself match with
  the second octave from left in the keyboard ... When i tried octaves must match ... i had to
  go really high ... but my singing i think, is matching with the current octave ... Please
  investigate"; and 27 Oct's day file saved again.
- **Inspected:** 27 Oct's new file: 29 of 29 sessions with detail, every song and exercise at
  Sa C♯4, `octave_sung_against_the_notes` −1 throughout. A take of the long-notes exercise
  through the app's detector (scratch rolldown bundle of mpm.ts): the held notes at 138.1,
  155.2, 173.6, 184.2, 207.3, 232.9, 262.3 and 279.4 Hz, so Sa on C♯3 (the second octave of a
  61-key keyboard). The reed sets (harmonium.ts): 2 and 3 reeds have a bass reed at half the
  frequency; the reeds summed as built, with the set's lowpass, through the detector at Sa
  C♯4: 1 reed 277.18 Hz, 2 reeds 138.48 Hz, 3 reeds 138.54 Hz. So the default guide is heard
  at C♯3, where Rinat sings, while the octave rule judged against C♯4. The earlier finding that
  the exercises played in C4 on 27 Oct came from the file: without a session's detail, a built-in
  exercise was described with its stored Sa (C4), not the Sa it plays in (`mySa`). The 52 takes'
  lengths: eight of 3.6–9 s. The 27th's detail analysed with the scratch scripts of the review
  (day average 59, the best of the three; upper Re in songs −37, −30, −9 cents on 25, 26, 27 Oct,
  upper Sa −11, −12, −3; lower Pa still +117 cents; the same wrong notes as before in পুরানো
  lines 4, 8, 12, nisha lagilo re lines 14 and 18, আমারও পরানো line 19; আমার হিয়ার lines 14 and
  20 up to 62 and 58); the singing feedback went to Rinat in chat.
- **Changed:** `32ecdc8` (fix(pitch)): track.ts (`judged`, the tracker's `below`, the octave
  found among 0 and −1), pitch.ts (`host.below()`, the voice drawn by the octave found, `below`
  kept), session.ts, report.ts, insights.ts (timing and the note: "with the guide's bass reed"),
  aifile.ts (`octave_below_counts`, the brief), app.ts (`below`: 2 or 3 reeds, the guide on the
  device and not off), index.html (the tooltip, the scoring note), pitch-track and session tests.
  `4efe101` (fix(progress)): app.ts `sessionInput` gives a built-in exercise your Sa. `d983c4c`
  (feat(takes)): take.ts (`keepsTake`, `MIN_TAKE_SHARE`), app.ts (`track` on the take being
  recorded, from `playSeconds`), takes tests. `6c77887` (feat(deck)): styles.css, the sliders'
  knobs. This commit: ENGINE.md (reed sets, the octave sung in, takes), DATA.md, ROADMAP row 42,
  HISTORY (the PH2-40 entry), this file.
- **Tests / verification:** `npm run typecheck` exit 0; `npx vitest run` → 42 files, 472 passed
  (new: `judged`; the octave below counted with a bass reed and not without, nor an octave above
  or two below; the voice drawn in −1 and only −1 or 0; the detail, report note, timing and file
  with `below`; `keepsTake` on Rinat's take lengths); `npm run build` → 369.60 kB JS; `bash
  reference/tests/run-all.sh` → parser 31, checker 11, join-split 10, rhythm 12, tanpura 5
  passed, 12 exercises valid. Headless Edge (the pane hidden), a fake microphone holding 138.59 Hz
  (scratch WAV), the long-notes exercise at Sa C♯4 with Octave must match: on `npm run dev` with 3
  reeds its Sa scored 100 at +0.2 cents, the detail `below` true, octave −1; with 1 reed 0 at
  −1199.9; the live site (the old build) with 3 reeds 0 at −1199.9. Takes on `npm run dev`: a 20 s
  play of the 115 s exercise kept (20.3 s), a 6 s play "That play was too short to keep as a
  take.", 5 s of line 1 looped (7 s a round) kept (5.3 s); then an exercise's log entry without
  detail: the day's For AI gives it "C♯4 (Black 1), middle octave". The sliders at 1280 px day
  and 360 px night (page 360 px wide): 30 px knobs on the grooves, a mouse press near each end
  moving it there (rhythm 0.7 → 0.98, tempo 110 → 236, drone 0 → 0.96). CI run `40680802173`
  (`80aca47`) failed at the type-check: the session test read `ins.behind` (Insights has
  `ins.timing.behind`), which passed in Vitest as undefined is not null; `f6f9e3e` (test) checks
  `ins.timing.behind`, failing without `below` in `bestShift` and passing with it; CI run
  `40681066615` green, the live site serving `index-UUFnttpw.js` as built here.
- **Decisions made:** three rows (the octave below with a bass reed; takes from 15 %; the knobs).
- **Risks or disagreements:** the octave rule now accepts two octaves with 2 or 3 reeds, as the
  guide sounds both; a strict check of one octave needs 1 reed (the tooltip says so). The knobs
  were seen in Edge (Chromium) only, not Firefox or Safari (their own rules are in place). A take
  stopped in its count-in on a short looped line can still be kept (3 s floor). Rinat's songs stay
  at Sa C♯4 as named: the guide's keys and a MIDI keyboard play C♯4, the bass reed C♯3.
- **Next handoff:** Rinat ticks Octave must match and sings as usual; says whether the slider
  knobs are easy to grab on the laptop and the phone; turns the Scarlett's gain down.

### 2026-10-28 GMT — Claude (Opus 5.5) — review of 25–27 Oct; PH2-41 a day's sessions read whole

- **Goal:** Rinat, with three days of day files and 52 takes in `feedback/`: "review them and
  provide feedback"; "let me know if i shouldn't bother with providing the recorded wav files";
  then, to the review's finding that 27 Oct's file had the detail of 1 of 29 sessions: "Yes, fix
  it".
- **Inspected:** the three day files (scratch Node scripts, deleted): scores by song and day,
  every note's result by note of the scale, interval, length and place in the phrase, long notes
  second by second, lines weak on two days, notes sung as a neighbouring note on both 25 and 26
  Oct; all 52 takes' levels; four takes through the app's detector (rolldown bundle of
  src/audio/dsp/mpm.ts), lined up with their sessions (offsets 3.71–11.15 s, 99.3–99.7 % of
  readings within 30 cents). The singing feedback went to Rinat in chat. The lost detail: the 25th
  and 26th files had all 15 each, the 27th 1 of 29; the 27th's file was made first (10:20:33,
  then the 26th at 10:20:37 and the 25th at 10:20:40). `dayInputs` reads a day's sessions in
  parallel, and `sessionsDB` set its flag before awaiting the store, so every caller but the
  first got null at that moment; `takes()` had the same pattern (and `renderTakes` read the
  store directly once the flag was set).
- **Changed:** `92dfda7` (fix(sessions)): db.ts (`openOnce`), app.ts (`sessionsDB` and `takes` through
  it; `keepSession` says under the lines when a run with the pitch check could not keep its
  detail), tests/unit/db.test.ts (new). Docs: DATA.md (the stores opened once; the message),
  ROADMAP row 41, HISTORY (the PH2-39 entry), this file (with the review's note in Current
  state).
- **Tests / verification:** `npm run typecheck` exit 0; `npx vitest run` → 42 files, 469
  passed (db.test.ts's first test failed with the old pattern in `openOnce`: "expected [ { name:
  'sessions' } ] to have a length of 29 but got 1"); `npm run build` → 368.75 kB JS; `bash
  reference/tests/run-all.sh` → parser 31, checker 11, join-split 10, rhythm 12, tanpura 5
  passed, 12 exercises valid. The browser pane on `npm run dev`: two sessions of লম্বা স্বর
  played (both details in IndexedDB); before the fix, after a reload, the day's For AI as the
  first use: `sessions_with_detail` 1 of 2, `detail_kept` [true, false], and saved again 2 of
  2; after the fix, after a reload, 2 of 2 at once, the Voice page's takes drawn, no errors;
  the two test sessions deleted afterwards. Headless Edge on `npm run dev` with a fake
  microphone, the pitch check on, an exercise played 17 s and stopped: with the sessions'
  `put` throwing, the run logged, its detail not kept, `#pMsg` "This run’s note-by-note detail
  could not be kept: this browser would not store it. The session itself is still in
  Progress." beside Report and For AI (360 px night, page 360 px wide; 1280 px day); with `put`
  working, the detail kept and the usual message.
- **Decisions made:** one row (each store opened once; a detail not kept said).
- **Risks or disagreements:** the message is shown only for runs with the pitch check (the
  detail of a run without it is the song as played and its settings). The review's other
  findings (the exercises in C4 on 27 Oct; the Scarlett's gain) wait on Rinat. The review's
  claims rest on the 25th and 26th's detail (the 27th's lines only), and four of the 52 takes
  were lined up, not all.
- **Next handoff:** Rinat saves 27 Oct's For AI again; answers on the exercises' C.

### 2026-10-26 GMT — Claude (Opus 5.5) — PH2-40 rewaz breaks counted; the lines as in a rewaz; a song list that folds

- **Goal:** Rinat: "get rid of the break between rounds in the top panel. Just in the rewaz is
  good enough"; "The break between rounds in Rewaz doensn't show countdown, the break between
  songs does"; "Tell me what is this drone thing? … how does one use it? what are the
  benefits?" (a question: answered in chat); "The first panel in the header, in the lines to
  practice - adopt the same kind of UI as in the rewaz section. where it says the whole song when
  the first to last line is selected and only specifies the lines otherwise"; "The drop down to
  choose current song … is it possible to make it collapsible by song and exercises? i found
  myself spending time looking for songs and the list was too long".
- **Inspected:** the Guide panel's `#loopGap` and its wiring; app.ts's `frame()` (a break's
  "Break N" in the line's box) and rewaz.ts's bar (its round set from beats only, so through a
  break it kept "round 1 of 3", while the break between items counts down "starting in 2 s");
  a rewaz item's lines (`itemRowHTML`: "The whole song", or a line and "to"); the deck's
  `#fromLine` and `#toLine` and every reader of them; the song picker, a native `<select>`
  with optgroups (`libraryHTML`), which cannot fold.
- **Changed:** index.html (the Guide panel's row gone; the lines' pickers; the song picker's
  button, list and find box), app.ts (no `loopGap`; `rewaz.rest` from a break and its count-in;
  `pickedLines`, `renderLineSelects`, `setLinePick` and the pickers' handlers; `initSongPick`
  in place of the select's), rewaz.ts (`roundText`, `rest`; an item's lines from the first to
  the last kept as the whole song, drawn again with the focus on its lines), routine.ts
  (`wholeIfAll`), view.ts (`linesPicked`; `libraryHTML` removed), songpick.ts (new:
  `songPickHTML`, `initSongPick`), store.ts (prefs `pickFold`; `loopGap` no longer kept),
  styles.css (the picker); tests (picker.test.ts new; breaks.test.ts's prefs test; the
  differential comparison of the old picker removed). Docs: ENGINE.md (the Lines to practise;
  the break between rounds), DATA.md (prefs `loopGap`, `pickFold`; an item's `from`, `to`),
  ROADMAP row 40, HISTORY (the PH2-38 entry), this file (with the record of 2026-10-23's answer
  on built-in exercises, waiting since then).
- **Tests / verification:** `npm run typecheck` exit 0; `npx vitest run` → 41 files, 467
  passed; `npm run build` → 368.61 kB JS; `bash reference/tests/run-all.sh` → parser 31,
  checker 11, join-split 10, rhythm 12, tanpura 5 passed, 12 exercises valid. Headless Edge on
  `npm run dev` (the pane hidden), each step measured and the screenshots seen. A routine
  (ex-scale line 1, 3 rounds at 200, 3 s round breaks, then ex-long-notes after 2 s): the bar
  "round 1 of 3", then "round 2 of 3 starting in 3 s", "2 s", "1 s" a second apart beside the
  box's Break 3 … 1, "round 2 of 3" through In 8 … In 1, the same before round 3, then "Next: …
  starting in 2 s". Practice (ex-alankar, 9 lines): no `#loopGap`; "The whole song", "to"
  hidden ("26 s long"); line 3 picked → "to" offers lines 3 to 9 at line 3 ("line 3: 3 s"); to
  5 → "lines 3–5: 10 s"; from 4 and then from 1 keep 5; to the last → "The whole song", "to"
  gone, the focus on the first picker; lines 2–3 looped at 240: In 6 … Now on 2 and 3, Round 2
  on 2, no break. A rewaz item of ex-scale (2 lines) from line 1 to 1, "to" line 2 → "The whole
  song", stored with no `from` or `to`, the focus on its lines; another from 2 to 2, from
  line 1 → the whole song. The song list with 14 seeded songs: 26 titles under "Exercises 12"
  and "My songs 14" (the library's order), the open exercise focused and ticked; ↓ to the next,
  End to the last, Home to the find box; a letter typed on the list goes into it ("l": 2 found),
  "long": none, said; "সোনার" and Enter open আমার সোনার বাংলা, the focus back on the button.
  Folding Exercises closed the whole list at first (the outside-tap check looked at the heading
  tapped, already drawn again; fixed to use the event's path): after the fix the list stays
  open, the focus on the heading, `pickFold` `{ex: true}`, still folded after a reload;
  Escape, a tap elsewhere and Tab out close it; an exercise tapped opens it. 1280 px day and
  night: the list 342 × 560 px under the title; 360 px night with touch: the list reached the
  screen's edge (320 px wide), so it is now as wide as the song's bar with + New (282 px,
  inside the panel), the two line pickers 127 px each, the page 360 px wide. No console errors.
  The seeded songs and routines deleted afterwards.
- **Decisions made:** four rows (the break only in a rewaz; a round's break counted down in the
  bar; the Lines to practise as a rewaz item's; the song picker a list that folds).
- **Risks or disagreements:** the song list is a control of the app's own (a native select
  cannot fold), so on a phone it is a list under the title rather than the phone's own picker;
  tried with touch emulation, not on a real phone. Its folds are kept apart from the Music
  library's, and a rewaz item's first to last line now says "The whole song" too (both
  Claude's choices). A `loopGap` saved since 2026-10-23 is dropped on the next save of the
  settings.
- **Next handoff:** Rinat tries round forty, and rounds thirty-four to thirty-nine.

### 2026-10-23 BST — Claude (Opus 5.5) — PH2-39 breaks between rounds; My takes as a table; the picker's buttons at its top

- **Goal:** Rinat: "i'd like the option to add some delay between loops and also between
  rounds when doing rewaz with multiple rounds"; "My takes table in the Voice page, needs all
  the bells and whistles of a table - should be collapsible the song name or the date taken.
  want to be able to select all the takes in a particular day and delete together. also all
  the takes of a particular song and delete together. no need for delete confirmation when
  deleting just one take. if multiple takes are deleted together, only then confirmation is
  fine"; "why is it that the preloaded exercises can't be deleted or modified?" (a question:
  answered in chat, Open question 6); in the rewaz picker the wheel scrolls one list's box and
  stops, "ideally it would scroll … the whole page … the 'Add to this routine' and Cancel
  button - bring them to the top of the song picker".
- **Inspected:** transport.ts's `tick` (rounds, count-in beats with `pass` −1, the fade on
  the last note), the rewaz runner's break between items, takes.ts and app.ts's takes code,
  the picker's markup and styles (`.rwpicklist` with its own max-height and scroll), History's
  folding days (reused for the takes' groups), the Invariants on built-in exercises.
- **Changed:** transport.ts (`gap`, `BreakEntry`, the count-in and pickup again after a break,
  the note before it fading), app.ts (the break shown and counted down, a pause in it; the
  Guide panel's setting, live; takes keep it; the takes table's state and handlers; one take
  deleted with Undo), takes.ts (`takeGroups`, the table, `TakeStore.remove` of several),
  progress.ts (`dayLabel` shared), rewaz.ts (`roundGap`'s field; the picker's head with Add and
  Cancel), routine.ts (`roundGap`, `routineSeconds`), take.ts, session.ts, aifile.ts, store.ts
  (prefs `loopGap`, `tkGroup`; `RoutineStore.save` keeping `roundGap`: found by the Edge check,
  it had been dropped), index.html (the Guide panel's row; My takes' intro), styles.css (the
  table; the picker's sticky head; With the guide on one line); tests. Docs: ENGINE.md →
  Transport and Takes, DATA.md (prefs, routines, takes, session settings), ROADMAP row 39,
  HISTORY (the PH2-37 entry), this file.
- **Tests / verification:** `npm run typecheck` exit 0; `npx vitest run` → 40 files, 460
  passed; `npm run build` → 364.90 kB JS; `bash reference/tests/run-all.sh` → parser 31,
  checker 11, join-split 10, rhythm 12, tanpura 5 passed, 12 exercises valid. Headless Edge
  on `npm run dev` (the pane hidden; scratchpad `cdp.mjs`, now with mouse-wheel steps), each
  step measured and the screenshots seen. Takes (six stand-ins in IndexedDB over two days, one
  of a deleted song): "6 takes of 3 songs · 0:24 in all · 1 MB"; by song 3/2/1; by date
  "Today, Fri 23 Oct" 4 and "Yesterday, Thu 22 Oct" 2; the day's box ticks 4 (focus kept), one
  more makes yesterday's "some"; "Delete all 5" asks "Delete these 5 takes?" (focus on Keep),
  Keep, then Delete → "Deleted 5 takes."; the last one's bin deletes it unasked with Undo, Undo
  puts it back ("The take is back.", its 192 000-byte recording) and Just me plays it (■ Stop);
  a group folded hides its list; 1280 px day and night, 360 px night. Practice, ex-alankar-bn
  line 1 looped at 200 with a 4 s break: In 6 … In 1, Now, Break 4, 3, 2, 1 (1 s apart), In 6
  … In 1, Round 2; paused in the second break and Play → Round 3 with no break before it; the
  line's box shows "BREAK 4". A routine (ex-scale line 1, 3 rounds at 200, 3 s breaks, then
  ex-long-notes after 2 s): Break 3 … 1, In 8 … 1, Round 2, the same, Round 3, Done, "starting
  in 2 s". The picker: its lists 539/539 px (no inner scroll), the head at the top of the
  screen while the page scrolled to its end, "Add 2 to this routine" there; 360 px night page
  345 px wide. A routine's break typed as 5 was not kept before the store fix; after it, kept
  (unit test). No console errors. The stand-in takes and routine deleted afterwards.
- **Decisions made:** four rows (a break between rounds; My takes as a table; one take deleted
  unasked with Undo; the picker's head at the top). Open question 6 added.
- **Risks or disagreements:** the break's sound (the drone on, the count-in again) is not
  heard here: Rinat to say whether the count-in after every break is wanted. The rewaz bar
  says the round just sung until the next starts. Undo was not asked for: it keeps "never
  lose work" without a question. Built-in exercises not changed: they are an
  Invariant, so Rinat decides (Open question 6).
- **Next handoff:** Rinat answers Open question 6 and tries rounds thirty-four to thirty-nine.

Older entries: `docs/HISTORY.md`.

### 2026-10-23 BST — Claude (Opus 5.5) — PH2-38 the settings at the foot of the lines; beat boxes at every font size

- **Goal:** Rinat: "in practice page, move the line which has the lines shown, being sung,
  measure delay to the end of the notation window. like a footer of that window, included
  within the boundary of the section"; "change 'No keyboard found yet:...' to 'No physical
  keyboard connected:...'"; "In the edit notation page, if i increase the font size to even
  medium, on an 8 beat notation, the line breaks into two lines even though there is enough
  space to fit"; remove "Finding your Sa and holding a note use the microphone only while
  listening, and record nothing."
- **Inspected:** the Practice view's markup (`.psets` under the title, `#pl` with its pitch
  footer `.plfoot`); keyboard.ts's status line; boxes.ts's `centre()` (`--bxw`, measured on
  each draw and when the box's width changes) and `refresh()` (draws only when the text's
  shape changed), which the font size's handler calls through `applyLinesPrefs`. Reproduced
  in headless Edge at 1280 px: Bigger left `--bxw` at 286 px for 334 px of boxes, each row on
  two lines in a 1131 px box (Smaller then Normal does the same).
- **Changed:** index.html (the settings line moved into `#pl` as its last child; the scoring
  help says "at the foot of the song’s lines"; the Voice page's note gone), styles.css
  (`.psets` a footer: padding and a rule above, no negative margin), pitch.ts and insights.ts
  (the delay's messages: "below", "at the foot of the song’s lines"), keyboard.ts (the
  words), boxes.ts (`refresh()` measures again when it does not draw; `centre()` also on
  `document.fonts` `loadingdone`). Docs: ENGINE.md, DATA.md, NOTATION.md, ROADMAP row 38,
  HISTORY (the PH2-36 entry), this file.
- **Tests / verification:** `npm run typecheck` exit 0; `npx vitest run` → 39 files, 452
  passed; `npm run build` → 357.45 kB JS; `bash reference/tests/run-all.sh` → parser 31,
  checker 11, join-split 10, rhythm 12, tanpura 5 passed, 12 exercises valid. Headless Edge on
  `npm run dev` (the pane hidden), ex-scale in Edit notation at 1280 px: `--bxw` 374 px
  (Normal), 442 (Bigger), 324 (Smaller), then after a reload at Smaller 324 → 374 (Normal) →
  442 (Bigger), no row on two lines at any step. Practice at 1280 px day and night: the
  settings line the last child of `#pl`, inside its frame (56 px tall, one row), screenshots
  seen; 360 px night: four short rows, page 345 px wide. A stand-in `requestMIDIAccess` with no
  ports: "No keyboard connected." then, after Connect, "No physical keyboard connected: plug it
  in with a USB cable." The Voice page has no "record nothing" note. No console errors.
- **Decisions made:** three rows (the settings at the foot of the lines; the keyboard's words;
  no microphone note on the Voice page).
- **Risks or disagreements:** no unit test for the beat boxes' width: Vitest runs in Node with
  no DOM, and a DOM library would be a new dependency; the headless Edge scenario is the
  check. Not tried on Rinat's own 8-beat songs with words (the measure counts the words' boxes
  too). The settings now sit under the pitch check's line when that shows (Claude's choice).
- **Next handoff:** Rinat tries rounds thirty-four to thirty-eight.

### 2026-10-23 BST — Claude (Opus 5.5) — PH2-37 every take in one place

- **Goal:** Rinat: "there is no way to see all the recorded audios in one go … if i wanted to
  see all my takes of various songs in one place - there is no way. i don't which section would
  be best to show this, maybe the Voice page? do what you think is best"; and "Remove this line
  'Tap a section or a line number to play from there · Space bar plays and pauses'".
- **Inspected:** takes.ts (the open song's list, the store's `song` index), app.ts's takes code
  (play alone, with the guide through the transport, delete asked, download), the Voice page,
  Progress's `open` (a song opened on the Practice view).
- **Changed:** takes.ts (`TakeStore.all`; `allTakesHTML`: the count, length and room, then song
  by song; one take's row shared with the Practice list; a deleted song's takes play only
  alone), app.ts (`renderAllTakes` when the Voice page shows and whenever the takes change; one
  click handler for both lists; With the guide from the Voice page opens the song on the Practice
  view first; `openInPractice`, shared with Progress; the takes' messages in both places),
  index.html (My takes on the Voice page, its microphone note reworded as takes are recordings;
  the Practice title's hint gone), styles.css (the groups; the song's length beside its title,
  `.hint` gone); tests. Docs: ENGINE.md → Takes, DATA.md → Takes, ROADMAP row 37, HISTORY (the
  PH2-35 entry), this file.
- **Tests / verification:** `npm run typecheck` exit 0; `npx vitest run` → 39 files, 452
  passed; `npm run build` → 357.4 kB JS; `bash reference/tests/run-all.sh` → parser 31,
  checker 11, join-split 10, rhythm 12, tanpura 5 passed, 12 exercises valid. The browser pane
  on `npm run dev` (hidden, so measured rather than seen), four stand-in takes in IndexedDB (two
  songs and a deleted one): "4 takes of 3 songs · 0:16 in all · 768 KB in this browser", the
  groups newest first, the deleted song's take with Just me only; Just me → ■ Stop; Delete
  asked, Keep; With the guide opened আরোহ-অবরোহ on the Practice view and played; Open the song;
  Delete removed one ("Take deleted."); the title and its length side by side; 360 px night, no
  sideways scroll; no console errors. The stand-in takes deleted afterwards.
- **Decisions made:** two rows (every take on the Voice page; no hint under the title).
- **Risks or disagreements:** the Voice page rather than Progress: takes are the singer's voice,
  Progress is numbers (said to Rinat). Not seen as pixels: the pane was hidden.
- **Next handoff:** Rinat tries rounds thirty-four to thirty-seven.

### 2026-10-23 BST — Claude (Opus 5.5) — PH2-36 Import in the library; the practice settings in a line; the keyboard

- **Goal:** Rinat: "get a better icon for import in the header, currently it looks like a
  download button … I might consider removing it from the header if you agree"; "make the
  practice settings just one line … so the collapsibleness and done button goes … lines shown,
  being sung and measure delay. have this settings section located after the title"; "The info
  line 'No keyboard found ....' write this at the end of the first panel in the header … Once a
  device is connected, a new section should appear as per what you said - 'The Device'".
- **Inspected:** the header's import button and the library's; the Practice settings bar and
  what still read `soundOpen`; keyboard.ts's status and the unsupported message (cleared at
  start until 2026-10-22); the prototype comparison that holds the song picker's empty text
  ("Press + New song"), so it stays.
- **Changed:** index.html (the header's import gone, its file input beside the library's
  button; the Practice settings bar replaced by one line under the title; the keyboard's line at
  the foot of the song panel; the Keyboard strip after the panels; the scoring help's place for
  the delay), app.ts (the bar's fold, summary and `#impBtn` gone), keyboard.ts (the line, the
  strip and their texts, short with the long ones as tooltips), pitch.ts and insights.ts (the
  delay's messages and place), view.ts (`practiceSummary` gone), store.ts (`soundOpen` no
  longer read), backup.ts (`soundOpen` out of the device's settings), styles.css (`.psets`,
  `.dkb`, `.dkbd`; the deck's rows no longer all one height, so the strip is as tall as it
  needs); tests. Docs: DATA.md, ENGINE.md, ROADMAP row 36, HISTORY (the PH2-34 entry), this
  file.
- **Tests / verification:** `npm run typecheck` exit 0; `npx vitest run` → 39 files, 451 passed
  (the practice summary's test removed with it; two prefs tests use `editSetOpen` for
  `soundOpen`); `npm run build` → 355.7 kB JS; `bash reference/tests/run-all.sh` → parser 31,
  checker 11, join-split 10, rhythm 12, tanpura 5 passed, 12 exercises valid; every id app.ts,
  keyboard.ts and pitch.ts wire is in the page. The browser pane on `npm run dev`, 1280 px
  day: the deck 334 px with "No keyboard connected. Connect" at the foot of the song panel; the
  settings one line of 39 px under the title, the delay's message beside its button; a stand-in
  MIDI keyboard: the line gone, the strip "KEYBOARD CT-X3000 connected · GUIDE PLAYS ON …" 48 px
  across the deck (deck 392 px). 360 px night: the strip under Guide and Rhythm, the settings
  in four short rows, 360 px wide. No errors on a fresh load.
- **Decisions made:** three rows (Import only in the library; the practice settings in a line;
  the keyboard's line and strip).
- **Risks or disagreements:** the strip is named Keyboard rather than "This device", as its
  first choice of where the guide plays is "This device" (said to Rinat). Not tried with the
  Casio itself.
- **Next handoff:** Rinat tries rounds thirty-four to thirty-six.

### 2026-10-23 BST — Claude (Opus 5.5) — PH2-35 the top section in three panels

- **Goal:** Rinat, on round thirty-four: "tempo slider not matching with the other two is
  annoying. get rid of the +/- and put the numeric value box at the bottom"; the lines to
  practise "from {dropdown} to {dropdown} (in one line) … [checkbox] Loop ; [checkbox] Octave
  must match … [checkbox] Show virtual keyboard … Only when a keyboard is connected and found,
  then bring up the keyboard related setting"; "When looping, play the guide"; "so now it
  becomes 3 subsections"; Back up or export back in the Music library; Measure the delay in the
  Practice settings; the header's menu with the language, the colours and a font size; Enter
  notes "75% of the current height", the buttons as wide; and Claude's opinion of the design.
  The header's height: "didn't affect the visibility, in fact it made it better".
- **Inspected:** the transport's `start` (without a loop it played on to the song's end, so "to"
  counted only when looping); every call of `start` without a loop in the tests (they expect the
  song's end, so the change is an option, not a new default); the note pad's measured heights in
  beat boxes at 1280 px: the section 462 px, its keys 54–59 px, the octave's name 36 px (the
  Bengali font's line box), the tools beside it 288 px.
- **Changed:** index.html (three panels; the tempo's slider and number; the song panel's lines,
  checkboxes and MIDI settings; "When looping, play the guide"; Practice settings with Lines,
  Delay and Keyboard; Back up or export in the Music library; Font size in the header's menu;
  the hint beside Write in), styles.css (three columns; the phone form under 900 px; equal
  slider columns; the deck's controls 30 px; `--ns` for Edit notation; the note pad's heights),
  transport.ts (`upTo`), app.ts (`upTo` from the Lines to practise; "to" no longer ticks Loop; the
  length said for lines without a loop; − + gone; the font size on the root and in the menu's
  summary), keyboard.ts (its settings hidden until a keyboard is found), view.ts
  (`practiceSummary`: the lines and the delay), pitch.ts and insights.ts (the delay is measured
  in Practice settings); tests. Docs: DATA.md, ENGINE.md, ROADMAP row 35, HISTORY (the PH2-33
  entry), this file.
- **Tests / verification:** `npm run typecheck` exit 0; `npx vitest run` → 39 files, 452
  passed (the new one: lines 2–3 without a loop play [1, 2] with `upTo`, [1, 2, 3] without);
  `npm run build` → 356.1 kB JS; `bash reference/tests/run-all.sh` → parser 31, checker 11,
  join-split 10, rhythm 12, tanpura 5 passed, 12 exercises valid. The browser pane on `npm run
  dev`, 1280 px day: three panels, the deck 334 px; the three sliders alike; lines 2–3 at 240
  per minute, sound muted: lines 2 and 3 shown, stopped after 9.5 s without reaching 4; "lines
  2–3: 14 s", "… a round" with Loop, Loop not ticked by choosing "to"; a stand-in MIDI keyboard
  (`navigator.requestMIDIAccess` replaced in the page): Connected: CT-X3000, the settings
  appearing in the song panel (deck 381 px then); Font size Bigger: beat boxes 16 → 19.2 px,
  the Practice lines' size big, the menu "বাংলা · Auto · Bigger"; the library's menu with its
  three choices; Practice settings "Lines … Delay … Keyboard"; Enter notes 462 → 316 px, no key
  overflowing. 360 px night: the song panel with Guide and Rhythm, the Rhythm panel, 360 px wide.
  Every id app.ts, keyboard.ts, pitch.ts, songs.ts and rewaz.ts wire is in the page; a fresh
  load runs `init` to its end (the Import button, wired last, works). One console error from a
  hot reload mid-edit (the − + gone from the page before the code), stamped with that load.
- **Decisions made:** four rows (three panels and what moved; the lines to practise from one
  line to another; the font size in the header's menu; Enter notes shorter).
- **Risks or disagreements:** Enter notes is at 68 %, a little under the 75 % asked for (the
  tools beside the pad set its height; Rinat can say if the keys are now too short). Not tried
  on a real phone or with the Casio.
- **Next handoff:** Rinat tries rounds thirty-four and thirty-five.
- **Follow-up, same day:** Claude asked whether Import should sit beside Back up in the library
  too; Rinat: "Yes … (keep it at the top as well)". index.html (`libImpBtn`, "Import from
  file"), app.ts (wired to the same file picker), DATA.md. `npm run typecheck` exit 0; `npx
  vitest run` → 39 files, 452 passed; `npm run build` ok. The browser pane on `npm run dev`:
  the library's button opens the file picker; a song file through it → "Imported 1 song." in
  the bar above the tabs and the song opened; 360 px night: Import from file and Back up or
  export side by side, 360 px wide; the test song removed afterwards.

### 2026-10-22 BST — Claude (Opus 5.5) — PH2-34 the top section in four panels

- **Goal:** Rinat, with a sketch of four boxes in the top bar: "revamp the top section and the
  settings sections under each pages and combine things where it makes sense … The sizes of
  each subsection should be same"; the taal "good to have it there always … the top section
  will override it if something else is selected"; "All the settings of 'Sound of the song' is
  covered here so we could do away with it. Most of practice settings is also covered so
  remove the duplicates, keep the ones not covered"; "let me know first" of anything unclear.
  Claude set out its reading of the sketch and three clashes (a taal of another length, the
  height, a backup being new) and asked four questions; Rinat chose each recommendation: each
  song keeps its own sound, a taal picked lasts until another song opens, backup and restore
  without takes, on a phone the song's panel with the others on tap.
- **Inspected:** index.html's header, deck, Practice settings and Sound of this song; app.ts's
  wiring of each control, the transport's `taalAt` (every beat's taal read live, so a taal map
  swapped in plays at once), taalmap.ts, sound.ts's `guideLevel`, keyboard.ts and pitch.ts's
  use of the moved ids, the song file reader, the log, routine and session stores.
- **Changed:** index.html (the four panels, the phone's three buttons, the file bar; Practice
  settings with the lines' group alone; Sound of this song and the library's Import and Back up
  removed; the scoring help's places), styles.css (the deck as a grid of panels, tall sliders
  by `writing-mode`, mutes, the menu; two to a row under 1100 px, the phone's form under 640),
  app.ts (the controls' wiring, `taalPick` with `ownTaals` for the editor, checker and print,
  `userRestart`, `beatWas`, `showFileBar`, `backupSongs`, `backupAll`, `importFiles` telling a
  backup, `offerRestore`, `restore`), backup.ts (new), taalmap.ts (`inOneTaal`), sound.ts
  (`guideVol`, `guideLevel`, `guideSlider`), store.ts (`guideVol`; `songSoundOpen` dropped;
  `LogStore.addAll`), view.ts (`taalPickHTML`, `linesSummary` for `practiceSummary`),
  keyboard.ts (its options shown always, usable once connected; the unsupported message no
  longer cleared), pitch.ts (shorter delay messages), filenames.ts (`Backup`), "Practice
  settings" wording in rewaz.ts, routine.ts, insights.ts; tests. Docs: DATA.md (what travels,
  `sound`, files, settings, Backups), ENGINE.md (guide level, Restart, a taal picked, the
  delay and the keyboard's place), ROADMAP row 34, HISTORY (the PH2-32 entry), this file.
- **Tests / verification:** `npm run typecheck` exit 0; `npx vitest run` → 39 files, 451
  passed; `npm run build` → 356.1 kB JS; `bash reference/tests/run-all.sh` → parser 31,
  checker 11, join-split 10, rhythm 12, tanpura 5 passed, 12 exercises valid. The browser pane
  on `npm run dev`: 1280 px day, the four panels of one size, the deck 426 px tall at first and
  346 px after putting paired controls on a row and dropping labels a control says itself;
  1280 px night with the backup menu open; 900 px, two to a row; 360 px night, the song's
  panel with Guide, Rhythm, Keyboard opening one at a time, 360 px wide. Dadra picked on a
  Keherwa exercise: the figure says Dadra, the count-in counts 6; another song opens on its
  own taal. Guide mute → `guide` off, back to full; its slider → `guideVol` 0.4; the rhythm's
  mute keeps Tabla in its picker. Playing: Restart enabled, from "In 2" back to "In 6", disabled
  once stopped. With 2 songs, a routine, a log entry and a session's detail seeded: Everything
  saved "2026.10.22_22.43.30 - Everything - Backup.json" (2 songs, 1 routine, 3 log entries, 1
  session, readings rounded, no device settings); one song, the routine, the entry and the
  detail deleted and the other song renamed; Import offered it, Restore → "Restored 1 song, 1
  routine and 1 practice session; the rest were here already.", the renamed song left as it
  was; Restore with its settings → 12 lines and night taken, the backup's `deviceLag` not, the
  app opened again. No console errors. The test data removed afterwards.
- **Decisions made:** five rows (the four panels; each song keeps its own sound; a taal picked
  lasts until another song opens; backups and restore; the phone's form).
- **Risks or disagreements:** the top is about 346 px tall on a laptop against about 110
  before, on every view, so fewer Practice lines show without scrolling (Rinat to judge). A
  taal of another length plays, but the song's lines no longer fall on whole cycles. The tall
  sliders need Chrome or Edge 124+, Firefox 120+ or Safari 16.5+ (older ones show them across).
  Restored songs keep their ids, a narrow exception to new ids on import (recorded). A backup
  of hundreds of sessions, and a restore near the 1,000 kept (the oldest let go), are not
  tried; only small ones were. The guide slider's levels are not heard here (0.9 times the
  slider; Full and Soft as before). Not tried on a real phone or with a MIDI keyboard.
- **Next handoff:** Rinat tries round thirty-four and says whether the top's height suits the
  Practice view.

### 2026-10-21 BST — Claude (Opus 5.5) — PH2-33 the voice line's last jumps

- **Goal:** Rinat, with the day's file for AI (6 sessions) and two takes' Recording.wav in
  `feedback/`: "the voice line still jumps but not as much"; "it might say two rounds but its
  just one round with a few second of next round auto recorded as I had loop turned on";
  "while investigating why the voice line jumps, also provide feedback on my singing quality and
  anything else that you might notice".
- **Inspected:** the day's readings: jumps of 600 cents or more 8/2/17/10/10 in sessions 2–6
  (none in 1, which heard no voice at Sa C♯3), at ×2, ×3 and ×4, 0.2–1.4 s long, so past the
  slip rule. The takes (22.05 kHz, so the browser ran at 44.1) run through the app's own detector
  and lined up with the sessions (offsets 18.110 and 4.910 s): 5269 of 5274 and 11138 of 11157
  voiced readings agree within 30 cents. At each jump the NSDF's key maxima: the voice at
  0.94–0.999, its 2nd or 3rd harmonic at 0.90–0.97, chosen by McLeod's 0.9 rule; spectra: the
  2nd harmonic 33 dB above the fundamental (231 Hz), the 3rd 24 dB (158 Hz). No guide bleed
  (quiet frames never at the guide's note); peaks at full scale (74 of 359 seconds in session
  6). Candidate rules scored on every frame of both takes (k 0.93–1, multiples with a lead of
  0.005–0.05). Session 2 began an octave off for 1.1 s (41 readings): session 1's silent run at
  C♯3 had saved octave 0. Session 3's "score fell in later rounds" came from a round 3 with one
  note sung.
- **Changed:** `bb1a3ce` (fix(pitch)): mpm.ts (`HARMONIC_LEAD`, `peak`), pitch-dsp tests.
  `1b6b2f6` (fix(pitch)): track.ts (`octaveFor`), app.ts and store.ts (`voiceSa`), pitch.ts
  (kept only from a run with singing), pitch-track and store tests. `1770a14` (fix(progress)):
  insights.ts (a round under half sung left out and said; no singing heard said), session tests.
  This commit: docs/ENGINE.md, DATA.md, ROADMAP row 33, HISTORY (the PH2-31 entry), this file.
- **Tests / verification:** `npm run typecheck` exit 0; `npx vitest run` → 38 files, 441
  passed (the new detector test failed before at 1199 cents, the two findings tests before
  too); `npm run build` → 349.8 kB JS; `bash reference/tests/run-all.sh` → parser 31, checker
  11, join-split 10, rhythm 12, tanpura 5 passed, 12 exercises valid. Takes replayed (scratch
  scripts bundled with rolldown, deleted): the old detector at 44.1 kHz matched the app's line
  scores within 3 on all 17 and 69 lines; new: over 600 cents off 99/133 → 8/33 (22 kHz),
  jumps of 1000 cents or more 10/5 → 0/0 (44.1 kHz), scores 55 → 56, 59 → 59, lines 3 and 4 of
  session 5 49 → 54 and 54 → 61. Headless Edge (fake microphone: session 5's first 52 s at 44.1
  kHz; the song as played, Sa C♯4, start beat 15), the live site against `npm run dev`: 8 jumps
  of over 40 % of the strip and 104 points at its edge → 0 and 9, the average so far 49 → 55;
  the song at Sa C♯3 with an old `voiceOct` −1 (live) against `voiceSa` 138.59 (dev): 2 jumps
  and 51 at the edge → 0 and 0; `voiceSa` 138.59 kept after runs at C♯3 and at C♯4 (an old
  `voiceOct` replaced). The findings rebuilt from the day's file: session 1 "No singing was
  heard this time.", session 3 rounds 1–2 compared and round 3 said, session 6's few seconds of
  round 2 said. CI run `39687233839` (`1770a14`): core, reference and deploy jobs green; the
  live site's script carries `voiceSa`.
- **Decisions made:** three rows (the detector checks its period's multiples; the voice's
  octave kept as a pitch; a round hardly sung is not compared).
- **Risks or disagreements:** Rinat's other sessions (2–4) have no takes, so they were not
  replayed; their stored readings keep the old slips (session 2's line 14 partly). Readings
  over 600 cents from the note that remain (8 and 30 in 52 s and 6 min, at 44.1 kHz) are mostly
  1–3 readings, which the slip rule takes; a voice whose 2nd period is clearly more periodic
  than its 1st (creak) now reads an octave low for those readings (3 and 12 in the two takes).
  `octaveFor` guesses at a Sa exactly half an octave away. Not heard on Rinat's own singing
  live yet: only replayed and in headless Edge.
- **Next handoff:** Rinat sings with round thirty-three (the Scarlett's gain a notch lower) and
  says whether the line still jumps; says whether session 1 was the microphone.

### 2026-10-21 BST — Claude (Opus 5.5) — PH2-32 Sa's octave named as a keyboard names it

- **Goal:** Rinat, to Claude's question whether the Sa picker should name keyboard octaves:
  "Yes: make the Sa octave picker say which keyboard octave it is (C3, C4, C5), so I can match
  it to my Casio."
- **Inspected:** `saOct` is already the keyboard's octave number (Sa = MIDI 12 × (saOct + 1) +
  saKey, so C♯ Middle is C♯4, 277 Hz); the picker said only Low, Middle, High; Sa was put in
  words in four places of its own (app.ts, voice.ts, print.ts, and the library's key alone).
- **Changed:** `f2df5a3` (feat(practice)): view.ts (`saKeyName`, `saWords`, `octOptionsHTML`
  with the key), app.ts (`showSa`, the octaves relabelled with the key), voice.ts, print.ts,
  songs.ts and library.ts (Sa named so), index.html (the tooltip); tests (differential view,
  print, voice, session). This commit: docs/DATA.md (`saOct`), ROADMAP row 32, this file (the
  PH2-30 entry moved to HISTORY).
- **Tests / verification:** `npm run typecheck` exit 0; `npx vitest run` → 38 files, 435
  passed; `npm run build` → 349.6 kB JS; `npm run test:reference` → parser 31, checker 11,
  join-split 10, rhythm 12, tanpura 5 passed, 12 exercises valid. Headless Edge on `npm run
  dev`: the picker "C · White 1" with "C3 · low | *C4 · middle | C5 · high"; C♯ and low chosen →
  "*C♯3 · low | C♯4 · middle | C♯5 · high" (kept as the exercises' Sa, `{ saKey: 1, saOct: 3 }`);
  G → "*G3 · low | G4 · middle | G5 · high"; the tooltip; 1280 px day and 360 px night, 360 px
  wide. CI run `39593935861` (`f2df5a3`): green.
- **Decisions made:** one row (Sa's octave named as a keyboard names it).
- **Risks or disagreements:** Rinat's songs keep their Sa (C♯4, middle) until Rinat picks C♯3 ·
  low for each; the exercises follow the Sa last set on one. That a 61-key Casio starts at C2 is
  from the keyboard's usual range and Rinat's voice (C♯3, 139 Hz, sung as the second octave),
  not read off the CT-X3000.
- **Next handoff:** Rinat sets C♯3 · low where wanted and sings; sends a take's Recording.wav
  with its Data.json.

### 2026-10-21 BST — Claude (Opus 5.5) — PH2-31 a day's three buttons; files named by when

- **Goal:** Rinat: "what would fill the gap in our feedback loop? if I record myself can you
  actually hear them? ... i didn't know i sing an octave lower, i though i was matching it";
  "in a piano, i pick the second octave from left and match to that"; the files named
  "YYYY.MM.DD_HH.mm.SS - Title maxchar90 - Data.json" and "... - Report.html"; "the same three
  buttons as there are for the individual sessions" on each day.
- **Inspected:** takes already record the microphone through the pitch check's capture and
  download as WAV (24 kHz, 16-bit), so a recording can come to `feedback/` beside its session's
  data; Claude cannot listen, but can run the app's own detector over it, measure its spectrum
  and draw it. The octave: the Sa of Rinat's songs is C♯ "Middle" (C♯4, 277 Hz); the second
  octave of a 61-key Casio is C3–B3, so Rinat's Sa is C♯3 (139 Hz), where the voice sat: the
  singing matched what Rinat meant, the guide played an octave above, and the Sa picker's
  octaves (Low, Middle, High) do not say which keys they are. Every saved file's name was made
  in its own place, six ways.
- **Changed:** `cb7fa21` (feat(progress)): filenames.ts (new), dayreport.ts (new), progress.ts
  (the day's row: a fold button and three actions, asked in the row), app.ts (`dayInputs`,
  `openDayReport`, `removeDay`; every name through `exportName`), store.ts (`remove` of several),
  aifile.ts, report.ts, songreport.ts, takes.ts (names), styles.css; tests (session, rewaz,
  takes, log). This commit: docs/DATA.md (File names, a day), ROADMAP row 31, this file (the
  PH2-29 entry moved to HISTORY).
- **Tests / verification:** `npm run typecheck` exit 0; `npx vitest run` → 38 files, 435
  passed; `npm run build` → 349.7 kB JS. Headless Edge on `npm run dev`, seeded sessions on 16
  days, two with detail in IndexedDB: 16 days with Report, For AI and a bin each; the date
  folding (`aria-expanded` false, list hidden, the keyboard on the date) and unfolding; the
  day's report in a new tab (6 sections, 4 sessions, no NaN, saving as "2026.10.20 - Whole day
  (4 sessions) - Report.html"); "Saved 2026.10.20 - Whole day (4 sessions) - Data.json"; a
  session's "2026.10.20_08.37.02 - আমার সোনার বাংলা - Data.json"; the bin asking "Delete all 4
  sessions of this day?" with the keyboard on Keep, Escape back to the bin, Delete: the day's 4
  log entries and its 2 details gone, "Deleted all 4 sessions of Tuesday 20 October.", 15 days
  left. 1280 px day: History and the day report; 360 px night: History, the asking row and the
  day report, 360 px wide. CI run `39591858782` (`cb7fa21`): green.
- **Decisions made:** one row (files named by when, title and kind; a day's three buttons).
- **Risks or disagreements:** A day's bin deletes several sessions with no undo (asked in the
  row, as a session's; no wait, unlike Start afresh). A take and its session differ by the
  count-in in their times, so they list next to each other, not under one name. Not tried on a
  real phone.
- **Next handoff:** Rinat sends a take's Recording.wav with its session's Data.json; Rinat says
  whether the Sa picker should name its octaves by the keyboard (C3, C4, C5).

### 2026-10-21 BST — Claude (Opus 5.5) — PH2-30 no jumps in the voice line; a day in one file for AI

- **Goal:** Rinat, with the files for AI of yesterday's seven sessions in `feedback/`: "the
  sudden jump of the pitch line still exists. I don't know the thing worked pretty good
  before, just a few versions ago"; "provide feedback on the generated file for AI analysis
  itself. Is that a good format? were you able to parse the required information easily? will
  a local llm fall over with multiple long json files like this? Does it need refinement or
  more text"; "It would've been good to be able to expost a day's data in one go."
- **Inspected:** the six files with readings (one had none): Rinat sings an octave below the
  notes; 3–6 % of readings sat in stretches of 1–11 at 2, 3 or 4 times the voice's pitch (the
  3rd harmonic most often), now and then the guide, at onsets after a breath and at
  consonants; synthetic voices (formants, jitter, vibrato, noise, a low cut, onsets) never
  did it with any McLeod k from 0.8 to 0.97, so the detector was left alone. `drawVoice` until
  round twenty-four folded each reading onto its note, hiding most of them; since, it draws
  the voice at its pitch moved by the octave sung, which started at 0 each run and was found
  after 1.3–4.2 s. The files: 30–300 KB each, readings 57–68 % of each.
- **Changed:** `6fdcb7a` (fix(pitch)): track.ts (`SlipFilter`; `measureOctave` every 0.25 s
  from the octave last sung, 20 readings and twice the old to change), pitch.ts (the filter
  after the glitch rule, drained on pause and stop; the octave kept), store.ts and app.ts
  (`voiceOct`); tests (pitch-track, store). `e405e1c` (feat(progress)): aifile.ts
  (`sessionParts`, `dayFileParts`, `DAY_BRIEF`; the long tables last; readings to 10 ms and the
  cent; the brief: what to skip, "short", readings at the pitch sung, overtone slips),
  progress.ts and styles.css (a day's For AI), app.ts (`saveDayForAI`); tests (session). This
  commit: docs/ENGINE.md, DATA.md, ROADMAP row 30, this file (the PH2-28 entry moved to
  HISTORY).
- **Tests / verification:** `npm run typecheck` exit 0; `npx vitest run` → 38 files, 431
  passed; `npm run build` → 338.8 kB JS. Rinat's sessions replayed through `SlipFilter` and the
  tracker (a scratch Vitest file reading `feedback/`, deleted): jumps over 600 cents
  45/22/55/148/30/122 → 10/1/3/11/5/16, points outside the strip 37–185 with the octave kept
  (123–415 before), readings held 5–10 % (median 4, 95th percentile 8–13, at most 18),
  scores +0 to +3. Headless Edge with Edge's fake microphone playing a synthesised singer an
  octave below the notes with 25 slips at ×2 and ×3 (40 s, 8 lines in Keherwa): the live site
  29 jumps of over 40 % of the strip and 191 points at its edge (83 of 117 on the first line);
  `npm run dev` 1 and 20 (the first half second), `voiceOct` −1 saved; with it kept, 1 and 0.
  A day's For AI on seeded sessions (two with detail in IndexedDB): "Saved Practice 2026-10-20
  (4 sessions) for AI.json", its parts in order, 4 sessions numbered, the song as played and
  as now, earlier sessions per song, notes and readings for the two with detail; 10 days of 16
  with the bar; 1280 px day and 360 px night (360 px wide). CI run `39586150210` (`e405e1c`):
  green.
- **Decisions made:** two rows (overtone slips and the octave kept; a day in one file, the
  long tables last).
- **Risks or disagreements:** Overtone stretches longer than about 0.2 s still show (6 of the
  11 jumps left in the busiest session were three of 0.23–0.6 s); a real leap of an octave or more to a note
  under 0.2 s is read as no voice; the start of each phrase is drawn about 0.1–0.2 s later
  than before. Not heard on Rinat's own voice yet: only replayed. A local model may still
  not fit a day's file; the brief tells it to take the beginning.
- **Next handoff:** Rinat sings with the Scarlett and says whether the line still jumps;
  gives a day's file to an AI (or `feedback/`).

### 2026-10-20 BST — Claude (Opus 5.5) — PH2-29 one session deleted from History

- **Goal:** Rinat: "have a button next to each session line to delete that particular session
  data. as sometimes i might click play and inturrupted by a call or another human etc."
- **Inspected:** History's rows (Report, For AI); the library's delete asked in its row; the
  log (localStorage, appended to) and the session detail (IndexedDB, by `at`). Found on the
  way: drawing Progress again (after a fold, a delete or a new session) closed any day the
  user had opened beyond the latest three.
- **Changed:** `ed18bfe` (feat(progress)): progress.ts (the bin, the question in the row,
  Escape, the days kept as opened), app.ts (`removeSession`: the entry and the detail, the
  last-practised dates, the buttons after a run), store.ts (`LogStore.remove`), db.ts
  (`SessionStore.remove`), styles.css; tests (rewaz, log). This commit: docs/DATA.md, ROADMAP
  row 29, this file (the older PH2-27 entry moved to HISTORY).
- **Tests / verification:** `npm run typecheck` exit 0; `npx vitest run` → 38 files, 424
  passed; `npm run build` → 330.7 kB JS. Headless Edge on `npm run dev` (restarted: it had
  stopped), seeded sessions with two details in IndexedDB: the sixth day opened; the bin of a
  session with detail asked "Delete this session?" with the keyboard on Keep; Escape put the
  row back with the keyboard on the bin; Delete removed the entry (gone from the stored log),
  its detail (2 kept → 1) and said "Deleted the session of ‘আমার সোনার বাংলা’ at 13:11.";
  the sixth day still open. 360 px night: the row asking, Delete and Keep beside the
  question, 360 px wide. CI run `39460156712` (`ed18bfe`): green.
- **Decisions made:** one row (one session deleted, asked in its row).
- **Risks or disagreements:** No undo once Delete is pressed (as with a song). Not tried on a
  real phone.
- **Next handoff:** Rinat uses the bin on an interrupted session and says what to change.

### 2026-10-20 BST — Claude (Opus 5.5) — PH2-28 the notes on the keys; a report per song; titles of their own; a wait before deleting

- **Goal:** Rinat: "is it worth having a button next to each song to generate a combined report
  of that song? ... multiple songs with the same title is accepted ... Is it good to have a
  check and not have the exact same title on multiple songs? ... add in bracket (Delete All
  Data). Have the delete all button greyed out until 20 seconds have passed. Do not like the
  visual on note by note ... should the alternative notes, komal, tivra etc be included?"
- **Inspected:** practice is kept by song id, so two songs with one title keep separate
  practice but show the same name in the library, the pickers and Progress; titles were never
  checked (a copy was "… (copy)", an import kept its title, a backup imported twice gave two
  of each). Komal and tivra notes were already counted when sung; the bars put them in a list.
  "Delete All Data" would be wrong: Start afresh keeps songs, as Rinat decided earlier today.
- **Changed:** `7c95269` (feat(progress)): src/app/notekeys.ts (new: the keys, their legend
  and table, their styles), songreport.ts (new: a song's report), progress.ts (the keys in
  Note by note, tapped for numbers; Report and For AI on song rows; the label and the 20-second
  wait), report.ts (`REPORT_CSS`, `reportHead`, `reportScript` shared; the keys in Note by
  note), aifile.ts (`practiceFileParts` for one song), app.ts (`openSongReport`,
  `saveSongForAI`, `fixSameTitles`, titles checked in new songs, copies, imports and the
  title box), main.ts (the keys' styles), library.ts (`titleKey`, `uniqueTitle`,
  `titleFixes`), index.html (the note under the title box), styles.css; tests (library,
  rewaz, session). This commit: docs/DATA.md, ROADMAP row 28, this file (the decision row of
  "Start afresh stays as built" too; the older PH2-26 entry moved to HISTORY).
- **Tests / verification:** `npm run typecheck` exit 0; `npx vitest run` → 38 files, 423
  passed; `npm run build` → 328.7 kB JS, 62.3 kB CSS. Headless Edge on `npm run dev`, 42 seeded
  sessions with komal Ga and komal Ni among the notes and a third song titled as another: on
  load the newer was renamed "আমার সোনার বাংলা (2)" and the library said so; the keys lower Pa
  to upper Re with komal Ga 69▼ and komal Ni 66▲ on black keys; upper Sa tapped: "Upper Sa: sung
  170 times, average score 68, usually 23 cents flat."; a song's Report from its row: a 36 KB
  page with Going well, To work on, Over time, Line by line, Note by note, Every session, Bear
  in mind; Start afresh: Delete it all disabled "(20)", a click refused, "(2)" after 18 s,
  enabled at 20.6 s, then the log deleted; a new song typed "পুরানো সেই দিনের কথা": the note
  under the box, then "… (2)" on leaving it, four distinct titles stored. 360 px night:
  Progress and the song report 360 px wide; black keys' arrows hidden on a phone (no room).
  CI run `39446617784` (`7c95269`): green. Live: the page has the keys.
- **Decisions made:** one row (titles of their own; the keys; a report per song; the wait),
  and the row "Start afresh stays as built" (Rinat's answer to round twenty-seven's question).
- **Risks or disagreements:** Songs already sharing a title are renamed without asking (the
  newer gets " (2)"); Rinat may prefer to choose. A song report's timing comes from the newest
  60 sessions' detail. The song report's findings are rules of thumb (trend from the first and
  last three scores; a line improved by 8 or more). Not tried on a real phone.
- **Next handoff:** Rinat looks at the keys and a song's report, and says what to change.

### 2026-10-20 BST — Claude (Opus 5.5) — PH2-27 pitch by song and note; all data in one file; Start afresh

- **Goal:** Rinat: "have a button somewhere to delete all current data and start fresh. I
  assume download log button exports all data as one file which is fine. Have pitch over time
  chart for each songs as well ... If there is no data for today then no point including today
  in pitch over time. add another visual where it shows how did for each note ... good at the
  middle notes like ma pa dha and bad in upper sa, upper re".
- **Inspected:** the download held only the log's summaries (not each session's detail); the
  pitch line was spaced by session day, not by date, labelled "today" only when today had a
  score; the log kept no notes, so a note chart over many sessions would have read every
  session's detail (readings included) from IndexedDB.
- **Changed:** `058def9` (feat(progress)): log.ts (`notes` on an entry, `noteTally`,
  `noteScores`, `lastDaysOf`, `dailyScores` for one song and all time; the old `logFileText`
  removed), insights.ts (its notes of the scale from `noteTally`), aifile.ts
  (`practiceFileParts`, `PRACTICE_BRIEF`; the For AI file's tables shared), db.ts (`all`,
  `keys`, `clear`), store.ts (`LogStore.setNotes`, `clear`), progress.ts (Pitch with its
  pickers, Note by note, the songs' scores as a button, the data card and its question),
  report.ts (`scoreLine` placed by date), app.ts (notes logged; `backfillNotes` on start;
  `exportAll`; `wipePractice`), styles.css; tests (log, rewaz, session). This commit:
  docs/DATA.md (the log's `notes`, the file, Start afresh), ROADMAP row 27, this file (the
  older PH2-25 entry moved to HISTORY).
- **Tests / verification:** `npm run typecheck` exit 0; `npx vitest run` → 38 files, 416
  passed; `npm run build` → 308.3 kB JS, 62.6 kB CSS. Headless Edge on `npm run dev` with 42
  seeded sessions over 34 days (notes on those after 25 days ago, two of yesterday's without
  notes but with detail put in IndexedDB): after a reload both had 9 notes from their detail;
  Pitch: "Best: Ma (95), Pa (95) and Dha (94). Needs the most work: upper Re (57, usually
  flat), upper Sa (66, usually flat) and lower Ni (76)", rows upper Re down to lower Pa, the
  line ending 19 Oct (nothing today); a song and all time chosen (focus kept on the picker);
  a song's scores button chose it; the download `gaaner-sathi-practice-2026-10-20.json`, 81 KB,
  version 2, 42 sessions, 2 with detail, 24 with notes; Start afresh asked (keyboard on Keep
  it), Escape put it back, Delete it all left the log key gone, 0 sessions in IndexedDB, both
  songs, "Nothing logged yet" also after a reload. 360 px night: no sideways scrolling, the
  note names under their notes. CI run `39438372555` (`058def9`): green. Live: the page
  has the new section.
- **Decisions made:** one row (pitch by song and by note; the file; what Start afresh deletes).
- **Risks or disagreements:** Rinat asked to "delete all current data": Start afresh deletes
  the practice history only (log and sessions' detail), not songs, routines, takes or
  settings; say if everything was meant. "Today" in the old line: it was drawn only with a
  score today, so what Rinat saw may have been a session sung today; the line now ends on the
  last day with a score in any case. No session's notes were kept before 20 Oct, so Note by
  note counts sessions from 20 Oct on. A very long history makes a large file (about 1 KB a
  second of singing). Not tried on a real phone.
- **Next handoff:** Rinat looks at Pitch by song and note, and says whether Start afresh
  should also clear songs.

### 2026-10-20 BST — Claude (Opus 5.5) — PH2-26 Progress redone

- **Goal:** Rinat: "progress page needs a bit design TLC, make the songs and exercises and
  history headings collapsible and draggable, follow the design of other pages etc. Do a bit of
  common sense improvement, look at it with fresh eyes and see what would go here better".
- **Inspected:** Progress with 40 seeded sessions over 12 days (two songs, four exercises, a
  deleted song, a rewaz), at 1280 px and on a 360 px phone, beside the Music library and Rewaz.
  Found: the songs table scrolled sideways on a phone and hid the scores; plain headings that
  neither folded nor moved, crowded against what was above; nothing showed whether the pitch
  was improving; Report and For AI cluttered each history line; the tiles' "best run of days"
  a tile of its own; nothing opened a song.
- **Changed:** `b3ad513` (feat(progress)): src/app/fold.ts (new: the section heading row,
  `inOrder`, `initSectionDrag`, moved from songs.ts), progress.ts (rewritten: four sections),
  songs.ts (on fold.ts), report.ts (`scoreLine` exported), store.ts (`pgFold`, `pgOrder`),
  app.ts (the Progress host: song, open, folds, order), index.html (Progress's intro; the
  download moved into History), styles.css (Progress's styles; `.sorting .lsecbody`),
  log.ts (`periodSummary`, `meanScore`, `dailyScores`, `songScores`, `weakLine`); tests
  (rewaz, session, library, store). This commit: docs/DATA.md (`pgFold`, `pgOrder`), ROADMAP
  row 26, this file (the older PH2-24 entry moved to HISTORY).
- **Tests / verification:** `npm run typecheck` clean; `npx vitest run` → 38 files, 410
  passed; `npm run build` → 295.4 kB JS, 60.1 kB CSS. Headless Edge on `npm run dev` with the
  seeded sessions: 1280 px day and 360 px night full pages (no sideways scrolling; the tiles two
  to a row on the phone, the History heading's button wrapping under it); Songs folded (kept as
  `pgFold: {songs: true}`, the keyboard staying on its heading); History dragged by its grip
  above This week (`pgOrder: ["history","week","pitch","songs"]`); ↑ on This week's grip moved
  it back up; after a reload the order and fold the same; Practise on an exercise opened it in
  Practice ("37 s long"). The Music library after the move to fold.ts: Exercises dragged below
  My songs, ↑ back (the stored order removed again), My songs folded, a search showing no fold
  buttons. A clash found and fixed on the way: the tiles' caption class `.pgs` was the pitch
  gauge's scale (18 px wide), breaking every word onto its own line. CI run `39425748765`
  (`b3ad513`): green. Live: the page has the sections.
- **Decisions made:** one row (Progress redone, its sections as the library's).
- **Risks or disagreements:** "The line that most needs work" uses the log's line scores of a
  song's last five scored sessions, whatever lines each practised; with only a session or two
  it is rough. The pitch line averages every song and exercise of a day together, so an easy
  exercise one day and a hard song the next move it. Not tried on a real phone.
- **Next handoff:** Rinat looks over the new Progress and says what to change.

### 2026-10-20 BST — Claude (Opus 5.5) — PH2-25 session reports, the file for AI, songs' lengths

- **Goal:** Rinat: "are all the data from all previous sessions saved in the browser?"; in
  Progress, "two buttons for each session": "a human friendly report with nice dashboard ...
  what were good, what needs improving, whether i kept to the note well but came in too late"
  and "exporting for AI analysis ... there should be clea direction for the llm"; "Practice
  page, music library and edit notation page should show how long each of the song is at its
  current settings".
- **Inspected:** the practice log (localStorage: only each session's summary: when, how long,
  lines, rounds, tempo, score, line scores); pitch.ts (the run's notes and readings were only
  offered as a download after the run, never kept); the takes' IndexedDB; the transport's
  timing and section tempos; the dataviz guidance (the status colours run through its
  validator: the app's own amber and red fail colour-blind separation, so the report has its
  own passing set, with labels everywhere).
- **Changed:** `6ed2c7a` (feat(progress)): src/core/practice/session.ts (the detail, checked
  when read), insights.ts (`analyse`, `bestShift`, findings, headline), src/app/db.ts (one
  IndexedDB connection, version 2, store `sessions`, the newest 1,000; takes.ts on it),
  report.ts (the page), aifile.ts (the file and its brief), progress.ts (the buttons),
  pitch.ts (`runDetail` in place of `runFile`), app.ts (the run keeps the song and settings as
  played; endRun keeps the detail; openReport, saveForAI; `renderLength`, `songLength`),
  songs.ts (length in each row), index.html (`#songLen`, `#pAfter`, the scoring note's last
  row, Progress's line), styles.css; `playSeconds`, `sectionTempoAt` (sections.ts),
  `lengthText` (log.ts); tests/unit/session.test.ts (new), sections.test.ts. This commit:
  docs/ENGINE.md (How long a song plays; Session reports), DATA.md (the table, Storage,
  Session detail, reports and the file for AI), ROADMAP row 25, this file (the older PH2-24
  entry moved to HISTORY).
- **Tests / verification:** `npm run typecheck` clean; `npx vitest run` → 38 files, 407
  passed; `npm run build` → 288.2 kB JS (102.8 kB gzipped; the report's styles and the AI
  brief are most of the 50 kB added), 58.1 kB CSS. Headless Edge on `npm run dev`, 1280 px
  day, a WAV singer as the microphone (gauge.wav, about 230 ms behind): after Stop, "Report"
  and "For AI" under the lines; IndexedDB version 2 with `sessions` holding 1; the report in
  a new tab (a blob page): "You were often off the notes and came in late.", 45/100, 7
  sections, 4 lines drawn, "You come in late: about 230 ms behind the music", "Ga is usually
  flat: −36 cents (5 times)"; the AI file `Untitled song session 2026-10-20 11-43 for AI.json`
  (31.7 kB: 26 notes, 717 readings, 26 beats, behind 230 ms); Progress: one session with both
  buttons, its Report opening a second tab; lengths: library rows ("Keherwa · 96 per min · 10
  s"), Edit Settings ("Untitled song · Keherwa · 38 s long"), Practice "38 s long · from line
  3: 29 s", "lines 3–5: 14 s a round", and at tempo 120 "32 s long · lines 3–5: 12 s a
  round". 360 px phone at night with two seeded older sessions: Progress rows with their
  buttons, an older session's report ("Your score: 78.", what the log knows, its note that
  details began on 20 October), Practice, library and Edit; no sideways scrolling. A sample
  report (synthetic singer, 150 ms late) checked at 1200 px day and 360 px night: charts
  readable on the phone after drawing them narrow. CI run `39410606511` (`6ed2c7a`): green. Live:
  the page has the Report and For AI buttons.
- **Decisions made:** one row (session reports, the file for AI, the detail kept, lengths).
- **Risks or disagreements:** The report and file have only been made from synthetic singers
  here, not Rinat's voice. Sessions before today have no detail. A browser can evict
  IndexedDB under storage pressure, and clearing site data deletes it with the log. The report
  page loads the app's fonts from Google Fonts when opened (as the app does). A long-open tab
  on version 1 of the database (before this deploy) loses its takes connection until reloaded.
- **Next handoff:** Rinat sings a song with the pitch check, opens its Report, and gives its
  For AI file to an AI (or to Claude in `feedback/`).

### 2026-10-20 BST — Claude (Opus 5.5) — PH2-24 real leaps checked; the scoring note in plain words

- **Goal:** Rinat: "what about when there is actual big leaps in the song, or even when i am
  practicing there is a built in exercise sa theke shor laaf etc"; then "the helpful guide on
  how scoring is calculated has used complex language, not very easy to understand for an
  average user".
- **Checked (no code change for leaps):** a one-off Vitest (deleted) sang `ex-leaps` (সা থেকে
  স্বর-লাফ, 90 bpm) with ±8-cent vibrato, on time and 0.2 s late, as written and an octave
  down: `isGlitch` flagged 0 readings; `octave` found 0 and −1; drawn at the true pitch every
  time (0 off); the old per-reading fold had put 218 of 1,687 readings (13 %) in the wrong
  octave when late, all at the leaps; scores 100 on time, 82 late. With any octave counting,
  a voice late on Sa against upper Sa counts as right (an octave away): "The octave must
  match too" makes that leap count.
- **Changed:** `2d94aed` (docs(practice)): index.html: "How your singing is scored" rewritten
  in short plain sentences (what is checked, each note, what lowers it, what doesn't, the
  colours, the numbers, where it went wrong, being late, your equipment, octaves, not scored,
  your data); the exact rules stay in docs/ENGINE.md → Scores. This commit: this file (the
  PH2-23 entry moved to HISTORY).
- **Tests / verification:** `npx vitest run` → 37 files, 392 passed; `npm run build` → 238.6
  kB JS, 57.9 kB CSS. Headless Edge: the note at 1280 px (day) and a 360 px phone (night), 12
  rows, no sideways scrolling. CI run `39361033651` (`2d94aed`): green. Live: the page has
  the new wording.
- **Decisions made:** none new (the note's wording is Rinat's ask; the rules are unchanged).
- **Next handoff:** Rinat sings a song and puts its pitch data in `feedback/`.

### 2026-10-20 BST — Claude (Opus 5.5) — PH2-24 fair scoring, the scoring note, the pitch data

- **Goal:** Rinat, after singing with round twenty-three: consonant gaps scored as silence
  cause "micro spikes at random points"; "sliding in can be part of the singing … if there is
  no elegant solution to this then just leave it"; "the previous setup of not counting the
  unsung notes is fine"; Scarlett measured at 100 ms; a folding note on how scoring works,
  like "How to type your diary notation"; "you could have a better understanding of how I am
  experiencing scoring if you knew data from singing a song".
- **Found:** besides silence scored 0, the voice was drawn folded reading by reading to the
  octave nearest its note: a voice still on a note more than six semitones from the new one
  (a late Sa to Pa) flipped to the other side for a reading or two, a spike, wherever the
  tune leapt. Lone or out-of-line detector readings drew spikes too.
- **Changed:** `645dab3` (feat(pitch)): track.ts: `isGlitch`, `sliding`, `octave` (in
  `measureBehind`), `scoreNote` (voiced readings only, slides left out, under half voiced not
  sung, all counted if it never settles), lines and summary over sung notes; pitch.ts: one
  reading held back for glitches, the voice drawn at its pitch less `1200 × octave`, slides
  grey, the run logged and `runFile`, "Download the pitch data" (`#pExport`), host `song`
  and `save`; app.ts: those hosts (`offerFile`); index.html: the button, "How your singing is
  scored" (`#scoreHelp`, 12 rows); .gitignore: `feedback/`; tests (pitch-track). This commit
  (docs): ENGINE (Glitches, Scores, Shown, The pitch data), DATA (Pitch data, the overview
  table), ROADMAP (Phase 2 row 24), this file (the PH2-22 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`, the WAV singer of round twenty with `deviceLag` 0.05):
  - `npm run typecheck` → 0; `npx vitest run` → 37 files, 392 passed. `npm run build` →
    238.6 kB JS (84.8 kB gzip), 57.9 kB CSS; `bash reference/tests/run-all.sh` →
    31/11/10/12/5 passed, 12 exercises valid.
  - Unit: 70 % of each note sung then a breath, with a 40 ms gap: every note 100; voice for
    a third: not sung, no summary; a 150 ms slide up from the note below: every note 100,
    arriving 0.08–0.15 s; a voice held on the last note for 150 ms: ~80; an octave below:
    `octave` −1, 100.
  - Edge 1280 × 900: stopped after 16 s: the average chip, "Tap a line …", **Download the
    pitch data**; the file `pitch Untitled song 2026-10-20-02-22.json`, 14.8 KB: 718
    readings, 26 notes, results and beats, the summary 45, behind 0.23 s; "How your singing
    is scored" opens with its 12 rows. 360 × 780 phone, night: the footer wraps, no sideways
    scrolling.
  - CI run `39358708772` (`645dab3`): core, reference and deploy jobs green. Live: bundle index-cNxSc6wc.js; the WAV singer stopped after 16 s, Download the pitch data: 14.9 KB, 723 readings, 26 notes.
- **Decisions made:** see Decisions (fair scoring, explained, and the data).
- **Risks or disagreements:** a slow slide (under ~450 cents a second) counts as off pitch;
  a glitch two readings long still draws. 100 ms for the Scarlett on Windows in a browser is
  usual (the browser's own buffers both ways), not the interface.
- **Next handoff:** Rinat sings a song and puts its pitch data in `feedback/`.

### 2026-10-19 BST — Claude (Opus 5.5) — PH2-23 judged when it was sung; one grid per song

- **Goal:** Rinat: "i should see the real time true feedback so i can work on my
  delay/lateness … the colours, gauge, scores are still judging my notes, how? how does it
  even know whether i was talking to someone instead of singing? trying to make it too clever
  that it misrepresents is not the way to go"; the grid "same for different lines in the same
  song", the song's highest and lowest notes its top and bottom.
- **Inspected:** track.ts (`refineLag`, `scoreNote`, `lineResult`, `summary`), pitch.ts
  (`draw`, `steady`, `drawVoice`, `mark`, the delay text, `endRun`), app.ts (the takes'
  `lag`), lines.ts (`stripRange`, `gridFor`), the tests.
- **Changed:** `3c641dc` (feat(pitch)): track.ts: `lag` is the device's delay only, no
  fitting; `behind` measured (`BEHIND_RANGE`, nearest none on ties), reported only;
  `scoreNote` over all readings from `EDGE` to `EDGE` (25 ms), silence 0, unsung 0, cents
  once reached, `arrive`; lines and summary over judged notes; pitch.ts: the tracker at
  `deviceLag` (else the microphone's figure), the gauge from the note's start, one time for
  drawing and judging, "Device delay … (measured) · your voice … behind the guide", the
  lateness under beats (`data-late`, `data-ls` on a phone), no `lag` host; app.ts: takes at
  `deviceLag`; lines.ts: `songRange` for every line; styles: the two-line label; tests
  (pitch-track rewritten for true time, lines for `songRange`). This commit (docs): ENGINE
  (When it was sung, How far behind, Scores, Shown, the gauge, Looking back, End to end),
  DATA (`pitchLag` no longer read, `deviceLag`, the takes' `lag`), ROADMAP (Phase 2 row 23),
  this file (the PH2-21 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`, the WAV singer of round twenty, which comes in about
  240 ms behind the guide, with `deviceLag` 0.05 set):
  - `npm run typecheck` → 0; `npx vitest run` → 37 files, 389 passed. `npm run build` →
    235.7 kB JS (83.5 kB gzip), 57.9 kB CSS; `bash reference/tests/run-all.sh` →
    31/11/10/12/5 passed, 12 exercises valid.
  - 1280 × 900: "Device delay 50 ms (measured) · your voice 240 ms behind the guide"; every
    line's strip −100…1500 cents (Sa to upper Re, a semitone beyond), 15 semitone lines on
    the line being sung; each note drawn red until the voice reaches it, then green or amber;
    line scores 57, 45, 22, 58, the average 42 (about 80 when the lag was fitted); lines 1
    and 2 opened: "+4 … +10" and "+22 … +29" (sung +5 and +25), each "~260–275 ms late"
    (the first of line 2 on the same pitch as the line before, so not late).
  - 360 × 780 phone, night: an opened line's beats "+26 / 0.27s", no sideways scrolling.
  - CI run `39245126135` (`3c641dc`): core, reference and deploy jobs green. Live: bundle index-CarPYobl.js; the WAV singer 230 ms behind: lines 60, 47, 23, 47, each beat ~240–260 ms late with its cents as sung.
- **Decisions made:** see Decisions (judged when it was sung).
- **Risks or disagreements:** scores now fall with lateness and silence, as asked; unvoiced
  consonants (স, ত, ক, প) read as no voice for a few hundredths of a second and cost a little.
  Until the delay is measured the device's own figure is used, which Bluetooth under-reports.
  Practice log scores from before today were made the old, forgiving way.
- **Next handoff:** Rinat measures the delay and sings.

### 2026-10-19 BST — Claude (Opus 5.5) — PH2-22 the device's delay measured

- **Goal:** Rinat: "wired through scarlett 2i2. in future i want to use it on phone
  occasionally with bluetooth speakers but let's solve it in desktop for now" (on "the delay
  is quite significant … what can be done to reduce it?").
- **Inspected:** mic.ts (`captureStream`, `openStream`, `latency`), pitch.ts `drawVoice`,
  `placeOf`, the delay text; how readings and beats are timed (the context clock: a reading
  is sound out + the singer + sound in after its beat; the playhead is moved back by the
  output latency, so the voice lined up with its notes trails it by the rest).
- **Changed:** `e2cc5bd` (feat(practice)): src/audio/dsp/clicks.ts (`clickSamples`,
  `clickDelays`, `roundTrip`), src/audio/latency.ts (`measureDelay`); pitch.ts: the Measure
  button and its messages, `devLag`, the delay text split, the voice placed at `t −
  deviceLag` once measured; store.ts: `deviceLag` (0–0.6 s); app.ts: its host; index.html:
  the button and its message in Practice settings → Pitch; styles: that row; tests (clicks,
  store). This commit (docs): ENGINE (the device's delay, measured; Not yet), DATA
  (`deviceLag`), ROADMAP (Phase 2 row 22), this file (the PH2-20 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`, real clicks):
  - `npm run typecheck` → 0; `npx vitest run` → 37 files, 388 passed. `npm run build` →
    235.5 kB JS (83.5 kB gzip), 57.7 kB CSS; `bash reference/tests/run-all.sh` →
    31/11/10/12/5 passed, 12 exercises valid.
  - A WAV of eight clicks (0.6 s apart, from 0.8 s) as the microphone: Measure → "Listening
    for the clicks: keep quiet for six seconds…", the button off; then "Your device’s delay:
    91 ms, sound out and back in. …", `deviceLag` 0.0907 kept (the WAV starts as the
    microphone opens, so the figure is the test's own; what matters is 8 of 8 found and
    agreeing).
  - The synthesised singer (round twenty) with `deviceLag` 0.05: "Delay 280 ms: the device 50
    ms, your voice 230 ms behind the guide"; the voice drawn about 0.38 of a beat (230 ms at
    100 bpm) behind each note's start, its head at the playhead; line 2 opened after Stop the
    same, the cents unchanged (+21…+27 against +25 sung).
  - 360 × 780 phone, night: the Measure row 298 px wide, its text under the button, no
    sideways scrolling.
  - CI run `39242268816` (`e2cc5bd`): core, reference and deploy jobs green. Live: bundle index-CL2sS9_s.js; Measure with the clicks WAV: 8 of 8 heard, 91 ms kept.
- **Decisions made:** see Decisions (the device's delay, measured).
- **Risks or disagreements:** the measurement needs the microphone to hear the clicks (an
  earphone held to it): through a Scarlett with closed headphones that is the way. A voice
  drawn when it was sung looks untidier when the singer is behind the guide; that is the
  point, but Rinat may prefer it lined up (measuring is what turns it on). Not checked with a
  real device's sound out and back in (headless Edge has none).
- **Next handoff:** Rinat measures with the Scarlett and sings.

### 2026-10-19 BST — Claude (Opus 5.5) — PH2-21 looking back at a run; the delay

- **Goal:** Rinat: remove "Listening. The gauge …" and put the average's chip on the left;
  "the experience of inspecting my performance after finish singing is not great" (expand
  lines "on mouse hover … or maybe on click"); "the delay is quite significant. why is that?
  what can be done to reduce it?"
- **Inspected:** the footer's markup; lines.ts `current`, `beat`, `layout`, the click on the
  number box (app.ts, `.pln[data-n]`); pitch.ts `mark`, `steady`, `draw`; mic.ts (window
  2048 samples, readings every 1024, timed at the window's middle on the context clock;
  `latency()`); track.ts `refineLag`; the playhead (moved back by the output latency).
- **Found:** each line's beats kept the faded mark (`.plb.past`, 45 %) after the next line
  began, so every sung line stayed faded after a run. The delay is not processing: it is
  sound out + the singer + sound in, measured from the singing, and already taken out of the
  scores and the lines; the voice drawn trails the playhead by about the delay less the
  output latency, and the gauge's own median added ~100 ms. The 260–280 ms in Claude's tests
  is the test's own (the WAV starts 0.4 s early, as the microphone opens after play).
- **Changed:** `6440f30` (feat(practice)): lines.ts: `.plopen` in each line, `setOpen`,
  `reveal`, a click on a line opens or closes it, `opened` kept out of the layout's median,
  the grid kept on opened lines, lines closed on a new run, the old line's beats unfaded when
  the line changes; pitch.ts: no "Listening" text, `REVIEW` after a run, each beat's cents
  (`data-c`, cleared on a new run), the delay with the device's part, `steady` over 5
  readings; index.html: the average before the message; styles: opened lines (`.open` with
  the line being sung's sizes, the cents under the strips, zoom cursors, a hover tint), the
  focus-only button, `.pmsg:empty`, the gauge's 60 ms glide; tests (lines: the open button).
  This commit (docs): ENGINE (Delay, the gauge, Looking back), ROADMAP (Phase 2 row 21), this
  file (the PH2-19 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`, real clicks and keys; the synthesised singer of round
  twenty as the microphone):
  - `npm run typecheck` → 0; `npx vitest run` → 36 files, 384 passed. `npm run build` →
    232.3 kB JS (82.2 kB gzip), 57.5 kB CSS; `bash reference/tests/run-all.sh` →
    31/11/10/12/5 passed, 12 exercises valid.
  - 1280 × 900: while singing, the footer the average chip, then the hints and "Delay 260
    ms · device 62 ms", no message. Lines 2 and 3 opened while playing: 80 → 249 px, words
    21 → 46 px, strips 22 → 135 px, 8 semitone lines, the cents "+27 +26 +22 +26 +27 +24 +25
    +29" (sung +25) and "−45 −46 −43 −44 −46 −43 −44 −48" (sung −45), the view scrolled to
    show them; closed again: 80 px. After Stop: "Average for this run" first, then "Tap a
    line to open it and see how you sang each beat."; no line faded (was 0.45 on the words of
    every line sung). Enter on the focused "Show line 3 in full" opens it and again closes
    it. Night checked.
  - 360 × 780 touch phone, night: line 3 opened after Stop: 63 → 162 px, strip 94 px, the
    cents under each beat, no sideways scrolling.
  - CI run `39240691532` (`6440f30`): core, reference and deploy jobs green. Live: bundle index-C3UNWd8Y.js; the synthesised singer stopped after three lines: the average first, then the look-back text, "Delay 340 ms · device 62 ms"; line 2 opened with its cents +21…+27.
- **Decisions made:** see Decisions (looking back at a run).
- **Risks or disagreements:** the delay itself is the device's and the singer's: the app can
  only answer sooner (the gauge) and say which part is the device's; Bluetooth headphones may
  under-report. Many lines opened make the view scroll more. The cents under a beat are its
  worst note's when it has two.
- **Next handoff:** Rinat looks back at a run, and says what headphones or speakers they use.

### 2026-10-19 BST — Claude (Opus 5.5) — PH2-20 the pitch gauge

- **Goal:** Rinat, to Claude's proposal and mock-up: "Yes, build the vertical pitch gauge at
  the end of the line being sung, as in the mock-up."
- **Inspected:** pitch.ts `draw`, `showMeter`, `steady`, the messages; lines.ts `layout`
  (columns from the view's width), `current`, how the taal figure moves with the line being
  sung; the WAV-microphone recipe (Environment gotchas).
- **Changed:** `b385997` (feat(practice)): lines.ts: `closeness` (moved from pitch.ts, with
  `IN_TUNE`, `CLOSE`), `GAUGE_REACH`, `gaugeY`, `centsText`, `gaugeHTML`; `gaugeOn` (the
  `.gauged` class, the column counted in the layout, a 30 px beat allowed on a phone while
  on), `gauge` (only changes touch the page), the gauge moved with the line being sung;
  pitch.ts: `showGauge` in place of `showMeter`, the gauge on and off with the pitch check,
  cleared when the microphone goes off, a message saying what the gauge shows; index.html:
  `#pNote` gone; styles: the column (`--gw`), the gauge, its phone form; tests (lines: the
  gauge). This commit (docs): ENGINE (Pitch → The gauge), ROADMAP (Phase 2 row 20), this file
  (the PH2-18 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`, real clicks; the microphone a WAV synthesised from the
  Keherwa test song at 100 bpm, Sa C4, harmonics and ±10-cent vibrato, its lines sung +5,
  +25, −45, 0, +10 cents, through `--use-file-for-fake-audio-capture`; the count-in off):
  - `npm run typecheck` → 0; `npx vitest run` → 36 files, 383 passed. `npm run build` →
    231.2 kB JS (81.9 kB gzip), 56.5 kB CSS; `bash reference/tests/run-all.sh` →
    31/11/10/12/5 passed, 12 exercises valid.
  - 1280 × 900, day: the pitch check on: the lines' columns 104 · 972 · 60 px, the gauge in
    line 1 (60 × 230 px, its scale 158 px), idle; playing, the gauge's median by line +4,
    +25, −44, +1, +10 (sampled every 250 ms); seen: ধা +13 green in line 1, মা +25 amber in
    line 2 (marker 25 % from the top), পা −42 red in line 3, পা +8 green in line 5; a note
    sung over 50 cents flat named as the note below (হ্মা −54, marker at the foot). Night
    checked. Off again: no gauge, the columns 104 · 1032 · 0.
  - 360 × 780 touch phone, night: the gauge 22 × 150 px, eight beats still across (60 · 244 ·
    22 px), medians +4, +25, −44, 0.
  - CI run `39236624080` (`b385997`): core, reference and deploy jobs green. Live: bundle index-CECLiwzI.js; the synthesised singer read +5, +25, −44 on lines 1–3 (medians), ধা −43 red in line 3.
- **Decisions made:** see Decisions (the pitch gauge).
- **Risks or disagreements:** the gauge follows the voice, so it is the microphone's delay
  (about 270 ms here) behind the lit beat: just after a beat changes it still shows the last
  note. On a phone each beat gives up 3 px to the gauge while the pitch check is on.
- **Next handoff:** Rinat sings with the gauge.

### 2026-10-19 BST — Claude (Opus 5.5) — PH2-19 the next line readable ahead; the pitch readout proposed

- **Goal:** Rinat, on the Practice view while singing: "The line coming up next is also
  important to see. so make the upcoming line font as big as the current line font (don't
  make everything as big as current line as that will defeat the purpose)"; and the pitch
  text under the lines ("This is not a very good visual representation … maybe showing the
  cents vertically. tell me where can it go and how to best visually represent it").
- **Inspected:** lines.ts `current`, `layout` (the view's height from the line being sung and
  the median small line), `scrollTo`; the Practice styles; pitch.ts `showMeter`, `draw`.
- **Changed:** `b285292` (feat(practice)): lines.ts: the line after the one being sung gets
  `nxt`; `layout` counts it at its height (the median small line now leaves both out);
  styles: `.pll:is(.cur,.nxt)` for the words' and notes' sizes, `.dense` leaving it out.
  This commit (docs): ROADMAP (Phase 2 row 19), this file (the PH2-17 entry moved to
  HISTORY). The pitch readout: a proposal in chat with a mock-up, nothing built.
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`, the Keherwa test song playing):
  - `npm run typecheck` → 0; `npx vitest run` → 36 files, 380 passed. `npm run build` →
    229.9 kB JS (81.4 kB gzip), 54.9 kB CSS; `bash reference/tests/run-all.sh` →
    31/11/10/12/5 passed, 12 exercises valid.
  - 1280 × 900, day: before playing, line 1 (Start) and line 2 (Next) at 46 px words, the
    rest 21 px; playing, line 2 Now and line 3 Next at 46 px, line 1 back to 21 px. Twelve
    lines shown (dense): Now and Next 46 px, the rest 18 px; line 5 being sung sat 3rd (lines
    3 and 4 above it), and with seven lines line 6 sat 3rd; the view 857 and 711 px tall.
  - 360 × 780 touch phone, night: Now and Next at 17 px, the rest 13 px, as lines advanced.
  - CI run `39225032521` (`b285292`): core, reference and deploy jobs green. Live: bundle index-lQJoedBc.js; the test song playing, line 1 Now and line 2 Next both at 46 px, the rest 21 px.
- **Decisions made:** see Decisions (the next line readable ahead).
- **Risks or disagreements:** on a phone the difference is small (17 px against 13), as the
  line being sung's own words are held small there by the beat's width. The next line makes
  the view taller on a laptop (about 50 px more with seven lines), within the screen.
- **Proposed, not built:** the pitch readout as a vertical gauge at the right end of the line
  being sung, as tall as its pitch strip (up is sharp, as on the strip): the note sung above
  it, a marker sliding on bands (green within 15 cents, amber to 35, red to 50, pinned
  beyond), the cents under it; slimmer on a phone with the note only. The text under the
  lines would then keep the average only.
- **Next handoff:** Rinat sings with the next line as big and chooses the pitch readout's
  place.

### 2026-10-16 BST — Claude (Opus 5.5) — PH2-18 the note pad in the dock

- **Goal:** Rinat: "please also add the buttons for the notes at the bottom. even on desktop,
  i would use the buttons because i am not a very good bangla keyboard user".
- **Inspected:** `padHTML`, `renderNoteButtons`, the pad's click handler, `setInsOct`; the
  bar's show rule (half of `#fixRow` in view).
- **Changed:** `8ea48d2` (feat(edit)): view.ts: `padKey` (one key, captioned or not, shared
  by `padHTML`, whose output is unchanged), `dockKeysHTML`; index.html: the dock's notes row
  (`#ffNotes`: `#ffLower`, `#ffOct`, `#ffKeys`, `#ffUpper`) above the info and tools;
  app.ts: `renderNoteButtons` draws the dock's keys and octave buttons too, one handler
  (`onPad`) for both pads, the info refreshed after a note or hold in the beat boxes,
  `keepToolsInView` watching the whole `.padwrap` (visible share of the screen's height when
  taller); styles: the dock (one row on a laptop, two on a phone), its keys the pad's,
  smaller; tests (pad: `dockKeysHTML`). This commit (docs): NOTATION (Beat boxes), ROADMAP
  (Phase 2 row 18), this file (the PH2-16 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`, real clicks):
  - `npm run typecheck` → 0; `npx vitest run` → 36 files, 380 passed. `npm run build` →
    229.8 kB JS (81.4 kB gzip), 54.9 kB CSS; `bash reference/tests/run-all.sh` →
    31/11/10/12/5 passed, 12 exercises valid.
  - The 29-line Dadra song at 1280 × 900: the pad in view, no dock; at line 22 the dock (905
    × 105 px). Line 22's second box clicked, then the dock's গা and মা: "সা গা মা | পা পা -";
    its › : "Upper" in the dock and "Upper octave · তার" on the pad; সা and Hold: "সা গা মা |
    র্সা - -"; New line and পা: line 23 "র্পা". Night checked.
  - 360 × 780 touch phone, day and night: the dock 166 px tall, the naturals 35 px wide and
    the rest 30 px, no sideways scrolling; line 6's second box, then ধা from the dock:
    "রামা ধা রা | সা .না -", the info "রা · line 6" (the box now lit).
  - CI run `38969986778` (`8ea48d2`): core, reference and deploy jobs green. Live: the bundle index-CfSa2qeP.js served; the 29-line Dadra song at line 22: the dock shown, its গা into line 22's second box ("সা গা - | পা পা -"), the info naming the next box.
- **Decisions made:** see Decisions (the note pad in the dock).
- **Risks or disagreements:** the dock takes about 105 px of a laptop's screen and 166 px of a
  phone's while it shows (the page is padded so nothing is out of reach). Heading is not in
  the dock (the pad above has it). A ghost box lit (the empty end of a line) shows "Choose a
  beat box" in the info, as before.
- **Next handoff:** Rinat enters a long song from the dock.

### 2026-10-16 BST — Claude (Opus 5.5) — PH2-17 the tools kept in view

- **Goal:** Rinat, to Claude's offer to keep the octave, Join and Split buttons in view in a
  long song: "yes it does bother me and that was gonna be my next prompt. to tell you to
  reduce the height of the enter notes section a bit. But your solution sounds more
  elegant."
- **Inspected:** pinned elements on the page (none but the menus and the boxes' selection
  bar); the tools' handlers and every writer of `#selInfo`.
- **Changed:** `10aa4bd` (feat(edit)): index.html: `#fixFloat` (a toolbar: the info, ↶ Undo,
  ↓ Lower, ↑ Higher, Join, Split) at the end of Edit notation; app.ts: `keepToolsInView`
  (its buttons click the tools' own; a MutationObserver copies `#selInfo`; an
  IntersectionObserver shows it while `#boxes` or the notation box is on screen and under half
  of `#fixRow` is, and pads the page's foot by its height); styles: the bar (centred at the
  foot; on a phone full width in two rows). This commit (docs): NOTATION (Beat boxes),
  ROADMAP (Phase 2 row 17), this file (the PH2-15 revert entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`, real clicks and typing):
  - `npm run typecheck` → 0; `npx vitest run` → 36 files, 379 passed. `npm run build` →
    228.7 kB JS (81.1 kB gzip), 53.5 kB CSS; `bash reference/tests/run-all.sh` →
    31/11/10/12/5 passed, 12 exercises valid.
  - The 29-line Dadra song at 1280 × 900: the tools in view, no bar; line 22 in view, the bar
    (page padded 78 px); "গা" typed into line 22's first box ("2 notes · line 22" in the
    bar); the bar's Split: "সা গা রা - | পা পা -", the keyboard on রা; its Higher: র্রা; its
    Undo: রা again. Enter notes folded: the bar with the boxes. Practice: no bar. Free text
    with the tools in view: no bar. Night checked.
  - 360 × 780 touch phone, night and day: the bar 344 px wide at the foot, "2 notes · line 6"
    above ↶ (41 px), ↓ Lower, ↑ Higher, Join, Split; no sideways scrolling.
  - CI run `38967420068` (`10aa4bd`): core, reference and deploy jobs green. Live: the bundle index-DXgKuJTV.js served; the 29-line Dadra song: no bar with the tools in view; at line 22 the bar, its Higher on line 22's second box gave র্রা and moved the keyboard to the next box.
- **Decisions made:** see Decisions (the tools kept in view).
- **Risks or disagreements:** the note pad itself is not kept in view (on a phone, entering
  notes deep in a song still means scrolling up to it, or using the phone's keyboard in the
  boxes). The bar covers the foot of the screen while it shows (the page is padded so
  nothing is out of reach).
- **Next handoff:** Rinat edits a long song with the bar.

### 2026-10-16 BST — Claude (Opus 5.5) — PH2-16 beat box fixes, on to the next box, lines centred

- **Goal:** Rinat (with a screenshot of lines 22–29 of a Dadra song): "new line doesn't seem
  to work. Also join and split is not working it seems. All in beat boxes view"; the empty
  space in the middle: "How about making the contents of each line center aligned?"; "when
  any operation is done on a beat box (i.e. join, split, upper, lower etc) the cursor should
  automatically move to the next beat box".
- **Inspected:** app.ts `applyOctave`, `applyBeatEdit`, `refreshSelection`, the boxes'
  `focusBeat` (which sets the hidden text's selection), `setTextFromBoxes` (which sets its
  value); boxes.ts `newLine`, `showBeat`, the row styles.
- **Found** (reproduced in headless Edge with real typing): after typing in a box, the hidden
  text's value is set, which moves its selection to the end of the song; the info line then
  said "No notes selected" and Split "Select a beat that has more than one note", or a button
  acted at the song's end, out of view. Clicking a box again made them work, which is why
  short tests passed. New line marked the new line but left the keyboard on the button, so
  typing went nowhere.
- **Changed:** `762abe8` (fix(edit)): app.ts: `selRange` (the chosen box's beat read afresh
  in the beat boxes, the selection in free text), `moveOn` (the next box chosen after an
  edit), `cannot` (a refusal says why, the keyboard back on the box), `refreshSelection`
  reading the text afresh in the beat boxes ("A beat without notes" for a hold or rest);
  boxes.ts: `showBeat(g, focus)`, `newLine` focusing the new line with a mouse, `centre`
  (`--bxw`, measured after each draw and when the boxes show); styles: the lines' blocks
  centred, the empty row's button room. This commit (docs): NOTATION (Beat boxes), ROADMAP
  (Phase 2 row 16), this file (the PH2-15 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`, real clicks and typing):
  - `npm run typecheck` → 0; `npx vitest run` → 36 files, 379 passed. `npm run build` →
    228.0 kB JS (80.8 kB gzip), 52.5 kB CSS; `bash reference/tests/run-all.sh` →
    31/11/10/12/5 passed, 12 exercises valid.
  - A 29-line Dadra song like Rinat's (words, two-note beats, rests, "# অন্তরা #1"), 1280 px:
    line 22's first box clicked, End, "গা" typed ("সাগা"); Split: "সা গা রা - | পা পা -", the
    keyboard on রা; Higher: র্রা, on to the hold ("A beat without notes · line 22"); Join
    there: "Those beats are in different bars, so they stay separate.", the keyboard back on
    the hold; "মা" typed into it; New line: the keyboard in the new line, "সা রা " typed made
    line 23 "সা রা".
  - 360 × 780 touch phone, night: Higher on line 1's second box: র্রা, the third box lit (the
    keyboard not raised); পা from the pad went into it. No sideways scrolling.
  - A Keherwa song at 1280: every line's boxes, and the empty row's, at 396–770 px, centred
    between the number (to 96) and the buttons (from 1071). Free text: রা selected, Higher:
    র্রা, the selection kept (unchanged behaviour).
  - CI run `38953489058` (`762abe8`): core, reference and deploy jobs green. Live: the bundle index-DzbcDc6i.js served; the 29-line Dadra song: line 22's first box clicked, "গা" typed, Split gave "সা গা রা - | পা পা -" with the keyboard on রা; the boxes centred (`--bxw` 578 px).
- **Decisions made:** see Decisions (on to the next box after an edit; the lines centred).
- **Risks or disagreements:** the octave and Join/Split buttons still sit by the pad, above
  the boxes, so in a long song the line is out of view while pressing them (the focus then
  scrolls back to it with a mouse). A Split that adds beats moves the lines after it in the
  cycle (the checker says so). No unit test: the change is in page wiring.
- **Next handoff:** Rinat edits a song in the beat boxes.

### 2026-10-16 BST — Claude (Opus 5.5) — PH2-15 reverted: the beat boxes a line to a row again

- **Goal:** Rinat, of two lines to a row in the beat boxes: "naah, this is too crowded. don't
  like this. please revert back."
- **Inspected:** `a51b534` (the only code commit since `084274c`'s parent's code; `f7baa37`
  was docs).
- **Changed:** `084274c` (revert of `a51b534`): boxes.ts, styles (the row buttons 40 px
  again) and boxes.test.ts as before; `git diff c277a8c HEAD -- src index.html tests` empty,
  so the code is `5ce09ed`'s. This commit (docs): NOTATION (Beat boxes: a line to a row),
  ROADMAP (row 15 struck), this file (decision, PH2-15 row, the PH2-14 revert entry moved
  to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10):
  - `npm run typecheck` → 0; `npx vitest run` → 36 files, 379 passed. `npm run build` → the
    same JS and CSS files as `5ce09ed` (index-D-Axru-c.js, index-DQNoU8-u.css);
    `bash reference/tests/run-all.sh` → 31/11/10/12/5 passed, 12 exercises valid.
  - CI run `38826823056` (`084274c`): core, reference and deploy jobs green. Live: the bundle index-D-Axru-c.js served (`5ce09ed`'s); the Keherwa song in the beat boxes a line to a row at 1280 px.
- **Decisions made:** a line to a row in both views (new; the two pairing rows struck).
- **Risks or disagreements:** none; the empty space beside short lines stays, as Rinat
  chose.
- **Next handoff:** Rinat sends more design comments.

### 2026-10-16 BST — Claude (Opus 5.5) — PH2-15 two lines to a row in the beat boxes

- **Goal:** Rinat, after Claude's plan for the beat boxes: "Yes, build two lines to a row in
  the beat boxes as you described."
- **Inspected:** boxes.ts: `boxesHTML` (rows: number, beats, ▶ ≡ ×), `render`, focus and
  `leave` (which `rendering` silences), the drag code (`dragTo` by height alone, the drop
  marker), ↑ ↓ on a number, selection, `becomeLine`, the pad's `type`; the row styles.
- **Changed:** `a51b534` (feat(edit)): boxes.ts: `pairRuns` (pure: runs of rows that fit,
  paired from the first, one left over alone), `goesBefore` (pure: the drop rule),
  `pairUp` (after each draw: rows measured at full width, number + boxes + buttons, an empty
  row with a line's buttons; pairs wrapped in `.bxpair`; the line of the box being typed in
  keeps its pair), a ResizeObserver pairing again when the width changes (keeping the focus),
  the drag in two dimensions (`RowBox`, the marker across or down, the boxes clipped
  sideways while dragging); styles: `.bxpair`, `.bxbtn` 36 px, `.boxes.dragging`, the marker
  placed by JS; tests (boxes: `pairRuns`, `goesBefore`). This commit (docs): NOTATION (Beat
  boxes → Two lines to a row), ROADMAP (Phase 2 row 15), this file (the first PH2-14 entry
  moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`, with real mouse drags and clicks):
  - `npm run typecheck` → 0; `npx vitest run` → 36 files, 381 passed. `npm run build` →
    229.2 kB JS (81.3 kB gzip), 52.6 kB CSS; `bash reference/tests/run-all.sh` →
    31/11/10/12/5 passed, 12 exercises valid.
  - A Keherwa song (স্থায়ী of five 8-beat lines, four with words; অন্তরা of three) at 1280 ×
    900: rows "H [1,2] [3,4] [5] H [6,7] [8,+]" (the empty row beside line 8). Line 1
    dragged to the right of line 4's middle: lines 2 3 4 1 5; line 7 dragged left of line
    2's middle: 1 7 2 3 …, the brass marker down beside line 2; ↑ ↓ on a number moved a line
    one place; Undo took each back. New line and eight notes from the pad after line 8: "[8,9]
    [+]". A click on a box of line 2 (the right half), then না on the pad: line 2's third
    beat became না. Pairs at 1440, 1280, 1240, 1200 and 1160 px; a line to a row at 1120 and 1024 (the empty row too); to Practice
    and back, Free text and back: pairs again. 360 × 780, night: a line to a row, no sideways
    scrolling. Day and night screenshots checked.
  - A pad note after a scripted `.focus()` went to the end of the song, on the old code as
    well: headless Edge does not fire focus events for it; with real clicks it goes to the
    box chosen.
  - CI run `38824838275` (`a51b534`): core, reference and deploy jobs green. Live: the bundle index-CMbOCfhS.js served; the Keherwa song in the beat boxes in rows "H [1,2] [3,4] [5] H [6,7] [8,+]" at 1280 px.
- **Decisions made:** see Decisions (two lines to a row in the beat boxes).
- **Risks or disagreements:** always on where it fits, with no setting (say if one is
  wanted). Inserting or moving a line reflows the pairs after it (lines change halves).
  The boxes' width is fixed by `width: 2.6em` (`field-sizing` does not widen them), so a long
  syllable does not widen a line; noted, not changed.
- **Next handoff:** Rinat enters a Keherwa or Dadra song in the beat boxes on a laptop.

### 2026-10-16 BST — Claude (Opus 5.5) — PH2-14 reverted: Practice a line to a row again

- **Goal:** Rinat: "i didn't want two lines in practice section, i wanted in the edit notation
  section. Practice section was fine with one line per row as that gives the best
  visibility. please reverse this."
- **Inspected:** `287fe14` (the only code commit since `5ce09ed`; `c14b9e1` was docs); for
  the beat boxes, `boxesHTML` (a row: grip, beats, ▶ ≡ × buttons), the drag code
  (`dragTo`, by height alone), the styles; widths measured at 1280 px.
- **Changed:** `c277a8c` (revert of `287fe14`): lines.ts, styles, store (`plOne` gone; a stored
  `plOne` is dropped on load), view, index.html, app.ts and the tests as they were at
  `5ce09ed` (`git diff 5ce09ed HEAD -- src index.html tests` empty). This commit (docs):
  DATA (`plOne` gone), ROADMAP (row 14 struck), this file (decision, PH2-14 row, the PH2-13
  entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10):
  - `npm run typecheck` → 0; `npx vitest run` → 36 files, 379 passed. `npm run build` → the
    same JS and CSS files as `5ce09ed` (index-D-Axru-c.js, index-DQNoU8-u.css);
    `bash reference/tests/run-all.sh` → 31/11/10/12/5 passed, 12 exercises valid.
  - Beat boxes at 1280 × 900 (headless Edge), a Keherwa song of 8-beat lines with words: the
    box area 1148 px; each line's number 36 px, its boxes 373 px, its ▶ ≡ × 120 px, so two
    lines (about 1,100 px with gaps) fit at this width and not much narrower.
  - CI run `%s` (`c277a8c`): core, reference and deploy jobs green. Live: %s.
- **Decisions made:** Practice keeps a line to a row (new; the pairing row struck).
- **Risks or disagreements:** none from the revert. The beat boxes plan (drag needs left and
  right as well as up and down; regroup only when not typing; fits from about 1,250 px)
  waits for Rinat's go-ahead.
- **Next handoff:** Rinat decides on two lines to a row in the beat boxes.

### 2026-10-16 BST — Claude (Opus 5.5) — PH2-14 two short lines to a Practice row

- **Goal:** Rinat chose the second of Claude's two ways to fill the empty space of a Keherwa
  or Dadra song with a cycle to a line: "ok let's go with option 2 please" (a Practice
  setting that puts two short lines side by side, the song's text unchanged).
- **Inspected:** lines.ts (`build`, `layout`, `columnsFor`, `scrollTo`, `current`, `gridFor`,
  the voice and score code, all a line to a row); the `.pll.cur` styles (size, strip, bars,
  voice, figure, highlight); the Lines settings, `applyLinesPrefs`, `practiceSummary`,
  the prefs.
- **Changed:** `287fe14` (feat(practice)): lines.ts: `rowsOf` (pure: headings, pairs within a
  section, a line left over in half a row, long lines alone), `regroup` (the lines moved into
  `.plpair` rows only when the grouping changes, the headings between), `markBig` (the row
  being sung large, the semitone grid on both its lines), `layout` (pairs when each beat has
  46 px, 32 on a phone, in half the width; `--cols` for whole rows, `--pcols` for halves; row
  heights for the view's height), `scrollTo` by rows; host `pair()`; styles: `.plpair`, the
  sizes on `.pll.big` (the highlight, Now and the figure stay on `.cur`); store: `plOne`;
  view: "One line to a row" in the summary; index.html: the Lines checkbox; app.ts: wiring;
  tests (lines: `rowsOf`; store: `plOne` and its summary). This commit (docs): DATA
  (`plOne`), ROADMAP (Phase 2 row 14), this file (the PH2-12 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`):
  - `npm run typecheck` → 0; `npx vitest run` → 36 files, 381 passed. `npm run build` →
    228.5 kB JS (80.9 kB gzip), 52.6 kB CSS; `bash reference/tests/run-all.sh` →
    31/11/10/12/5 passed, 12 exercises valid.
  - A new Keherwa song: স্থায়ী of five 8-beat lines (four with words), অন্তরা of three.
    1280 × 900, day: rows "H [1,2] [3,4] [5] H [6,7] [8]" (line numbers), each half 8 beats
    of 58 px; idle, line 1 Start with the figure and line 2 Next, both large. Played from
    line 2: its half lit (In 6, then Now), line 1 dimmed. With the line being sung 1st, at
    tempo 200: the current row stayed at the top of the view (0 px) and the view scrolled
    only on a new row (33 → 105 px), not from one half to the other. The checkbox off: a line
    to a row (8 across), the line being sung kept; on again: pairs.
  - 1024 × 800, night: pairs, beats 47 px, the row inside the view (the last beat ends at its
    edge; an element screenshot looked clipped, a viewport one does not). 360 × 780, night: a
    line to a row, no sideways scrolling.
  - The fake singer (Edge's fake microphone playing a recorded scale) on ex-alankar-bn (Dadra,
    four 6-beat lines a section): rows "H H [1,2] [3,4] H [5,6] [7,8]"; the voice drawn in
    both halves (55 strokes in lines sung, the dot in the line being sung), each line's
    score and tint in its own box (88, 83, 83, 83, 71, 88, 83), the average 83.
  - CI run `38821848291` (`287fe14`): core, reference and deploy jobs green. Live: the bundle index-CA3FX-6U.js served; ex-alankar-bn in Practice in rows "H H [1,2] [3,4] H [5,6] [7,8]", the setting on.
- **Decisions made:** see Decisions (two short lines to a row).
- **Risks or disagreements:** on by default (Rinat asked for the option to fill the space);
  Lines shown counts rows, so 7 can show 14 lines. A song whose lines differ in length pairs
  only those that fit; a pair's halves use the longest such line's columns.
- **Next handoff:** Rinat practises a Keherwa or Dadra song on a laptop.

### 2026-10-15 BST — Claude (Opus 5.5) — PH2-13 the pad in colour, its tools beside it

- **Goal:** Rinat: "make the upper ones two dots as well, ref not showing properly"; "all 5
  octaves to have different faint colours and the alternative 5 notes tivra, komal etc, to
  have different noticeable intensity of the same colour or a different colour"; Join,
  Split, higher, lower "there is real estate remaining on the right side of the note pad.
  can these buttons be located there? sectioned and all"; and, not to build yet, whether two
  cycles in one Practice line would cause issues elsewhere.
- **Inspected:** `unitHTML`; every place that writes octave marks (`noteToken`,
  `shiftOctaves`, `splitBeats`; the exercise generator, whose exercises never reach +2, left
  alone); the parser's marks after a note (`'` after the আকার adds an octave); the beat boxes
  (inputs showing the text itself); the differential tests' edit comparisons; for the
  question, `columnsFor` (46 px columns, 32 on a phone), the practice log's per-line scores,
  rewaz items' and takes' line ranges.
- **Found:** the prototype's `shiftOctaves` puts a note's after-marks behind the next note's
  before-marks where they meet (`Nহ্ম` up gave `Nর্'হ্ম`, read as a Re): fixed with the new
  ordering (the prototype's notes came out wrong in 1,759 of the differential test's random
  selections, texts that mix the two scripts).
- **Changed:** `5ce09ed` (feat(edit)): edit.ts: `bnUpper` (two up: `''` after the note and its
  আকার), used by `noteToken`, `splitBeats` and `shiftOctaves`, whose after-marks now sort
  first; view.ts: `up2` for Bengali two up; app.ts: `data-oct` on the pad and side buttons;
  index.html: the tools (`#fixRow`) inside the section beside the pad, in three sections, and
  the help table's two-octave rows; styles: `--o-n2` … `--o-2` in day and night, the keys'
  tints, `.padwrap` / `.padlay` with container queries (beside at 640 px and up, one row per
  section under 440 px), two dots over a Bengali headline; tests (pad: the writing and the
  order; midi: Bengali two up and down; the differential tests accept the new spelling and
  order when the notes come out the same as the prototype's or as intended). This commit
  (docs): NOTATION (Octaves, How the editor writes, Edit operations, Beat boxes), ROADMAP
  (Phase 2 row 13), this file (the PH2-11 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`):
  - `npm run typecheck` → 0; `npx vitest run` → 36 files, 379 passed. `npm run build` →
    227.2 kB JS (80.4 kB gzip), 52.3 kB CSS; `bash reference/tests/run-all.sh` →
    31/11/10/12/5 passed, 12 exercises valid.
  - 1280 × 960, day, a new song: সা and tivra Ma from the middle, upper and highest octaves
    wrote `সা হ্মা র্সা | র্হ্মা সা'' হ্মা''`; the keys violet, blue, green, amber and rose from
    lowest to highest, komal/tivra deeper, the side buttons in the next octave's colour; the
    tools a 250 px column beside the 720 px pad (Last change, Selected notes, Beats, then the
    status); in Free text (the preview beside, the column 565 px) the three sections in a row
    under the pad. The beat boxes show `সা''`; the preview and Practice show two dots over
    সা, রা, গা.
  - 360 × 780, night: the rose and violet tints readable, the tools one row per section (200
    px in all, was 288), no sideways scrolling.
  - CI run `38819778754` (`5ce09ed`): core, reference and deploy jobs green. Live: the bundle index-D-Axru-c.js served; a new song's pad at the highest octave rose-tinted (`data-oct` 2), its Sa `u up2`, writing `সা''`; the tools a 250 px column beside the 720 px pad.
- **Decisions made:** Two octaves up in Bengali (new); Entering notes, redesigned (updated).
- **Risks or disagreements:** songs written before with `র্র্সা` keep that text (read the
  same, shown with two dots) until Lower/Higher rewrites them. In Sa Re Ga a lower komal's
  dots touch its underline, as one dot did. The tools now fold away with the pad. Two cycles
  per Practice line: Claude's view given in chat, nothing built.
- **Next handoff:** Rinat tries the coloured pad and decides on two cycles per line.

### 2026-10-15 BST — Claude (Opus 5.5) — PH2-12 the pad's octaves

- **Goal:** Rinat, to "The pad only goes from the lower to the upper octave, though the
  notation can go one octave further each way. I can extend it if you need that": "do this".
- **Inspected:** `PAD_OCTAVES`, `renderNoteButtons`, `setInsOct`, `tokenFor` (app.ts);
  `noteToken` (core edit.ts, already writing ±2); `unitHTML` and the `.u.lo`/`.u.hi` dots,
  which drew one dot for a note one or two octaves away; the tivra line, which hid an upper
  Sa Re Ga Ma's dot.
- **Changed:** `53ccbc0` (feat(edit)): view.ts: `PAD_OCTAVES` −2 … +2 (Lowest octave ·
  অতিমন্দ্র, Highest octave · অতিতার), `PAD_LOWEST`, `PAD_HIGHEST`, `padOctaveWord`;
  `unitHTML` adds `lo2` / `hi2`; app.ts: the side buttons named for the octave they move to,
  off at either end, `setInsOct` clamped to the pad's range, `tokenFor` through `noteToken`;
  styles: two dots side by side, the upper tivra Ma's dot beside its line; tests (pad.test.ts;
  the differential test's `oneDot` allows the second dot). This commit (docs): NOTATION
  (Octaves → Shown), ROADMAP (Phase 2 row 12), this file (the PH2-10 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`):
  - `npm run typecheck` → 0; `npx vitest run` → 36 files, 378 passed. `npm run build` →
    226.9 kB JS (80.3 kB gzip), 50.5 kB CSS; `bash reference/tests/run-all.sh` →
    31/11/10/12/5 passed, 12 exercises valid.
  - 1280 × 960, day, a new song in the beat boxes: the left button said Lower, then Lowest
    (pad "Lower octave · মন্দ্র"), then was off at "Lowest octave · অতিমন্দ্র" (its own label
    Lowest, the right one Lower); সা and না wrote `..সা ..না`; right four times: Lower, Middle,
    Upper, Highest, then off at "Highest octave · অতিতার"; সা and tivra Ma wrote `র্র্সা`,
    `র্র্হ্মা`. Free text: রা and, four octaves down, ধা wrote `র্র্রা ..ধা`. Sa Re Ga: the pad's Sa
    `u lo lo2` at the lowest, `u hi hi2` at the highest; the preview drew `lo2`/`hi2` on all six
    notes. No console errors.
  - 360 × 780, night: no sideways scrolling; "Highest" 35 px in its 42 px button; two dots
    under and over the notes, and the upper tivra Ma's dot beside its line, readable.
  - CI run `38816617432` (`53ccbc0`): core, reference and deploy jobs green. Live: the bundle index-Dplr_f9i.js served; a new song's pad went down to "Lowest octave · অতিমন্দ্র" (left button off, Sa `u lo lo2`) and up to "Highest octave · অতিতার" (right button off), writing `..সা র্র্সা`.
- **Decisions made:** the Entering notes row updated (two octaves either side).
- **Risks or disagreements:** in Bengali the highest octave is two রেফs (`র্র্সা`), as the
  notation already wrote it; fonts draw the first as a visible র্, and the highest Re
  (`র্র্রা`) as a conjunct. Nobody has entered a song this low or high yet.
- **Next handoff:** Rinat enters a song's lowest and highest notes from the pad.

### 2026-10-15 BST — Claude (Opus 5.5) — PH2-11 one undo for the song's text

- **Goal:** Rinat: Undo "seems unintuitive … when writing anything through beat boxes, it is
  just editing the free text underneath, right? … why can't the undo just be attached to the
  text editor … If it is not as simple, then leave it as it is."
- **Inspected:** boxes.ts's undo (`undoStack`, filled only by its `write`, never emptied);
  every path that changes the text (app.ts `changed('text')` from `setTextFromBoxes`,
  `setText` and the notation box's input event; `applyTextEdit` for Join, Split and octaves;
  `insertText` for the pad in free text; `addHeading`).
- **Found:** the boxes' list missed changes made outside the boxes, so after + Heading an undo
  took back the step before it too; and, never emptied, Undo after opening another song wrote
  the previous song's text into the one just opened (a lost-work bug, fixed here).
- **Changed:** `d78ac22` (fix(edit)): `src/app/undo.ts` (new: `TextUndo` with `remember`,
  `undo`, `clear`, `firstDifference`); app.ts: the step recorded in `changed` with `textKey`
  (a box's key, `line:N` for free text typing, a step of its own otherwise via `inputKey` and
  `ownStep`), `undoText` (the text put back, the boxes refocused or the caret placed),
  Ctrl+Z in the notation box, the list emptied in `loadSong`; boxes.ts: `write` passes its key
  to the host, Ctrl+Z calls the host's undo, `restored(key)` in place of `undo`; Undo shown in
  free text too; tests (undo.test.ts). This commit (docs): NOTATION (Undo), ROADMAP (Phase 2
  row 11), this file (the PH2-09 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`):
  - `npm run typecheck` → 0; `npx vitest run` → 36 files, 377 passed (new: steps taken back
    in turn; typing in one place joined until a pause or another place; steps of their own
    never joined; the latest 200 kept; emptied; where texts differ). `npm run build` → 227 kB
    JS (80.3 kB gzip), 50.1 kB CSS; `bash reference/tests/run-all.sh` → 31/11/10/12/5 passed,
    12 exercises valid.
  - A new song, beat boxes: New line, সা, রা, গা, Hold, Heading from the pad; Undo took back
    the heading alone ("সা রা গা | -"), then Hold, then গা. Free text: " মা পা" typed and ধা
    from the pad; Undo took back ধা alone, then the typing; Ctrl+Z in the text took back রা
    (typed in the boxes). Back in the boxes, Undo took back সা, then "Nothing to undo.". A
    note typed, then ex-scale opened: Undo said "Nothing to undo." and ex-scale's text was
    unchanged (185 characters).
  - CI run `38763430833` (`d78ac22`): core, reference and deploy jobs green. Live: https://rinatmalik.github.io/Gaaner-Sathi/ in headless Edge: a new song, the pad's Heading undone alone, then Hold, then গা; no console errors.
- **Decisions made:** see Decisions (one undo).
- **Risks or disagreements:** no redo (there was none before). Typing a long stretch on one
  line without a 4 s pause is one step, as typing in one box was. Ctrl+Z in free text no longer
  uses the browser's own finer undo. The history is not kept across a reload.
- **Next handoff:** Rinat tries Undo while entering a song.

### 2026-10-15 BST — Claude (Opus 5.5) — PH2-10 design, round ten: the note pad

- **Goal:** Rinat: round nine's Add notes was a misreading ("i actually meant about the
  feature of adding notes about the song - which is now inside settings so that's fine");
  "redesign the whole note buttons": a collapsible section with every button and setting for
  entering notes; the pad's rows (Sa Re Ga Ma / Pa Dha Ni / secondary re, ga, ma, dha, ni /
  Hold, Silence, Add New Line, Add Header); full-height buttons either side sliding it to the
  lower or upper octave; Join, Split and Undo "somewhere sensible"; Write in in the section;
  the song's sound back out of Settings as a main section.
- **Inspected:** the palette (`noteButtonsHTML`, its prototype comparison), `insertText`,
  `tokenFor`, the palette's and `+ Heading`'s handlers, the boxes' own undo (Ctrl+Z), the fix
  row.
- **Changed:** `628efc2` (feat(edit)): view.ts: `padHTML`, `PAD_ROWS`, `PAD_OCTAVES` (in place
  of `noteButtonsHTML`); app.ts: `renderNoteButtons` drawing the pad, its octave name and
  side buttons, `setInsOct` (the slide), `addHeading` (beat boxes or free text),
  `setPadOpen`, `renderPadSummary`, one handler for the pad; the octave picker, "+ Add notes"
  and the palette's handlers gone; `showSongSound` no longer opens Settings; index.html: the
  Enter notes section, the fix row with Undo, the song's sound after Settings, Write in out
  of Settings; store.ts: `padFold` (`palOpen` dropped); styles; tests (pad.test.ts; the
  differential test's old row dropped). This commit (docs): DATA (`padFold`), ENGINE (holds
  and rests from the pad), ROADMAP (Phase 2 row 10), this file (the PH2-08 entry moved to
  HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`):
  - `npm run typecheck` → 0; `npx vitest run` → 35 files, 373 passed (new: the pad's rows,
    captions and names, the octave shown in both scripts, the octave names, Bar and Lyrics
    line in free text only). `npm run build` → 226 kB JS (80.0 kB gzip), 50.1 kB CSS;
    `bash reference/tests/run-all.sh` → 31/11/10/12/5 passed, 12 exercises valid.
  - 1280 × 960, day, a new song: Enter notes open ("Beat boxes · middle octave"), the song's
    sound its own section, Settings "Untitled song · Dadra". Tapped New line, সা, রা, গা,
    Hold: "সা রা গা | -"; the left button: "Lower octave · মন্দ্র", itself disabled, the right
    saying Middle; .না; right twice: "Upper octave · তার", disabled; র্সা, then Silence on a new
    line (the Dadra line full); Heading added a heading row; Free text: "Free text · upper
    octave", Bar and Lyrics line added, Undo hidden; Heading then র্পা and Bar wrote "# র্পা |"
    (the note goes where the cursor is, on the heading line); the section folded ("Show",
    `padFold`) and unfolded.
  - 360 × 780, night: the pad 298 px wide with the side buttons full height, the komal buttons
    38 px wide, notes 48 px tall, lower-octave dots; no sideways scrolling.
  - CI run `38742686144` (`628efc2`): core, reference and deploy jobs green. Live: https://rinatmalik.github.io/Gaaner-Sathi/ in headless Edge at night: Edit notation with Enter notes open, 12 note buttons, "Middle octave · মধ্য", the right button moving it to "Upper octave · তার", the song's sound its own section, no "+ Add notes"; no console errors.
- **Decisions made:** see Decisions (entering notes, redesigned).
- **Risks or disagreements:** the octave buttons stop at lower and upper (the notation reads
  two octaves either way; say if the pad should go further). The row with Undo, the selected
  notes' octave, Join and Split stays shown when the pad is folded, since it works on the
  boxes chosen. Undo after a Heading also takes back the step before it (as + Heading did
  before). In free text a note tapped after Heading goes into the heading line, where the
  cursor is. Nobody has used it on a phone yet.
- **Next handoff:** Rinat enters a song with the pad.

### 2026-10-15 BST — Claude (Opus 5.5) — PH2-09 design, round nine: Edit notation's Settings, one header menu, delete in the library, a rewaz break

- **Goal:** Rinat: in the Music library "next to print or save button in each line, add the
  option to delete this song"; in Rewaz "add a few seconds break between each song that the
  use will specify"; in Edit notation the note buttons "after pressing a 'Add Notes' button"
  and "title, taal, copy, print - all to be put inside a Settings section"; the বাংলা / Sa Re
  Ga choice "inside settings but … available in all other tabs as well … want a cleaner look".
- **Inspected:** songs.ts rows; app.ts's delete (`#delYes`); routine.ts (`ITEM_GAP`),
  `RoutineStore.save` (it names the fields it keeps), rewaz.ts's runner (`next`, Skip,
  Stop); Edit notation's markup and its wiring (`applyEditMode` hid `#pal .tonly/.bonly`,
  `newSong`, `showSongSound`); the header and the tabs row.
- **Changed:** `e3aecc1` (feat): songs.ts: a delete button on the user's rows and the asking
  row (`confirmDel`), host `remove`; app.ts: `deleteSong` (shared with Edit notation's),
  `setEditSetOpen`, `setPalOpen`, `renderEditSummary`, `renderDisp`, `setDispOpen` (Escape
  and a tap elsewhere close it); routine.ts: `gap`, `gapOf`, the limit 120, the estimate;
  store.ts: the routine's `gap` kept, prefs `editSetOpen`, `palOpen`; rewaz.ts: the break
  field beside the name, the countdown (`setInterval`, cleared by Skip and Stop);
  index.html: Edit notation's Settings bar around the details, About, Write in, the song's
  sound and the file buttons, "+ Add notes" with + Heading and Undo, the palette hidden at
  first, the header menu in place of the colours and the tabs row's script switch; styles;
  tests. This commit (docs): DATA (`gap`, `editSetOpen`, `palOpen`), ROADMAP (Phase 2 row
  9), this file (the PH2-07 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`):
  - `npm run typecheck` → 0; `npx vitest run` → 34 files, 370 passed (new: the break kept 0
    to 120 and rounded, not kept when not given, stored, and in the estimate (30 s, none);
    the break field; delete on the user's rows only, the asking row and only that row).
    `npm run build` → 225 kB JS (79.4 kB gzip), 48.8 kB CSS; `bash reference/tests/run-all.sh`
    → 31/11/10/12/5 passed, 12 exercises valid.
  - 1280 × 900, day: the menu button "বাংলা · Auto", no switch in the tabs row; Sa Re Ga from
    the menu: notes in Latin, "Sa Re Ga · Auto"; a tap elsewhere closed it. + New song: Edit
    notation with Settings open and the title focused, "Untitled song · Dadra · Beat boxes",
    the note buttons hidden, + Heading shown; + Add notes showed them ("Hide the note
    buttons"), remembered; Settings folded by its bar. Rewaz: a new routine of the test song,
    1 round, break 3, a second item added (2 items · about 1 min); started: "Next: … starting
    in 3 s", a second later "2 s", then the second item playing. Library: Delete asked in the
    row (focus on Keep), Keep put it back (focus on Delete), Delete removed the open song and
    opened লম্বা স্বর, "Deleted “Short test”.".
  - 360 × 780, night and day: the menu within the screen (16 to 268 px); Edit notation's
    Settings and note buttons; the asking row; the routine's break field; no sideways
    scrolling anywhere.
  - CI run `38739059662` (`e3aecc1`): core, reference and deploy jobs green. Live: https://rinatmalik.github.io/Gaaner-Sathi/ in headless Edge: the menu button "বাংলা · Auto" and no switch in the tabs row, Edit notation's Settings and note buttons folded ("অলংকার · তিন স্বরের দল · Dadra · Beat boxes"), the warm-up's break 4, the library's 12 exercises with Print and no Delete (a fresh browser has no songs of its own); no console errors.
- **Decisions made:** see Decisions (Edit notation cleaner; the header menu; delete in the
  library; the rewaz break).
- **Risks or disagreements:** বাংলা / Sa Re Ga is in the header menu only, not also inside
  Edit notation's Settings (one place for every view; say if it should be in both). Write in
  and the song's sound moved into Settings too, so switching to free text is one tap further.
  A new song still lands with Settings open; existing songs open in Edit notation as last
  left. Deleting from the library does not delete the song's takes (as in Edit notation).
- **Next handoff:** Rinat tries round nine.

### 2026-10-15 BST — Claude (Opus 5.5) — PH2-08 design, round eight: the last 10 % unscored, the figure stacked, the keys in their own section

- **Goal:** Rinat: how notes are scored and what singers aim for (answered in the reply); "go
  on, make the last 10% not count"; the taal shapes "added vertically, that way they can be
  even bigger"; the keys "a little bit more taller … a separate section, no need to be
  collapsible, it will only appear when the box is checked … as wide as the other section.
  don't stretch it, add more keys on both sides".
- **Inspected:** `scoreNote` and the score tests (track.ts, pitch-track.test.ts);
  `keyRange` and `keyboardHTML` (keyboard.ts); the figure's CSS.
- **Changed:** `96b944a` (feat): track.ts: the steady part ends at the last 10 %;
  lines.ts: `--nv`, `--nh` on the figure and a flatter lens box; styles: the shapes in a
  column sized by container units (`container-type: size` on the figure) with a minimum,
  the keys' section and colours (`--key-w`, `--key-b`, `--key-sa`); keyboard.ts:
  `keysToFill`; app.ts: `renderKeys` filling the width (a ResizeObserver redraws it, the last
  keys lit put back); index.html: the keys' section after the lines; tests. This commit
  (docs): ENGINE (Scores; Which key to press), ROADMAP (Phase 2 row 8), this file (Open
  question 6 removed; the PH2-06 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`):
  - `npm run typecheck` → 0; `npx vitest run` → 34 files, 368 passed (new: the last 9 % sung
    50 cents sharp scores 100 with no wobble, which fails with the old window (checked by
    running it against the previous track.ts); `keysToFill` adding keys below then above,
    keeping the song's, stopping at A0 and C8; the figure's `--nv`, `--nh` and lens box).
    `npm run build` → 221 kB JS (78.4 kB gzip), 47.3 kB CSS; `bash reference/tests/run-all.sh`
    → 31/11/10/12/5 passed, 12 exercises valid.
  - 1280 × 960: Keherwa's squares 63 px (42 before), Teentaal's four 40 px each, the line
    playing 282 px tall (211 before); the keys' section 1148 px wide, 43 white keys, 140 px
    tall, light and dark keys at night, each Sa marked, the key sounding lit. 360 × 780,
    night: Teentaal's squares 30 px; the keys' section 328 px with the song's 14 white keys
    (too narrow for more), 120 px tall; no sideways scrolling.
  - CI run `38732708313` (`96b944a`): core, reference and deploy jobs green. Live: https://rinatmalik.github.io/Gaaner-Sathi/ in headless Edge at night: Keherwa's squares 63 px, the keys in their own section (not inside the lines), 43 white keys, light keys at night; no console errors.
- **Decisions made:** see Decisions (the last 10 %; the figure stacked; the keys' section).
- **Risks or disagreements:** with the shapes stacked, a taal of four or more vibhags makes
  the line being sung taller than in round seven (Teentaal 282 px against 211), so a few
  pixels fewer lines fit; two columns would have made Teentaal's squares 46 px without that.
  The scoring change matters mostly for notes longer than about 300 ms (shorter ones already
  left out their last 10 %), and only shifts a score when the end of a note pulls the median.
  Nobody has sung with it.
- **Next handoff:** Rinat sings with round eight.

### 2026-10-15 BST — Claude (Opus 5.5) — PH2-07 design, round seven: the lines' number boxes, the figure drawn round, the run's average, the settings moved

- **Goal:** Rinat on round six ("looking pretty good"): the number box wider and clickable as
  a whole; the taal figure bigger, with more movement, and the problem that "when the
  following cycle starts, it never gets to reach the last corner of the first cycle" (perhaps
  "have the connecting lines slowly light up as each of the beat progresses"); a total
  average, updating as the song goes; a red-amber-green colour for each line sung without
  losing the notes' own colours; the lines' settings into the Practice settings, with which
  line is the one being sung and 12 lines; the keys taller; the line over the lines removed;
  and how a note is scored (Open question 6).
- **Inspected:** lines.ts, pitch.ts and app.ts as built in round six; `PitchTracker.summary`
  and `scoreNote` (track.ts); the differential view tests that compared the now-singing
  builders, now unused.
- **Changed:** `e3752f2` (feat(practice)): lines.ts: the number box a `button.pln` (number,
  state, score; the figure appended when the line is being sung), `shapePath` (polygons, and a
  lens for two beats), `taalFigureHTML` with a fill, an outline and a drawn path (`pathLength`
  1) per shape and the name, `figureProgress(T, p, f)` as fractions, `ragColour`, `taalFrac`
  (the path's dashes every frame), `taalBeat` (the pop and the sam pulse with the Web
  Animations API, not under reduced motion; shapes done fill), the box's tint and label, the
  line's place from `at()`, the tail and a `dense` class for 9 or 12 lines, and the scroll
  allowing for the shrinking line above the target (then checked again after 300 ms);
  pitch.ts: `showAverage`, after each line and at the end; app.ts: the header line's code
  gone (`showMessage` for errors only, `lineState` for the box: Now, Round N, Your turn, In N,
  Paused, Done), `taalFrac` from `frame`, the Lines settings (`plAt`, 12 lines), the summary;
  index.html: the header line and settings button removed, a Lines and a Pitch group in the
  Practice settings, Show the keys under Keyboard; store.ts: `plRows` 12, `plAt`; view.ts:
  `practiceSummary(s, view)`, the now-singing builders removed; styles; tests. This commit
  (docs): DATA (`plAt`, 12), ENGINE (Shown: the tint and the average), ROADMAP (Phase 2 row
  7), this file (Open question 6; the 2026-10-14 entry moved to HISTORY, its heading, split
  over two lines by the last edit, joined again).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge through the
  DevTools protocol on `npm run dev`):
  - `npm run typecheck` → 0; `npx vitest run` → 34 files, 367 passed (new or rewritten: the
    number box as the button; the shapes' paths, the lens; the figure's fill, outline and
    drawn path; progress as fractions, a square closed at the end of its 4th beat; the line
    colours from red to green; the three settings stored; the summary naming them; the
    now-singing comparisons removed). `npm run build` → 221 kB JS (78.1 kB gzip), 46.9 kB CSS;
    `bash reference/tests/run-all.sh` → 31/11/10/12/5 passed, 12 exercises valid.
  - 1280 × 900, night, with the fake singer (ex-alankar-bn, some notes sharp and flat): the
    count-in box said "In 3"; lines scored 88, 83, 84, 84, 71, 87, 83, 87, each box tinted by
    its score (71 amber-red, 87 green-amber); "Average so far" updated as lines ended, then
    "Average for this run · 83 · 100% of the notes sung"; the last line "Done". The number box
    104 px, each Keherwa square 42 px.
  - The figure at four moments, day and night (dpr 2): sam's pulse and glow, a square drawn
    on edge by edge in sam's colour and filling once closed, the khali square dashed and drawn
    in lavender, the next cycle starting.
  - 360 × 780, day and night: 8 columns, no sideways scrolling, the box 60 px with 25 px
    shapes; the Practice settings' Lines and Pitch groups; 12 lines and the 2nd being sung
    named in the summary; the view 756 px, `dense`; the keys 112 px tall.
  - 1280 × 960: a click near the bottom of line 6's box (on its empty part) played from line 6
    with the Lines to practise unchanged. The line being sung sat 4th, 1st and 3rd as chosen,
    also after the jump, once the scroll allowed for the line shrinking above it (before that
    fix it sat 2nd when 4th was chosen).
  - CI run `38728792012` (`e3752f2`): core, reference and deploy jobs green. Live: https://rinatmalik.github.io/Gaaner-Sathi/ in headless Edge: no line over the lines, the box of line 1 saying Start with the Dadra figure, the 12-lines and 5th-place buttons in Practice settings; a click on line 2's box played from it ("Now"), the first triangle drawn round; no console errors.
- **Decisions made:** see Decisions (the lines, round two); Open question 6 asked.
- **Risks or disagreements:** the figure's pop and pulse are skipped under reduced motion,
  but the edges still draw on (they show where the beat is). The tint mixes the theme's red,
  amber and green, so it differs a little between day and night. Twelve lines do not fit a
  laptop screen at the normal size: the window stops at the screen's height and the rest
  scroll. The scroll's correction uses the median small line's height, so a line with several
  verses may land a few pixels off until the check 300 ms later. Nobody has sung with it; the
  fake singer is a clean tone.
- **Next handoff:** Rinat sings with round seven and answers Open question 6.

### 2026-10-15 BST — Claude (Opus 5.5) — PH2-06 design, round six: the Practice view as the song line by line, the taal as a figure, Print in the Music library

- **Goal:** Rinat: "a full redesign of the practice page. Leave the settings section alone";
  combine "the section where it shows the current and upcoming notes, pitch checker with the
  lyrics section … a vertical carousel where about 7 lines are visible. The currently playing
  line is the 3rd one. As each line plays, the carousel slides one line down", the playing
  line as in a mockup ("The lyrics part is bigger, full width pitch performance strip. When the
  microphone is off it still shows the strip with lines representing the notes. when mic is
  available, it also shows my pitch"); the section chips and playing from a line number stay;
  "an elegant way you could visually demonstrate the taal" (a square whose corners light up;
  the bols do not help); "a settings button to adjust a few relevant things"; "Remove the save
  as pdf option from here and put it in the Music Library".
- **Inspected:** index.html's Practice view; app.ts (play, pause, stop, frame, showBeat,
  showIdle, highlight, the taal strip, the sheets, switchTab, print); pitch.ts (meter, trace,
  marks, line chips); core/pitch/track.ts (expected notes, `errorFor`, `expectedAt`, the lag);
  transport.ts (`BeatEntry.tempo` is `60 / spb` rounded); view.ts's builders and which the
  comparison tests cover (`taalStripHTML` was compared with the prototype); songs.ts; print.ts;
  the taals' vibhags (2, 3 and 4 beats only).
- **Changed:** `73dc9dc` (feat(practice)): `src/app/lines.ts` (new): `columnsFor`,
  `stripRange`, `stripY`, `linesHTML` (a cell per beat: notes, words, mark, an SVG strip with
  note bars), `shapeCorners`, `taalFigureHTML`, `figureProgress`, and `initLines` (lazy drawing
  when Practice shows, the HTML compared before redrawing, columns from the width, `--r` for
  lines over more than one row, the window's height measured, scrolling the line playing to
  third, the beat, playhead, figure, the voice as SVG paths per cell carried across beat edges,
  scores); pitch.ts: the meter and canvas trace gone, the beats scheduled kept to place each
  reading, the voice and line scores sent to the lines, the run's score under them; app.ts:
  the lines wired into play, pause, the end, stop, idle, highlight, frame (the playhead),
  switchTab and loadSong, the section pill, the settings (`applyLinesPrefs`), printing any
  song; index.html: the lines' section (header, settings, view, keys, the pitch line) in place
  of the Now singing panel and sheet; Print removed from Practice; songs.ts: a print button on
  each row; print.ts: prints a song given; store.ts: `plRows`, `plSize`; view.ts:
  `taalStripHTML` removed; styles (the old panel's rules removed); rhythm.ts's `beatLabel`
  comment; tests. This commit (docs): ENGINE (frame, the bols, Pitch feedback → Shown),
  NOTATION (taal pherta shown), DATA (`plRows`, `plSize`), ROADMAP (Phase 2 row 6), this file
  (the 2026-10-13 02:40 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; the browser pane on `npm run
  dev`; headless Edge through the DevTools protocol, as in Environment gotchas):
  - `npm run typecheck` → 0; `npx vitest run` → 34 files, 369 passed (new: columns for every
    taal on a phone and a laptop; strips two semitones beyond the notes and ten tall; cells per
    beat with notes, escaped words, a held vowel faded; notes alone on a line without words;
    vibhag marks by kind, Teentaal from beat 9 starting on khali; note bars inset where a note
    starts and ends, carried over a held beat, two in a shared beat, none for silence; the
    figure's corners, kinds, sam's corner and progress; the library row's print button; the
    two settings stored). `npm run build` → 220 kB JS (78.0 kB gzip), 46.5 kB CSS;
    `bash reference/tests/run-all.sh` → 31/11/10/12/5 passed, 12 exercises valid.
  - In the browser pane (night): an exercise played, the beat column and playhead moving, the
    figure traced, line 2 large with line 1 faded above.
  - Headless Edge at 1200 × 1000 with a fake microphone (`ex-alankar-bn` sung at its tempo,
    110, every fifth note 45 cents sharp, every seventh 25 flat, with vibrato): the voice drawn
    on each strip, green, amber and red as expected; each line scored 83 or 88; "This run · 83
    · 100% of the notes sung"; 25 beats marked; no console errors. (A first WAV made at 120 read
    "400 cents sharp" and scored 0–19: the WAV's tempo, not the app.)
  - A Teentaal song with words and a second verse, at 360 × 780 (phone emulation), night and
    day: 8 columns, each line over two rows, no sideways scrolling (`scrollWidth` 360); after
    two fixes (a line over two rows had two full strips; the header took three rows) four lines
    fit and the header takes two. At 1280: 16 beats across.
  - At 1280 × 900, day: line 3's number played from line 3 ("Line 3 · beat 5 of 16", the pill
    অন্তরা, the Lines to practise still from line 1); Pause: "Paused · Line 3 …", the number
    says Paused, beat 36 still lit; the keys row from the settings; Go on: Now; Edit notation
    and back while playing: the line playing still third; Stop: line 1 "Start", no playhead,
    no lit beat; 5 lines and Bigger kept (`plRows` 5); the library: 13 print buttons, none on
    Practice; printing আরোহ-অবরোহ from the library filled the print sheet with it while the
    test song stayed open, and the open song printed its own.
  - CI run `38662305398` (`73dc9dc`): core, reference and deploy jobs green. Live: on https://rinatmalik.github.io/Gaaner-Sathi/ in headless Edge, the 8 lines of the first exercise with the figure, no Print on Practice, playing lit the beat with the playhead ("Line 2 · beat 1 of 6"), 12 print buttons in the library, no console errors.
- **Decisions made:** see Decisions (the Practice view as lines; the taal figure; the
  settings over the lines; Print in the Music library).
- **Risks or disagreements:** the mockup's blue for in tune became the app's green, amber and
  red, and its gold column the brass highlighter; the red-ink words and ruled sheet stay. The
  section pill over the lines repeats the pressed chip above (the mockup had both). The window
  is measured from the lines and capped at the screen's height, so many verses, or a long line
  over two rows on a phone, show fewer lines. The voice is drawn at the delay found, so for the
  first seconds it may sit a little early or late; nobody has sung with it, and the fake singer
  is a clean tone. A finished run leaves the last line large with the drawing, until Play or a
  change. If a browser never fires `afterprint`, a later Ctrl+P prints the song last printed
  from the library. `beatLabel` (the bols) is now used only by tests. The Practice settings
  are as they were. The browser pane's screenshots are downscaled, so the details were checked
  in headless Edge.
- **Next handoff:** Rinat sings with the new Practice view, and sends more design comments
  (the Practice settings next, as Rinat said).

### 2026-10-14 BST — Claude (Opus 5.5) — PH2-05 design, round five: the exercises redone, warnings dismissed, sections dragged, routines filled at once

- **Goal:** Rinat: a way "to dismiss the error it found as some of these are not applicable
  … maybe after the song has been exported, the dismissed list should be refreshed?";
  "have the Exercises first, then My songs. Or make these sections draggable is probably
  better"; "Redo the whole Exercise section. There will be 12 built in exercises … Don't
  number them" (the list, with changes to each, two deletions, komal and tivra "can these be
  combined?", three new patterns); in Rewaz "There should be a way to choose all the items I
  want to add in a routine".
- **Inspected:** `src/core/exercises/` (the specs carried over byte for byte from the
  prototype, held to `reference/exercises.json` by `tests/ported/exercises.test.ts`, and the
  fixture of four comparison suites and `dev/render.ts`); the checker (`check.ts`), its panel
  (`issuesHTML`, also compared with the prototype) and its wiring; songs.ts; rewaz.ts.
- **Changed:** `26f8550` (feat(exercises)): the new `specs.ts` (an `alankar()` helper builds
  the climbing patterns: up from Sa until a shape starts on upper Sa, down from where the top
  one ended), `index.ts` without the typing example, the warm-up's last item, the prototype's
  specs and typing example moved to `tests/reference-exercises.ts`, which the ported test, the
  `data`, `audio`, `notation` and `view` comparison suites and `dev/render.ts` now use; the
  ported test checks the app's 12 by the same rules plus the shapes asked for. `bb7b51f`
  (feat): `issueKey` (FNV-1a of kind, bar or notes, and the line's notes and bars);
  `Song.dismissed` (`cleanDismissed`, storage, files); `issuesHTML(…, dis?)` with Dismiss,
  "N dismissed · Show them" and Bring back; app.ts's `showDismissed`; songs.ts: `LIB_ORDER`
  (exercises first), `order` in ListOptions, `.lgrip` handles, dragging (headings only while
  moving, the list keeping its height, a brass drop line) and ↑ ↓; prefs `libOrder`;
  `libraryHTML(…, exFirst)` and the rewaz pickers in the same order; rewaz.ts: `pickerHTML`,
  `pickedButton`, the `picking` state, ticking updating in place, the find box; styles;
  tests (`dismiss.test.ts` new). This commit (docs): NOTATION (Checker → Dismissing, and why
  not at export), DATA (`dismissed`, `libOrder`), ROADMAP (Phase 2 row 5), this file (the
  2026-10-13 01:30 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; the browser pane on `npm run
  dev`, at 1200 × 800 and 360 × 780, night and day):
  - `npm run typecheck` → 0; `npx vitest run` → 33 files, 356 passed (new: each of the 12
    plays the same in Sa Re Ga and Bengali and checks clean, their ids and order, no numbers,
    the shapes asked for (lines of the long notes, the tops and turns of each alankar, no lone
    Sa line, full leap lines); the fingerprint the same across spacing, script and a line put
    before, changed by the line's notes only; the panel's Dismiss, count, list, Bring back,
    and nothing without the option; `dismissed` cleaned, kept, stored, exported; the section
    order and handles; the picker's groups, numbers, open mark and button). A first leap
    pattern (`S X S - | S X S -`) failed the checker (a Sa twice between two big leaps reads
    as a slip), so the exercise sings `S X S X | S X S -`. `npm run build` → 212 kB JS
    (74.9 kB gzip), 41 kB CSS; `bash reference/tests/run-all.sh` → 31/11/10/12/5 passed,
    12 exercises valid.
  - In the pane: the library lists the 12 unnumbered, Exercises first, the picker's groups
    the same; a real drag of My songs' handle 45 px up put it first (saved, the picker
    following, focus on the handle); ↑ on Exercises' handle put it back (no stored order);
    with Exercises open (12 rows), a 60 px drag of its handle moved it below My songs, but
    only after a fix: at first the page, shortened by hiding the bodies, scrolled from under
    the pointer, so the list now keeps its height while dragging. Edit notation, a new song
    with a short bar and an octave slip: "2 things to check", each with Dismiss (Fix too on
    the slip); a real click on the first: "1 thing to check · 1 dismissed · Show them", saved,
    focus on the next Dismiss; a line added above: still dismissed (now "Line 2"); its notes
    changed: back ("2 things to check"); changed back and the other dismissed: "Nothing to
    check apart from what you dismissed · 2 dismissed", the same after a reload; Show them,
    Bring back; a built-in exercise has no Dismiss. Rewaz: "+ Add songs and exercises" opens
    the checklist (Exercises then My songs, 13 rows, the open one marked, focus in Find);
    ticking চার স্বরের দল, লম্বা স্বর, then the song numbers them 1, 2, 3; unticking the
    middle renumbers; Find "অলংকার" shows the 6 alankars and hides My songs; Add puts the 3
    after the warm-up's 4 in that order ("Added 3.", the warm-up saved as the user's); Cancel
    adds nothing. 360 px: no sideways scrolling on the library, Edit notation, Rewaz (picker
    open) and Practice, night and day. No console errors. Test song and routine deleted
    through the app, colours back to Auto.
  - CI run `38593941487` (`bb7b51f`): core, reference and deploy jobs green. Live: 12
    exercises, Exercises first with two handles, the routine checklist, no console errors.
- **Decisions made:** see Decisions (the 12 exercises; dismissing; the library's order;
  adding to a routine).
- **Risks or disagreements:** dismissals are not reset at export (Rinat suggested it; the
  reason is in NOTATION.md); say if export should clear them too. Komal and tivra are one
  exercise of two scales, not one scale with all three (that would be Purvi thaat). The new
  seven-note pattern is in Rupak; the leap exercise sings each leap back and forth. A routine,
  take or practice-log entry that named a removed exercise finds it gone. The checklist adds
  2 rounds of each. Nobody has heard the new exercises; no Edge scenario script this round.
- **Next handoff:** Rinat tries round five, sings the new exercises, and sends more design
  comments.

### 2026-10-13 02:40 BST — Claude (Opus 5.5) — PH2-04 design, round four: your own exercises, Practice settings in Practice, Rewaz as folding rows

- **Goal:** Rinat: "yes build the exercises option as you recommended"; "I am thinking the
  practice settings should be under practice tab?"; the headings "collapsible by clicking
  anywhere along the full width of those rows"; "Recently Changed" → "Recently Added or
  changed"; "also add a button for 'songs'"; in Rewaz "collapse each routine and show all the
  created routines in collapsible rows, similar to how the things are shown in music library
  … highlight on hover, big, square buttons etc".
- **Inspected:** `src/core/song/library.ts`, `model.ts`, `file.ts` and `store.ts`'s `bodyOf`
  (it writes only the fields it names: the mark had to be added there too); `createSong` and
  the import (both set `example = false` after `normalize`); `src/app/rewaz.ts` (one routine at
  a time behind a picker) and its tests.
- **Changed:** `da17be0` (feat): `Song.exercise?: true` (`normalize`, `bodyOf`,
  `songForFile`, which also marks an exported built-in exercise); `LibraryFilter` `mine` and
  `isExercise`; songs.ts: own exercises under Exercises (newest first, or by title, before the
  built-in ones), `.lheadrow` (an `h3` with a full-width `.lfold`, then `+ New song` / `+ New
  exercise`), the Songs chip; app.ts: `newSong(kind)`, `pickerGroups()`, `what()`,
  `loadSongLabels()` ("List under", the title tag, Delete / Export / sound wording), `#listSeg`,
  a copy of a built-in exercise marked `exercise`, `normalize({ … example: false … })` for new
  and imported songs, Practice settings folded at first; index.html: the Practice settings
  block moved into `#practice`, `#libNew` and the routine picker gone, `#rwRoutines`; rewaz.ts:
  `routineHTML`, `metaText`, items with `.rwfields` and `.rwside` buttons, the host's
  `unfolded` (prefs `rewazOpen`, `rewazId` dropped), per-routine Start, add, delete with a
  confirmation, a name or a rounds, tempo, guide or last-line change updating in place, a
  song or first-line change redrawing with the focus put back; styles; tests. This commit
  (docs): DATA (`exercise`, `rewazOpen`, `soundOpen`), ROADMAP (Phase 2 row 4), this file (the
  2026-10-12 16:43 entry moved to HISTORY; Open question 6 removed).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; the browser pane on `npm run
  dev`, at 1200 × 800 and 360 × 780, night and day):
  - `npm run typecheck` → 0; `npx vitest run` → 32 files, 334 passed (new: the mark through
    `normalize`, a song file and storage, never on a built-in one, an exported built-in coming
    back marked; own exercises' order, star, tags and wording; the Songs chip, `mine`, `fav`
    and tag filters reaching them; "My songs 0" when all one's own are exercises; the heading
    rows' + buttons; `rewazOpen` read back and `rewazId` dropped; item rows' layout and icon
    buttons; a routine folded and unfolded, its Start, name, items, add and delete; the
    ready-made one unsaved, an empty one unable to start); `npm run build` → 205 kB JS
    (72.9 kB gzip), 39 kB CSS; `bash reference/tests/run-all.sh` → 31/11/10/12/5 passed, 12
    exercises valid.
  - In the pane: chips "All 13 | Songs 0 | Exercises 13"; the sort says "Recently added or
    changed"; a click on empty space at the far end of the Exercises heading folds it (the
    fold button 1013 of 1148 px, the + button the rest), lit under the pointer (5 % ink);
    "+ New exercise" opens Edit notation with "Untitled exercise" selected, stored with
    `exercise: true`, in the picker's Exercises, "Sound of this exercise", "Delete exercise";
    "List under: My songs" moves it (the stored mark gone, the picker's My songs, the library's
    My songs) and back; "Make a copy" of exercise 2 at first went to My songs (the bug above:
    `normalize` saw the copy while it was still `example`), fixed and checked again: an
    exercise. Practice settings in `#practice`, above Now singing, folded, absent from the
    other views. Rewaz: the warm-up "4 items · about 3 min · ready-made", folded; "+ New
    routine" opens a routine with its name selected; renamed by typing and Tab, then Tab, Tab
    to Rounds (focus never lost), 6 typed and Tab to Tempo, "about 2 min", stored; another song
    chosen keeps the focus on its picker (groups My songs 1, Exercises 15); add, up (Move up
    disabled on the first), remove; a click on its heading's empty space folds it and keeps
    focus; Start shows Practice, "Evening rewaz · 1 of 2 · ১২ · আকার সাধনা · round 1 of 6" and
    Pause; Stop rewaz ends it; Delete asks, Keep keeps; a change to the warm-up saves it as
    the user's (Delete appears, "ready-made" goes). 360 px: no sideways scrolling on the
    library, Edit notation, Rewaz and Practice, night and day; an item's three buttons stacked
    (40 × 84 px); Start 124 px wide. No console errors. Test songs and routines deleted through
    the app afterwards, colours back to Auto.
  - CI run `38329377823` (`da17be0`): core, reference and deploy jobs green. Live: the chips,
    the heading buttons, the sort wording, Practice settings in Practice, "List under" and the
    Rewaz rows checked on https://rinatmalik.github.io/Gaaner-Sathi/, no console errors.
- **Decisions made:** see Decisions (your own exercises; Practice settings in the Practice
  view; the library's headings, Songs chip and sort wording; Rewaz as folding rows).
- **Risks or disagreements:** connecting a MIDI keyboard for the editor's typing now means
  visiting Practice once (it reconnects by itself after). The Practice settings start folded
  for anyone who never unfolded them. The ready-made warm-up's first change redraws it and
  puts the focus back on the field changed (so a Tab out of its Rounds stays there once).
  Removing or moving an item leaves the focus on the page. No Edge scenario script this
  round (the browser pane was visible); nothing about sound changed.
- **Next handoff:** Rinat tries round four, answers round two's two questions, and sends more
  design comments.

### 2026-10-13 01:30 BST — Claude (Opus 5.5) — PH2-03 design, round three: a song's sound in Edit notation, Practice settings, the Music library

- **Goal:** Rinat, with a screenshot of the Sound settings: "are all of these settings song
  specific? or generic to the app? The ones that are specific to the song should go into a
  separate section inside the Edit Notation Tab … let me know if you don't agree"; "Rename
  Songs Tab to 'Music Library'"; song rows like the lines in the beat boxes ("faint highlight
  when hovered", "two full height buttons on the right … 'Practice this Song' and … 'Edit
  this song' … quite wide"); "Make both sections Exercise and My Songs collapsible"; the
  headings bigger; asked how to add exercises, and whether Edit notation or Practice should
  come first in the tabs. The numbers on the left were withdrawn ("forget about the numbers").
- **Inspected:** `src/core/song/sound.ts` and the `sound` proxy in `src/app/app.ts` (Melody
  and Rhythm saved with a song, the guide among them; Practice and Keyboard the device's);
  `src/app/songs.ts` (rows, sections); `index.html` (the mixer); `store.ts` (prefs, tabs); the
  Songs view in the browser pane (exercise titles carry their own number, "১ · …").
- **Changed:** `4269b81` (feat): `SongSound` without `guide` (`cleanSound` leaves an old one
  out; `SoundSettings` keeps it as a practice setting); `practiceSummary` and
  `songSoundSummary` instead of `soundSummary`; the mixer split: `#mixer` (Practice settings:
  Guide, Rounds, Keyboard, and `#toSongSound`) and `#songMixer` in Edit notation after "About
  this song" (`#songSoundBtn`, folded, `songSoundOpen`), the proxy taking only
  `SONG_SOUND_KEYS` from a song; the tabs reordered and renamed; library rows (`.lmain`,
  `.lacts` with `.lplay` / `.ledit`, hover, under the row below 720 px), sections
  (`.lsec`, `.lfold`, `libFold`; plain headings while searching), "My songs 0" with the
  invitation when empty; "As in Practice settings" for a rewaz item's guide; tests. This
  commit (docs): DATA (song `sound`, settings), ENGINE (one label), ROADMAP (Phase 2 row 3;
  the phase table's "now" moved to Phase 2), this file (the 2026-10-11 18:56 entry moved to
  HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; the browser pane on `npm run
  dev`, at 1200 × 800 and 360 × 780, night and day):
  - `npm run typecheck` → 0; `npx vitest run` → 32 files, 323 passed (new: a guide saved with
    a song is left out, also through `normalize`; both summaries; `libFold` and
    `songSoundOpen` read back, junk ignored; each row's two buttons, named for a song or an
    exercise; sections folding, and all shown under plain headings while searching);
    `npm run build` → 201 kB JS (71.6 kB gzip), 36 kB CSS; `bash reference/tests/run-all.sh`
    → 31/11/10/12/5 passed, 12 exercises valid.
  - In the pane: tabs "Practice | Music library | Edit notation | Rewaz | Voice | Progress";
    a row lit under the pointer (4 % ink), its two buttons the row's full height (87 of 88
    px), "Practise this exercise" on one line (labels measured: 129 px at most); a click on
    "Exercises" folds it, keeps focus, saves `{ex: true}`, still folded after a reload; a
    search while folded shows 4 matches under a plain "Exercises 4"; Enter on the heading
    unfolds it; "Edit this exercise" opens exercise 2 in Edit notation with "Your usual sound
    · 3 reeds · No drone · Tabla" folded; a new song: "Sound of this song", Drums and Double
    saved with the song (no `guide`), "Use my usual sound" shown; Guide Soft in Practice
    settings saved to the device and the song's sound unchanged; "Change this song's sound"
    on Practice opens Edit notation with the section unfolded, in view and focused; "Use my
    usual sound" removes it; "Practise this exercise" opens exercise 3 on Practice; 360 px:
    no sideways scrolling on the library, Edit notation and Practice, the buttons under each
    row (42 px), night and day; no console errors after a clean load. The test song deleted
    and the guide and colours put back afterwards.
  - CI run `38326026128` (`4269b81`): core, reference and deploy jobs green. Live: the tabs,
    "Practice settings", the folding headings, the row buttons and "Change this song's
    sound" checked on https://rinatmalik.github.io/Gaaner-Sathi/, no console errors.
- **Decisions made:** see Decisions (a song's sound in Edit notation and Practice settings;
  the Music library and the tab order; its rows and folding sections; Open question 6).
- **Risks or disagreements:** the guide is no longer saved with a song (my disagreement with
  "all song-specific settings in Edit notation": say if it should go back); a song set to
  guide Soft or Off before now plays the guide as the Practice settings say. Changing a
  song's drums while practising is now two taps away (Change this song's sound). The song's
  sound starts folded in Edit notation. No Edge scenario script this round (the browser pane
  was visible); nothing about sound changed, so no offline render.
- **Next handoff:** Rinat tries round three, answers Open question 6 and round two's two
  questions, and sends more design comments.

### 2026-10-12 16:43 BST — Claude (Opus 5.5) — PH2-02 design, round two: Pause and Stop, the Lines to practise left alone, the mic only while playing, beat box rows redesigned

- **Goal:** Rinat (with a sketch of a line: the number down the left, "Play this line", "Play
  From here" and "X" at the right, all full height): "mic should only be listening when play
  button is pressed and stop when the song is finished or the stop button is pressed"; "there
  should be pause button when playing and a separate stop button"; a line "selected when click
  on any empty space on the whole line … subtly highlighted when hovered"; "full line height
  buttons"; "Colour code the first beat of the sections of the line so we can get rid of X and
  the O"; "when selecting a line to play from - don't auto update the 'Lines to Practice'
  selection … app-wide"; "let me know if any of these things conflicts with something else".
- **Inspected:** `src/app/pitch.ts` (the button opened the microphone and kept it open, a
  tuner while idle); `play()`/`stop()`/`userToggle` and every caller in `src/app/app.ts` (the
  pickers were written by `play()`, the sheet's line numbers, the section buttons, rewaz items
  and takes with the guide); the transport's start (count-in, carry); the practice log's
  seconds; takes (`Recorder` kept open while Record me is on); `PitchTracker`.
- **Changed:** `f7d6ec0` (feat): `Transport.start(…, { at: { s, pass } })` goes on from a
  beat and round at once, a note held across it sounding again; `PitchTracker.cut(t)`; the
  app: `PlayAsk` (what plays is passed in, the pickers only read by the deck's Play),
  `pause()`/`resume()`/`userStop()`, `#stopBtn`, a pause icon in `#playBtn` (aria "Pause",
  "Go on"), the log's `seg`/`done` (time played without pauses), a take ending at a pause,
  rewaz seeing a pause as playing; `userPlay` plays from a line to the end once (sheet line
  numbers, the editor's "play from here"), section buttons play their section, rewaz items and
  takes their own lines, none touching the pickers; pitch: "Check my pitch" arms, the
  microphone opens on play or going on and closes on pause, stop or the end, scoring from the
  first beat scheduled, not for the editor's quick listen; beat boxes: the number (a
  heading's #) full height behind the red margin line, full-height buttons at the row's end
  (play this line, play from here, ×; stacked on a phone), `v-sam`/`v-tali`/`v-khali` on the
  first beat of each vibhag (theme tokens `--v-*`, a key `#bxKey`, the kind in each box's
  label) instead of the X/0 row, a tap on a row's empty space selects it (not a press begun in
  a box), rows lit on hover; help and hint; `tests/unit/pause.test.ts`, the boxes' HTML tests.
  This commit (docs): NOTATION (Beat boxes), ENGINE (What plays, Pause, Capture), DATA (`secs`),
  ROADMAP (Phase 2 row 2), this file (the 2026-10-11 17:53 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge 155 through the
  DevTools protocol on `npm run dev`, real mouse and key events; the microphone a WAV through
  Edge's fake device, with `getUserMedia` counted):
  - `npm run typecheck` → 0; `npx vitest run` → 32 files, 319 passed (new: going on at beat
    5 plays Dha, Ni, Sa at once with no count-in; a held Sa sounds again for its last two
    beats; round 2 of 3 resumed ends after round 3; no `at` counts in as before; `cut` ends
    the note sounding and forgets the later ones; the rows' order, buttons and labels; the
    vibhag colours in Teentaal and Rupak, in the empty row too, none of `bxmark`); the
    comparisons with the prototype still pass; `npm run build` → 198 kB JS (70.7 kB gzip),
    35 kB CSS; `bash reference/tests/run-all.sh` → 31/11/10/12/5 passed, 12 exercises valid.
  - Scenario `round6` (42 checks, twice): a line's number, then boxes, then play, play from
    here, × each the row's full height at its right end, icons only, a heading's × in line;
    no X or 0, sam and khali boxes coloured differently, the key (not in Free text); a row lit
    under the pointer; a tap on its empty space selects it and another unselects; a tap in a
    box types; a press in a box let go over empty space selects nothing; a heading selects
    too; play this line shows ■ and stops; play from here on line 3 plays from line 3, ■
    stops it, the pickers unchanged; the deck: Stop greyed out when idle, Play then "Pause",
    Pause keeps the beat marked with "Paused · …", Play goes on from that beat at once, Stop
    clears; the space bar plays and pauses; played 5 s, paused 4 s, played 7 s: one log
    entry of 12 s; a sheet line number and a section button play there with the pickers
    unchanged; the microphone: off when switched on, on with Play (1 open), off on Pause, on
    again going on (2), off on Stop, on and then off when the song ends by itself (3), the
    scores kept, the quick listen leaves it off; 360 px: the buttons stacked down the row's
    end, at least 30 px each, no sideways scrolling day and night; no console errors.
    `rewaz6` (5): Pause holds a rewaz item with its bar, Play goes on from the same beat,
    the item never touched the pickers (0/7, loop off), Stop while paused ends the rewaz.
    Updated for this round and passing: `round5` (30), `move` (30), `edit3` (30), `sections`
    (15), `pherta` (25, the marks read from the colours), `takes` (20, stopped with Stop);
    passing unchanged: `paste` (27), `boxes`, `words`, `midi` (19), `theme_notes` (20),
    `print` (7). A 16-beat line (two notes in each of 8 beats) needs 754 px of boxes: one
    row from a 980 px window (900 before this round).
  - CI run `38271975694` (`f7d6ec0`): core, reference and deploy jobs green. Live: `round6` (42 checks, with the WAV microphone) and `rewaz6` (5) against https://rinatmalik.github.io/Gaaner-Sathi/ passed, no console errors; `/` 200, `/new/` 200.
- **Decisions made:** see Decisions (Pause and Stop; what plays; the microphone only while
  playing; beat box rows, round six).
- **Risks or disagreements:** a take ends at a pause (a recording cannot go on mid-line);
  Record me still keeps the microphone open while on (asked); no tuner while nothing plays;
  a line number on the Practice sheet no longer starts a loop of the Lines to practise; a rewaz
  item loops while the deck's "loop" may show unticked; X/0 stay on the Practice and printed
  sheets (asked); the sketch's colours read as zone markers. On an iPhone, opening the
  microphone at each play may ask again or move the sound to the earpiece: not tried. With
  the count-in off, the first notes before the microphone opens go unscored. Nobody has used
  Pause with a real voice.
- **Next handoff:** Rinat tries round two and answers the two questions; more design comments.

### 2026-10-11 18:56 BST — Claude (Opus 5.5) — PH2-01 design, round one: beat boxes round five; a fade before silence

- **Goal:** Rinat, starting the design phase ("mostly design amends … you could call this
  moving to the design phase"): no Copy at the end of each line, and "Bring the play button to
  the front of the line … just below the line number … just have the icons"; no Done ("just
  copy and paste"); the heading's ×, "at the bottom left corner", to the top right like the
  others; "the faded ending on any note that is followed by a 'Silence x' beat"; no preview
  pane in the editor, so "the beat boxes can have the full width and can fit 16 boxes in one
  line".
- **Inspected:** `src/app/boxes.ts` (row HTML, the selection bar, Done clearing the copy);
  the heading row (one flex row with `flex-wrap`, so its × wrapped to the start of a new line
  whenever the fields did); the editor grid in `index.html` (the Octave and Join/Split row
  lived in the preview column; in the boxes it works on the box chosen through `focusBeat`);
  the transport's note scheduling and how the parser makes events (a rest ends a note; a hold
  lengthens it).
- **Changed:** `8d02aed` (feat): `silenceAt(P, t)` in `src/audio/transport.ts`; a note whose
  next share of a beat is a rest lets go with `endFade / 3` (off with `endFade` 0); a test;
  `/dev/render.html` measures it. `51d2543` (feat): a line's number with ▶ just under it in
  front (▶ / ■, labelled), × alone at its top right, no Copy on the line; the number of a
  selected row shows as a brass chip (the ⠿ / ✓ under it made way); a heading's fields in
  their own wrapping group, its × at the top right; the selection bar only while rows are
  selected (Copy, Paste after line N, Clear), and for six seconds after Copy a hint with no
  button; no Done (the copy stays until something else is copied); the preview column hidden
  in the beat boxes (`#prevCol`, `.edgrid.solo`), kept in Free text; the Octave and Join/Split
  row moved above the boxes and its messages say "Choose a beat box"; help and hint. This
  commit (docs): NOTATION (Beat boxes), ENGINE (the fade before silence, its measurement),
  ROADMAP (Phase 1 closed, Phase 2 now, its first row), this file (the 14:10 entry moved to
  HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge 155 through the
  DevTools protocol on `npm run dev`, real mouse and key events; the browser pane was hidden):
  - `npm run typecheck` → 0; `npx vitest run` → 31 files, 313 passed (new: Re for half a beat
    then `x`, and Ga held into `x`, let go with 0.083 s at 0.845 s and 2.095 s, Ni (last) too;
    Sa, Pa, Dha before notes with 0.04 s; none with `endFade` 0; the boxes' HTML: ▶ under the
    number, icon only, × last, no Copy, a heading's fields then its ×); `npm run build` → 195
    kB JS (69.4 kB gzip), 33 kB CSS; `bash reference/tests/run-all.sh` → 31/11/10/12/5 passed,
    12 exercises valid.
  - Scenario `round5` (32 checks): in the beat boxes no preview, one column, the boxes as wide
    as the editor (1148 px at 1280), the Octave row just above them; Free text shows the
    preview beside the text; ▶ just under line 1's number, centred on it, level with the
    words, in front of the boxes, "▶" labelled "Play line 1", no Copy; it plays the line
    showing ■ and ■ stops it; a line's × and a heading's × at the top right, the heading's
    level with its name, at 1280 and 360 px (where its fields wrap onto three lines); a number
    tapped: "1 line selected Copy Clear"; Copy: "1 line copied. Tap the number of the line to
    paste after." with no button, the song unchanged; Paste after line 4, then again after
    line 2 with no second Copy; two Undos; the hint gone by itself after six seconds and the
    copy still pasting under a heading; no Done anywhere; ↑ Higher on a chosen box raises its
    note (the row says "র্সা · line 1") and ↓ Lower restores it; a Teentaal song's two 16-beat
    lines (one with two notes in each of 8 beats) on one row each at 1366, 1280, 1024 and 900
    px windows (two rows at 860, 800 and 768); 360 px day and night without sideways
    scrolling; no console errors. `paste` (27), `move` (30) and `edit3` (30), their Copy, Done
    and "▶ Play" checks rewritten for round five, and `boxes`, `words`, `sections`, `pherta`
    pass.
  - Audio (`/dev/render.html`, OfflineAudioContext 48 kHz in headless Edge): the port still
    matches the prototype within its own run-to-run variation (three runs: at most 6.8 × 10⁻⁶
    against the prototype, which differed from itself by up to 6.4 × 10⁻⁶); Ga before a beat
    of silence falls 20 dB in 195 ms (95 ms with the old release); the last note 175 ms and a
    tanpura at the end 195 ms, as before.
  - CI run `38161509189` (`51d2543`): core, reference and deploy jobs green. Live: `round5` (32 checks) and `paste` (27) against https://rinatmalik.github.io/Gaaner-Sathi/ passed, no console errors; `/` 200, `/new/` 200.
- **Decisions made:** see Decisions (Phase 2 begun; beat boxes, round five; a fade before
  silence).
- **Risks or disagreements:** the preview stays in Free text (Rinat's reason, that the boxes
  show the same, does not hold there); say if it should go there too. Below a 900 px window a
  16-beat line with two-note beats takes two rows, and on a phone always. The drag dots (⠿)
  under each number are gone, so a number no longer hints that it can be dragged except by
  its pointer and the hint text. After Copy the hint shows for six seconds only. Nobody has
  heard a note fade into silence.
- **Next handoff:** Rinat tries round five and sends more design comments (Phase 2).

### 2026-10-11 17:53 BST — Claude (Opus 5.5) — PH1-11 beat boxes round four; a gentle ending

- **Goal:** Rinat, "a few more snags before we move on": all the lines selected should drag,
  not one; a smaller preview, "8 beats are breaking into two lines … I would like one line to
  be shown in one line"; at the end "the sound stops abruptly … maybe quarter of a second of
  fade out? … happy to skip it if complicated"; copies no longer pasted at the end: "a paste
  button … paste after whichever line is selected".
- **Inspected:** where an 8-beat line wraps (scenario `widths`, headless Edge, 900–1920 px
  windows): the beat boxes wrapped Kaharwa's 8 boxes into two rows at every width (each box
  53 px; the widest column 565 px is about a pixel short), the preview never did above 900
  px. The end of playing: the last note's release (time constant 0.04 s) and, 1.3 s after
  the song, the session cut with 0.025 s (`endSession`); the drone is off by default, so the
  last note is what stops short.
- **Changed:** `e7efd4e` (feat): `moveRows`, `copyRows`, `pasteRows` in
  `src/core/notation/boxes.ts` (`copyRowsToEnd` gone; `moveRow` is `moveRows` of one); the
  boxes: Copy keeps lines (and writes them to the clipboard as text), a bar offers Paste
  after the last row selected (or under a heading) until Done, across songs; Ctrl+C and
  Ctrl+V on a number; a selected row dragged, or moved with ↑ ↓, takes every selected row
  and they stay selected; boxes 16 px at 2.6em (were 17 px at 3.1em), the editor preview
  18/14 px (were 20/15); help and hint. `7585139` (feat): `Transport.endFade` (0.25 s): the
  last note of a song, or of the last of a set number of rounds, lets go with a time
  constant of `endFade / 3`, and the session's output and reverb send fade over the last
  `endFade` before the end; `reed()` takes a release; the comparisons with the prototype run
  with `endFade` 0; `/dev/render.html` measures both endings. This commit (docs): NOTATION
  (Beat boxes), ENGINE (a gentle ending, its measurement), ROADMAP (row 11), this file.
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge 155 through the
  DevTools protocol on `npm run dev`, real mouse and key events):
  - `npm run typecheck` → 0; `npx vitest run` → 31 files, 312 passed (new: copying rows in
    order, pasting after a line's words, under a heading and at the end, nothing to paste;
    several rows moved together from anywhere, dropped on themselves, already in place; the
    ending: the last note's release 0.083 s at 8.095 s, the output and send at 9.17 s, the
    other 15 notes 0.04 s, the same after the last of 2 rounds, none in an endless loop, none
    with `endFade` 0); the comparisons with the prototype still pass; `npm run build` → 195
    kB JS (69.3 kB gzip), 33 kB CSS; `bash reference/tests/run-all.sh` → 31/11/10/12/5
    passed, 12 exercises valid.
  - Scenario `widths`: after the change, both 8-beat lines (with two-note beats and words)
    fit one row of boxes at 1024, 1100, 1180, 1366 and 1920 px windows, and one row of the
    preview down to 900 px; a 16-beat Teentaal line takes two rows of boxes from 1100 px (it took four).
  - Scenario `paste` (27 checks): Copy leaves the song alone and the bar says "1 line
    copied. Tap the number of the line to paste after."; a number tapped offers "Paste after
    line 4", which puts the line and its words there, marked, its handle focused, the copy
    kept; one Undo takes it back; two lines copied and pasted under a heading go before its
    lines, in order; the copy is still there in a new song and pastes under its heading;
    Done forgets it; dragging one of two selected lines lifts both and drops them together
    at the end, in order, still selected; ↑ moves both on; two Undos take both moves back; an
    unselected line dragged moves alone; Ctrl+C on a number and Ctrl+V on another paste
    after it; 360 px day and night without sideways scrolling; no console errors. `move`
    (30) and `edit3` (30), with their copy checks rewritten for Copy and Paste and the font
    sizes for round four, `boxes` (30), `words` (17), `sections` (15) and `pherta` (25) pass.
  - Audio (`/dev/render.html`, OfflineAudioContext 48 kHz in headless Edge): the port still
    matches the prototype (at most 2.4 × 10⁻⁶, as the prototype against itself); the last
    note falls 20 dB in 175 ms (95 ms before), a tanpura at the end in 195 ms (65 ms).
  - CI run `38157178276` (`7585139`): core, reference and deploy jobs green. Live: `paste` against https://rinatmalik.github.io/Gaaner-Sathi/ passed all 27 checks, `widths` the same rows at 1366 and 1024 px, no console errors; `/` 200, `/new/` 200.
- **Decisions made:** see Decisions (beat boxes, round four; the gentle ending).
- **Risks or disagreements:** below a 1024 px window (two columns until 860 px) an 8-beat line
  still takes two rows of boxes, and on a phone always. Copy also overwrites the device's
  clipboard. The selection bar stays while something is copied, until Done. Nobody has
  heard the new ending.
- **Next handoff:** Rinat tries pasting, dragging several lines and the ending; then Phase 2,
  the design.

### 2026-10-11 14:10 BST — Claude (Opus 5.5) — PH1-10 taal pherta: a taal per section

- **Goal:** Rinat: "do taal pherta now, then we'll start design" (Open question 6 answered:
  build it before the design phase).
- **Inspected:** every place that took one taal for the whole song: the transport (count-in,
  taal beat, rhythm table, fills, closing stroke on sam), the sheet's marks and bars, the
  checker and its panel, the beat boxes (rows, typing, new lines, bars), the deck's taal
  strip and Ready line, the section buttons, the printed sheet; the heading reader
  (`sections.ts`, which already gave sections their tempo).
- **Changed:** `03e3b31` (feat): a heading's taal read and written (`headingTaal`,
  `headingTaalPart`, `setHeadingTaal`, `TAAL_NAMES`; `headingLabel` leaves the taal out;
  `SongSection.taal`; `endHeadings`); `src/core/notation/taalmap.ts` (`taalMap`, `oneTaal`,
  `asTaals`, `placeIn`); the checker, the core boxes, the transport (`taalAt`), the sheet, the
  checker panel and the printed sheet take the map (and still take one taal and `startOn − 1`);
  a taal picker on each heading row of the beat boxes; the strip follows the taal playing and
  shows the starting taal as soon as play is pressed; the section buttons name a section's
  taal; a help row; the heading row's fields narrower under 520 px so its × stays beside
  them; 16 tests in `tests/unit/pherta.test.ts`. This commit (docs): NOTATION (A taal per
  section), ENGINE, DATA, ROADMAP (row 10; the idea taken out), README, this file (Open
  question 6 answered and removed; the 10:35 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge 155 through the
  DevTools protocol on `npm run dev`, real mouse and key events):
  - `npm run typecheck` → 0; `npx vitest run` → 30 files, 308 passed (16 new: taal names in
    19 spellings and forms, two taals naming none, a name inside a word not counting; labels;
    writing, replacing and taking out a taal, renaming a heading keeping it; sections; the map
    (runs from sam, the start beat, a song naming none as one run, a heading after the last
    line); the checker, the sheet's marks, the boxes and their picker, typing a Kaharwa line;
    the transport counting each section in its taal, a Kaharwa count-in, a Kaharwa section's
    Web Audio calls equal to a Kaharwa song's, a song naming no taal equal to before). Made to
    ignore section taals, the code fails 9 of the 16. The comparisons with the prototype (sheet,
    checker, checker panel, transport) still pass. `npm run build` → 193 kB JS (68.7 kB gzip),
    33 kB CSS; `bash reference/tests/run-all.sh` → 31/11/10/12/5 passed, 12 exercises valid.
  - Scenario `pherta` (25 checks): each heading row has a taal picker (song's and 19);
    picking Kaharwa writes `# অন্তরা · কাহারবা`, keeps the focus, and the empty row under it
    is 8 boxes marked X···0···; typing 8 notes there makes `পা ধা না র্সা | না ধা পা মা`,
    boxes 4 | 4 while the sthayi stays 3 | 3; the checker says "in Dadra, then Keherwa" and
    is happy; the preview marks it in Kaharwa; a sthayi after it is Dadra again; the section
    buttons read "স্থায়ী / অন্তরা কাহারবা / স্থায়ী"; ready at the antara the strip and the
    panel say Keherwa; played through, the strip goes Dadra → Keherwa → Dadra, 6 and 8 beats,
    Kaharwa's lit 0–7 in order; the antara's button counts in with one Kaharwa cycle (the
    strip on Kaharwa from the start: a bug found and fixed, it showed Dadra until the first
    beat); the printed sheet says "changing taal by section: Dadra, then Keherwa, then Dadra";
    "song's" takes it out and the boxes go back to 3 | 3; Undo puts it back; renaming the
    heading keeps it; 360 px day and night without sideways scrolling; no console errors.
    `boxes` (29), `move` (31), `edit3` (27), `words` (17) and `sections` (15) still pass.
  - Sound: no new render. A Kaharwa section's Web Audio calls equal a Kaharwa song's (above),
    so its levels are Kaharwa's (ENGINE.md → Verifying sound).
  - CI run `38142030205` (`03e3b31`): core, reference and deploy jobs green. Live: `pherta` against https://rinatmalik.github.io/Gaaner-Sathi/ passed all 25 checks, no console errors; `/` 200, `/new/` 200.
- **Decisions made:** see Decisions (taal pherta); Open question 6 answered.
- **Risks or disagreements:** a section whose singing comes in after sam needs `x` for the
  beats before it (no start beat per section), and a change of taal cuts the old cycle short
  where the section begins: right for a sthayi ending on sam, to be heard on Rinat's songs.
  Any taal's name in a heading is read as its taal ("Dadra practice" is Dadra); a name inside
  a longer word does not count. The prototype plays these songs in the song's taal. A rewaz
  estimate counts a count-in in the song's taal. On a phone the picker shows a shortened
  name. Nobody has heard a change of taal.
- **Next handoff:** Rinat tries a song in taal pherta; then Phase 2, the design, with Rinat.

### 2026-10-11 13:36 BST — Claude (Opus 5.5) — PH1-09 words split into syllables; Teora, Kawali, Garba

- **Goal:** Rinat: "yes please" to pasting a line of words and having it split into syllables
  under the notes (Rinat's diaries split words as `আ মার সো নার`); "add a few more taals that
  are common: Kawali, Teora, Ferta, garba/dandiya"; a roadmap idea for later, after the app is
  public: Hindi users, and Western music with piano notes. "That's it for features, we'll then
  move onto the design phase after this."
- **Inspected:** the taal tables, grooves and their tests; the word boxes' typing and paste
  paths. Sources: geetabitan.com's taal index and its Teyora and Taal Pherta pages;
  onushilon.org's Kawali and Kaharba pages (fetched over plain HTTP, read as data; they cite
  *Tabla Bigyan*, Manas Dasgupta's *Taal-abhidhan*, Prafullakumar Das); nazrulkosh.org entries
  marked "তাল ফেরতা (দাদরা/কাহারবা)"; kksongs.org's tabla guide (a Qawwali Kaherva); a 2001
  chandrakantha.com tabla forum thread on the garba rhythm. tablatheka.com was not fetched
  (it redirected through a gambling site before).
- **Found:** "Ferta" is taal pherta, songs that change taal between parts, not a taal: asked
  (Open question 6), not built. No written Garba theka exists in a book; the forum's 6-matra
  rhythm was used.
- **Changed:** `bbeba89` (feat): `src/core/notation/lyrics.ts` (`wordSyllables`, `syllables`,
  `fillWords`), paste into a word box (and a paste that arrives as `insertFromPaste`) fills
  syllables, a note under the boxes (`#bxNote`), help and hint; 4 tests. `4a6ef09` (feat):
  Teora, Kawali, Garba in `taals.ts`, their dholak and drum grooves, the picker's More taals
  group; tests updated. This commit (docs): NOTATION, ENGINE, DATA, ROADMAP (row 9; taal
  pherta and phonetic typing as ideas; "After the app is public": Hindi, Western music),
  README, this file (the 08:57 entry moved to HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge 155 through the
  DevTools protocol on `npm run dev`):
  - `npm run typecheck` → 0; `npx vitest run` → 29 files, 292 passed (lyrics 4 new: 28 words
    split as sung, a pasted line with punctuation, laying under notes across lines, the box
    chosen, a lone `-`, a second verse, words left over; taals: thekas, marks, lengths, 19 in
    the picker); `npm run build` → 187 kB JS (66.4 kB gzip), 33 kB CSS;
    `bash reference/tests/run-all.sh` → 31/11/10/12/5 passed, 12 exercises valid.
  - Scenario `words` (17 checks): a real Ctrl+V (clipboard granted) of
    "আমার সোনার বাংলা, আমি তোমায়" under line 1's first note gives `> আ মার সো | নার - বাং`
    and `> লা আ মি | - তো` (held and silent beats `-`), the boxes and sheet show them, the
    focus goes on, the note says "9 syllables placed … No notes left for: মায়.", one Undo
    takes it back; a word typed stays whole; the picker offers 19; Teora, Kawali and Garba each
    check clean with bars on their vibhags, play, and show their theka on the strip; 360 px
    both themes; no console errors. `boxes` (29) still passes.
  - Audio (`/dev/render.html`, OfflineAudioContext 48 kHz in headless Edge): the port still
    matches the prototype (differences 0 on the compared sessions shown); the three new taals'
    levels are in ENGINE.md → Verifying sound (tabla −18.1 to −19.2 dB RMS, dholak −18.4 to
    −20.4, drums −21.0 to −23.3, peaks −1.9 to −4.5 dBFS, no silent beats).
  - CI run `38139753394` (`4a6ef09`): core, reference and deploy jobs green. Live: `words` against
    https://rinatmalik.github.io/Gaaner-Sathi/ passed all 17 checks, no console errors; `/` 200,
    `/new/` 200.
- **Decisions made:** see Decisions (the three newest rows); Open question 6.
- **Risks or disagreements:** the syllable split is a spelling rule, not a dictionary: words
  whose sung syllables differ from their spelling (হাওয়া, medial vowels dropped in speech)
  need a correction by hand. Kawali has other thekas; Garba has no book theka; Kawali's
  dholak and drums are about 2 dB louder than the other taals'. Nobody has heard the three.
- **Next handoff:** Rinat answers Open question 6 (taal pherta) and tries pasting words and
  the three taals; then the design phase (Phase 2).

### 2026-10-11 10:35 BST — Claude (Opus 5.5) — PH1-08 beat boxes round three

- **Goal:** Rinat ("all works and happy with the decision you made"): remove "+ words" (a
  row of words is always there); a Play button that plays just that line, to hear a line
  just written; fonts a little smaller in the editor and its preview; the × at the top of a
  line; Copy to the end rather than just below, and several lines selected and copied at
  once, "as long as it doesn't break anything else". Rinat also asked what the colours in a
  Practice screenshot mean, and whether there is an easier way to type Bengali lyrics.
- **Inspected:** the transport's start and rounds, `play()`, `stop()`, the practice log and
  take hooks in `app.ts`; the pitch colour thresholds (`src/app/pitch.ts`: good from 85, ok
  from 60, off below, not sung); the lyric typing path in the boxes.
- **Changed:** `3eae75f` (feat): `copyRowsToEnd` replaces `duplicateLine` in
  `src/core/notation/boxes.ts`; the boxes get ▶ Play (the host's `playLine`: one round of
  that line, `countIn: false`, the pickers, log and takes left alone; ■ Stop), the box of
  the beat sounding lit (`markBeat`), tap-to-select on the numbers with a sticky bar (Copy
  to the end, Clear; Escape or any change ends it), Copy to the end, × first in the row's
  buttons, Enter in a word box for another verse row; "+ words" removed; CSS sizes; help
  rows for Play, copying and the words. This commit (docs): NOTATION → Beat boxes, ROADMAP
  (row 8; a feature idea for writing the words), this file (the 02:20 entry moved to
  HISTORY).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge 155 through the
  DevTools protocol, real mouse, key and touch events):
  - `npm run typecheck` → 0; `npx vitest run` → 28 files, 288 passed (the copy test rewritten
    for the end; the HTML test checks the buttons and the selection marks); `npm run build`
    → 183 kB JS (65.0 kB gzip), 33 kB CSS; `bash reference/tests/run-all.sh` → 31/11/10/12/5
    passed, 12 exercises valid.
  - Scenario `edit3` (27 checks) on `npm run dev`: a line's buttons are × ▶ Play Copy, the ×
    8 px from the row's top and flush right; fonts 17/15 px in the boxes, 20/15 px in the
    editor preview, 22 px still on Practice; ▶ Play on line 2 says ■ Stop, its first box lit
    125 ms after the tap (no count-in), boxes b:1:0 to b:1:5 lit in order and no others, then
    it stops by itself, the button back to ▶ Play, the from-line picker and the practice log
    unchanged; ■ Stop stops; Copy puts line 1 with its words at the end, marked and scrolled
    to; taps select a heading and two lines ("2 lines and 1 heading selected"), a second tap
    unselects, Copy to the end copies them in order and ends the selection, one Undo takes
    it back; Clear and Escape end a selection; Space on a focused number selects; a drag
    moves and selects nothing; Enter in a word box opens row 2 at the same beat and typing
    writes `> - তু মি`; on a 360 px touch phone a tap on a number selects; 360 px day and
    night without sideways scrolling; no console errors. Bug found and fixed on the way:
    the copies were not marked (writing the text redraws the rows first, so the count was
    read too late).
  - Scenario `move` (31 checks, its copy checks changed to "at the end") and `boxes` (29)
    still pass.
  - CI run `38128789762` (`3eae75f`): core, reference and deploy jobs green. Live: `edit3`
    against https://rinatmalik.github.io/Gaaner-Sathi/ passed all 27 checks, no console
    errors; `/` 200, `/new/` 200.
- **Decisions made:** see Decisions (beat boxes, round three).
- **Risks or disagreements:** ▶ Play needs sound on the device, which Rinat will hear but
  nobody here can. A tap on a number now both selects the row and focuses it, so selecting
  and moving share the number; a phone that scrolls on a drag elsewhere may still surprise.
  The pitch marks in Rinat's screenshot were mostly red: either the singing was off by more
  than 30 cents, or the delay or thresholds need tuning on a real voice (asked).
- **Next handoff:** Rinat tries ▶ Play and copying several lines; answers on the red marks
  and on a lyric helper; then the design phase.

### 2026-10-11 08:57 BST — Claude (Opus 5.5) — PH1-07 beat boxes round two; lean docs

- **Goal:** Rinat: clean up the documentation and framework files no longer needed, remove
  duplicates, "a lean framework with context, history and roadmap", rewrite files that have
  become unorganised (Rinat's two blank lines at the end of ROADMAP deletable); make each
  beat-box line draggable to reorder, with a button that copies a line just below it; how to
  type several notes in one beat (typing over a box replaces its note, which is right); and
  how sharing the link, moving to another device and progress work underneath.
- **Inspected:** every doc (CONTEXT, HISTORY, ROADMAP, NOTATION, ENGINE, DATA, PARITY,
  SECURITY, the five ADRs, README, CLAUDE, AGENTS, reference/README); `src/app/boxes.ts` and
  `src/core/notation/boxes.ts`; what song files carry (`songForFile`) and what import does
  (new ids, no merging).
- **Changed:**
  - `8170085` (feat): `rowBlocks`, `moveRow`, `duplicateLine` in `src/core/notation/boxes.ts`;
    in the boxes each heading and line has a handle (its number, ⠿): pointer drags (mouse or
    touch, a brass line where it will land, the boxes or page scrolling at the edges, Escape
    cancels), ↑ ↓ on a focused handle, Copy on each line; each move or copy one undo step,
    and undo from a handle keeps the focus on one. An arrow first ends a box's selection
    (→ then typing adds a note to the beat); `readableBeat` mends sargam among letters
    (`Sre` → `SR`). Help row and hint say how. 3 new tests.
  - This commit (docs): CONTEXT rewritten lean (The documents, a list of what waits for a
    real voice or device, rules merged from SECURITY and the old defaults, decisions in
    force); HISTORY gains the finished PH0 items, 12 decisions no longer in force and four
    older log entries, all word for word (moved by a script that checks each boundary);
    ROADMAP rewritten (a table of what is built and its check, ideas left, a new one: one
    file that moves everything to another device); NOTATION, ENGINE, DATA rewritten in order,
    with the ADRs' reasons folded in and DATA → "Where things live, and what travels";
    CLAUDE and AGENTS short pointers; README and reference/README brought up to date;
    `SECURITY.md`, `docs/PARITY.md`, `docs/adr/` removed; source comments that named ADR
    files now name the doc sections.
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge 155 through the
  DevTools protocol on `npm run dev`, real mouse, key and touch events):
  - `npm run typecheck` → 0; `npx vitest run` → 28 files, 288 passed; `npm run build` → 181 kB
    JS (64.1 kB gzip), 32 kB CSS; `bash reference/tests/run-all.sh` → 31/11/10/12/5 passed,
    12 exercises valid.
  - Scenario `move` (31 checks, all passed, no console errors): handles numbered in row order
    (`0:# 1:1 2:2 3:# 4:3`), a Copy on each line; a mouse drag lifts the row and shows the
    drop line, and line 2 dropped above line 1 moves with its words; Undo; a heading dragged
    up moves alone; Ctrl+Z on the handle; a drop below the last row; Escape mid-drag changes
    nothing; a 2 px wobble is a tap that focuses the handle; ↓ ↓ ↑ ↑ ↑ ↑ move it down past
    the heading, back, above the heading and stop at the top; Copy puts the line and its
    words just below, marked as line 2, which then drags to the end; two Undos; a space
    selects the next box, → keeps the box and typing গা makes `রাগা`; on a 360 px phone
    with touch, a line dragged by a finger moves; on an 18-line song (boxes 560 of 3 396 px)
    held at the bottom edge, the boxes scrolled 2 567 px and the line landed at line 17; 360
    px day and night with no sideways scrolling. The first run failed 7 checks, all from one
    cause: after a mouse drop nothing had focus, so Ctrl+Z missed; a drop now focuses the
    moved row's handle (and edge scrolling now speeds up nearer the edge).
  - Scenario `boxes` from PH1-06 (29 checks) still all passed.
  - CI run `38123035124` (`8170085`): core, reference and deploy jobs green. Live: the
    `move` scenario against https://rinatmalik.github.io/Gaaner-Sathi/ passed all 31 checks,
    no console errors; `/` 200, `/new/` 200.
- **Decisions made:** see Decisions (the three newest rows: lean docs; decision records
  without ADR files; drag and copy in the beat boxes).
- **Risks or disagreements:** dragging was tried with emulated touch, not a real phone; a long
  press is not needed (the handle takes the touch at once), which may surprise on a phone
  that scrolls by dragging anywhere else. Copy copies the words too (Rinat may prefer the
  notes only, for a repeat with new words). Moving a line changes where it falls in the taal
  if lines are not whole cycles (the checker then says so). Progress, routines, settings and
  takes do not move between devices yet (a feature idea).
- **Next handoff:** Rinat tries dragging and copying lines, and the other features; then the
  design phase.

### 2026-10-11 02:20 BST — Claude (Opus 5.5) — PH1-06 Rinat's ten picks

- **Goal:** Rinat picked ten features before the design phase: a range finder (as a tab
  beside Rewaz and Progress); MIDI (type a song on the keyboard, the guide on the Casio's
  harmonium voice, the key to press for each note), brand-agnostic and light; record takes
  and play them back against the guide; notes per song; jump between sections by heading;
  a hold-a-note trainer; a tempo per section; print or PDF; night and day; and a structured
  way to write notation (a box per beat, filled like 2FA boxes), keeping headings and
  comments working. Rinat also asked what the "permanent web address" question means.
- **Inspected:** the notation parser, edit operations and checker; `app.ts`, `view.ts`,
  `store.ts`, the transport, mic and pitch code; DATA, NOTATION, ENGINE, ROADMAP; Casio's
  CT-X3000 pages (it is General MIDI level 1, 16 parts; its MIDI implementation PDF was not
  reachable, so channel and tone details are not claimed).
- **Changed:** `741eb4a` (day and night; notes per song); `232d771` (sections and their
  tempo; `src/core/notation/sections.ts`, `tempoAt` in the transport); `1a2d9d1` (print or
  PDF); `d5d7bcf` (beat boxes: `src/core/notation/boxes.ts`, `src/app/boxes.ts`); `84a04ce`
  (the Voice tab: `src/core/pitch/voice.ts`, `src/app/voice.ts`, "your Sa"); `9c7d03f`
  (takes: `src/audio/recorder.ts`, `src/audio/dsp/pcm.ts`, `src/core/practice/take.ts`,
  `src/app/takes.ts`, ADR-004); `4799fa6` (MIDI and the keys: `src/audio/midi.ts`,
  `src/app/keyboard.ts`, `onNote`/`localGuide` in the transport, ADR-005); this commit
  (README, NOTATION, DATA, ENGINE, ROADMAP without Rinat's blank lines, this file).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge 155 through
  the DevTools protocol on `npm run dev`, real key and mouse events, profiles under %TEMP%):
  - `npm run typecheck` → 0; `npx vitest run` → 28 files, 285 passed (59 new: notes and
    theme 3, sections 8, print 2, boxes 15, voice 13, pcm 3, takes 6, MIDI 8, store 1);
    `bash reference/tests/run-all.sh` → 31/11/10/12/5 passed, 12 exercises valid;
    `tests/differential/audio.test.ts` 17/17 after the transport changes (section tempos,
    guide notes out); `npm run build` → 176 kB JS (62.6 kB gzip), 31 kB CSS.
  - Theme and notes (20 checks): Auto follows the device, Day and Night override it and
    survive a reload with no flash; notes saved, shown, searched, copied, removed when
    emptied. Sections (15): buttons named by headings (আরোহ / অবরোহ on exercises), a tap
    plays from there and loops the section; the deck follows each section's tempo while
    playing (120 → 184 → 80) and writes a change into its heading; a Bengali `লয় ৮০` read.
    Print (7): the button and Ctrl+P fill a print-only sheet, black on white in night
    colours, PDF named after the song; `Page.printToPDF` made a 51 kB PDF.
  - Beat boxes (29): typing `s`, `a`, space, `re ga ma` gives `S R G | M`; Bengali; a pasted
    line fills a row and spills into a new one; Backspace goes back and removes a beat;
    words a beat each, a gap held with `-`; Enter puts a line in between; Ctrl+Z; + Heading
    with a tempo; ↑ Higher on the box; note buttons; Free text both ways; Teentaal regroups;
    a reload keeps it. Bugs found and fixed: lines started from one beat never got bars;
    two rows of empty boxes after an unfinished last line; lyric bars not shifting when a
    beat is removed; verses gaining bars they never had.
  - Voice with WAVs as the microphone: range (16): B2 held, A4 only passed through, G4 held →
    lowest B2, highest G4, "Your Sa: E (White 3), low octave"; Use as my Sa → exercises and
    new songs in E3; for a song from `.পা` to `র্সা`, F♯ fits; kept after a reload. Hold (10):
    a 6 s C4 held 5 cents sharp → "Held 6.0 s, very steady (±5 cents), in tune", best kept.
  - Takes with a WAV microphone (21): Record me → each play a take (a 15 s play after the
    count-in: a 16.8 s take, 808 544 bytes of 24 kHz samples in IndexedDB, delay 0.062 s);
    kept after a reload; Just me; With the guide stopped by itself 17.0 s after the tap;
    not logged as practice (the recorded play was); WAV download (RIFF, 24 kHz, 808 588
    bytes); a changed notation noted; delete asks first and removes the samples. Bugs found and
    fixed: a take ending while the next started shared state; editing a song did not
    refresh its takes' notes.
  - MIDI with a stand-in keyboard (20): connect, keys typed as beats from Sa C4
    (`সা রা পা | র্সা .পা`), an octave typed once, out-of-range refused; the guide on the
    keyboard: bank 0 / program 20 first, then notes on and off 83–130 ms ahead, spaced
    545 ms at 110 a minute, first note included; all-notes-off twice on Stop; nothing sent
    on "This device"; the drawn keys light in turn and stay on after a reload. Bug found and
    fixed: the first note was sent at once (stamped in the past, then 32 ms early): the
    audio clock's reading drifts ~32 ms over its first 20 ms (measured), so notes wait for it.
  - 360 px in both themes for every view touched: no sideways scrolling.
  - CI runs `38097120319` (`1a2d9d1`), `38098253189` (`d5d7bcf`), `38098711083` (`84a04ce`),
    `38099833105` (`9c7d03f`), `38100429528` (`4799fa6`): all green, deployed. Live
    (`s_live`): six tabs with Voice, section buttons, record, keys, print and keyboard
    controls, exercise 3 plays, a song typed in boxes, no console errors; `/` 200, `/new/` 200.
- **Decisions made:** see Decisions log (the 2026-10-11 rows on beat boxes, section tempo,
  your Sa, takes, MIDI, the Voice tab); ADR-004, ADR-005; Open question 3 reworded.
- **Risks or disagreements:** nothing here has met a real voice, ear or keyboard. The beat
  boxes are Claude's reading of Rinat's idea (lines a cycle long, writing over on paste);
  phone keyboards (Gboard, Avro) were not tried. MIDI is untested on the CT-X3000: which
  tone channel 1 plays and whether its GM reed organ answers are guesses until Rinat tries.
  Takes line up by the delay pitch feedback found (or the device's guess): Rinat should
  listen for a voice late against the guide. The Sa suggestion assumes songs span mandra Pa
  to taar Ga. IndexedDB can be evicted under storage pressure; Download is the safe copy.
  The deck and settings keep growing above the views: for the design phase.
- **Next handoff:** Rinat tries the ten on real songs; then the design phase.

### 2026-10-11 00:40 BST — Claude (Opus 5.5) — PH1-04 each song's own sound; PH1-05 more taals

- **Goal:** Rinat checked the three features and asked for two more, only these: each song
  remembers its own sound (rhythm, drone, guide); Tagore's own taals (Jhampak, Shashthi,
  Nabatal, Ekadashi, Rupakra, Nabapanchatal), plus Deepchandi, Dhamar, Jhumra and Khemta.
  The rest comes in a separate session.
- **Inspected:** the taal tables, rhythm engine and bol map; the Sound settings' wiring in
  `app.ts`; the song model, files and storage; the comparison tests. For the taals:
  gitabitan.net's page on the taals Rabindranath made (fetched over plain HTTP: its HTTPS
  certificate is for another name), geetabitan.com's taal pages (Dhamar, Khemta, Kashmiri
  Khemta) and search results for Deepchandi, Jhumra and Khemta. tablatheka.com's pages now
  redirect through other domains, one of them a gambling site, so they were not followed.
- **Changed:** `31726ce` (ten taals, their dholak and drum patterns, the mridanga bols,
  the grouped picker, tests, the dev audio check); `588ed8c` (each song's own sound:
  `src/core/song/sound.ts`, the song model, files, storage, the app, a note in the Sound
  settings, tests); `e1eb3e5` (the comparison tests read the prototype with LF endings);
  this commit (README, DATA, ENGINE, ROADMAP without Rinat's draft, this file).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge 155 through
  the DevTools protocol):
  - `npm run typecheck` → 0; `npx vitest run` → 21 files, 226 passed (10 taal and 8
    sound tests new); `npm run build` → 120 kB JS (42.5 kB gzip), 24 kB CSS;
    `bash reference/tests/run-all.sh` → 31/11/10/12/5 passed, 12 exercises valid.
  - Commits alone, each in a detached worktree after `npm ci`: `31726ce` with the
    prototype file checked out with LF endings, as CI has it → `npm ci` 0, type-check 0,
    20 files, 218 passed; `e1eb3e5` on a default Windows (CRLF) checkout → `npm ci` 0,
    type-check 0, 21 files, 226 passed. The first check of `31726ce` (CRLF) found that the
    view comparison could not load at all on a Windows checkout, because its markers
    expect LF: broken since the interface port, fixed in `e1eb3e5`.
  - The comparison tests still check the prototype's six taals exactly. A first version of
    the "–Dha" strip label changed the prototype's own Rupak label at double speed (the
    bols of a beat are listed in theka order, not time order); those tests caught it.
  - Audio (`npm run dev`, `/dev/render.html` in headless Edge, OfflineAudioContext 48 kHz):
    the port still matches the prototype (largest difference 2.5e-6, against its own
    run-to-run 2.3e-6). The new taals: tabla −18.4 to −21.9 dB RMS (Dadra −19.4), dholak
    −20.3 to −22.6, drums −22.7 to −25.7, peaks −1.9 to −3.8 dBFS; the beats that start
    silent are exactly the rests (Deepchandi 3, 7, 10, 14; Dhamar 7, 14; Jhumra 2, 9);
    light strokes −14 to −18 dB, like the prototype's Keherwa and Ektal.
  - The built site served like Pages at 127.0.0.1:8085, scenario `taals1`: the picker in
    three groups (6, 6, 4). For each new taal, a song written to its vibhags gives the
    right name and vibhags, strip marks and theka (rests "·", Jhumra "–Dha"), start-beat
    options marking khali, sheet marks, and the checker happy with every bar; each plays;
    the taal survives a reload and shows in the Songs view; no console errors.
  - Scenario `sound1`: an exercise shows the usual sound, and Dholak set there changes it.
    A new song uses it ("uses your usual sound until you change something here"). Drums,
    Tanpura (turned on at half volume), 1st string Ma, Shaker and Double on the song are
    saved with it as the whole set, the usual sound untouched. The exercise is back on
    Dholak with no drone, and the song back on its own, also after a reload. A Soft guide
    set while playing is saved with the song; a copy keeps the sound; "Use my usual sound"
    on the copy removes it; export writes `sound` (version 1) and import brings it back;
    no console errors.
  - Scenario `sound2`: a rewaz of the song (Drums, Jhampak) and exercise 3 plays each item
    with its own sound (Drums, then Dholak) to "Rewaz done". At 360 px in both themes there
    is no sideways scrolling, the note and its button sit inside the page, and
    Nabapanchatal's 18-beat strip wraps by vibhag.
  - CI run `38094062227` (`e1eb3e5`): core, reference and deploy jobs green. Live: `/` 200
    (the app, 19,504 bytes) and `/new/` 200 (the forward page); in headless Edge the live
    app shows the three taal groups and the Sound note, and a new song in Deepchandi on
    dholak keeps its sound and plays, with no console errors.
- **Decisions made:** see Decisions log (the 2026-10-11 rows); Open question 5.
- **Risks or disagreements:** nobody has heard the new thekas. Three of Tagore's taals have
  only mridanga thekas, played here on a tabla; Dhamar's sam is a soft closed stroke; the
  dholak and drum patterns for the ten are Claude's own; each theka follows one source, so
  Rinat's teacher may play another. Changing the usual sound only on an exercise may not
  be obvious, though the note in the Sound settings says so. Rinat's draft of the next
  prompt sits uncommitted at the end of `docs/ROADMAP.md`.
- **Next handoff:** Rinat tries the two features (and the three before them); Rinat starts
  a separate session for the next features.

### 2026-10-10 20:00 BST — Claude (Opus 5.5) — PH0-05 done; Phase 1: library, pitch feedback, rewaz

- **Goal:** Rinat kept the folding Sound settings ("finalise it, log it"), set the order
  of work (features and functionality first; then the design; then a fresh native mobile
  app; the web screen only needs to stay responsive), and asked for three features (pitch
  feedback, a designed session routine, a library for many songs) plus a list of what
  else could be added.
- **Inspected:** the app's wiring (`app.ts`, `view.ts`, `store.ts`, `transport.ts`), the
  song model and files, exercise 3's notation; the live site after each deploy.
- **Changed:** `0a84814` (CI: the app at the site's root, `/new/` forwards); `ee7bf13`
  (roadmap reordered: Phase 1 features, 2 design, 3 native app, feature ideas, offline web
  app parked; this file's direction and decisions); `79cf406` (Songs view, tags and
  favourites, practice log); `44db208` (pitch feedback: FFT, McLeod detector, microphone,
  tracker, meter, trace, beat marks, scores); `0124537` (rewaz routines, rounds in the
  transport, Progress view); this commit (ADR-003, README, this file).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10; headless Edge 155 through
  the DevTools protocol on the built site served like Pages at 127.0.0.1:8085):
  - `npm run typecheck` → 0; `npx vitest run` → 19 files, 208 passed;
    `npm run build` → 114 kB JS (41 kB gzip), 24 kB CSS; `bash reference/tests/run-all.sh`
    → 31/11/10/12/5 passed, 12 exercises valid; `tests/differential/audio.test.ts` still
    17/17 after the transport gained `onBeat` and rounds.
  - CI runs `38073368085` (`ee7bf13`), `38074312838` (`79cf406`), `38075718866`
    (`44db208`), `38076752956` (`0124537`): core, reference and deploy all green. Live:
    `/` 200 (the app), `/new/` 200 (the forward page); in Edge `/new/` lands on `/`, all
    five views open, the starter routine shows, exercise 3 plays, no console errors.
  - Library (scenario `lib1`): 3 tagged songs imported; search "সোনার" (written "সো নার"
    across beats), "আমি তোমায়", "purano", "rupak" (a taal), "learning" (a tag) → 1, 1, 1,
    2, 1 results; tag, favourite and exercise filters; a star survives a reload; opening
    from the list goes to Practice; 12 s of practice logged (4 rounds), a 3 s listen not;
    tags edited in the editor update the chips; title sort remembered; the backup file
    carries tags and stars; 360 px both themes, no overflow; no console errors. Search on
    300 songs of about 4,000 characters: 53 ms to open the list, then 0.5–2.3 ms a
    keystroke (41 ms a keystroke before caching each song's search text).
  - Pitch: detector worst error 0.03 cents (pure tones) and 1.3 cents (sung-like), C2–C6
    at 44.1 and 48 kHz, 0.24 ms a window. Node end to end (the real transport, a
    synthetic singer 150 ms late with vibrato, a scoop and noise): in tune → 100, delay
    found 140 ms; 40 cents flat → 43. Edge with WAVs as the microphone: a steady Sa + 20
    cents (±10 cents vibrato) read 13–29 cents sharp, "You: সা"; exercise 3 sung in tune →
    every line 100, 37 beats marked, logged score 100 with per-line scores, delay found
    within the first line (260–280 ms, the fake file's offset); 35 cents flat → lines
    48–50, meter "35 cents flat"; 360 px both themes; no console errors. Bug found and
    fixed: the first note of each run was never scored (the transport schedules it inside
    `start()`, before the run had begun).
  - Rewaz (scenario `rewaz1`): the starter shows 4 items, about 3 min; a 2-item routine
    (line 1, 4 rounds, tempo 120; the second with the guide every other round) ran
    hands-free: rounds 1–4, "Next … starting in 4 s", "your turn" on rounds 2 and 4,
    "Rewaz done · 2 items in 35 s"; both logged at 120 with the routine's name; Skip
    moves to the next item; Play stops the rewaz; Progress shows the run of days, the
    week, the songs and the history; the log downloads (`gaaner-sathi-log`, 2 entries);
    360 px both themes; no console errors. Bugs found and fixed: the Rewaz and Progress
    tabs were not wired; the log kept the song's tempo, not the item's; the starter
    vanished once a routine was saved; "0 min" for under a minute; five tabs overflowed
    at 360 px (now they wrap).
- **Decisions made:** see Decisions log (the last nine 2026-10-10 rows); ADR-003.
- **Risks or disagreements:** nobody has sung into the real app yet, so the meter's
  thresholds (in tune within 15 cents; 100 within 10 cents, 0 from 60) and the delay
  finding need Rinat's voice. On a first run on a new device, the first second or two can
  compare against the wrong note until the delay is found. iOS Safari may move the sound
  to the earpiece once the microphone is on (the native app will manage audio sessions).
  The log shares localStorage with the songs: about 150 bytes a practice, so years fit,
  but a full browser would refuse writes (the status line says so). The deck and Sound
  bar sit above all five views, so on a phone the lists start well down the page (for the
  design phase).
- **Next handoff:** Rinat tries the three features and picks from Feature ideas; then
  "each song remembers its own sound" or Rinat's picks.

### 2026-10-10 12:00 BST — Claude (Opus 5.5) — PH0-04 interface; new app at /new/

- **Goal:** Rinat tried the live prototype (works, sound fine), doubts that tucking
  settings away is simpler, and asked for "only the UI change that you want" to look
  at. Port the screen to parity with that one change.
- **Inspected:** the prototype's whole interface script (lines 805–866, 1444–2324);
  the live prototype at 360 × 780 (Sound settings 602 px tall, sheet at 1,675 px).
- **Changed:** `6102b7f` (index.html, `src/app/` view, store, app, styles; tests
  `view.test.ts`, `store.test.ts`, prefs in `data.test.ts`); `9640ad8` (CI builds,
  deploys the app to `/new/`); this commit (ADR-002, ADR-001 settled details, DATA,
  PARITY, ROADMAP, README, CLAUDE.md, AGENTS.md, this file).
- **Tests / verification** (Git Bash, Node 24.20.0, Windows 10):
  - `npm run typecheck` → 0; `npx vitest run` → 14 files, 153 passed; `npm run build`
    → 72 kB JS (25 kB gzip), 17 kB CSS; `bash reference/tests/run-all.sh` → 31/11/10/12/5
    passed, 12 exercises valid.
  - Mutation check on the new comparisons: 6 planted bugs (bar span, round number,
    held-lyric pattern, loop wrap, 12-row limit, dropGuide migration) all failed tests
    and were restored byte-identical; the held-lyric one was caught only after adding
    em-dash lyric cases.
  - Headless Edge 155 (muted, throwaway profile) via the DevTools protocol, on the
    built site laid out like Pages (`/Gaaner-Sathi/` prototype, `/new/` app): a song
    saved through the prototype's own UI opens in the new app; count-in 6→1, beats,
    highlight and taal strip in time; Space stops; tempo, Sa, lines, loop, tempo
    trainer (200 → 210, "your turn" rounds), line tap, end of song ("Finished", stop
    after 1.24 s); Sound bar fold, summary, remembered state; editor (copy, title,
    taal, start beat, palette, octave up/down with the ±2 cap, Alt+↑, Join/Split and
    their refusals, identical to the prototype on the same steps, checker Fix and Show,
    undo with a mouse); export and backup files; import (3 songs, junk reported);
    delete with confirmation; new song; reload reopens the last song and tab; a song
    saved in a prototype frame and a rename in a second app frame show up live; the
    prototype's stored songs byte-identical throughout. Every view at 360 px in both
    themes: page width 360, no element past the edge; no console errors.
  - CI run `38046102749` (`9640ad8`) was still running when this entry was written.
- **Decisions made:** see Decisions log (the last four 2026-10-10 rows); Open question 5.
- **Risks or disagreements:** Rinat may prefer the settings always shown (undo is
  small). Wake lock and Bluetooth latency are ported but need a phone to check. Nobody
  has heard the new engine on a device yet. The first CI deploy of `/new/` must be
  checked (run above).
- **Next handoff:** Rinat's answer to Open question 5, then PH0-05 (new app at the
  root).

### 2026-10-10 09:30 BST — Claude (Opus 5.5) — PH0-03 audio engine; PH0-05 prototype live

- **Goal:** Rinat said yes to both: continue the port, and publish the prototype on
  GitHub Pages now. Port the audio engine and transport, proven identical to the
  prototype.
- **Inspected:** the prototype's audio engine, rhythm scheduling, voices, transport and
  live controls (lines 867–1560, 2098–2111); the GitHub Pages API (needs a login, so
  enablement could not be checked beforehand); action versions (configure-pages v6,
  upload-pages-artifact v5, deploy-pages v5).
- **Changed:**
  - `6a28b26`: CI deploy job (after the core and reference jobs, `main` only; publishes
    `reference/gaaner-sathi.html` as the site; runs queue instead of cancelling).
  - `ded3ee4`: `src/audio/` (engine, session, harmonium, tanpura, percussion, sound
    settings, transport, `dsp/pitch.ts`); `tests/differential/webaudio-recorder.ts` (a
    recording stand-in for Web Audio), the prototype's audio world in `prototype.ts`,
    `audio.test.ts` (16 sessions, every lane, closing strokes, live changes).
  - `218467a`: `npm run dev`, `.claude/launch.json`, `dev/render.html` + `render.ts`.
  - This entry's commit: this file, `docs/PARITY.md` (10 more rows → Core),
    `docs/ENGINE.md` (how the port's sound is checked, measured levels), `README.md`.
- **Tests / verification** (Git Bash, Node v24.20.0, npm 9.8.1, Windows 10):
  - `npx vitest run tests/differential/audio.test.ts` → 17 passed. Mutation check (a
    script applying one bug at a time, then restoring each file byte-identical):
    harmonium attack 28 → 29 ms failed 17/17; a tanpura gap 0.36 → 0.37 s failed 4;
    the mid tom 150 → 151 Hz failed 3; the tempo trainer one round early failed 1; two
    Web Audio calls swapped in `noiseHit` failed 15.
  - `npm run typecheck` → 0; `npx vitest run` → 12 files, 129 passed; `npm run
    test:reference` → 31/11/10/12/5 passed, 12 exercises valid.
  - `ded3ee4` checked alone in a detached worktree in the scratch folder: `npm ci` 0,
    both type-checks 0, 129 passed. (A first attempt with `git stash -u` could not
    remove the untracked `dev/` and `.claude/` folders and left a duplicate stash; the
    working tree was verified identical to it, apart from line endings, before
    dropping it. Now a gotcha under Conventions.)
  - Browser pane, `preview_start dev` → `/dev/render.html` (Chromium, OfflineAudioContext,
    48 kHz), five sessions: port vs prototype max sample difference 1.9e-6, 6.5e-6,
    5.1e-7, 0, 3.0e-7; prototype vs itself (control) 2.5e-6, 2.1e-6, 5.1e-7, 0, 3.0e-7.
    Same size, so Chrome's mixing order explains it. Levels −16.7, −16.4, −15.3, −29.9,
    −19.6 dB RMS; peaks −1.7 to −4.7 dBFS; no console errors.
  - Deploy: CI run `38036764465` (`6a28b26`) failed at configure-pages ("Get Pages site
    failed… Pages enabled… GitHub Actions"), core and reference jobs green; after Rinat
    switched Pages on, run `38037906311` (`218467a`) → core, reference and deploy all
    success. `curl` of https://rinatmalik.github.io/Gaaner-Sathi/ → 200, 139,839 bytes,
    byte-identical to `reference/gaaner-sathi.html`.
  - Browser pane on the live site: renders exercise 3; 360 × 780 viewport, page width
    360 (no sideways scroll); Play → "Stop", the page's AudioContext `running` and its
    clock advancing (2.0 s → 4.0 s); no console errors. The highlight did not advance
    because the pane drew no frames (0 `requestAnimationFrame` callbacks in 2 s: the
    pane was off-screen), which is the test environment, not the site.
- **Decisions made:** see Decisions log (the last three 2026-10-10 rows).
- **Risks or disagreements:** nobody has heard the new engine yet. The renders match the
  prototype, but Rinat should listen once there is a screen. The live site is the
  prototype as-is: on an iPhone the ringer switch can silence Web Audio (known
  limitation, docs/ENGINE.md).
- **Next handoff:** PH0-04, the interface: then switch the deploy job to the built app.

### 2026-10-10 01:05 BST — Claude (Opus 5.5) — roadmap and hosting decisions

- **Goal:** record Rinat's answers (GitHub Pages, keep every feature) and bring pitch
  feedback and the rewaz routine back into the plan; answer whether the Bengali folder
  name causes problems and why the TypeScript port was needed.
- **Inspected:** this session's tool runs for any path trouble (none: git, Node 24, npm,
  TypeScript 7, Vite, Vitest, Git Bash, PowerShell and CI all worked with the Bengali
  path); a web search on Android builds and non-ASCII paths (community reports of the
  Android Gradle plugin's "Your project path contains non-ASCII characters" error,
  still seen with plugin 8.2.2, and the `android.overridePathCheck=true` override).
- **Changed:** `docs/ROADMAP.md` (Phase 2 restored: 1. pitch feedback, 2. daily rewaz
  routine and practice log, with the kickoff's design notes and done criteria; recorded
  takes marked optional; Phase 0 deploy on GitHub Pages; ASCII-path note for a future
  Android build); this file (direction, roadmap summary, microphone privacy invariant,
  decisions, open questions 3, 5, 6, PH0-05, path gotcha, current state);
  `SECURITY.md` (microphone line).
- **Tests / verification:** documentation only; no code changed, so no test run.
- **Decisions made:** see Decisions log (the last three 2026-10-10 rows).
- **Risks or disagreements:** Rinat questioned the TypeScript port; Claude recommends
  continuing it and holds PH0-03 until Rinat answers (Open question 5), to avoid
  rework.
- **Next handoff:** Open questions 5 and 6, then PH0-03.

### 2026-10-10 00:40 BST — Claude (Opus 5.5) — PH0-02 (and Rinat's setup answers)

- **Goal:** apply Rinat's answers (decisions, a clean folder, a lighter plan); port the
  pure core to TypeScript with the reference suites carried over one-for-one.
- **Inspected:** the Node upgrade (node 24.20.0; npm still 9.8.1, from an old global
  copy in `%APPDATA%\npm`, because the upgrade left Program Files' npm at 9.8.0); every
  invisible or look-alike character in the prototype's parser and tests, by code point
  (only the ZWNJ/ZWJ/BOM set and one ZWNJ in a parser test case).
- **Changed:**
  - `4d21c9c`: removed `bootstrap.bat`, `CHANGELOG.md`, `LICENSE`, `.env.example`, the
    empty `.agents/`, `reference/tests/README.md` (folded into `reference/README.md`) and
    unused config sections; ADR-001 revised (no React, Playwright or IndexedDB); roadmap
    trimmed to port and publish, the rest parked; this file, CLAUDE.md, AGENTS.md and
    SECURITY.md updated for the answers.
  - `00e5768`, `7e7de7a`: `package.json` (typescript 7.0.2, vite 8.3.4, vitest 5.0.3,
    exact; no runtime dependencies), `tsconfig.json`, `tsconfig.core.json` (no DOM
    library for `src/core`, `src/audio/dsp`), `vitest.config.ts`; `src/core/notation`
    (parse, edit, check), `src/core/taal` (taals, rhythm), `src/core/exercises` (specs
    generated byte-for-byte from the reference generator by a one-off script, the
    generator, the 13-item list), `src/core/song` (model, file),
    `src/audio/dsp/ksPluck.ts`. One deliberate change from the prototype: a taal name
    inherited from Object (`constructor`, `toString`…) or a non-string now normalises
    to Dadra; the prototype accepted it and then crashed on play. `00e5768` also adds
    `reference/tests/package.json` (CommonJS) and ignores `.vitest/`.
  - `8b5b933`: `tests/differential` (port versus the prototype's code, cut out of the
    HTML) and a CI core job.
  - This entry's commit: `docs/NOTATION.md` (BOM line), `docs/PARITY.md` (22 rows →
    Core), this file.
- **Tests / verification** (Git Bash, Node v24.20.0, npm 9.8.1, Windows 10):
  - `npm run typecheck` → exit 0. A probe file in `src/core` using `document`, `window`
    and `console` made `npx tsc -p tsconfig.core.json` fail (TS2584, TS2304; exit 1) and
    passed the full config; probe removed.
  - `npm test` → 11 files, 112 passed, 0 failed, 8.1 s: ported parser 31, checker 11,
    join-split 10, rhythm 12, tanpura 5 + 5 added, exercises 14 + 2 added;
    differential 13; unit 9. Each commit checked alone with the rest stashed:
    `00e5768` → typecheck 0, 52 passed, reference suites green; `7e7de7a` → typecheck 0,
    99 passed.
  - Mutation check: dropping `~` from the holds failed all 4 notation differential
    tests (the ported reference suites alone missed it); changing a tabla-fill
    velocity (0.3 → 0.31) and the string's DC blocker (0.995 → 0.9951) each failed one
    differential test. Files restored byte-identical (`cmp`).
  - Tanpura, 100 seeded plucks: worst pitch error 0.054 cents; −16.2 dB at 1.5 s
    (−18.6…−14.5) and −33.0 dB at 3.5 s (−37.2…−30.1) relative to the attack, matching
    ENGINE.md. A 504-beat song: 31 parse-and-check rounds in 38 ms (about 1.2 ms each).
  - `npm run test:reference` failed once after `"type": "module"` was added (`require
    is not defined in ES module scope`); after `reference/tests/package.json`: parser
    31/0, checker 11/0, join-split 10/0, rhythm 12/0, tanpura 5/0, exercises 12 valid.
  - `git push origin main` → `4da4f8d..8b5b933`. CI run `38005291130`: Core job (npm ci,
    typecheck, npm test) success; reference job success. This also proves the npm 9
    lockfile installs on Linux.
- **Decisions made:** see Decisions log (2026-10-10 rows).
- **Risks or disagreements:** the lighter stack and trimmed roadmap are Claude's
  proposals on Rinat's direction; Rinat may veto. The prototype treats a BOM inside a
  line as a space (JavaScript counts U+FEFF as whitespace), not as "ignored" as
  NOTATION.md said; kept for parity, doc corrected. No screen exists yet, so nothing is
  "done" in the app sense.
- **Next handoff:** PH0-03, the audio engine. Rinat's answers to Open questions 3
  (hosting) and 5 (features to drop) are needed before the deploy and the interface.

### 2026-10-09 23:45 BST — Claude (Opus 5.5) — PH0-01

- **Goal:** take over from the handover pack: read it, set up the repo on `main`, merge
  everything into the co-working framework, delete `handover/`, report conflicts.
- **Inspected:** `handover/KICKOFF.md`, `README.md`, `docs/NOTATION.md`, `ENGINE.md`,
  `DATA.md`; all of `reference/gaaner-sathi.html` (2,324 lines); `reference/tests/*`;
  the framework files; the GitHub repo (one commit `4dfc1e2`: GPL-3.0 `LICENSE`, a
  two-line `README.md`); the local toolchain (Node 20.5.1, npm 9.8.1, git 2.53).
- **Changed:** `git init -b main` on top of `origin/main`; commit `e0ea8d8` keeps the
  framework and handover as received. Then: specs moved to `docs/`, prototype and
  suites to `reference/` (`git mv`; `run-all.sh` marked executable); kickoff merged
  into this file, `docs/ROADMAP.md` (phases, done criteria, Phase 2 specs) and
  `docs/PARITY.md` (60-odd features traced through the prototype's code); new
  `docs/adr/ADR-001-stack.md`, `reference/README.md`, `CHANGELOG.md`, public
  `README.md`, `.github/workflows/ci.yml`; `CLAUDE.md`, `AGENTS.md`, `SECURITY.md`
  filled in; `.gitignore` trimmed to this stack; `.env.example` emptied (no keys);
  `handover/` removed.
- **Tests / verification:** `bash reference/tests/run-all.sh` (Git Bash, Node v20.5.1,
  Windows 10), run in `handover/reference/tests` before any change and again from
  `reference/tests` after the move, both times: parser 31 passed 0 failed, checker
  11/0, join-split 10/0, rhythm 12/0, tanpura 5/0, exercises 12 valid 0 failed,
  exit 0. Checked with node: `reference/exercises.json` equals the generator's
  output and the first 12 exercises embedded in the HTML (the 13th, the Sa Re Ga
  typing example, exists only in the HTML). `git diff -M --summary e0ea8d8 c684d36`:
  every moved spec, prototype and suite file is a 100% rename (unchanged).
  `git push origin main` → `4dfc1e2..c0b057c`. GitHub Actions run `38001060696`
  (`.github/workflows/ci.yml`, ubuntu-latest, Node 24) on `c0b057c`: completed,
  success, every step including `bash reference/tests/run-all.sh`.
- **Decisions made:** see Decisions log (2026-10-09 rows).
- **Risks or disagreements:** conflicts between the kickoff and the framework are
  listed in Open questions 5 and 8–12. The machine's Node 20.5.1 blocks the planned
  toolchain.
- **Next handoff:** PH0-02, the core port, once Node 24 is available (Open question 8).
