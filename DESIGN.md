---
name: Brutalist Music Lab
description: MIDI practice drills with a brutalist practice ledger.
colors:
  paper: "#f2f0e9"
  panel: "#f7f6f1"
  ink: "#111111"
  muted: "#6a6a63"
  signal: "#e5342b"
  signal-ink: "#b3241c"
  due: "#8a4a06"
  ok: "#14893b"
  ok-ink: "#0f6b2e"
  muted-on-ink: "#b9b6ac"
typography:
  display:
    fontFamily: "ui-monospace, 'SFMono-Regular', 'JetBrains Mono', Menlo, monospace"
    fontSize: "clamp(22px, 6vw, 40px)"
    fontWeight: 700
    letterSpacing: "2px"
  body:
    fontFamily: "ui-monospace, 'SFMono-Regular', 'JetBrains Mono', Menlo, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.45
spacing:
  sm: "8px"
  md: "14px"
  lg: "20px"
---

# Design System: Brutalist Music Lab

## Overview

**Creative North Star: "The Practice Room Bulletin"**

A monospace, hard-edged practice board. Black rules, warm paper, signal red for focus, and offset block shadows. It is deliberately blunt: every control is a labeled block, every state is a stamp.

## Colors

Warm paper ground, black ink, signal red for active focus, ochre for due items, green for done. White is never placed on ochre.

Small red and green text uses the ink variants, never the display fills: `--signal-ink: #b3241c` reads 5.78:1 on paper and `--ok-ink: #0f6b2e` reads 5.82:1 on paper. `--signal` and `--ok` are display fills only. `--muted-on-ink: #b9b6ac` reads 9.31:1 on `--ink` and is the only secondary text colour used on dark surfaces.

## Typography

Monospace throughout at a readable floor, with large tracked masthead type and small uppercase labels.

## Layout

Single 860px column of bordered blocks. Navigation is a grid of hard-ruled doors: 2x2 on phones, four-up from 1024px. Each door is a labeled block with a plain-language subtitle, a 56px minimum height, and an ink inversion when active. The masthead and nav sit above a `#main-content` target; a `SKIP TO CONTENT` link appears on keyboard focus.

## Shapes

Square corners, 3px borders, and hard offset shadows. The standard block shadow is 4px; the tonight block and sticky session bar use `--shadow-heavy: 6px 6px 0 var(--ink)`. No rounded cards.

## Motion

State changes snap, they do not bounce. `--t-snap: 110ms` and `--t-stamp: 90ms` with `--ease-snap: cubic-bezier(.2, 0, 0, 1)` keep feedback immediate. `prefers-reduced-motion: reduce` collapses every animation, transition, and smooth scroll to effectively zero. No page-load choreography.

## Practice habit

The first block on the Practice tab is a single dark-outlined paper card: `DAILY HABIT`, the live status, a heavy `MUSIC PRACTICE` heading, one full-width signal-red button, and the same button in sage green once today is logged. It is the one cloud-connected control in the app; the exercise ledger stays local.

## Session & Ledger

The SESSION tab opens on an ink block: the LA-local date, the key of the night from the circle of fifths, its key number, and the deterministic seed. Graded stages run on a MIDI keyboard where there is one and on the touch pad everywhere else; a browser without Web MIDI gets the pad instead of a dead START button. On a touch-only phone this whole run is replaced by SEVENTH HOUSE. The run has a sticky ink bar with the key, a tabular timer, SOUND, and an inline LEAVE confirm. Warm-up is a scale strip, a seven-step progress spine, and three-note chord prompts. Ear check shows four note cells and grades order. The HOOK is the one inverted surface: a two-bar grid, six notes, and solid/slashed/dashed diff marks on paper cells.

The LEDGER is a paper surface with four block meters, a 12-cell key heat grid in circle-of-fifths order, key filter chips drawn only from keys that have runs, and clickable rows. Detail is the same ledger vocabulary plus a back control, a stage table, and the hook notes. No nested cards: rows and cells are ruled, not boxed inside boxes.

## Do's and Don'ts

**Do** keep the hard geometry, keep states as stamps, and keep labels literal.
**Don't** soften the world with gradients, glass, or large radii, and don't put white text on mustard.

## Rank & XP

Each finished session earns XP on the server (`practice.sessions.xp`): warm-up 10 (+5 first try), ear 20 (+10), hook 35 (+15), plus 15 for finishing. v3 modules pay tier 1/2/3 = 10/15/20, plus 5 for a first-try clear, plus 15 completion XP on session-scope runs. SEVENTH HOUSE pays a flat 35 for a completed house and 0 for an abandoned one. The first occurrence of each stage counts, only passed stages count, and the total clamps to 1000 per session. `meta.totalXp` is the global sum across every session, and it is the single number the client trusts.

The rank ladder is `L1 0 · L2 120 · L3 300 · L4 560 · L5 900 · L6 1320 · L7 1840 · L8 2460 · L9 3180 · L10 4000`, with titles OPENING ACT (L1-2), SIDE PLAYER (L3-4), SESSION PLAYER (L5-6), HEADLINER (L7-8), BANDLEADER (L9-10). `RankLine` sits inside the ink TONIGHT block; `XpBand` is a hard-ruled floor-to-next bar with tabular numbers; `RankCard` heads the Ledger; `LevelUpBlock` appears on the summary only when the session crossed a level.

## Skins

Six palettes are defined as `[data-skin]` blocks after `:root` — color tokens only, never component selectors. Skins change palette only: geometry, type, shadows, spacing, and motion are identical, so every surface stays legible in every skin.

| skin | level | scheme | ground / ink | signal |
| --- | --- | --- | --- | --- |
| PAPER | 1 | light | `#f2f0e9` / `#111111` | `#e5342b` |
| BLUE NOTE | 2 | light | `#edf0f4` / `#0d1b2a` | `#2f5ce0` |
| SMOKE | 3 | light | `#e7e5e1` / `#171717` | `#c14a3a` |
| KRAFT | 5 | light | `#e8dcc8` / `#231a10` | `#b8451f` |
| SAGE | 7 | light | `#e6e9e0` / `#141a15` | `#3a7a48` |
| REEL | 9 | dark | `#121212` / `#ece9df` | `#ff6a4d` |

Each block sets `--scheme`, `--bg`, `--panel`, `--field`, `--ink`, `--muted`, `--line`, `--focus`, `--signal`, `--signal-ink`, `--ok`, `--ok-ink`, `--due`, `--muted-on-ink`, `--on-fill`, `--accent-soft`, `--warn-soft`, `--neutral-soft`, `--row-hover`, `--dot-off`, and `--heat-1..4`. The stored preference (`mpl.skin` / `mpl.skinMin` / `mpl.level`) is read by an inline boot script before first paint; a locked skin silently falls back to PAPER without erasing the preference.

REEL inverts by construction: `--ink` becomes light, so the masthead, TONIGHT block, HOOK, session bar, and active nav flip. `--muted-on-ink` is dark (`#3a3833`) there, and `--on-fill` is near-black (`#101010`) so fills keep readable text.

## Tokens and the fixed signal

`--signal` is now defined in `:root` and every skin; it had been referenced by the START button without a value, leaving the primary action unfilled. Small signal text uses `--signal-ink`, never `--signal`. `--on-fill` is text placed on a filled control; `--field` is an input/raised surface, distinct from `--panel`. `color-scheme: var(--scheme)` lets form controls follow the active skin's light/dark scheme.

## Lessons

The LESSONS tab is ten cards derived from the module catalog: tier stamp, title, the catalog's teach sentence, a `SET/ORDERED · n NOTES` meta line, and one signal-red `TRY IT`. Cards are one column on phones and three from 1024px. Tier filter chips are ALL / TIER 1 · SHAPE / TIER 2 · FUNCTION / TIER 3 · VOICE LEADING. A `#lessons?type=GUIDE_TONES` deep link outlines and scrolls that card into view. `TRY IT` starts a one-module graded run in tonight's key with lesson scope: module XP plus the first-try bonus, never the completion bonus, and the ledger labels the row as a lesson.

## Desk and rail

The SESSION desk is a 12-column grid from 1024px. At 1280px and up it is wheel 6 / mission 4 / slim rail 2, capped at 1320px with 20px gutters; the wheel stage is 400-480px (440px max). From 1024-1279px it is wheel 7 / mission 5, with the rail becoming a full-width three-cell band under both. The mission column holds the plan chip, WHY THESE MODULES, the module list with teach lines, START, the MIDI row, and a manual-session disclosure. The rail holds the compact rank line and XP band, six wardrobe swatches that open the ledger wardrobe, the last three sessions, and the 7-night numbers.

The run is a 340px module rail plus the active module panel from 1024px. The rail lists number, type, teach line, and PASSED / UP NEXT / OPEN; a passed module opens a read-only review. The sticky session bar spans the top, the rail scrolls inside its own column, and the active panel is keyed by module so the page does not jump. The ledger is 8 columns of meters, filters, and rows plus a 4-column side of rank/wardrobe, a 4x3 key heat grid, and 7-night stats. Detail stays a single column.

Mobile stays a single column. On touch, the desk order is TONIGHT, START, wheel, house plan, then the open-session disclosure and rail — see SEVENTH HOUSE.

## Wheel and teach tokens

The wheel face and inactive sectors use `--panel` with `--line` rules; the active sector is `--ink` fill with `--bg` text. The pointer is the only signal-red element on the wheel. Hub text follows the same ink/paper rule. `--wheel-spin: 2200ms` and `--wheel-ease: cubic-bezier(.12,.62,.06,1)` are the one authored motion: spin to the sector, then a 90ms pointer settle. Reduced motion skips the spin and places the sector directly. Teach copy uses `--teach-size: 12px` / `--teach-line: 1.5`; the run rail width is `--desk-rail: 340px`.

Small red and green text stays on `--signal-ink` / `--ok-ink`. No new palettes, no nested cards, no emojis.

## Touch input

`NotePad` is the only new input surface and it is not a piano. It is a 4 x 3 grid of the twelve pitch classes in chromatic row-major order — `C C# D Eb / E F Gb G / Ab A Bb B`, labelled with `noteName()` verbatim, so the pad speaks the same vocabulary as the prompts and the ledger. No white/black distinction, no octave scroll, no velocity, no rounded corners.

A tap calls `midi.press(60 + pc)`, which runs the MIDI note-on path into the same subscriber set, so every drill grades it with no new code path. Grading is pitch-class collection on silence, so one thumb is a complete input.

The pad is fixed to the bottom edge while a graded run is active: full-bleed, a 3px `--line` rule on top, `--bg` ground, keys as `--field` cells with 2px `--line` rules, no shadow. A 24px header row carries `TOUCH PAD` on the left and the entry strip on the right. It is never a dismissible sheet and never a chooser.

Key states: default `--field` / `--ink`; held `--ink` fill with `--bg` text for as long as the pointer is down; disabled (paused, or the app is backgrounded) `--field` with `--muted` text and dashed rules. `--t-stamp` 90ms colour flip, no transform, so reduced motion changes nothing. Every key is at least 44px in both axes; at 375px the grid lands at 83 x 56.

Input is auto-selected: pad when `!midi.connected` and the device is coarse-pointer or has no Web MIDI at all; keyboard whenever one connects, which unmounts the pad mid-run and resumes the same stages.

Tokens: `--pad-key-h: 56px` (48px under a 700px viewport height), `--pad-gap: 6px`, `--pad-h` computed from them, `--safe-b: env(safe-area-inset-bottom, 0px)`. No new colours: every state resolves from existing skin tokens, so PAPER through REEL stay legible.

Mobile run layout, under 768px: `TOUCH PAD` only in a run, single column, page scrolls above it. The masthead and nav doors are hidden for the duration of a run and LEAVE is the one exit; that returns about 270px of vertical budget. The session bar collapses to one 52px row (key, tabular timer, PAUSE, SOUND, LEAVE) and the run rail becomes a horizontal strip of 44px stage cells, ink-filled when current, green-ruled when passed. The stage card is a flex column below 768px and its reading order is forced to the order of the action: head, ask, verdict, lists, controls. At a 300px stage window the head, the chord prompt and the verdict still fit.

### Free play — the octave stack

The phone's FREE PLAY is `StackedPiano`, and it is a real keyboard rather than a pitch-class pad: four banks of the one-octave piano, C5 on top and C2 at the thumb, each bank seven whites and five blacks on the same `calc((var(--after) + 1) * 100% / 7)` geometry as `PianoKeys`. The stack is the whole range — nothing scrolls and no octave shift hides behind a gesture. Each bank is closed by a 3px rule across the full width and named on a 34px ink spine (`C5` … `C2` in `--bg` at 10px/800), so the seam between two octaves is also its label and the spine reads as one bar holding four shelves.

The phone surface is chosen by `isPhone()` — coarse pointer, no hover — not by `useTouchInput`: a desktop without Web MIDI is still a desk and keeps the desk's FREE PLAY. When it is a phone, `.app:has(.freeplay--pad)` becomes a `100dvh` flex column with `overflow: hidden`. The masthead is dropped and the five doors collapse to one ruled strip — 44px cells, label only, active door ink-filled — so the keys get the rest. The page never scrolls, and nothing above the keys may change height: an early version put the chord name in a block of its own, and every chord lifted the whole keyboard up under his hands. The name now rides inside the foot row.

The foot row is 44px and always 44px: `padbar__now` on the left carrying the name at `clamp(15px, 4.6vw, 19px)` in `--ink` with the held notes after it at 10px in `--muted` (`C3 E3 G3 Bb3`), and `START SESSION` on the right, ink-ruled off it. Idle reads `HOLD NOTES`. The row has `aria-live="polite"`, so the name is announced without a second surface. A long unrecognised cluster clips with an ellipsis rather than widening the column — `min-width: 0` on `.view` and `.freeplay--pad`, never `auto`. The banks divide everything the row leaves (`flex: 1 1 0`, `--bank-min: 52px`); keys run 134px deep on a 664px phone and 201px on a 932px one, with the labels scaled by `13cqh` inside a `@supports (container-type: size)` block so the sheet reads the same at both.

Key states: default `--panel` / `--ink`; held `--ink` fill with `--bg` text **and a 3px `--signal` inset frame** — without the frame a lit white key reads as a black key, which is the one thing a player must never have to work out. Blacks carry their name in `--muted-on-ink` so the pad can be read as well as played. `--t-stamp` 90ms colour flip, no transform. Targets are 50 x 56 or better on the shortest phone; the black key's 44px hit box only widens its own corner, as on the house keyboard.

The circle of fifths and the key selector stay on the desk: with the readout gone there is no function line to read a key in, and the wheel was a page of diagram over the keys. Under `(orientation: landscape) and (max-height: 500px)` the stack turns on its side — two banks across, two down, both top cells open to the foot row's rule — so a key stays a key instead of a plank.

Nothing here introduces a new pairing: paper on ink (12.64:1) for the spine, ink on `--panel` for the white labels, `--muted-on-ink` on ink (9.31:1) for the black labels, `--bg` on `--ink` for a held key, and the signal frame as a graphic only.

## SEVENTH HOUSE — the phone session

On a touch-only device, `START TODAY` opens SEVENTH HOUSE instead of the graded set: the seven diatonic sevenths of the wheel's key, each built correctly twice, 14 chords to close the run. The key comes from the desk selection (tonight or bonus) and there is no key chooser inside the run — the bar states the key as plain text, `D MAJOR`, 11px on the ink bar, and every station's numeral is read in it.

The name is a stamp: `SEVENTH HOUSE` in ink, tracked 2px, 3px rule above, with a mark — a 3px chevron roof over seven 3px columns of two cells, `currentColor`, `aria-hidden`. The mark is the progress strip; it appears at 20px beside the desk plan chip and 34px on the ready and summary stamps.

**Station.** The station is the heart of the game and it freezes everything: the clock, the timed stream, every grade word. Between the HUD and the keyboard, on paper: eyebrow `CHORD n / 14`; the chord name (`Dm7`) at `--house-name`; a 3px rule at 64% width; the numeral (`ii7`) at 20px, tracked 3px, in `--muted`; a four-cell `--field` readout of the notes he has tapped; one instruction line. The keyboard dims to `--field` whites with `--muted` labels and `--muted` blacks — geometry, 3px rules and 44px targets never change, only colour.

A tap fills the key to `--ink` with a `--bg` label and appends the spelled note to the readout; tapping a lit key removes it, so four selected keys are always four distinct pitch classes and a duplicate is impossible. The instruction ticks down: `TAP FOUR NOTES`, `THREE MORE`, `TWO MORE`, `ONE MORE · TAP A LIT KEY TO UNDO`. Order is not graded; the set of four is.

- **Right:** the four flip to `--ok-ink` with `--on-fill` labels (6.64:1 floor across all six skins), a `CLEAR` ink stamp lands under the name with `{numeral} · 1 OF 2`, the pip fills and `CHORDS` ticks. 650ms, then the queue moves.
- **Wrong:** input locks. The correct four fill `--ok-ink`; his wrong picks stay `--field` under a 3px `--signal` ring (4.32:1 floor). The stamp reads `MISS · {numeral} COMES BACK` in `--signal-ink`. The pip loses its most recent fill. 900ms, then the queue moves. A station is never retried in place — the type returns later in the queue.
- Audio: a tap sounds its note; the verdict sounds the whole chord once. The station never plays the answer before it is graded.

Every state is a colour flip at `--t-stamp`. Nothing moves, so reduced motion changes nothing.

**Progress.** The HUD is one 40px row: `CHORDS n/14`, the pip strip, `ACC n%`. Score, the ×N multiplier and the streak counter are cut: a run with a fixed end measures itself in chords, and accuracy is the honest quality number. The bar carries the key, SOUND and BACK — no timer, because the run has no clock.

The pip strip is a 7-column × 2-row ruled grid: column is the degree I..vii in diatonic order, the bottom cell is the first clear, the top cell the second. Earned cells are `--ink`, owed cells `--field` behind a 1px `--line` grid inside a 3px `--ink` frame. A miss un-fills the most recent cell, so the strip always shows exactly what is still owed — `CHORDS 3/14` for the count, the strip for the shape.

**Summary.** `HOUSE BUILT` stamp with the mark, then three cells — TIME `mm:ss`, CUES, ACC — then the seven-row table: chord name, numeral, `HITS/TRIES`, ruled not boxed. `2/2` is ink; any row that took more tries than hits is `--signal-ink`. The table is the point of the screen: it says which chord came back. Closing line: `NOTHING CAME BACK.` or `{n} CAME BACK.` `PLAY IT AGAIN` is the signal fill with a 19px/800 label (AA large text, 4.32:1 floor), and `BACK TO DESK` is an underlined ink control.

**Shell.** The shell switches on `data-input="touch"` (from `useTouchInput().touch`), never on width — an iPad is a phone here and a narrow desktop is not.

- Nav is five doors, 2×2 with LEDGER spanning the last row. FREE PLAY keeps its door on touch: the octave stack gives it a real phone surface. On that one route the five doors collapse to a single ruled strip of 44px cells — see Free play — the octave stack.
- Desk order on touch: TONIGHT block, START (full width), wheel, house plan, open-session disclosure, rail. START sits above the wheel so the one action is on the first screen; the wheel is the key adjuster under it.
- Removed on touch: the MIDI gate copy, `USE A KEYBOARD INSTEAD`, `CLASSIC SESSION`, the MIDI input select, `WHY THE SET` and the two-stage preview. Kept: the plan chip, `INPUT · TOUCH` as a read-only chip, the open-session disclosure.
- The graded stage preview is replaced by a three-row house plan: `01 SEVEN CHORDS · BUILT FROM THE NAME`, `02 SINGLE NOTES BETWEEN`, `03 TWICE EACH · 14 CLEAR`.
- The game covers the chrome: the `app--run` class plus a fixed inset-0 layer, as the prototype already does.

**Desktop.** The graded set is untouched, and SEVENTH HOUSE gets no door of its own: `#session/game` exists and the queuebar carries one static line, `SEVENTH HOUSE IS A PHONE SESSION.`, above 767px only.

**Contrast floor.** Bar `--bg` on `--ink` 12.64:1; station name `--ink` on `--bg` 12.64:1; numeral and dim labels `--muted` on `--bg` 4.78:1 and on `--field` 5.45:1; selected keys `--bg` on `--ink` 12.64:1; right answer `--on-fill` on `--ok-ink` 6.64:1; miss text `--signal-ink` on `--bg` 5.78:1; signal ring on field 4.32:1 and pips `--ink` on `--field` 15.51:1 as graphics. Nothing introduces a new pairing.

**Landscape and short screens.** Under `(orientation: landscape) and (max-height: 500px)`: bar 44, HUD 32, keys 96, name 36px, and the station goes two columns — name block left, readout and instruction right. At 375×667 the bar, HUD and 88px keyboard leave 495px for the field; the station needs 190.

## Crate

THE CRATE is the level reward shelf: an ink box card with `OPEN LV n BOX`, then a reveal panel with the record sleeve and its artist card, and two shelves. RECORDS is a grid of framed sleeves with the one shine ring; ARTISTS is a grid of flippable card-stock cards. The reveal is the one authored motion (480ms panel, 560ms sleeve pull); reduced motion removes it and the artist card swaps faces without rotating.

Rarity is a stamp, not a color wash: GRAIL uses the signal fill, STAPLE the ink fill, DEEP CUT the field. Collected level and metadata use `--signal-ink`; body copy stays ink or muted. Filters are a bordered paper panel with a 44px search, two selects, and rarity chips; the typeahead suggestions are a hard-ruled list under the field. Record detail keeps the ledger's ruled sections and back control. No new palettes, no nested cards, no emojis.

