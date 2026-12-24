# Acceptance gate: what a build passes before anyone sees it

A build is shown to the owner only when every line below is ticked, or carries a written reason. Each line says how
it is checked: **[script]** by the gate suites or `check-data.mjs`, **[shot]** by looking at the screenshots a run
wrote, **[hand]** by trying it in a browser. The id in brackets is the rule in `taste-catalogue.md`.

Contents: 1 Before you show · 2 How to run the gate · 3 Exemptions · 4 Physical plausibility · 5 Sourcing and data ·
6 Labels and text · 7 Legibility · 8 Layout matrix and narrow screens · 9 Interaction · 10 Motion and accessibility ·
11 Robustness · 12 Review panel · 13 The package you send

## 1. Before you show: the six things the owner checked first

Go through these with the screenshots open, every time, before anything else on this page. Each cost the SPM1 at
least one round when it was missed.

- [ ] **Take apart is physically true:** holes through both flanges, bored nuts, a gasket between the faces, bolts
  that pass both flanges and take a nut, at stock lengths; welds stay together. **[hand]** (G2–G5)
- [ ] **Windows stay clear and only the active plasma glows.** Check [the visual evidence](rendering.md#plasma-appearance)
  separately from gas attribution. Compare location, transparency and hue in cutaway and isolation, after
  rotation and across themes. The glow disappears when off or exploded. **[shot] [script]** (M1, M3)
- [ ] **The selection colour exists on no material** and reads against every part colour. **[shot]** (H1, H5)
- [ ] **The view never turns by itself.** A click selects without moving the camera; Inspect, pieces, Take apart,
  steps, Show me, Home and links may re-frame with a glide; labels are laid out only while the view is still.
  **[hand]** (C3, I4, O3)
- [ ] **Every value is tagged and every tag opens its source;** no row is untagged; before a release nothing reads
  `verify`. **[script]** `check-data.mjs`, `--release` (D1, D2)
- [ ] **Home frames the whole machine clear of every control;** no panel covers the part being read. **[shot]** (L1,
  L3, I1)

## 2. How to run the gate

The gate runs on the one driver, `scripts/check.mjs`, with Node 18+ and an installed Chrome, Chromium or Edge. In a
project, keep the starter's own suite in `checks/` and copy the gate files beside it (testing.md § 4):

| From the skill | To the project | What it is |
|---|---|---|
| `scripts/check.mjs`, `scripts/check-data.mjs` | `checks/` | the browser driver; the data contract check |
| `scripts/checks/common.js`, `layout.js`, `contrast.js`, `provenance.js` | `checks/gate/` | the gate suites (`gate/` keeps their `common.js` apart from the starter's) |
| `scripts/matrix.mjs` | `checks/gate/` | writes the gate's scenarios file; finds the suites beside itself |

```bash
node checks/check-data.mjs data.js --cite-file index.html            # add --release before a release
node checks/check.mjs . checks/smoke.json out/smoke                   # the starter's suite, grown with each feature
node checks/gate/matrix.mjs --states "home;inspect:A.inspect('coils');apart:A.setApart(true)" \
     --links "#part=coils;#part=windows&apart=1" --exempt checks/gate/exempt.json > out/gate.json
node checks/check.mjs . out/gate.json out/gate
```

1. Name your own parts in `--states` and `--links` (`A` is `window.__app`). States run in order in one scenario;
   put a state whose script has its own `;` in a `.json` file (`{ "name": "js" }`) and pass that instead.
2. Run `--themes lab,greyscale,blueprint,dark` for the workbench. Use `--themes drawing` for the minimal starter. Check the actual theme after loading each case. The API uses
   `window.__app`, `window.MACHINE_DOCS`, ready when `__app.ready()`, the theme under `anatomy-theme` in storage.
3. Use `--quick` (two laptop sizes, a phone, the data) while iterating, and the full matrix before showing. On the
   starter the full matrix (15 scenarios) takes about a minute; on the SPM1, about 15 s a scenario.
4. Run one suite at a time and edit nothing while it runs (E11). Read every FAIL; fix it or exempt it (§ 3).
5. Open the screenshots in `out/gate`. Most of the owner's corrections were visible in screenshots that passed every
   script (R4). Then add a scenario to the starter's suite for every complaint the owner has made so far (R6).

What the suites cover: **layout.js**, per state: no sideways scroll; every control inside the window, not cut by its
panel, not overlapping another, taking the pointer at its centre; no label overflowing its control; no text under
12 px; the view's share of a desktop window. **contrast.js**: WCAG AA against solid backgrounds; text over the canvas,
gradients or blur is listed for a screenshot. **provenance.js**: every documented part drawn or listed under
NOT_DRAWN, every drawn part documented, each take-apart order tagged and naming drawn sub-parts once each, with every
moving sub-part in a step, every SUBMAP key naming a drawn sub-part, the `verify` and `awaiting` counts; finite
vertices, sub-part names on every mesh, pieces labelled and named by place, and a count of collinear triangles (E1).

Calibration. On the starter the full matrix gave 394 PASS, 0 FAIL and 2 WARN (14 values tagged `verify`, 492
collinear triangles in its extrusions); a planted off-screen 9 px button with a clipped label was caught in every
scenario. On the SPM1 viewer the same checks found real lapses its own suites had let through: 11 px text under its
12 px floor, a not-drawn row without a tag (shown as "Derived"), a source cited only in a headline outside the data,
and toolbar buttons tappable under the phone's sheet. Treat each finding as real until shown otherwise.

## 3. Exemptions: intended behaviour, with its reason

Some failures are the design: a skip link parked off screen, superscript source chips smaller than 12 px, a parts
list that takes room on arrival. Do not loosen a check for them and do not ignore the line. Exempt it:

```json
[ { "skip": "sup.src", "reason": "superscript source chips, 10 px, as in printed references" },
  { "skip": "#skip-link", "reason": "skip link, parked off screen until focused" },
  { "check": "^home: the view gets at least", "reason": "the parts list is open on arrival; picking a part gives the view the room" } ]
```

- `skip` is a CSS selector: matching elements are left out of the layout and contrast checks, and each state prints
  `WARN exempt: ... N elements left out (selector [reason])`. Prefer it: it exempts the element, not the rule, so a
  real 9 px label elsewhere still fails.
- `check` is a regular expression on a whole check line, detail included; a matching FAIL prints as
  `WARN exempt: <line> [<reason>]`. Use it for a check that has no element to point at.
- An exemption with no reason prints a FAIL in every scenario: an unexplained exemption is a hidden failure.
- Pass the file with `--exempt checks/gate/exempt.json`. List the exemptions in the package you send (§ 13) and drop
  any the owner rejects.
- The data check has no exemptions: a value without a source is tagged `awaiting` or `assumed`, never exempted.

## 4. Physical plausibility

- [ ] Every part is at true scale from the dimensions table; bore, coil thickness and port sizes look right next to a
  photo of the real machine. **[shot]** side by side (G1)
- [ ] CF joints have a gasket and knife edges; KF joints a centring ring and clamp. **[hand]** (G3, G6)
- [ ] Take apart follows a sensible order (star pattern for bolts, gasket last), tagged `assumed` unless published;
  where nothing can move, Take apart is off and says why. **[script]** the order is tagged; **[hand]** (D10, G5)
- [ ] Openings are open; nothing overlaps another solid part when assembled. **[shot]** zoom on crowded zones (M2, G7)
- [ ] Cables and hoses stay attached in Explode. **[shot]** (G9)
- [ ] Finite vertices, every mesh names its sub-part, collinear triangles dropped or picking shown not to throw.
  **[script]** (E1)
- [ ] Parts left out are listed under "not drawn" with a reason and a tag. **[script]** (G7)
- [ ] A stellarator's half-modules are placed by a 180° rotation about a horizontal axis (determinant +1), never a
  mirror: neighbouring coils twist the same way as in the published coil data. **[shot]** (G10, family-stellarator.md
  § 4)

## 5. Sourcing and data

- [ ] Every spec, piece, sub-part, join and not-drawn row carries a known tag; a missing tag fails. **[script]** (D1, D2)
- [ ] Every source has a title, a link and a date, and is cited or marked background. **[script]** (D5)
- [ ] Every connection has a join sentence, read the same from both sides. **[script]**
- [ ] No number came from a mock-up, a placeholder or memory. **[hand]** spot-check five per sheet against the
  source (D9, P6)
- [ ] Measured values have a method in `MEASUREMENTS.md`. **[hand]** (D6)
- [ ] Where sources disagree, the sheet says which it follows; known conflicts (W7-X ports, coil currents) are shown,
  not rounded. **[hand]** (D11, family files)
- [ ] For ITER, W7-X or another large device: every number taken from a family file has been read on its cited page
  and its status updated. **[hand]** (sources-and-evidence.md)
- [ ] "Awaiting owner data" shows wherever the owner must supply a value; every sheet and export says "Reference
  only". **[hand]** (D12, Q3)

## 6. Labels and text

- [ ] Pieces are named by place, or by the machine's official names; no "Coil 3" fallbacks. **[script]**; pass
  `--numbered-ok` only when the machine numbers them officially (T3)
- [ ] Sentence case, one typeface, no tracked capitals or monospace captions, tabular figures in number columns.
  **[shot]** (T1, T8)
- [ ] No text under 12 px; no label cut off or overflowing its control. **[script]** (T2, T5)
- [ ] Jargon on the first sheets links to the glossary. **[hand]** (T6)

## 7. Legibility, in every theme you ship

- [ ] Text contrast meets WCAG AA (4.5:1; 3:1 for large text) on solid backgrounds. **[script]** (T2)
- [ ] Text over glass, gradients or the 3D view is readable at its worst point. **[shot]** each element the script
  lists (E12)
- [ ] The selection is a thin glass layer with a thin line, following only the part's own edge; no hatching; hover
  does not see inside. **[shot]** select a copper, a glass and a steel part (H2–H4, H9)
- [ ] Hover and focus states keep text readable. **[hand]** (H8)
- [ ] Theme-conditional, once there are several: the same title format and the same machine size in every theme
  (T7, L9); a hologram is dim, on navy, white only for the plasma (V5, M3); a greyscale theme has no colour but the
  plasma and the selection (V7, M5). **[shot]**

## 8. Layout matrix and narrow screens

The full matrix runs each shipped theme at each size (at 1x and 2x text with `--text-key`, if the page has a text
size setting), plus the phones, motion on, the links and the data:

| Size | Why it is in the matrix |
|---|---|
| 1920×1080 | Wide screens and beamers |
| 1440×900 | Common laptop |
| 1366×768, 1366×700 | The usual lecture-room laptop, with and without browser chrome; layouts break here first (L12) |
| 1280×800, 1280×660 | Short windows |
| 1024×768, 961×640 | Old beamers; just above the phone breakpoint |
| 820×1180, touch | Tablet portrait at the bench (X4) |
| 390×844 and 320×640, touch | Phones with a compact toolbar, stacked inspector and Diagram return (L11) |

For each cell and state, beyond what layout.js checks:

- [ ] The machine is centred in its room and clear of every control. **[shot]** (L1, L3)
- [ ] Opening a sheet, wrapping a title or toggling Explode does not move or shrink the machine. **[shot]** before
  and after (L2, L6)
- [ ] Scroll to the phone record and return to Diagram with the same camera. Any covered tools are inert. **[script]** (L11)
- [ ] No dead space where a panel used to be. **[shot]** (L4)

## 9. Interaction

- [ ] The enclosure eye and H hide only the mapped shell parts. Camera and other visible parts stay put.
  Confirm the component eyes, shared link, Cutaway, Explode and ghosted inspection agree. No enclosure
  means no button or active shortcut. **[script]**
- [ ] On a 320 px screen select a coil in Cutaway. The vessel control, Plasma and Inspect remain tappable
  when the toolbar wraps. Check all four appearances and the offline file. **[hand]**
- [ ] Every part can be picked from the model and from the list; small parts are easy to hit by mouse and touch.
  **[hand]** (X1, X2, L13)
- [ ] A click selects, names the part and fills its record; the camera does not move. **[hand]** (I4)
- [ ] Inspect ghosts the rest and glides to the part, centred in the free room. **[hand]** (C2, C9)
- [ ] Every deep link loads its state on a fresh load and gives the same link back; Back works. **[script]**
  `--links`; **[hand]** for Back (I8)
- [ ] Sheets open beside the part; hover previews, a click keeps, only the user closes; sheets move, resize and tidy.
  **[hand]** (I1–I3, I5)
- [ ] Multi-piece parts step one piece at a time; rows say "same on all" or "on this piece". **[hand]** (G8, I6)
- [ ] Esc and Done step back one level at a time; actions appear only where they mean something. **[hand]** (I7, I9)
- [ ] Every dot, ring or leader touches its part; none sit on things seen through glass. **[shot]** (O1, O2)
- [ ] The keyboard reaches everything, with focus visible. **[hand]** (X3)

## 10. Motion and accessibility

- [ ] Every glide runs at one calm speed in and out; any input takes the camera over at once. **[hand]** (C1, C3)
- [ ] Idle spin, if any, is off at start and stops at the first touch. **[hand]** (C8)
- [ ] Turns go about the machine's own vertical axis; panning does not move it. **[hand]** (C5)
- [ ] Reduced motion cuts glides and decoration and keeps the lesson's timing. **[script]** the matrix runs reduced
  except `motion-on`; **[hand]** for timing (C4)
- [ ] Every visit starts from the same defaults. **[hand]** reload after changing them (C6)

## 11. Robustness

- [ ] No console errors, page exceptions or failed requests in any scenario. **[script]** (E2)
- [ ] Browser tab favicon (`link[rel="icon"]`) is a self-contained, decoded SVG matching the target machine's silhouette (never `data:,` or another machine's icon), verified on both the live page and packed offline HTML. **[script]** layout.js / workspace.js; **[shot]** (V9)
- [ ] The first view frames correctly when the page loads in a hidden or small pane. **[hand]** (C7, E8)
- [ ] It renders under software rendering, slowly but correctly: `CHECK_FLAGS=--use-angle=swiftshader`. **[script]**
  (E9)
- [ ] Printed or exported documents have the expected page count on A4 and Letter. **[script]** a `pdf` step with
  `pages` (E13, Q4)
- [ ] No names, e-mails, internal details or confidential drawings anywhere in the repository. **[hand]** search the
  tree for the owner's name and the drawing file names (Q1, Q2)

## 12. Review panel (personas)

Before the first show and after any large change, review as each of these people, one at a time, adversarially, with
the README as the spec (R1, R2). If your harness can start sub-agents, give each one persona, ask for real bugs with
evidence, and let them answer each other's findings once before you fix.

| Persona | Looks for |
|---|---|
| First-year student on a 1366×768 laptop | Can I find a part, tell what it does, and follow where it goes? Is jargon explained? |
| Vacuum technician | Gaskets, knife edges, bolt lengths, fitting order, what comes off first |
| Mechanical CAD engineer | True scale, holes, bores, collisions, guesses stated as guesses |
| Interaction designer | One meaning per click, the Esc ladder, previews, the machine's room |
| Accessibility auditor | Contrast, the 12 px floor, keyboard, reduced motion, focus, touch targets |
| Lecturer with a beamer | Legible at a distance, links to a state, keyboard driving, calm motion |
| Technician with a tablet and gloves | Big targets, the stacked inspector, nothing tapped by accident |
| Film-interface designer (only once there is a hologram) | A projection, dim and soothing, glow on the model only |

## 13. The package you send

Send this, and nothing else until asked:

1. Home at 1440×900 (in each theme, once there are several).
2. One inspected part with its sheet open.
3. One part taken apart, mid-way, with the step label visible.
4. The phone layout, inspecting a part.
5. Three lines: what changed; what is still a guess (the `awaiting` and `verify` counts); what you could not check
   (real touch hardware, screen readers, other browsers). List any exemptions with their reasons.

Do not commit, push or merge until the owner asks (P4).
