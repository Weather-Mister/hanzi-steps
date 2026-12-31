# Apple style — design spec

An optional second look for Hanzi Steps, built from Apple's Human Interface
Guidelines (HIG). Switch it in **Settings → Style → Apple**. The classic style
stays the default and is untouched. The setting is saved on the device only
(`localStorage["hanziSteps.style"]`); progress, streaks, sync, the Home Screen
widget and offline support are not affected.

Base system: **Apple HIG** (iOS), chosen because Hanzi Steps is used mostly as
an iPhone Home Screen app. One system only: no spacing or type scales are mixed
in from other design systems.

Sources: HIG [Color](https://developer.apple.com/design/human-interface-guidelines/color),
[Typography](https://developer.apple.com/design/human-interface-guidelines/typography),
[Materials](https://developer.apple.com/design/human-interface-guidelines/materials),
[Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility),
[Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode).

## What stays the same

Every screen, function and layout: the winding lesson path, Reading and
Listening paths, practice modes, streak and statistics, writing pad, sync,
the widget data and offline mode. Only visual tokens change. Unit colours keep
their identity (each unit maps to an iOS system colour, below).

## Tokens

All tokens live in `app/style-apple.css` as `--a-*` custom properties, with a
light and a dark set.

### Type

System font (SF Pro on Apple devices), PingFang TC for Chinese.
iOS Dynamic Type sizes at the default (Large) setting:

| Style | Weight | Size / leading (pt = px) |
|---|---|---|
| Large Title | Bold | 34 / 41 |
| Title 1 | Bold | 28 / 34 |
| Title 2 | Bold | 22 / 28 |
| Title 3 | Semibold | 20 / 25 |
| Headline | Semibold | 17 / 22 |
| Body | Regular | 17 / 22 |
| Callout | Regular | 16 / 21 |
| Subhead | Regular | 15 / 20 |
| Footnote | Regular | 13 / 18 |
| Caption 1 | Regular | 12 / 16 |
| Caption 2 | Regular | 11 / 13 |

Weights: Bold (700) and Semibold (600) only for emphasis; the classic 800–900
weights become Bold, 650–799 become Semibold. Text inputs use 17 pt (also stops
iOS from zooming into fields). Nothing below 11 pt.

### Spacing

One 4-pt scale: **4, 8, 12, 16, 20, 24, 32, 44**. Screen margin 16 pt on
phones. Every padding, margin and gap in the app snaps to the 4-pt grid in
this style.

### Corners

**6, 10, 14, 20, 26** and capsule (999). Buttons and segmented controls are
capsules (iOS 26). Cards 20, hero card 26, small tiles 10–14.

### Colour

Backgrounds use the iOS *grouped* set: grey page, white cells.

| Token | Light | Dark |
|---|---|---|
| `--a-bg` (systemGroupedBackground) | #F2F2F7 | #000000 |
| `--a-surface` (secondary grouped) | #FFFFFF | #1C1C1E |
| `--a-surface-2` (tertiary grouped) | #F2F2F7 | #2C2C2E |
| `--a-label` | #000000 | #FFFFFF |
| `--a-label-2` | #6C6C70 | #AEAEB2 |
| `--a-label-3` | #8E8E93 | #8E8E93 |
| `--a-fill` (tertiary fill) | rgba(118,118,128,.12) | rgba(118,118,128,.24) |
| `--a-hairline` | rgba(60,60,67,.16) | rgba(84,84,88,.55) |

Secondary labels use Apple's Increase Contrast grey so small text meets 4.5:1.

System colours (HIG 2025 values). Fills, where white text sits, use the
Increase Contrast variant (about 4.5:1 with white); tinted text uses the
Increase Contrast variant for its mode.

| Colour | Fill | Text (light) | Text (dark) |
|---|---|---|---|
| Blue | #1E6EF4 | #1A63DE | #5CB8FF |
| Indigo | #564ADE | #5045D6 | #A7AAFF |
| Purple | #B02FC2 | #A12BB2 | #EA8DFF |
| Pink | #E7124D | #D51047 | #FF8AC4 |
| Red | #E9152D | #D70F28 | #FF6165 |
| Orange | #C55300 | #C55300 | #FFA056 |
| Yellow | #A16A00 | #976300 | #FEDF43 |
| Green | #008932 | #007F2E | #4AD968 |
| Mint | #008575 | #007D6E | #54DFCB |
| Teal | #008198 | #00788D | #3BDDEC |
| Cyan | #007EAE | #0076A3 | #6DD9FF |

Unit colours → system colours: blue → Blue; sky, cyan → Cyan; teal → Teal;
forest → Mint; emerald → Green; gold → Yellow; amber, orange → Orange;
coral, cherry → Red; rose, magenta → Pink; plum, violet → Purple; indigo → Indigo.
Each unit derives its tint, surface, border and line colours from that one
system colour.

### Materials and elevation

- Top bar: bar material (translucent, `saturate(180%) blur(20px)`), sticky,
  hairline separator. Solid under *Reduce Transparency*.
- Content cards: no borders, `--a-shadow-1` (barely there). Only floating
  things (sheets) get `--a-shadow-3`.
- The classic hard "0 4px 0" depth shadows and thick bottom edges are removed.

### Controls

- Prominent button: filled capsule, unit tint, 50 pt tall, Headline type.
  Press = scale .97. One per screen.
- Secondary button: grey fill capsule, tinted label.
- Segmented control (main tabs, Style, Appearance): grey track, white raised
  segment. On wide screens the tabs become a sidebar list.
- Switch: iOS toggle, 51 × 31, green when on, 44 pt hit area.
- Answer tiles: white cells; selected = tint ring, correct = green,
  wrong = red (shape and text also change, never colour alone).
- Sheets (dialogs): grouped background, 26 pt corners.

### Touch targets

44 × 44 pt minimum for every control.

### Motion

Easing `cubic-bezier(.32,.72,0,1)` (iOS navigation curve) and a gentle spring
for toggles and path nodes. 160 / 280 / 420 ms. With *Reduce Motion* on,
transitions are instant.

### Accessibility

Contrast ≥ 4.5:1 for body text in light and dark; *Increase Contrast*
strengthens labels and hairlines; *Reduce Transparency* and *Reduce Motion*
are honoured; colour is never the only signal.

## How it's built

1. `app/style-apple.css` defines the tokens above and hand-tunes the main
   surfaces and controls. Its rules use the prefix
   `html[data-style="apple"]:not(#apple)` so they win over generated rules.
2. `scripts/apple-style.mjs` (PostCSS, runs at build time before the dark
   theme) gives every classic rule an Apple twin on these tokens: greys →
   label / fill / separator, hues → nearest system colour, depth shadows
   dropped, corners and spacing snapped to the scales, Arial → system font.
   New classic styles get an Apple version automatically.
3. `scripts/dark-theme.mjs` then gives every Apple twin a dark twin, as it
   does for classic rules. Hand-written Apple rules set their own dark values.
4. `components/appearance.tsx` holds the Style setting; `index.html` applies it
   before first paint, and the status-bar colour follows the style.

Tests: `tests/apple-style.test.mjs`.

## Phone home (Apple style only)

- Navigation bar on one row: app mark and name, then Practice, Statistics,
  Search and Settings as 22-pt glyphs in 44 × 44 targets.
- Unit card: 28-pt corners, 16-pt inset, 12-pt corners on the controls inside
  (concentric). The streak is a 64-pt box left of the Continue button, same
  height and material; it still opens the streak sheet. Header streak hides
  when the card shows it.
- Learn / Characters / Notes: full-width bar, equal thirds, 2-pt indicator.
- Dropped in this style: the textbook line, the "Your learning path" row and
  the intro text at the top of Characters and Notes.
- Character wall: the first row in Statistics (header count hidden).
- Classic style is unchanged: the new pieces are hidden there
  (`app/home-compact.css`).
