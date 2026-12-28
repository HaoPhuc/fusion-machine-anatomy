---
name: fusion-machine-anatomy
description: >-
  Build an interactive, sourced, browser-based 3D anatomy of a fusion machine in one go: a tokamak such as ITER, a
  stellarator such as Wendelstein 7-X, a spherical tokamak, a mirror or a lab torus such as the MinimaK SPM1. One
  static three.js page where every part can be picked, exploded, inspected and taken apart step by step into its real
  flanges, gaskets, bolts and nuts, with spec sheets in which every value carries its source and certainty, deep links
  and headless-browser checks. Use this whenever someone wants a 3D model, explorer, exploded view, digital anatomy,
  parts viewer or study reference of a fusion device or similar vacuum and magnet hardware, even if they only say
  "make one like the SPM1 anatomy for W7-X" or "show how ITER is put together", and to plan, review, extend or hand
  over such a viewer between Claude Code, Codex and Antigravity. Includes a ready frame with all shared code, themes and checks; only machine-specific slots are left to write.
---

# Fusion machine anatomy

You are building a **study reference**: a page people use to learn a real machine before they work on it. It is not a
show, a game or a fabrication drawing. The worked example is the MinimaK SPM1 anatomy (public repository:
`https://github.com/HaoPhuc/minimak-spm1-anatomy`), which reached its shape after about two months, 230 commits and
many rounds of corrections from its user. This skill carries what those corrections taught, so your first version
starts where that project ended instead of where it began.

**For a new machine, copy [the frame](references/frame.md), `assets/frame/`, and write only its slots:** the data, the
geometry, a short config, the icon and name, and the machine's own checks. The layout, themes, colours, materials,
tools and shared checks are finished and stay as they are; `node checks/frame.mjs` fails if one was edited. Do not design a
layout or write viewer code. Every machine carries [the shared feature set](references/shared-features.md);
`checks/parity.json` tests it. On a site that was built before the frame, keep its own viewer and features.
For each new machine, give the header logo, tab icon and overview drawing a shared silhouette based on its
geometry. Follow the [machine artwork guide](references/spm1-workspace.md#machine-artwork) when adapting the example.

## What the finished page does

- The machine fills most of the screen (about 70% of the width on a laptop) on a calm background. The inspector (below
  the diagram on a phone) holds the parts list, the record of the selected part and its sheets.
- **Select** a part (click, list, search, link): it lights up in a selection colour visible in every theme; its record
  says what it is, what it is drawn from, its specification with sources, what it is made of, and how it attaches to
  its neighbours, both ways.
- **Outer vessel** (H) beside Cutaway hides or restores the enclosing shell without moving the camera.
  Configure `MACHINE_DOCS.VESSEL_VIEW` for each machine using [the workspace guide](references/spm1-workspace.md#outer-vessel-visibility).
  Keep the shell inspectable. Omit the control when the model has no enclosing vessel.
- **Explode** moves the groups apart along sensible directions; a **spread** slider sets how far.
- **Inspect** a part on its own: the rest turns to a faint ghost (or hides), the part lifts out a little, and the
  camera glides to frame it in the free part of the view. A part that exists many times (8 coils, 18 coils, 440
  modules) can be seen all at once or one piece at a time; pieces are named by where they sit.
- **Take apart** splits one piece into its real sub-parts (flange, gasket, bolts, nuts, glass) along the directions
  they really come off, optionally **step by step** in the documented order, with the order's certainty shown.
- **Sheets**: hovering a sub-part previews its sheet, clicking keeps it; one leader line ties the sheet to the
  sub-part on screen, drawn only while nothing moves. A click never closes a sheet; Esc steps back one level.
- **Links**: the address holds the state (part, piece, sheets, apart, step, view, theme), so any view can be shared
  and Back works.
- **Four MinimaK workbench themes** shipped out of the box via the `#looks` radio menu: **Colour** (`lab`, default), **Greyscale** (`greyscale`), **Blueprint** (`blueprint` with `#draft` frame & title block), and **Hologram** (`dark`). `assets/workbench/` parameterizes `SCALE` (`cm` or `m`), generates per-theme thumbnails (`dark`, `greyscale`, `blueprint`), and ships a generalized `checks/pack.mjs [output.html]` that inlines every local stylesheet and script (including split `data-*.js`, `*-curves.js`, and `joints.js`).
- A **test API** on `window` and check suites that drive the page in headless Chrome.
- The workbench also ships **Install** with print and CSV, a **Lawson** chart, voice commands and hand control. Every
  machine in the hub keeps them. See `references/shared-features.md`.
- Later, when the users need them: a grounded assistant, AR/VR, CAD export. These are add-ons; see "Build first, defer".

## The rule everything rests on: never invent machine data

The page is trusted only if a reader can tell, for every number, whether it is published, read off a photo, taken
from a standard, worked out, or picked for the drawing. The SPM1's owner wrote this into the project's ground rules
("Don't invent specs; a number that isn't published stays marked that way"), rejected a mock-up's made-up figure
("112 turns"; the real coils have 50), and once had the whole model rescaled because coil sizes picked by eye did not
match a photo. So:

1. **Every value row carries an evidence tag** (table below). A row with no tag fails the data check.
2. **A part's `basis`** (published spec, photos, a guess) says how far to trust its drawn *shape and position*; it is
   separate from the row tags, which are about *numbers*. Show it as "Drawn from: …".
3. **Unknown stays unknown.** Leave the value empty with `awaiting` so it reads **Awaiting owner data** on screen, on
   paper and in exports. A plausible number with no source is worse than a gap, because the next reader copies it.
4. **Everything is Reference only.** The page, its printouts and any export say so. It identifies parts and checks
   kits; it is never a fabrication drawing or an approved procedure.
5. **A number you remember is not sourced** until you have opened the page that states it. Tag it `verify` while
   drafting; `scripts/check-data.mjs --release` fails while any `verify` tag is left.
6. **Never a source:** AI-generated mock-ups and renders (map their controls to real features, never copy their
   figures), a language model's answer (a local model once described a ConFlat seal wrongly), fan models, forum
   guesses, Wikipedia (a lead to a primary source at most), and documents you may not publish.

| Tag | Shown as | Means | SPM1 example |
| --- | --- | --- | --- |
| `S<n>` | Published · S<n> | Stated in source S<n> | Major radius 230 mm (S2) |
| `std` | Standard reference | Follows a standard or catalogue; the machine's own part is not published | M8 bolts for DN160CF |
| `measured` | Photo measurement | Measured on a photo through a calibrated camera; method written down | TF copper band 50 mm |
| `photo` | Photo estimate | Placed or scaled by eye from photos | Gauge port ≈ DN63CF |
| `derived` | Derived | Worked out from tagged numbers; show the formula | Vessel volume ≈ 25 L |
| `assumed` | Assumed | Not published; picked for the drawing, and the text says so | TF winding build 20 mm |
| `awaiting` | Awaiting owner data | Needed, given by no source; no value is shown | Bolt torque, leak acceptance |
| `verify` | To verify | Drafting only: not yet checked against its cited page (the starter's demo values) | fails `--release` |

Read `references/sources-and-evidence.md` before entering any value (the source ledger, ranking sources, photo
measurement, conflicting sources), `references/data-model.md` for the data contract, and `references/owner-data.md`
when the lab sends drawings.

## The rules that cost the most to learn

Each has a reason; when a situation is not covered, reason from the why.

1. **Reference only, and owner material stays private.** Drawings and data the lab sends go in a git-ignored folder,
   are never pushed, and only values the owner allows are published. *Why:* the model is assembled from public
   figures; the repository may be public; owner drawings may be confidential.
2. **Hardware true before magnified views.** Flanges have bolt holes, nuts are bored, a gasket sits between two
   flanges, a bolt is long enough to pass both flanges and take its nut. *Why:* the user caught each of these as soon
   as take-apart made them visible ("the nuts should have holes to fit the bolts in"). Taking apart magnifies every
   lie in the geometry.
3. **Take apart means real sub-parts along real directions**, not a cut in half and not a uniform scatter. *Why:* the
   first version "just cuts everything in half"; the user wanted the bolts and pieces the description talks about.
4. **Give the machine the screen.** Panels never cover the part being read; framing uses the free rectangle, not the
   canvas. *Why:* sheets on top of the figure, a machine pushed to one side and a view that shrank were the layout
   complaints that kept coming back.
5. **The view never turns by itself.** After an action the user took, the camera may glide to re-frame without
   turning: Inspect, picking a piece, Take apart and each step (so nothing flies out of view), Show me, Home, a link.
   Selecting a part and opening or closing a sheet move nothing; any input stops a glide. Turning spins about the
   machine's own axis; a pan never moves that axis. *Why:* an auto-orbit was rejected (motion sickness, and it breaks
   matching the screen to the real machine during a lecture).
6. **Labels never move while someone reads them.** Leader lines and callouts are laid out once the view is still and
   hidden while anything moves. Every dot or line touches what it points at. *Why:* text that slides under the eye
   cannot be read, and a dotted trail that "points nowhere" was removed.
7. **One command, many triggers.** Buttons, keys, links, voice, hand gestures and tests call the same small set of
   action functions. *Why:* every add-on then works for free, and tests exercise the real paths.
8. **Fewer things at once.** The user removed, after trying them: a guided tour, a quiz, a guided analysis, a control
   desk, a radial wheel, a section view, a dotted trail behind moved parts, a night theme and a 360° button. *Why:*
   too many things appearing at once made the page hard to follow. Add a feature when a study task needs it.
9. **Checks are part of the product.** The page exposes its state and actions on `window`; suites print PASS or FAIL
   lines; data-integrity problems are console errors that fail the suite. *Why:* with an 11,000-line page,
   regressions were caught by suites, not by eye.
10. **Show before you commit.** Draft, send screenshots you have looked at yourself, wait for the user, then do the
    final pass. Commit, push and merge only when asked, each as its own request. *Why:* the user decides what ships,
    and several drafts were rejected or reworked after the screenshots.

## Questions to ask the owner (once, together, before building)

Ask at most three, in one batch, and only what you cannot settle from public sources: the user asked agents to ask
less. For everything else take the default, say what you took, and move on; if no answer comes, build on the defaults.

| Question | Default if unanswered |
|---|---|
| Which machine, and which configuration or period? | the operator's current public configuration, named and dated on the page |
| Who uses it, on what, for which tasks? (ask for three to five, such as "find the bolt size and count on the left viewport flange") | students and technicians on laptops and phones: what a part is, where it sits, what it attaches to, its hardware |
| Do you have drawings, photos or measured values, and may values from them be published? | public sources only; gaps read "Awaiting owner data"; any file you send stays private |
| How deep should take-apart go, and where first? | every bolted joint of the parts the tasks name; at ITER scale one sector, one port, one coil |
| Name, theme, hosting | the machine's name; MinimaK workspace with all four themes and Colour selected, any static host |
| How should changes arrive? | a branch and a pull request with screenshots; commit, push and merge only when asked |

## Workflow

Each phase ends with the check suites green and screenshots you have looked at. Every visible change goes round one
loop: restate if ambiguous, draft uncommitted, send screenshots, wait for the user, final pass (checks, README, plan,
in-page help), then commit only as asked. `references/workflow.md` has the loop, what the user's words mean, the final
pass and git habits.

1. **Sources first** (`references/sources-and-evidence.md`). Build the source ledger and a list of every part with its
   count, main sizes and where each comes from. For ITER start from `references/family-tokamak.md`, for W7-X from
   `references/family-stellarator.md`, for anything else `references/family-other.md`. Each gives part inventories,
   leads to public sources and the numbers already known to conflict.
2. **Copy the frame** (`references/frame.md`): `assets/frame/` to the new folder, run its checks once, then fill the slots.
   On an established project keep its renderer and test hook, and read `references/spm1-workspace.md` for the porting checklist.
   Run `scripts/check-data.mjs` after every data edit.
3. **Geometry, largest parts first**, built procedurally from the cited parameters (`references/architecture.md`). Use
   the machine's symmetry: build one sector or field period and repeat it. Compare each part with photos from several
   angles before moving on; the user had the SPM1 measured and rescaled to real size after coils came out too thick.
4. **Interaction** in this order: select, explode, inspect, pieces, take apart, steps, sheets and leader line, links
   (`references/interaction.md`). The frame has all of it; supply the parts, steps and sheets in `data.js`.
5. **Look and layout**: shipped with the frame. Check each theme, the phone inspector, keyboard and screen reader with this machine in it
   (`references/rendering.md`, `references/interaction.md`, `references/taste-catalogue.md`).
6. **Gate, then show.** Pass `references/acceptance.md`, then show the owner and wait.
7. **Detailed Install data** (`joints.js`), if the users assemble or maintain the machine; **add-ons** only when asked
   (`references/addons.md`). The basic Install view comes with the frame.

### Build first, defer

Build in the first version: the sourced data file with tags and the "to verify" banner; procedural geometry with true
hardware, symmetry and instancing; the ink outline pass and all four MinimaK themes; select, explode with spread, inspect,
pieces, take apart, steps; sheets with evidence chips, one leader line, the Esc ladder; links in the hash, the test
API, the check suites and the stacked phone inspector, Install, Lawson, sheets, voice and hand control. The frame
brings all of these; what you build is the data and the geometry that fill them.

| What waits | Why it waits |
|---|---|
| Confirmed hardware, torques and procedures in Install | they need owner data; until then they read "Awaiting owner data" |
| An LLM assistant | it needs stable action functions and data first |
| AR/VR, CAD export | a plan first; real size and CAD are only worth trusting once owner drawings replace estimates |

## Architecture at a glance

One static site, no build step, so anyone can open it, host it anywhere and read it.

```
index.html     markup and one ES module for the viewer, links and test API
workspace.css  shared layout, with fonts.css and a small device stylesheet
data.js        window.MACHINE_DOCS: SOURCES, GROUPS, PARTS, JOINS, ORDER, SUBMAP, SUBDOCS, GLOSSARY, NOT_DRAWN
machine.js     window.MachineGeometry.build(THREE, paint): procedural geometry from one table of dimensions
joints.js      (optional) detailed Install data: joints, kits, owner-data gaps
checks/        scenarios (JSON) and check scripts (plain JS run in the page)
```

- For offline use keep a pinned Three.js build and its licence alongside the viewer. Keep data and geometry
  accessible to Node. Regenerate the portable HTML from the sources with the packer and test it over file://.
- Geometry is code, not meshes: every size comes from a named table entry that carries its source, so changing a
  value redraws the part correctly, and the take-apart directions live in the same code.
- Each drawn thing is a **piece** of a **part** (a coil is one piece of "Field coils"); each mesh in a piece is a
  **sub-part** (winding pack, flange, 12 bolts) with an optional take-apart vector. Identical fasteners are one
  `InstancedMesh`: the bolt ring is the unit you pick; a bolt is named by its place in the ring.
- All behaviour goes through action functions (`select`, `setExplode`, `inspect`, `setApart`, `setStep`, `keep`,
  `back`, `setTheme`…) exposed on `window.__app`. The page renders on demand: no frame while nothing changes.
- The SPM1 itself names these `SPM1_DOCS` and `window.__spm1`; read its `index.html` by searching, not end to end.

Read `references/architecture.md` before changing the file layout, the data or geometry contract, actions or links.

## Rendering at a glance

Three passes: an **ink pass** writes view normals, a lit flag and a mesh id with depth; a **colour pass** draws the
materials; a fullscreen **post pass** finds outlines from depth jumps (the threshold scales with the view), creases
from normal changes and part borders from id changes, and draws the selection inside the lit silhouette. Back faces of
closed solids read as cut surfaces, the ghost is an x-ray material without its fasteners, inner lines fade as you zoom
out and line widths stay constant in pixels. Each theme picks its selection colour for contrast against its own
palette and against every material colour. Read `references/rendering.md` before touching shaders or themes.

For plasma, [match the discharge](references/rendering.md#plasma-appearance) to the machine and operating
phase. Check working gases and visible-light footage before choosing colour, transparency and where the glow
is strongest. Document uncertainty and adapt the WEST example and its pixel checks to the target.

## Interaction at a glance

| Action | Trigger | Settled behaviour |
|---|---|---|
| Select | click, list, search, link | lights the part; record and address update; the camera stays |
| Explode | button, `E`; spread slider | groups move along their own vectors with a stagger |
| Inspect | double-click, list button, link | ghost the rest, lift the part out, glide to frame it in the free rectangle; pieces `‹ All ›` |
| Take apart | `T` | one piece at a time; sub-parts move along their vectors; the view re-frames without turning; welded parts say so and stay |
| Steps | `‹ Step n/N ›` | from the documented order, with its tag (often "assumed") |
| Sheets | hover previews, click keeps | never closed by a click elsewhere; one leader line while still |
| Back | Esc | step, then apart, then all pieces, then leave inspect, then clear the selection; never closes a kept sheet |

Read `references/interaction.md` for the camera, picking, pieces, sheets, leader lines, links, keyboard, touch,
accessibility and the decisions the SPM1 settled, so you do not reopen them.

## ITER and W7-X: what changes at scale

The SPM1 had 29 parts and 71 pieces. A big machine has thousands, so:

- **Build one symmetry unit and repeat it** by rotation about the machine axis: a vessel sector of a tokamak, a field
  period of a stellarator. In a stellarator each period is two half-modules, and the second is the first **turned**
  180° about a horizontal axis in the symmetry plane: (R, φ, Z) → (R, −φ, −Z), a rotation with determinant +1. Never
  mirror it; a mirror builds coils of the wrong handedness.
- **Instance identical parts** (blanket modules, divertor cassettes, bolts, coil cases) and pick a **family** as one
  part with pieces named by place (sector, row, column), not hundreds of list rows.
- **Explode and take apart by symmetry unit:** explode moves sectors or modules first; inspect one; take apart one
  representative piece while the others stay as ghosts.
- **Non-planar coils** are swept along a 3D centre line with rotation-minimising frames, from published filament data
  where it exists; the starter's `sweepClosed` does this for a demonstration shape.
- **Picking and ids must scale:** GPU id picking or a BVH instead of many raycasts, ids wider than 8 bits, level of
  detail (hide fasteners when zoomed out), and a frame budget you measure.

Read `references/scale-iter-w7x.md` for the mechanics, and the family file for the machine's parts and sources, before
building ITER, W7-X or anything with more than about 50 parts. Every machine number in the family files carries a
status (read on a named page, reported, or conflicting); re-read the page before you cite it.

## Checks

`scripts/check.mjs` serves a folder, drives it in headless Chrome over a pipe (no port, no npm packages; Node 18+ and
an installed Chrome, Chromium or Edge) and counts the PASS, FAIL and WARN lines your check scripts return. Console
errors, uncaught exceptions and failed requests are FAILs.

The frame includes every check below, already in place; `references/frame.md` lists its commands. For a project without the frame copy `scripts/check.mjs` and
`scripts/check-data.mjs` into `checks/` (beside the starter's own suite), `scripts/matrix.mjs` and `scripts/checks/*.js`
into `checks/gate/` (so the two `common.js` files never collide). Then, from the site folder:

```
node checks/check-data.mjs data.js --cite-file index.html   # data contract and evidence tags; --release before sharing
node checks/check.mjs . checks/smoke.json out/smoke          # the starter's suite, grown with each feature
node checks/gate/matrix.mjs --themes lab,greyscale,blueprint,dark --quick > out/gate.json          # gate scenarios: layouts, contrast, provenance
node checks/check.mjs . out/gate.json out/gate               # run them; drop --quick for the full matrix
```

The starter suite covers data integrity, home framing, picking every part, select, inspect framing, take apart and
steps, the leader line ending on its sub-part, the link round trip, the Esc ladder, desktop, tablet and phone layouts,
controls cut or covered, a 12 px text floor, touch targets and frame rate. Add a check with every feature. Wait for an
observable "still" state, never a fixed time. Run suites one at a time and never edit files while one runs: three
suites run at once once produced 189 false failures. Read `references/testing.md` before writing a suite or when a
check is flaky.

Green scripts are not acceptance on their own. `references/acceptance.md` is the gate a build passes before anyone
sees it; each item says whether a script, a screenshot or a person checks it. Say plainly what headless cannot tell
you: feel, real touch hardware, screen readers, other browsers, a webcam. If your harness cannot run a browser, say
so, mark visual claims as unchecked and give the user the command to run.

## Taste: what the user corrected

`references/taste-catalogue.md` has every rule with an id, its reason and the evidence it came from;
`references/anti-patterns.md` lists what each mistake looks like and what to do instead. The ones a first build breaks
most:

- A considered frame: sentence-case labels, no tracked capitals, no monospace captions, one typeface, a 12 px text
  floor, a calm neutral background, a proper title.
- Glass is clear; nothing glows unless it carries energy (the plasma), and the plasma is off while the machine is
  apart.
- A selection colour no part already has, laid on like thin coloured glass; thin lines; hover says "you are here"
  without showing the inside.
- Real scale: thicknesses and radii measured, not eyeballed; hardware that makes mechanical sense when taken apart.
- One calm speed for every move; the camera never snaps, never auto-orbits, and stops the moment the user grabs it.
- The user decides what stays open; sheets never open on top of the part they describe.
- A fix made in one theme is made in every shipped theme.
- When the user gives a mock-up picture: follow its layout in every theme, map its controls to real features, drop
  the rest, and never copy its figures or text.

## Working with the user and other agents

- Follow the loop in `references/workflow.md`: restate, draft, screenshots, confirm, final pass, commit only as asked.
- Read what the user's words ask for: "mock it up" and "only suggest" mean no commit; "plan only" means no edits;
  "commit", "push and open a PR" and "merge" are three different requests.
- Screenshots are of the settled real page, in every layout and theme touched, looked at by you before they are sent.
- Keep plans in `PLAN-n.md` with settled decisions and rejected ideas, so a later session does not reopen them, and
  leave a handoff note when you stop mid-task.
- One agent per branch and worktree; fetch and compare with the main branch before starting; never a bare `git stash`
  where worktrees share a repository; check the files, not the log, before claiming a feature exists.
- Keep an `AGENTS.md` (start from `assets/AGENTS.template.md`) with how to run the page and checks, the data rules and
  the git rules, so Claude Code, Codex and Antigravity start from the same rules.
- For big design questions, several agents drafting and then critiquing each other's designs worked well
  (`references/multi-agent.md`); without sub-agents, write the alternatives yourself and critique them honestly.

## Portability

The skill names capabilities, not tools:

- **Run the checks:** any shell with Node and a Chromium-family browser (Claude Code's Bash, Codex's shell,
  Antigravity's terminal). With only a built-in browser, follow the manual column of the acceptance gate.
- **Look at the screenshots:** open the PNGs with your image-reading tool or browser pane.
- **Draft first:** a still from the checks, a quick HTML variant, or an image; whatever the owner can see fast.
- **Several reviewers:** if your harness can start sub-agents, give each a persona from `references/acceptance.md`;
  if not, do the passes yourself, one persona at a time.
- **Web research:** any fetch or search tool. Some agency pages refuse automated fetches; use partner agencies' pages
  or published papers instead, and cite only what you actually read.

## Reference map

| Read | When |
|---|---|
| `references/workflow.md` | at the start of a session; before showing anything; before any git command or handoff |
| `references/sources-and-evidence.md` | before entering any value; when sources disagree |
| `references/data-model.md` | when writing `data.js`: every field, the tagged take-apart order, sheets, glossary |
| `references/owner-data.md` | when the lab sends drawings, measurements or permissions |
| `references/family-tokamak.md` | ITER, JET or any tokamak: inventory, sources, known conflicts |
| `references/family-stellarator.md` | W7-X or any stellarator: coils, symmetry, coil data, island divertor |
| `references/family-other.md` | spherical tokamaks, small lab devices, mirrors and linear machines |
| `references/scale-iter-w7x.md` | any machine with many identical parts or non-planar coils |
| `references/architecture.md` | file layout, data and geometry contracts, actions, links, test API |
| `references/rendering.md` | plasma appearance, shaders, themes, ghost, cut faces, selection colours |
| `references/interaction.md` | camera, picking, inspect, take apart, sheets, labels, keys, touch, layout |
| `references/testing.md` | writing checks; flaky checks; before calling a phase done |
| `references/acceptance.md` | the gate before showing anyone; review personas; exemptions |
| `references/taste-catalogue.md` | before building the frame, materials, selection or motion; when feedback touches looks |
| `references/anti-patterns.md` | when reviewing a build or a screenshot |
| `references/shared-features.md` | before building and before publishing: what every machine in the hub must have |
| `references/addons.md` | detailed Install sheets, print and CSV, voice, an assistant, hand control, AR/VR, CAD export |
| `references/multi-agent.md` | when several agents draft, critique or hand work to each other |
| `references/frame.md` | first, for every new machine: the slots, the shape and data kits, the checks, how to change the frame |
| `references/spm1-workspace.md` | how the interface works, and porting it to a site built before the frame |
| `assets/frame/` | **starting point for a new machine**: all shared code, with a demonstration tokamak in the slots |
| `assets/workbench/` | WEST as a worked example of full data; not a starting point |
| `assets/starter/` | smaller placeholder torus for studying the engine and legacy interactions |
| `assets/AGENTS.template.md` | the shared rules file for a new project |
| `scripts/` | `check.mjs` (browser driver), `check-data.mjs` (data), `matrix.mjs` and `checks/` (gate checks) |

## Before you call a version done

- [ ] The assembled, selected, isolated, detailed and phone views match the chosen reference. Search for stale names, evidence, download labels, counts and device-specific test fixtures.

- [ ] Every value on screen has a source id or an honest tag; `check-data.mjs` passes; no `verify` tag is left in a
      release.
- [ ] Every page, print and export says "Reference only"; nothing confidential is in the repository.
- [ ] The suites pass with no console errors at desktop, tablet and phone sizes, and you looked at the screenshots.
- [ ] Take apart shows true hardware: holes, bored nuts, gaskets, bolt lengths.
- [ ] The view never turns by itself; labels are drawn only while still; every line ends on its part.
- [ ] All four MinimaK themes ship unless the owner explicitly requests a subset. Run the same suite on each.
- [ ] The header, favicon and overview depict the target device. Check them at actual size on desktop and phone, including the offline file.
- [ ] The vessel button, H, component list and shared link agree. Hidden shells stay out of picking and ghost views.
- [ ] Links reproduce what is on screen; Back works.
- [ ] `references/acceptance.md` is passed, including the items a person checks.
- [ ] The README lists the controls and how to run the checks.
