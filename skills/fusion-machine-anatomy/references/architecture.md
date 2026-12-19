# Architecture: files, data, geometry, actions, links, test API

How the page is put together, and why. The starter in `assets/starter/` follows all of this at small size; the SPM1
repository (`index.html`, `parts.js`, `device.js`, `joints.js`) shows it at full size.

Contents: 1 Why a static page · 2 Files and load order · 3 The data contract · 4 The geometry contract ·
5 State and actions · 6 Panels · 7 Links · 8 The test API · 9 Growing the page

## 1. Why a static page with no build step

- Anyone in the lab can open it, read it and host it: a static host, a file share, `python -m http.server`. Nothing
  to install, nothing to rebuild, nothing that rots when a toolchain moves on.
- The data and geometry are plain scripts a reviewer can read next to the sources.
- three.js loads from a CDN through an import map, pinned to one version (the SPM1 pinned `three@0.160.0` on
  jsDelivr; add-ons such as `three/addons/` resolve from the same pin). Pin it: a floating version changes shaders
  and colour handling under you. A page that must work offline can vendor the same files and change one map.
- Set `THREE.ColorManagement.enabled = false` and write colours as you want them on screen, or decide the opposite
  once and keep to it. The SPM1 chose the former so theme colours in CSS and in shaders match exactly.

Splitting into ES modules without a bundler is fine (`<script type="module" src="camera.js">`); what matters is no
build step and no dependency the next person has to install.

## 2. Files and load order

```
index.html   <html class="t-drawing">                        theme class set before first paint (see below)
             <script> pre-paint theme from localStorage </script>
             <style> tokens per theme, layout, breakpoints </style>
             markup: top bar, banner, view (canvas, inspect bar, tooltip), panel (search, list, record), overlay svg,
                     live region
             <script src="data.js">     window.MACHINE_DOCS (classic)
             <script src="machine.js">  window.MachineGeometry (classic)
             <script type="importmap"> three pinned </script>
             <script type="module"> the app </script>
checks/      smoke.json, common.js, smoke.js, layout.js, explode.js ...
```

- **Pre-paint theme.** A tiny inline script reads the saved theme and sets the class on `<html>` before the body
  paints, so a blueprint user never sees a flash of the light theme.
- **Classic scripts for data and geometry.** They put one object on `window`, so they load from `file://`, in a check
  page, in a print page, or in Node (`globalThis`) for exports, without the renderer.
- **The app module** reads both, builds the scene, wires the controls and exposes the test API last.
- **A fallback**: if WebGL fails, hide the canvas and say so; the list, records and sheets still work.

## 3. The data contract (`data.js`)

The starter's `data.js` (one global, `window.MACHINE_DOCS`; the SPM1's is `SPM1_DOCS`) carries the whole contract
the SPM1 ended with; keep every section even while it is short, because a field the starter lacks becomes a feature
nobody builds. `scripts/check-data.mjs` checks this contract in Node.

```
SOURCES   [{ id: 'S1', short, title, who, url, date, accessed, gives, background? }]   date: version or publication
GROUPS    [{ id, name }]                                              list headings, in machine order
PARTS     [{ id, name, group, basis, count?, countNote?, what, specs: [[label, value, tag]],
             piecesHead?, pieces?: { pieceLabel: [[label, value, tag]] }, know?, sources?: [sourceId], connects }]
JOINS     [[partA, partB, 'how they attach, read from either side', [tags]]]
ORDER     { partId: { tag, steps: [{ subs: [subName], say }] } }    the take-apart order and how sure it is
SUBMAP    { 'part|sub' or '*|sub': sheetId }                          which sheet a drawn sub-part shows
SUBDOCS   { sheetId: { title, material, rows: [[label, value, tag]], note } }   sheets of sub-parts
GLOSSARY  [{ id, term, def, match: /regex/ }]                         the first use in a text opens the definition
NOT_DRAWN [[name, why, tag]]                                          what exists but is left out, and why
```

Rules that keep it honest:

- **Every row is `[label, value, tag]`**, in specs, pieces, sheets, joins and the not-drawn list alike. The tag is a
  source id, one of the evidence words (`measured`, `photo`, `std`, `derived`, `assumed`, `awaiting`, `verify`), or a
  list of them (`['S7', 'verify']`); a row with no tag is an error. The words are defined in `data-model.md` and
  `sources-and-evidence.md`. The page renders each tag as a chip next to the value, so the evidence travels with the
  number everywhere it is shown.
- **`awaiting` has no value.** The value is `null` and the page shows only the chip "Awaiting owner data", on screen
  and in print; a guessed number never stands in.
- **`verify` is counted out loud.** The starter's demonstration values, and any value drafted from memory or from
  this skill, carry `verify` until read on their source. The page shows a banner with the count (`__app.toVerify`),
  the smoke check warns with it, and `check-data.mjs --release` fails while any remain.
- **`basis`** says how far to trust a part's drawn shape: `spec`, `photo`, `assumed`. The SPM1 also let a part give
  different bases to different pieces (a viewport drawn from a DN63CF reference, two from DN100CF).
- **`count`** is how many the machine has (it also appears as a tagged spec row); the page compares it with the
  pieces drawn and says why in `countNote` when they differ (a family drawn as one representative, at scale).
- **Rows that differ by piece** go in `pieces`, keyed by the piece label the geometry gives, under the heading
  `piecesHead` (the SPM1's vessel quarters list which port each carries). Rows that are the same on every piece
  stay in `specs`.
- **Separate "published" from "as drawn".** If the drawing uses a value no source gives, show both rows: the published
  one tagged `awaiting` (no value) and the drawn one tagged `assumed`, or `verify` while it is a draft.
- **Sheets attach to sub-parts, not pieces.** `SUBMAP` maps the exact `'part|sub'` name the geometry gives a mesh to
  a sheet id; `'*|sub'` serves every part with that sub-part, so one DN160CF flange sheet is written once. The
  SPM1 built many sheets with factories (`cfFlange(dn, ...)`, `bolts(...)`, `gasket(...)`).
- **Sources are dated and cited.** A source nobody cites is either marked `background: true` or a sign that its
  numbers never reached the page.
- **Integrity is checked at load.** The starter's `checkData` logs a console error (which fails every suite) for: a
  row with no tag or an unknown one (in every section), a source cited by nothing and not marked background, a
  source without who or title, a part listing a source that does not exist, a `connects` pair without a JOIN, a
  JOIN between parts that do not list each other, a count that differs from the pieces drawn without a note, a
  `pieces` key that is not a drawn piece, a SUBMAP target missing from SUBDOCS, a sheet no drawn sub-part shows, an
  ORDER step naming a sub-part that does not exist, a glossary entry whose match misses its own term, and a part
  documented but not drawn or the reverse. Grow this list whenever a mistake slips through once.

Optional sections the SPM1 grew later: `RUN` (how a run of
the machine works, as steps), the Install data in its own `joints.js` (see `addons.md`).

## 4. The geometry contract (`machine.js`)

```
build(THREE, paint) -> { root, pieces, dims }
paint(geometry, tone, { part })                       -> Mesh            (the page owns materials)
paint.instanced(geometry, tone, matrices, { part })   -> InstancedMesh
piece(part, parent, { label, apart, detach })         -> Group           one physical piece of a part
add(piece, geometry, tone, { sub, ex })                                   a sub-part mesh in that piece
addInst(piece, geometry, tone, matrices, { sub, ex })                     a ring of identical fasteners
```

- **One table of dimensions** (`D` in the starter, `D`, `CF`, `KF` in the SPM1's `device.js`) holds every size, in
  one unit (the SPM1 used cm), each with a comment naming its source or tag. The code below it only combines them.
  Changing a value must redraw everything that depends on it: a bolt length is derived from the two flange
  thicknesses, gasket and nut, never typed separately.
- **Frames.** z up, the machine's axis through the origin, the midplane at z = 0. Build a sector in its own frame
  (middle on +x: x radial, y toroidal) and rotate copies into place. Write helpers that take explicit right-handed
  bases (`basis(x, y, z, origin)`); a left-handed basis turns faces inside out and the cut-face shading will show it.
- **Closed solids, wound outward.** The renderer treats back faces as cut surfaces, so every solid must be closed,
  and an inner wall flipped to face the bore. Extrude annuli with their holes (`THREE.ExtrudeGeometry` of a `Shape`
  with hole paths) so bolt holes really go through.
- **Pieces are named by place**: "Coil at 75°", "Port at 120°", "Sector 3" (use the machine's own numbering where it
  has one). A list of 12 "Coil" rows is useless; "Coil 7 of 12 at 195°" can be found on the real machine.
- **Each piece carries its motions**: `apart` (where it goes when the machine explodes, at spread 1), `detach` (how it
  lifts out when inspected). Each sub-part mesh carries `ex` (where it goes when its piece is taken apart, at spread
  1); `ex = 0` means it stays, which is how a weld is drawn honestly.
- **Instanced fasteners.** A ring of 12 bolts is one `InstancedMesh` with 12 matrices (the SPM1's `circleMatrices`,
  `cfBolts`). The ring is what you pick and what has a sheet; an instance is named by its place ("Bolt 7 of 20").
- **Hardware true**: nuts bored (`hexNut` with a hole), holes in both flanges, bolt length = both flanges + gasket +
  nut + a thread or two. Where the SPM1 needed openings it could not model cheaply, it discarded fragments in the
  shader inside listed `holes`.
- **Cables and hoses that follow both ends** (the SPM1's `stretchLine`) are rebuilt every frame from their two end
  points, so they stretch when parts explode instead of tearing loose.
- **Shared geometry.** Repeated sectors and pieces share one geometry; only the transform differs. This is what lets
  a big machine fit in memory (see `scale-iter-w7x.md`).

## 5. State and actions

Two plain objects hold everything the user can change:

```
state = { explode, spread, select, selPiece, hover, ... }                       the assembly
iso   = { part, focus, apart, apartSpread, step, context, pins, hot, history }   inspect mode
```

- **Only action functions write them**: `select`, `setExplode`, `setSpread`, `inspect`, `endInspect`, `setFocus`,
  `stepPiece`, `setApart`, `setStep`, `setGhost`, `keep`, `unkeep`, `back`, `setTheme`, `homeView`. Buttons, keys,
  pointer handlers, links, voice, hand gestures and tests all call these. Each action updates the state, refreshes
  what it changed (`refreshPieces`, `refreshLit`, `renderRecord`, `renderIsobar`), announces itself in the live region,
  and marks the frame dirty.
- **Animated values follow their goals**: a piece's detach and take-apart progress, explode progress, spread; each
  frame moves them towards the goal with an exponential follow (instant under reduced motion). The camera has a
  separate goal and either follows it or plays a timed glide.
- **Render on demand.** The frame loop returns early unless something moves or is dirty. A laptop stays cool and the
  "still" state the overlay and the tests rely on is real.
- **Frame where things are headed.** Boxes for framing are computed from the pieces' goal positions
  (`boxOfPiece(pc)`), not their current ones, so a glide that starts while parts move ends on the right framing.

## 6. Panels

- The panel is rebuilt from state by render functions (`renderList`, `renderRecord`, `renderIsobar`), never patched
  by hand in event handlers. Small and predictable; at this size, rebuilding a list is cheap.
- **The record** of a part: its title (name and count, the piece if one is focused) kept in view as the panel
  scrolls, "Drawn from", what it is (glossary terms open in place), the specification table with chips, the rows that
  differ by piece, "Good to know", "Made of" (its sub-parts, each opening its sheet, with "6/6" style counts), kept
  sheet cards, "How it attaches" (each JOIN, readable from either side, each with its tags and a link to the other
  part), its sources and a key to the tags it uses. With nothing selected, the panel says what the page is, lists the
  sources and what is not drawn.
- **Sheet cards** say "Same on all 6" when the sheet holds for every piece, or name the piece when it does not.
- The SPM1 grew floating sheets (drag to float, fold, Fold all, Close all, Tidy); the starter has the phone's bottom
  sheet; see `interaction.md`.

## 7. Links

The address hash carries the state so a view can be shared, bookmarked, and walked with Back and Forward.

```
#part=windows&piece=window-at-300&sheets=12-bolts&apart=1&step=2&view=-56,24,5.57,53.7,-93.1,1.9&theme=drawing
#select=coils&explode=1.6&theme=drawing
```

- Keys: `part`, `piece` (slug of the piece label), `sheets` (slugs of kept sub-parts), `apart`, `step`, `select`,
  `explode` (spread), `view` (az, el, zoom, target x, y, z), `theme`. The SPM1 also had `show` (a Show me highlight).
- **Push a history entry when the part or piece changes; replace it otherwise**, so Back steps between things the
  user looked at, not between camera nudges. Write the link from the frame loop at most a few times a second.
- `applyLink` applies keys in dependency order: theme, explode, part and piece, sheets, apart, step, then view. It
  is also the `popstate` handler, so Back runs the same code a shared link does.
- Unknown or stale values degrade gracefully: a piece slug that no longer matches falls back to the whole part.

## 8. The test API

Expose, on `window.__app` (the SPM1 used `window.__spm1`), what a check needs and nothing the page itself depends on:

```
ready()        true after the first complete draw (fonts loaded, a frame drawn)
still()        nothing glides or moves, the overlay is laid out, and the address matches the screen
state, iso, view, goal, home, docs, pieces, piecesOf
the actions    select, inspect, endInspect, setFocus, stepPiece, setExplode, setSpread, setApart, setStep, stepBy,
               setGhost, keep, unkeep, back, setTheme, homeView, linkOf, applyLink
geometry       boxOfPart(id), insets(), screenPointOf(part, i), screenRectOf(part), pickAt(x, y)
data           toVerify (rows still tagged verify), shipped (the themes this build ships), sheetKey(part, sub)
```

- `still()` is what makes tests deterministic: a check waits until the page says it is still, never a fixed time.
  The SPM1's `settled.js` waited for `hasDrawn`, fonts, and two stable animation-frame intervals.
- `pickAt(x, y)` in client pixels returns `{ part, sub, piece, inst }`, so a check can ask "what is under the end of
  the leader line?" and a sweep can prove every part is pickable.
- `screenRectOf(part)` lets a check prove framing ("inside the free rectangle below the inspect bar").

## 9. Growing the page

The SPM1's `index.html` reached about 11,000 lines in one module. That worked because the module was organised in
commented sections in a fixed order (setup, materials, build, post, draw, camera, state, inspect, panels, overlay,
links, pointer, keys, animation, add-ons, test API) and every feature went through the actions. If you split it, split
along those same seams into ES modules loaded directly, keep the action layer as the only writer of state, and keep
the data and geometry files classic scripts.
