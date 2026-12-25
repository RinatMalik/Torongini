# Roadmap

> The plan, phase by phase, with what "done" means for each; what has been built; the ideas
> Rinat can pick from next; and the parked ones. The current task and the next action live in
> `CONTEXT.md` → Current state. How each built feature works lives in `docs/NOTATION.md`,
> `docs/ENGINE.md` and `docs/DATA.md`.

**The goal:** a practice companion a singer can use straightaway, with no tutorial, no
learning curve and no account. It plays the melody from the singer's own swaralipi with
rhythm and drone, keeps a library of songs, listens to the singer, and runs a daily rewaz.
The order (Rinat, 2026-10-10): features and functionality first, built in the web app; then
one intuitive design across all of them, in the web app; then a fresh native mobile app.
Before the native app the web app goes public (Rinat, 2026-11-16).

| Phase | What | Done when |
|---|---|---|
| 0 | Port the single-file prototype to a clean, light web app (done 2026-10-10) | done |
| 1 | Features and functionality, in the web app | Rinat has used every feature on real songs and is happy with what the app can do |
| 2 | Design: one intuitive design across every feature, in the web app (closed 2026-11-16) | Rinat signs off the design |
| **3 ◀ now** | Going public: publishing, marketing, PR and distribution | The app is at torongini.com with its About page, licence and contact; the film and the launch kit are out; singers Rinat does not know are using it |
| 4 | Native mobile app: a fresh build, Android first | The app on Rinat's phone does everything the web app does |

## Phase 0: the port (done 2026-10-10)

The prototype's core, rhythm tables, tanpura, audio engine and interface ported to
TypeScript, proven against the prototype by its own test suites (one-for-one) and by
comparison tests (call for call); one layout change Rinat kept (the Sound settings fold away
behind a bar that says what is on). Live at https://torongini.com (rinatmalik.github.io/Torongini/ until 2026-12-25),
deployed from `main` on every push. `reference/` stays, unpublished: the comparison tests
use the prototype's own code as their oracle. The parity checklist is in git history
(`docs/PARITY.md`, removed 2026-10-11).

## Phase 1: features and functionality

Closed by Rinat on 2026-10-11 ("That's it for features"). Built in the web app and kept as
light as the rest: no runtime library unless it clearly earns its place, and everything
stays on the device. The screen stays tidy and responsive
(no sideways scrolling on a phone), but its look and layout wait for Phase 2. Features come
in only when Rinat asks for them.

### Built, waiting for Rinat to use them

| # | Feature | Built | Rinat's check (done when) |
|---|---|---|---|
| 1 | **Song library:** a Songs view with search (Bengali or Latin, across beats), sort, filters, tags and favourites; new song, import and backup | 2026-10-10 | Finding any of many songs takes a few keystrokes; tags and stars survive a reload, an export and an import |
| 2 | **Pitch feedback:** a live sharp-or-flat reading on every note, a trace, and a score for each note and line, from the microphone | 2026-10-10 | Rinat has sung a line and finds the reading believable |
| 3 | **Rewaz and progress:** routines of exercises and songs run hands-free (rounds, tempo, guide per item); every practice logged; Progress shows the run of days and history | 2026-10-10 | Rinat has done a full rewaz with it; the log survives a reload and downloads |
| 4 | **Each song's own sound:** a song keeps its Melody and Rhythm settings from its first change | 2026-10-11 | Rinat has set up a few songs' sounds and found them kept |
| 5 | **Ten more taals:** Tagore's six (Jhampak, Shashthi, Rupakra, Nabatal, Ekadashi, Nabapanchatal), Khemta, Deepchandi, Dhamar, Jhumra | 2026-10-11 | The new thekas sound right to Rinat |
| 6 | **Rinat's ten picks:** beat boxes for writing notation; a Voice tab (range finder, hold-a-note trainer); takes played back against the guide; MIDI keyboards of any brand (typing, the guide on the keyboard, the keys to press); sections with their own tempo; notes per song; print or save as PDF; day and night | 2026-10-11 | Rinat has written a song in the boxes, found a Sa, held a note, recorded and played back a take, connected the CT-X3000 (typing and the guide), jumped between sections, printed a sheet |
| 7 | **Beat boxes, round two:** lines dragged to reorder (and moved with ↑ ↓), copying lines, adding a note to a beat | 2026-10-11 | Rinat finds writing a song in the boxes convenient (Rinat, 2026-10-11: "all works") |
| 8 | **Beat boxes, round three:** ▶ Play on each line; Copy to the end, and several lines selected and copied at once; × at the top of a line; Enter for a second row of words instead of "+ words"; smaller notes in the editor | 2026-10-11 | Rinat finds writing a song in the boxes convenient |
| 9 | **Words and three more taals:** a line of words pasted under the notes is split into syllables, one to each note; Teora, Kawali and Garba (for Garba and Dandiya) | 2026-10-11 | Rinat's pasted lyrics land mostly right; the three thekas sound right |
| 10 | **Taal pherta:** a section's heading names a taal of its own (or it is picked beside the heading in the beat boxes); the section plays, is checked, laid out and shown in it, starting on its sam | 2026-10-11 | A song of Rinat's in taal pherta plays as Rinat sings it |
| 11 | **Beat boxes, round four, and a gentle ending:** Copy keeps lines and Paste puts them after the line selected (in any song); the lines selected are dragged together; smaller boxes and preview, so an 8-beat line fits one row; the last note and the tail fade over a quarter second | 2026-10-11 | Rinat finds copying and moving lines easy, and the ending natural |

### Next, as Rinat chooses

Anything from Feature ideas below.

## Phase 2: design

Closed by Rinat on 2026-11-16 ("I guess we can close the current phase (design, was it?) and
start a new phase"). A design comment still gets its round (`PH2-nn`) whenever Rinat has one.

One intuitive design across every feature, worked out in the web app once all the pieces
exist, so it is designed once: navigation between songs, practice, rewaz, voice and progress
(the deck and the Practice settings sit above every view); layout on a phone and a laptop; the
look in both themes; wording, and whether the interface should also be in Bengali. Includes
a short privacy note (nothing leaves the device) and an accessibility check (keyboard,
contrast, screen reader).

**Done when:** Rinat signs off the design.

Begun 2026-10-11 with Rinat's comments on the screen as it is ("mostly design amends").

| # | Change | Made | Rinat's check (done when) |
|---|---|---|---|
| 1 | **Beat boxes, round five:** ▶ in front of each line, just under its number (icons only); no Copy on each line and no Done (select, Copy, then Paste as often as wanted); a heading's × at its top right; no preview beside the beat boxes, so they take the full width (a 16-beat line on one row from a 900 px window); a note followed by silence fades out gently | 2026-10-11 | Rinat finds the editor easier to manage |
| 2 | **Playing and the beat boxes, round six:** Pause, with a separate Stop; nothing that plays changes the Lines to practise; "Check my pitch" listens only while playing; each line's number and buttons (play this line, play from here, ×) the row's full height; the first beat of each vibhag coloured (sam, tali, khali) instead of X and 0; a tap anywhere on a row selects it, and rows light up under the pointer | 2026-10-12 | Rinat finds pausing, playing from a line and the new rows easy |
| 3 | **A song's sound and the Music library:** the harmonium, drone and rhythm move into Edit notation (Sound of this song, folded with a summary); the bar under the deck becomes Practice settings (the guide, now the same for every song, the count-in, the tempo trainer, the keyboard) with a link to the song's sound; Songs becomes the Music library, second after Practice; its rows light up under the pointer and end in two full-height buttons, Practise this song and Edit this song; My songs and Exercises have bigger headings and fold away | 2026-10-13 | Rinat finds setting up a song's sound, and finding and opening songs, easy |
| 4 | **Your own exercises, Practice settings in Practice, Rewaz as folding rows:** "List under: My songs / Exercises" in Edit notation, "+ New exercise" in the Exercises heading, copies of built-in exercises stay exercises; the Practice settings at the top of the Practice view; library headings fold wherever their row is tapped; a Songs chip; "Recently added or changed"; every rewaz routine a folding row with a full-height Start button, its items rows like the beat boxes' with full-height move and remove buttons | 2026-10-13 | Rinat adds an exercise of their own and builds a routine with it easily |
| 5 | **The exercises redone, warnings dismissed, sections dragged, routines filled at once:** Rinat's 12 exercises, unnumbered (long notes held two cycles, the alankars up to the upper octave and back, komal and tivra as one, three new alankars); Dismiss on each checker warning, kept while its line's notes stay the same; Exercises first in the Music library, each section dragged by a handle; "+ Add songs and exercises" ticks several at once, in the order they will play | 2026-10-14 | Rinat practises the new exercises and builds a routine in one go |
| 6 | **The Practice view redone:** the song line by line in one window (about seven lines, the line being sung third and large, sliding on a line as each plays), in place of the Now singing panel, the coming-up notes, the pitch box and the sheet: the words big with the notes small above, a pitch strip under every line (a bar for each note; the voice drawn over it while the pitch check listens), the beat sounding lit with a playhead, each line's score beside its number; the taal as a figure beside the line being sung (a shape per vibhag, a corner per beat: Keherwa two squares, Dadra two triangles) in place of the strip of bols; a settings button over the lines (lines shown, size, keys to press, octave); Print or save as PDF moves from Practice to each row of the Music library | 2026-10-15 | Rinat sings with it on a phone and a laptop and finds it easier to follow than the old panel and sheet |
| 7 | **The lines, round two:** each line's number box wider, the button itself (tapped anywhere), tinted red to green by the line's score; the taal figure as wide as the box, each beat drawing its edge on so a shape closes as its last beat ends, the beat's corner popping and sam pulsing; the run's average under the lines as it goes; the line over the lines gone (the box says Now, Round 2, Your turn, In 3, Paused, Done); lines shown (5, 7, 9, 12), which line is the one being sung, and the size of the words in the Practice settings; the keys to press taller | 2026-10-15 | Rinat finds the figure and the line colours useful while singing |
| 8 | **Scoring and the figure, round three:** the last 10 % of each note left out of its score; the taal figure's shapes one under another, as big as the box allows (at least 40 px each); the keys to press in a full-width section of their own, more keys on a wider screen, taller | 2026-10-15 | Rinat finds the scores fair and the keys easy to follow |
| 9 | **A cleaner Edit notation, and more:** the song's details, sound and file buttons in a folding Settings bar, the note buttons behind "+ Add notes"; how notes are written and the colours in one small menu in the header; delete from each of the user's Music library rows (asked in the row); a break between rewaz items, set per routine | 2026-10-15 | Rinat finds Edit notation tidier and the header cleaner |
| 10 | **Entering notes:** an Enter notes section with Write in and a note pad (Sa Re Ga Ma; Pa Dha Ni; komal and tivra; Hold, Silence, New line, Heading) between full-height buttons that move it an octave down or up; Undo, octave, Join and Split in a row under it; the song's sound a section of its own again ("+ Add notes" undone: it had meant the notes about a song) | 2026-10-15 | Rinat enters a song from the pad comfortably on a phone and a laptop |
| 11 | **One undo:** Undo and Ctrl+Z take back the song's text step by step whatever changed it (beat boxes, pad, free text, Join, Split, octave, heading), in either view; another song opened starts afresh | 2026-10-15 | Rinat finds Undo does what is expected |
| 12 | **The pad's octaves:** the note pad goes two octaves either side (lowest অতিমন্দ্র to highest অতিতার), as far as the notation reads; two dots for a note two octaves away | 2026-10-15 | Rinat enters the lowest and highest notes of a song from the pad |
| 13 | **The pad in colour, its tools beside it:** a faint colour for each octave (komal and tivra stronger); Undo, Lower/Higher and Join/Split in sections beside the pad (under it when narrow); Bengali two octaves up shown as two dots and written `সা''` | 2026-10-15 | Rinat finds the octaves and the tools easy to tell apart |
| 14 | ~~**Two short lines to a row** in the Practice view~~ — reverted the same day (`c277a8c`): Rinat wanted it in Edit notation; Practice keeps a line to a row, which shows it best | 2026-10-16 | — |
| 15 | ~~**Two lines to a row in the beat boxes**~~ — reverted the same day (`084274c`): too crowded for Rinat; the beat boxes keep a line to a row | 2026-10-16 | — |
| 16 | **Beat box fixes:** Join, Split, Higher and Lower work on the box chosen after typing in it, then move to the next box; New line puts the keyboard in the new line; each line's boxes centred, the beats kept aligned | 2026-10-16 | Rinat joins, splits and adds lines in the beat boxes without hunting for the result |
| 17 | **The tools kept in view:** Undo, Lower, Higher, Join and Split in a bar at the foot of the screen while the boxes or text are on it and the tools beside the pad are not | 2026-10-16 | Rinat edits a long song without scrolling up to the tools |
| 18 | **The note pad in the dock:** the pad's keys (notes, komal and tivra, Hold, Silence, New line) and octave buttons join the tools at the foot of the screen | 2026-10-16 | Rinat enters a long song's notes from the dock, on a laptop and a phone |
| 19 | **The next line readable ahead:** in Practice, the line after the one being sung has its words and notes as big; its pitch strip, and the rest, stay small | 2026-10-19 | Rinat reads the coming line while singing |
| 20 | **The pitch gauge:** in place of the text under the lines, a vertical gauge at the end of the line being sung: the note sung, a scale green, amber and red either side of the note expected, a marker sliding up when sharp and down when flat, the cents | 2026-10-19 | Rinat sings with the pitch check on and finds the gauge easier to read than the text |
| 21 | **Looking back at a run:** a tap or click opens any line to full size (big words, the tall strip, the voice thick) with each beat's cents under it; sung lines no longer stay faded; the footer's "Listening" text gone, the average first, the delay with the device's part; the gauge answers sooner | 2026-10-19 | Rinat finds where a song went wrong after singing it |
| 22 | **The device's delay, measured:** "Measure the delay" plays clicks and times them through the microphone; the delay under the lines splits into the device's and the voice's; once measured the voice is drawn when it was sung, keeping up with the playhead | 2026-10-19 | Rinat measures with the Scarlett and sees how much of the delay is the device's |
| 23 | **Judged when it was sung; one grid per song:** nothing fitted to the singing; the voice drawn, its colours, the gauge and the scores all at the time it was sung (the device's delay only); a note scored on all its readings, silence 0, unsung notes 0; each beat's lateness under it; how far behind the guide said, not taken off; every line of a song the same pitch strip, lowest note to highest | 2026-10-19 | Rinat sees true scores and works on their lateness |
| 24 | **Fair scoring, explained, and the data:** silence (consonants, breaths) and slides into a note left out, notes under half sung left out again; detector glitches read as no voice; the voice drawn in one octave (no flips); "How your singing is scored" at the foot of Practice; "Download the pitch data" after a run | 2026-10-20 | Rinat finds the scores fair, and sends Claude a run's data |
| 25 | **Session reports and song lengths:** each session in Progress (and a run just sung) has **Report**, a page on how it went (the score and a sentence, what went well and what to work on, timing, pitch, note by note, each line drawn, the song over time), and **For AI**, a JSON file with a brief for any AI and every note and reading; each session's detail kept from now on; how long each song plays at its tempo in Practice, Edit notation and the Music library | 2026-10-20 | Rinat reads a report after singing, gives an AI the file, and plans practice by the songs' lengths |
| 26 | **Progress redone:** four sections that fold and move as the Music library's (This week, Pitch over time, Songs and exercises, History); the week against the one before, in time and pitch; a line of each day's pitch score over 30 days; songs and exercises as library rows that open to practise, each with its scores' trend and the line that most needs work; each day's sessions as rows with Report and For AI at their end | 2026-10-20 | Rinat finds Progress as easy to read and arrange as the library, on a phone too |
| 27 | **Pitch song by song and note by note; starting afresh:** Progress's Pitch section for all songs and exercises or one (chosen there, or by a song's scores), over the last 30 or 90 days, the last year or all time: each day's average score by date, from the first day with a score to the last; and each note of the scale from the highest down, by octave, its average score as a bar and whether it is usually sharp or flat, with the best notes and those needing work in a sentence (the log keeps each session's notes). At the foot: **Download all practice data** (every session with its detail, one file with a brief for AI) and **Start afresh** (asked in place) | 2026-10-20 | Rinat sees which songs and notes improve, and can start the history again |
| 28 | **The notes on the keys, a report per song, titles of their own:** Note by note drawn on a harmonium's keys (Sa as C: komal and tivra are the black keys), each coloured by its score with ▲ ▼ for sharp or flat, a key tapped saying its numbers (in the session report too); Report and For AI on each song's row in Progress (all its practice on one page, and in one file); no two songs share a title (new, copied, imported, typed, and those already sharing one); Start afresh says "(delete all practice data)" and its Delete it all waits 20 seconds | 2026-10-20 | Rinat reads a song's progress in one page, and finds the keys clearer than bars |
| 29 | **One session deleted:** a bin at the end of each History session, asked in its row, deletes that session's log entry and detail (one interrupted by a call); the days opened in History stay open when Progress is drawn again | 2026-10-20 | Rinat removes an interrupted session without touching the rest |
| 30 | **No jumps in the voice line; a day in one file for AI:** short stretches where the detector caught an overtone of the voice (or the guide) read as no voice, and the octave sung in kept from run to run, so the voice line no longer leaps to the edge of the strip; For AI at the top of each day of several sessions in History saves them all in one file; the AI files keep their long tables last, the readings shorter, and their brief says what to skip | 2026-10-21 | Rinat sings without the line jumping, and gives a day's file to an AI in one go |
| 31 | **A day's three buttons; files named by when:** each day in History has Report (a page on the day), For AI (the day's file) and the bin (asked in the row); its date folds it; every file saved is `YYYY.MM.DD_HH.mm.SS - Title - Data.json` (or `Report.html`, `Recording.wav` for a take), a day's with its date alone, titles up to 60 letters | 2026-10-21 | Rinat saves a day's report and data, and finds a session's files together in a folder |
| 32 | **Sa's octave named as a keyboard names it:** the octave picker says "C♯3 · low", "C♯4 · middle", "C♯5 · high" with the key chosen (a tooltip says where C3 is on a 61- or 88-key keyboard); Sa is named so in the range finder, the printed sheet, a session's detail and file for AI, and the library | 2026-10-21 | Rinat matches the app's Sa to the Casio's keys |
| 33 | **The voice line's last jumps:** the detector no longer takes a loud low voice's 2nd or 3rd harmonic for the voice (a clearly higher key maximum at a multiple of the period chosen is the period); each song starts drawing the voice in the octave nearest the Sa it sang on last time, so songs with Sa in different octaves start right; a round hardly sung is left out of the rounds compared, and a pitch check that heard no singing says so | 2026-10-21 | Rinat sings without the line jumping, from the first second of each song |
| 34 | **The top section in four panels of one size** (Rinat's sketch): the song and playing it (picker, + New, Import, Play, Stop, Restart, Check my pitch, Record me, the lines to practise, the octave rule); the guide and melody (the guide's volume as a tall slider with mute, Sa, count-in, reeds, drone, the guide when looping, speed up each round); the rhythm (its volume with mute, the tempo as a tall slider, a taal to play the song in until another opens, the instrument, side instruments, speed, fills, "Use my usual sound"); the keyboard and device (the keys, the keyboard, Measure the delay, Back up or export: everything, songs, practice). Two to a row on a tablet; on a phone the song's panel, and Guide, Rhythm and Keyboard one at a time. Sound of this song leaves Edit notation; Practice settings keep the lines' settings; a backup of everything restores through Import, adding what is missing | 2026-10-22 | Rinat finds everything for playing and practising at the top, plays songs in other taals, and backs up and restores everything |
| 35 | **The top section in three panels:** the tempo's slider like the guide's and the rhythm's (its number at the foot, no − +); the Lines to practise from one line to another on one line, played once to the last or looped (Loop beside Octave must match), Show virtual keyboard under them, and a MIDI keyboard's settings there once one is found; "When looping, play the guide"; Measure the delay and Connect a keyboard in Practice settings; Back up or export in the Music library; the font size of the notes and words (Practice and Edit notation) in the header's menu; Enter notes about 70 % as tall, its buttons as wide | 2026-10-23 | Rinat finds the top tidier and the editor's note pad shorter |
| 36 | **Tidier still:** Import only in the Music library (the header's icon read as a download); the practice settings one line under the Practice title, no fold (lines shown, line being sung, Measure the delay); the keyboard's line at the foot of the song panel ("No keyboard connected. Connect"), and once one is found a Keyboard strip across the top section with where the guide plays and in what sound | 2026-10-23 | Rinat finds the Practice view and the keyboard's settings where expected |
| 37 | **Every take in one place:** My takes on the Voice page lists every song's takes, song by song (how many, how long, how much room; Open the song; a take plays alone, or With the guide on the Practice view; a deleted song's takes kept); the Practice title's hint ("Tap a section … Space bar plays and pauses") gone | 2026-10-23 | Rinat finds a take without remembering which song it was |
| 38 | **Small fixes:** the practice settings line (lines shown, line being sung, Measure the delay) at the foot of the Practice view's lines, inside their frame; "No physical keyboard connected: plug it in with a USB cable."; the beat boxes measured again when the font size changes (an 8-beat line broke in two at a bigger size); the Voice page's microphone note gone | 2026-10-23 | Rinat finds the settings under the lines and an 8-beat line on one row at every font size |
| 39 | **Breaks and a table of takes:** a break between rounds when looping (the Guide panel) and in a rewaz (per routine), then the count-in again; My takes on the Voice page as a table, grouped by song or date, groups folding, takes ticked one by one, a song or a day at a time, and deleted together after asking; one take deleted at once with Undo; the routine picker's head (find, Add, Cancel) kept at the top, its lists no longer scrolling on their own | 2026-10-23 | Rinat sets a break and sings through it; deletes a day's takes together; adds songs to a routine with the wheel scrolling the page |
| 40 | **Rewaz breaks counted, the lines as in a rewaz, a song list that folds:** the break between rounds only in a rewaz routine (gone from the Guide panel), counted down in the rewaz bar as the break between items is; the Lines to practise one picker saying "The whole song", with "to" once a line is picked, the first line to the last the whole song again (a rewaz item's too); the song picker a list under the title that folds by My songs and Exercises (kept folded), with a find box, the arrow keys and Escape | 2026-10-26 | Rinat finds a song quickly with the exercises folded, sees each round's break counting down, and picks lines as in a rewaz |
| 41 | **A day's sessions read whole:** the sessions' and the takes' stores opened once, every caller waiting for that opening (a day's report or file for AI made first after the page opened had the detail of its first session only); a run whose detail the browser will not store says so under the lines |
| 42 | **The octave the guide is heard in, short takes, bigger knobs:** "Octave must match" counts the octave below the notes too when the guide is a harmonium of 2 or 3 reeds, whose bass reed sounds it (a singer matching that reed was told to sing an octave higher); a take kept only from 15 % of one pass of the lines it played; the sliders' knobs 30 px; a day's file without a session's detail giving a built-in exercise the Sa it plays in | 2026-10-28 | Rinat ticks Octave must match and is judged where the guide is heard; no takes of a few seconds; the sliders easy to grab |
| 43 | **A grid for each line, Sa on its key, a break for each item, fader caps:** the Practice view's pitch strip for each line from its lowest note to its highest, a semitone beyond and half an octave at least (one strip for the whole song blurred the voice's ups and downs); Note by note drawn with Sa on the key the songs were played in (on C♯, a black key), the black keys named on a phone too; the break between rounds set on each rewaz item; the sliders' knobs fader caps, as on a mixing desk | 2026-10-28 | Rinat sees the voice's ups and downs on each line, the keys as on the Casio, a break per item, faders like Reaper's |
| 44 | **Rewaz items dragged and ticked, the Music library a table:** the rewaz drawn again once the songs are read (on a refresh it said every song of yours in a routine had been deleted, until folded and opened); its items dragged by their number to a new place (or moved with the arrow keys), the up and down buttons gone; a tick box on each, the ticked ones dragged or removed together; the add list writing each song's tags and taal lightly after its title, and finding by them; each item's fields in columns of fixed widths where the row is wide enough (the song the same width in every row), on a phone one under another with Rounds, Break and Tempo side by side; the Music library with a tick box on every row and section heading, a tap on a row ticking it (Shift for a run), only Practise opening a song, and a bar to add the ticked ones to a rewaz routine, star, export or delete them together | 2026-10-30 | Rinat refreshes and sees the routines whole; reorders a routine by dragging; finds songs to add by their tags; works on many songs at once in the library |
| 45 | **The time left, a song's progress where it is practised, the library first:** while a song plays, the time it has left beside its title, to the second, its rounds and breaks still to come counted ("in this round" for a loop with no end); the whole rewaz's time left in its bar, through an item's rounds and the breaks between items; under My takes, My progress for the open song (tiles, where it stands, going well and to work on, its score each session, its latest five sessions with Report and For AI, and its own Report, For AI and a way to Progress); the Music library's tab first, then Practice; the notes on the Practice sheet in full ink, black by day and white by night, not grey | 2026-10-31 | Rinat sees how long is left of a song and of a rewaz without working it out; sees how a song is going without leaving it; reads the notes easily |
| 46 | **Full screen while practising:** a Full screen button by the song's title and in the rewaz bar (F on Practice; Esc or the button leaves), there whether or not it plays; the page shows only the lines, as many and with the line being sung in the same place as Practice shows them, with each line's score and the run's average as it goes; a bar above with the title, the line and round, and the time left (the rewaz's bar over it in a rewaz); the deck's Restart, Play, Stop and Check my pitch in a strip of the deck at the foot; the line being sung's pitch strip as tall as the screen leaves room for, its notes named up its side, the gauge bigger, the other lines compact; the browser's own full screen too where it has one (not an iPhone); the screen kept on while it is open; kept through a whole rewaz, the break before each item shown large (what is next, its lines, rounds and tempo, the seconds to go, Start now) | 2026-10-31 | Rinat sings from a distance with only the song, its pitch and the controls on the screen, and a rewaz runs hands-free from start to end |
| 47 | **Full screen as five panels** (Rinat's layout): the rewaz bar and the title's bar together in a panel at the top; the lines in the middle, with a score panel to their left and the pitch gauge to their right, each as tall as the lines; the deck's controls in a panel at the foot, Record me with them; the panels as cards with room between them. The score panel: the run's average in a ring that fills and counts up to it, tinted by it; the latest line's score springing up with a word (Superb!, Lovely!, Good, Nearly there, Keep going) and, for a line in tune, a burst of sparks; how many lines in a row were in tune; each line's score, the latest first, its bar growing, the best starred; asking for Check my pitch while it is off. The gauge's panel names the note expected beside its middle, sharp above and flat below. On a phone or tablet held upright: the lines, the score in a strip under them, then the controls, the gauge at the end of the line | 2026-11-01 | Rinat sees the score build up and the voice's pitch large while singing, and enjoys it |
| 48 | **Full screen's room and glow:** more room between the panels, a wider pitch gauge, the score panel's content centred; behind the panels, seen only in the room between them, a glow that flashes with each beat, strongest on sam, then a tali, a khali and the beats between, in the colour of the note sounding (Sa gold, round the colour wheel), faint while nothing plays | 2026-11-01 | Rinat feels the beat and sees the notes' colours at the edge of sight while singing |
| 49 | **Full screen on a big screen:** drawn as a laptop's and scaled up to fill a big screen or TV, so the score, gauge, bars and room between keep their shares and the notes grow with it | 2026-11-01 | Rinat sees the whole layout, not a sea of lines, on a 4K TV |
| 50 | **Full screen's glow and score list:** the glow lingers a little longer on each beat, no brighter; the score panel's list of lines scrolls back through every line of the run | 2026-11-01 | Rinat feels the beat in the glow without it distracting, and looks back at any line's score |
| 51 | **Loudness by note, in place of the pitch gauge:** at the end of the line being sung (in full screen, in the gauge's panel), a row for each note of the line, high to low, its bar as long as the voice was loud on it against the line's own level, filling as it is sung, the note sounding in brass; the line's rise for each octave up in words ("Even", "Louder going up", "Softer going up") and as a number, and the line or round before's; the voice line thicker when louder, thinner when softer; a red end and a warning when the microphone overloads; nothing to set up, each line measured against itself | 2026-11-04 | Rinat sees whether the high notes come out louder than the low ones while singing, and learns to keep them even |
| 52 | **The overload warning, only when it matters and with the right knob:** told only while the voice sings and is cut off again and again (three blocks within 2 s, not a knock or a single cut); it names the Gain knob on the audio interface or microphone, not the computer's input level, and says when the computer's level was turned down after the cut | 2026-11-04 | Rinat turns the right knob down and the warning goes; it no longer nags for a knock or a single loud moment |
| 53 | **The loudness gauge, in place of loudness by note** (Rinat's pick of eight designs): an upright scale at the end of the line being sung (in full screen, in its panel), its middle the level the voice has been singing at, green within 3 dB, light red or blue to 6, red or blue beyond; a steadied needle and the zone in words; a red line where the microphone cuts the voice off | 2026-11-04 | Rinat sees at a glance, while singing, whether a note comes out louder or softer than the rest, and how near the microphone's limit the voice goes |
| 54 | **The screen kept on, round 1 of 1, Sa while playing, the microphone named:** the screen (and so the computer) kept awake while anything plays, through a rewaz and its breaks and in full screen, asked for again every 5 s if the browser lets go; "round 1 of 1" for an item of one round; Sa greyed while a song plays or is paused; under the lines, which microphone is heard, and another picked | 2026-11-05 | Rinat's screen stays on through a rewaz without touching anything; a one-round item says so; Rinat sees which microphone the app hears |
| 55 | **The loudness gauge against −18 dB of full scale, its panel tinted, loudness in the files for AI:** the gauge's middle fixed at a usual level to record a voice at, not the level of the last 10 s; outside the green the gauge's column (in full screen its panel) red when too loud and blue when too soft, the more the further; each reading's level and loudest sample kept with the session and in the files for AI, with a loudness summary | 2026-11-05 | Rinat sees from the gauge whether the gain and the distance from the microphone are right, sees too loud or too soft from the corner of the eye, and has the loudness in the files for AI |
| 56 | **The loudness gauge on the loudest moments, its top the mic limit, a border round its scale, the voice line one width:** the needle on the voice's loudest moments, as the ring round the Gain knob is, rising quickly and falling slowly, green from −15 to −9 dB of full scale; the mic limit fixed at the scale's top; a thin border round the scale; the voice line no longer thicker when louder; the files for AI's loudness shares against the gauge as it is | 2026-11-05 | The gauge and the Scarlett's ring agree, the mic limit stays put, the scale stands out from a tinted panel, and there is one thing less to read while singing |
| 57 | **Which settings are the song's, and saying so:** a Sa on each rewaz routine, laid over its items and never saved to a song; the rhythm's and the drone's levels and the rhythm's mute the same for every song; small tags in the top section ("this song", "all songs", "for now"); routines dragged into order; the time left shown with its total | 2026-11-09 | A rewaz sung in another key stays in it, a fader moved once stays moved, what each control changes can be read off it, and the time left says what it is counting down from |
| 58 | **The top of the page for now:** the Sa, tempo, taal and sound changed there are saved nowhere, each song keeping its own until a refresh or Revert to this song's settings; every setting of how a song plays in Edit notation's Settings; one list of Sa from C2 to B5; the virtual keyboard folding; no tags; the speed-up setting gone | 2026-11-10 | Trying something on a song cannot change the song, what a song is set to has one place, and the top panel has less on it |
| 59 | **What every song shares:** the reeds, drone, instrument, side instruments and fills saved on the device and the same for every song, a song keeping only its rhythm speed; White and Black back in the Sa list; Reeds beside the Sa, Octave must match beside Loop | 2026-11-10 | Set the day's sound once and every song has it; Edit notation holds only what really differs between songs |
| 60 | **The top's Sa, tempo, taal and rhythm speed for every song until a refresh:** each list's first choice the song's own, Default under the tempo, no Revert; no Sa on a rewaz routine; the Sa changed in the break between rewaz items; how long each rewaz item takes; Edit for the songs ticked in the Music library; the Sa, taal and tempo in full screen's bar | 2026-11-13 | A key or tempo picked once holds for a whole sitting of songs and rewaz and goes with a refresh; the length of each rewaz item can be read; several songs change at once; full screen says what is playing |
| 61 | **Expand all:** every line of the Practice view opened to full size with its pitch strip at once, and collapsed again, kept for every song until collapsed | 2026-11-13 | A whole song can be read, or looked back at after a run, at full size without opening each line |
| 63 | **Start rewaz in full screen,** beside Start rewaz on every routine; **a tap on a line opens every line,** and another closes them, on the page and in full screen (with FIX-04, a rewaz's time without its pauses) | 2026-12-25 | How a line was sung can be read while the next one is sung |

## Phase 3: going public ◀ now

Opened by Rinat on 2026-11-16 ("let's think about marketing and distribution when I publish the
app … a new phase of publishing, marketing, PR, distribution"). The app is built and designed;
this phase puts it in front of the singers it is for. It adds no feature to the app. Its work
items are `PUB-nn`; each task below is sized for one session of Claude (Fable or Opus), and
says what it needs from Rinat first.

**Done when:** the app is at torongini.com with its About page, a licence and a contact; the
film and the launch kit are out; and singers Rinat does not know are using it (Rinat's call).

### Who it is for, and where they are (Claude's first reading, for Rinat to correct)

- **The singer** learns Bengali songs (Rabindrasangeet, Nazrulgeeti, adhunik, folk) from
  swaralipi and practises alone, mostly on a phone: in Bangladesh, in West Bengal and abroad
  (the UK first, where Rinat is). Not technical. What wins them: it plays *their own*
  swaralipi, and it opens from a link with nothing to install and no account.
- **The teacher** is the multiplier: one teacher brings a class. Music schools, private
  tutors, cultural associations' Saturday classes. What a teacher needs: every student can
  open it at once, and a song goes to the class as a file.
- **Where they are:** WhatsApp groups of schools and families (the link and a short film
  travel there); Facebook groups for Rabindrasangeet, Nazrulgeeti, swaralipi and harmonium
  learners (ask each group's admin before posting); YouTube lesson channels (a film, comments,
  a teacher showing it); the schools themselves (Chhayanaut and BAFA in Dhaka, Dakshinee and
  Gitabitan in Kolkata, Rabindra Bharati, Visva-Bharati's Sangit Bhavana, the Bengali
  associations in British towns); and the press they read (Prothom Alo, The Daily Star,
  Anandabazar Patrika; in Britain the Bengali weeklies and channels, and the BBC Asian
  Network). Every name here is a place to try, not a contact: Rinat knows which are real.
- **What to say, in one line:** type your swaralipi once, then sing with a harmonium, a tabla
  and a tanpura that follow it. Then, in this order: nineteen taals, Tagore's own six among
  them; it listens and shows where the voice was sharp or flat; a daily rewaz that runs
  itself; nothing to install, no account. Say only what the app does today. (That songs stay on
  the device is not a selling point: Rinat, 2026-12-25.)
- **The link is the distribution.** There is no shop to be listed in until the native app
  (Phase 4): every share of the address is the whole product. So the picture and the two
  lines a link shows when it is pasted into WhatsApp or Facebook are the most seen piece of
  marketing, and the app must explain itself in its first ten seconds, as it is built to.
- **A day to launch on** gives the press a reason. In 2027: 21 February (Ekushey, the mother
  language day), mid-April (Pohela Boishakh), early May (25 Boishakh, Tagore's birthday),
  late May (11 Jyoishtho, Nazrul's). Claude's suggestion: teachers first, quietly, in January;
  everyone on 21 February; a second push at Pohela Boishakh.
- **No money to start with:** no advertising. How it goes is read from the count of visits
  (PUB-12: https://torongini.goatcounter.com), replies, the contact address and the film's views.

### The film (PUB-01 built 2026-11-16; second cut, PUB-02, 2026-11-17)

Rinat's model was Anthropic's film for Claude Design
(https://www.anthropic.com/news/claude-design-anthropic-labs, 82 seconds). **The style is a
product launch film in motion design:** the interface itself is the subject and nobody
speaks or appears. A virtual camera goes from the whole window down to a single button and
back (macro close-ups); a cursor and text typing itself carry the story; between shots a
word or a phrase stands alone; every cut lands on the music; the set is the brand's own
paper colour; it ends on the logo. Studios call it UI motion design or a kinetic product
demo. Anthropic's is drawn: the interface is redrawn as artwork and animated. Ours films
the real app, which is the same look for a tenth of the work and cannot show anything the
app does not do.

- **Where it is:** `dev/film/`. `score.ts` is the song and the clock; `sound.ts` renders the
  soundtrack with the app's own engine (nothing recorded); `film.ts` is the stage (the app in
  frames on paper, the camera, the typing, the cursor, the words, the singer); `capture.mjs`
  steps a headless browser a frame at a time and has ffmpeg put the file together. `npm run film` writes `dev/film/out/torongini-film.mp4` (not in git; 1920 ×
  1080); `npm run film -- --stills 12.5,31` writes pictures of those seconds, for looking at a
  change; `--fps`, `--scale`, `--from`, `--to`, `--sound-only` as its first lines say.
  `/dev/film/sound.html` on the dev server plays the music by itself.
- **How the picture and the sound stay together:** the app times its highlight from its
  audio clock alone, and the stage makes that clock the film's. Play is pressed 0.12 s
  before the sam, as the app sounds its first beat 0.12 s after a press. Each render prints
  when the first beat was lit and when it sounds.
- **The second cut** (2026-11-17), after Rinat on the first: "the main format of the video is
  ok but it is very boring. The example I shared is fast and punchy. This one created is slow
  and boring and doesn't highlight some of the coolest features of the app. Use a more
  interesting instrument set, better music and redo". Now 42.6 s in matras of Keherwa at 128,
  played at double speed (a cycle is 3.75 s), a new song in Bhupali, eight lines, and a shot
  of one to four matras with the cuts on the beat:

  | Matras | Picture | Sound | Words |
  |---|---|---|---|
  | 0–8 | Close on the notation box: the first line typed, a note to a matra | Tanpura; each note on the harmonium as it lands; dholak and shaker creep in | Type your swaralipi. |
  | 8–16 | The words typed, seven lines pasted, a snap out to the Edit view; cut to Practice, the cursor to Play | A tabla run builds to the sam | Words and all. Press play. |
  | 16–24 | Play on the sam, a flash; line 1, then in on the deck | Harmonium on three reeds, tabla with manjira, a bass line | Harmonium. Tabla. Tanpura. Tabla |
  | 24–32 | Dholak chosen on the sam; line 2 | Dholak, ghungroo, tambourine | Dholak. Manjira, ghungroo, kartal, and more. |
  | 32–40 | Drums chosen on the sam; the taal's figure drawing itself; line 3 | Drums, claps, congas, shaker | Drums. Claps, congas, a shaker. Any mix. |
  | 40–48 | Eight taals, a matra each, their figures drawn as they go | The drums go on | Nineteen taals, Tagore's own among them. |
  | 48–56 | Check my pitch: a voice drawn over line 5, note by note | The drums drop out: one reed, shaker and ghungroo | Sing, and see every note. |
  | 56–64 | Full screen: the score ring, then the loudness gauge | Tabla back, three reeds | Every line scored as you sing. |
  | 64–72 | Night falls on the sam; out to six views at once | Drums and tabla together, the taan | Your songs. Your rewaz. Your progress. |
  | 72–80 | The laptop and a phone, the same line lit on both | A harmonium drone joins | On a phone or a laptop. Nothing to install. Nothing leaves your device. |
  | 80–88 | The name, the tagline, torongini.com | The last sam; the drone dies away | |

- **What Rinat should know before showing it:** nobody who made it has heard it. The song was
  written for the film: its tune is Claude's, in Bhupali; its words are the app's name and
  tagline and Claude's "প্রাণ খুলে গান গাও / সুরে সুরে তালে তালে", for Rinat to correct or
  replace. The bass line, the tabla under the drums, the harmonium drone and the hits on the
  changes are the film's arrangement, made with the app's own instruments; the app alone plays
  one rhythm at a time and no bass. The voice the app scores is made up by the stage (a tone
  with a singer's slides and vibrato, sung as written) and is not in the soundtrack; it scores
  90 to 100. The Progress view on the wall shows a made-up three weeks of practice. The last
  card says torongini.com, where the app has been since 2026-12-25 (PUB-05).
- **The brief, for whoever changes it** (this is the prompt: give a session this section and
  what Rinat wants changed). Film only the real app, never a drawing of it. **Fast and punchy**
  (Rinat): one idea to a shot, a shot one to four matras; cut on the beat; moves snap fast and
  settle; the music changes when the picture does (a new instrument on the deck is heard on
  the same sam); show what is most striking (the instruments, the taals drawn, the pitch line,
  the score). Place every cut, word and press in matras from `score.ts`, never in seconds. A
  line of words is eight words at most, UK English, sentence case, and true of the app today;
  Bengali comes from the app or from Rinat. The stage clears and writes the app's storage, so
  it runs only in the render's throwaway profile. After a change: `npm run typecheck`, stills
  of every shot touched, read the render's "lit" against "sounds", then the whole film.

### The tasks, a session each

Roughly in order. A task marked **Rinat** cannot start until Rinat has answered.

| ID | Task | Needs from Rinat | Done when |
|---|---|---|---|
| PUB-01 | **The film, first cut** (built 2026-11-16, above) | To watch it with the sound on | Done: Rinat, 2026-11-17, "the main format of the video is ok but it is very boring" |
| PUB-02 | **The film, second cut** (built 2026-11-17, above): faster, with more instruments and the pitch check in it (a made-up voice sung into the app's own microphone path, so its real detector draws its real trace) | To watch it with the sound on | Rinat says what stays and what changes |
| PUB-02b | **The film, made again:** Rinat will not use the second cut ("i won't use that film anyway it needs to be redone", 2026-12-25). Its line "Nothing leaves your device." goes, as visits are now counted. Perhaps with Rinat's own voice in place of the made-up one (a take of the film's song saved from the Voice page, fed to the stage instead) | **Rinat:** what the new one should be; a take, if Rinat's voice is to be in it | Rinat would post it |
| PUB-03 | **The tall and the square cut** (1080 × 1920 for Reels, Shorts and WhatsApp status; 1080 × 1080 for a Facebook post), 20 to 30 s: the stage takes a size, the phone-sized app is the main card, shots framed again | The film agreed (PUB-02b) | Both files render from `npm run film -- --shape tall` and `--shape square` |
| PUB-04 | **Before the launch** (below → Before the app goes public): the About and privacy page, the licence, the contact | **Rinat:** which licence; the contact address; free, paid or donations (Open question 4); who is named as the maker | The page is in the app and says all three |
| PUB-05 | **The move to torongini.com,** with the storage's new name in the same release (done 2026-12-25; below → The move, step by step) | None left | Done: the app answers at torongini.com, the old address forwards, and Rinat's data is restored there |
| PUB-06 | **What a pasted link shows, and being found** (built 2026-12-25): title and description, sharing tags, a 1200 × 630 picture (`dev/share.html` draws it), `robots.txt` and a sitemap. The words that let a search for স্বরলিপি or swaralipi find the app go with the About page (PUB-04) | The Bengali of the About page, read by Rinat | The link pasted into WhatsApp and Facebook shows the name, a line and the picture |
| PUB-07 | **The launch kit, in `docs/launch/`:** pictures of the app by day and night, on a phone and a laptop, taken by a script (the film's stage can frame them); the app described in one line, fifty words and a hundred and fifty; a press note in English, and in Bengali for Rinat to correct; the README brought into line | None to start; Rinat reads the Bengali | Rinat can answer "what is it?" by pasting, at any length |
| PUB-08 | **A page for teachers:** how a class starts (the link), how a song reaches students (a file), how a routine is set, what stays private | Rinat's own way of teaching or being taught, in a few lines | A teacher could act on it without asking Rinat anything |
| PUB-09 | **The list and the messages:** the places above turned into a list with a line on each and a message written for each kind (a WhatsApp forward, a post for a Facebook group, a note to a school, a note to a paper), and the film's YouTube title, description and chapters | **Rinat:** which places are real, and names where there are any | Every message is ready to paste; sending is Rinat's, from Rinat's own accounts |
| PUB-10 | **Launch day and the fortnight after:** the order things go out in, what to watch (replies, the contact address), and a session kept free for the first faults strangers find | A date (above → A day to launch on) | The date has passed and the first reports are answered |
| PUB-11 | **The makers' story,** for people who build things rather than sing: a singer's diaries, an app with no dependencies that keeps everything on the device, built with Claude and Codex; for Show HN, Product Hunt and the like | Whether Rinat wants that audience at all | A post drafted, and sent or dropped |
| PUB-12 | **Counting visits** (built 2026-12-25), and which main features are used, once a visit each (src/app/uses.ts); no cookie, nothing of a song or of the singing (docs/DATA.md → Counting visits) | None | Visits and features show at torongini.goatcounter.com |

Worth doing before the launch though it is a feature, so it stays in Feature ideas → Examples:
two or three whole songs beside the exercises, so that a newcomer sees words under notes at
once.

**For Rinat to decide in this phase:** the launch date; free, paid or donations; the
licence; whether anything is counted; whether the film's song stays; which accounts the app
speaks from (a YouTube channel and a Facebook page are Rinat's to open).

## Phase 4: native mobile app

A fresh app, not a web page in a wrapper: Android first (an APK), iOS if wanted. Native audio
for low latency, the microphone, playing with the screen off, and offline by nature. Songs,
routines and the log move across through files.

- The pure core (`src/core`: notation, taal, exercises, song files, pitch and practice sums)
  stays free of the DOM, so it can be reused or ported one-for-one with its tests.
- Choose the stack at the start of the phase and record why (for example Kotlin with Jetpack
  Compose, or React Native, which could reuse the TypeScript core).
- Ask before creating developer accounts (Google Play has a one-off fee; Apple's is yearly).
- Build the Android app from a folder whose path has only ASCII letters: on Windows the
  Android Gradle plugin stops with "Your project path contains non-ASCII characters" (seen as
  recently as plugin 8.2.2; `android.overridePathCheck=true` in `gradle.properties` silences
  it, at your own risk).

**Done when:** the app is on Rinat's phone and does everything the web app does.

## Feature ideas (Rinat picks)

Sizes are rough: S a few hours, M a day or two, L more.

- **Learning songs:** play a line, then leave a gap to sing it back (call and response
  without looping) (S); memory mode that hides the notes, then the lyrics, line by line (S);
  **"Practise my weakest lines"**: one button that loops the weakest line, which the app
  already works out for Progress and the song's report (S).
- **Examples:** two or three whole songs beside the exercises, so that a newcomer sees words,
  sections and taal changes at once (S, with Rinat typing them in). Tagore's songs are in the
  public domain; check that the swaralipi they are taken from is too, as a notation is its
  notator's work.
- **Voice and ear:** free singing with the drone and the pitch meter, no song needed (S);
  sing-back ear training: the app plays a phrase, the singer repeats it, it scores (M).
- **Writing the words:** type Bengali phonetically in the app (`amar` → আমার) without
  installing a keyboard (M). (Pasting a line of words split into syllables was built on
  2026-10-11.)
- **Moving and sharing:** one file that moves everything to another device (songs, practice
  log, rewaz routines, your settings) and brings it all back in (S); a teacher sets a routine
  and the student sends back scores (M). Songs go from one singer to another as files, never
  as links: a link would carry the song in its address (`docs/DECISIONS.md`, 2026-11-15).
- **Keeping your data:** a backup reminder and a storage meter (how much of the browser's room
  the songs, sessions and takes use) (S–M). Built: the Music library says when everything was
  last backed up (FIX-02, 2026-11-15); takes ticked on the Voice page, or all of them from
  Back up or export, save as one file that Import brings back (FIX-03, 2026-11-16).
- **Keyboards:** typing a song in time as it is played (the rhythm from the playing, not just
  the notes) (M).
- **Notation:** ornaments: meend, kan, andolan, murki, khatka in notation and playback (L,
  see Parked).
- **Recording:** practise with a recording of the original song: loop a section, slow it
  without changing the pitch, shift the key (L).
- **Practice habits:** suggestions of what to revise today (songs not practised for a while)
  (S), and with them an **auto rewaz**: "20 minutes from songs I haven't sung lately", a
  routine made up on the spot from the practice log (S–M); goals and daily reminders (native
  app) (S); a learning stage per song (new, learning, ready to perform) (S).
- **Keys and pedals:** ← and → for the previous and next line, L to loop, R to restart, + and −
  for the tempo (S). Bluetooth page-turners and foot pedals send arrow keys, so hands-free
  playing and moving between lines comes with it. The Media Session API would add play and
  pause from a headset and the lock screen (S).
- **Sound:** recorded instruments (sampled harmonium, tabla, tanpura) instead of synthesis
  (L, see Parked).

## Before the app goes public (Rinat, 2026-11-15)

*Phase 3's tasks PUB-04 and PUB-05.*

- **An About and privacy page:** what the app is, who makes it, what it keeps (songs, practice
  and recordings on the device, the microphone heard only there) and what it sends (a count of
  visits, through GoatCounter: docs/DATA.md → Counting visits), in plain words.
- **The licence decision** (Invariants → Licences: none chosen yet, all rights reserved).
- **A contact:** how a singer reaches Rinat with a question or a fault.

With them, the move to torongini.com (Open question 3), so that nobody starts keeping songs
at the old address. In the same release the storage takes the new name (the keys, the
database and the files' `format` ids become `torongini`; `docs/DECISIONS.md`, 2026-11-13),
once Rinat has exported the songs to keep: the new address starts empty whatever the keys are
called. Import already reads backups and files of takes under both names.

### The move, step by step (PUB-05; go-ahead from Rinat 2026-12-25)

The order matters: once GitHub knows the domain, the old address forwards to it, and what a
browser keeps under the old address can no longer be opened in the app.

1. **Back up at the old address** (*done 2026-12-25; Rinat had deleted the takes*), in every browser and device with songs in it: Music library →
   Back up or export → Everything, then → All my takes. Check both files (songs, routines,
   sessions, takes counted) before going on. They stay out of git: the repository is public.
2. **The storage's new name** (`docs/DECISIONS.md`, 2026-11-13), pushed and green. *Done 2026-12-25.*
3. **GitHub:** the domain verified for the account (*done 2026-12-25;* its TXT record,
   `_github-pages-challenge-RinatMalik`, stays in the DNS), then the repository's Settings → Pages → Custom domain `torongini.com` (*done 2026-12-25*). The site is published by a
   workflow, so no `CNAME` file is needed.
4. **Porkbun** (*done 2026-12-25, before step 3 was finished: safe, as a verified domain cannot
   be claimed by another account*): the root an ALIAS and `www` a CNAME, both to
   `rinatmalik.github.io`; until then the root and a wildcard `*` pointed at Porkbun's parking
   page, `uixie.porkbun.com`. The MX and SPF records (Porkbun's email forwarding) stay, and
   the nameservers stay Porkbun's.
5. **HTTPS** (*done 2026-12-25; the certificate came within minutes*): tick Enforce HTTPS once
   GitHub has the certificate (up to a day). The microphone
   works only over https, so restore and test after this.
6. **Restore** at https://torongini.com, in Rinat's own Chrome: Music library → Import from file
   → the backup → Restore with its settings. (*Done 2026-12-25 by Rinat, after a
   rehearsal with the real file.*)
7. The address in README, CONTEXT, DATA.md and `vite.config.ts`'s comment (*done 2026-12-25*).

## After the app is public (Rinat, 2026-10-11)

Big additions, to consider once the app is public and popular.

- **Hindi:** the interface in Hindi, and notation in Devanagari (सा रे ग म प ध नि, komal and
  tivra marks as Hindi books write them), alongside Bengali and Latin.
- **Western music:** practising with piano note names and staff notation (C D E, sharps and
  flats, time signatures instead of taals, a metronome or drum kit), and a piano sound for the
  guide.

## Parked (each needs Rinat's go-ahead)

- **Permanent web address** (`CONTEXT.md` → Open question 3): the app's address, not one per
  song. Each person's songs live in their own browser under the site's address, so if the app
  moves (to torongini.com, bought 2026-11-13), everyone's songs stay at the old address until
  they back them up there and import them at the new one. Settle it before anyone besides
  Rinat relies on the web app.
- **Offline and installable web app** (service worker, web manifest): the native app will be
  offline by nature. Revisit if Rinat wants to practise offline before then.
- **Accounts and sync** across devices (Supabase or similar, edits resolved by `updatedAt`),
  still fully usable without an account. A server and an account are what it takes for songs
  to follow a singer between devices automatically.
- **Recorded instruments:** sampled harmonium (per reed), tabla bols retuned to Sa, dholak,
  tanpura strings and the percussion layers; keep the synth as a fallback; lazy-load sample
  packs and cache them; track every licence in `assets/LICENCES.md`; never sample the Casio's
  built-in voices. Ask Rinat where the recordings come from (real instruments Rinat records,
  or CC0/CC-BY packs) and about budget.
- **Ornaments in the notation:** parser, renderer (an arc over the meend, a small superscript
  for kan) and playback (pitch glides on the guide). Ask Rinat for diary photos showing how
  they are marked, and match those conventions.
- **Error reporting** (needs a third-party service; would send no song content, and be
  described in the privacy note before it is turned on).
