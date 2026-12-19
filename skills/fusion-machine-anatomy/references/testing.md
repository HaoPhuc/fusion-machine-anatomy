# Testing: the driver, check suites, layouts, performance, review panels

The SPM1 page grew to about 11,000 lines; what kept it working was a test API on `window`, a headless-Chrome driver
and suites that print one PASS or FAIL line per promise. This file explains how to do the same from day one.

Contents: 1 The driver · 2 Writing checks · 3 What to check · 4 The release gate: data, gate suites, matrix ·
5 Layouts and devices · 6 Performance · 7 Screenshots and review panels · 8 Flaky checks · 9 Without a browser

## 1. The driver (`scripts/check.mjs`)

```
node scripts/check.mjs <site-folder> <scenarios.json> [out-folder]
```

- Serves the folder on a free local port (never outside the folder), finds Chrome, Chromium or Edge (or
  `CHROME_PATH`), and talks to it over `--remote-debugging-pipe`: no port to collide, no WebSocket package, no npm
  install. Node 18 or later.
- Each scenario gets a fresh tab with its own size, pixel ratio, touch emulation, colour scheme and reduced-motion
  setting. Storage is cleared and the scenario's `setup` runs on a blank page of the same origin, then the site loads
  with the scenario's `hash`. (Clearing on the site and then changing only the hash does not reload the page; an
  early version of the driver did that and silently kept the previous scenario's theme.)
- It waits for `ready` (default `window.__app && window.__app.ready()`), then runs the steps: `js` and `jsFile` (code
  run in the page as the body of an async function), `wait`, `keys` (with modifiers like `Shift+Tab`), `move`,
  `click`, `dblclick`, `rclick`, `wheel`, `drag`, `tap`, `shot` (optionally clipped), `media: "print"`, `pdf` (with a
  page-count range). Coordinates can be page expressions such as `"__app.screenPointOf('coils')"`.
- Lines a step returns that start with PASS, FAIL or WARN are counted. A thrown error, a console error, an uncaught
  exception, a failed request (a 404 included) and a page that never becomes ready are FAILs. `allowConsole` lists
  regexes for messages a scenario expects. The exit code is 1 on any FAIL, so it can gate a merge.
- `CHECK_FLAGS` adds browser flags (for example `--use-angle=swiftshader` to test software rendering, or
  `--no-sandbox` where a sandboxed browser cannot start or print). `CHECK_VENDOR` answers requests to other hosts
  from a local folder, for sandboxes without network (the CDN copy of three.js, fonts).
- Each run uses its own browser profile in the system temp folder and removes it at the end: it closes the browser,
  waits for it to exit, retries the removal, and if Windows still holds the files locked, leaves a small background
  sweep that removes them within two minutes.

The SPM1's own driver, `review-panel/shot.mjs` in its repository, is the larger ancestor of this one.

## 2. Writing checks

- **Ask the page, do not scrape it.** Checks call the test API (`__app.inspect('coils')`, `__app.iso.part`,
  `__app.screenRectOf(id)`, `__app.pickAt(x, y)`) and read the DOM only for what the user reads (captions, records,
  button sizes).
- **Wait for an observable state, never a fixed time.** The starter's `settle()` waits until `__app.still()` is true
  for three frames in a row. `still()` means no glide, nothing moving, the overlay laid out and the address up to
  date. A fixed wait fails on a slow machine and wastes time on a fast one; the SPM1 had to raise one reduced-motion
  wait from 80 ms to 300 ms under software rendering before it switched to observable readiness (its `settled.js`
  waits for the first draw, fonts and two stable frame intervals).
- **Run most scenarios with reduced motion** for determinism, and keep at least one with motion on (glides, follows,
  the overlay hiding while moving).
- **One promise per line**, phrased as the promise: `PASS the leader ends on the sub-part itself (12 bolts)`. Put
  the measured value in the line so a failure explains itself.
- **Shared helpers** (`checks/common.js`: `ok`, `warn`, `settle`, `freeRect`, `inside`) are joined in front of each
  check file by a `jsFile` list; the last file ends with `return out`.
- **Warnings for debts.** `WARN values still tagged verify: 14` keeps the debt visible without failing the build;
  `check-data.mjs --release` turns it into a failure when it is time to release.

## 3. What to check

Start with the starter's suite (`assets/starter/checks/`) and add a check with every feature:

| Area | Examples |
|---|---|
| Data | every part has a list row and is drawn; integrity errors in every section, uncited sources included (they are console errors, so any scenario fails); the count of values still tagged `verify` matches the banner; an `awaiting` row reads "Awaiting owner data" with no number |
| Framing | home frames the whole machine in the free rectangle; inspect frames the part below the inspect bar; exploded at widest spread still framed |
| Picking | a sweep of the view finds every part; near-miss picking hits the smallest part |
| Actions | select writes record and address; inspect opens the bar; take apart focuses one piece; steps caption and tag |
| Overlay | one leader line once still; its end picks the same sub-part; hidden while moving |
| Links | the address carries part, piece, sheets, apart, step, view, theme; applying it restores the state; Back steps between parts |
| Keys | the Esc ladder rung by rung; single-letter toggles; nothing fires while typing in search |
| Themes | only shipped themes are offered or opened by a link; the choice persists; an unshipped theme still draws through the test API; selection visible (sample pixels inside a lit part) |
| Layout | no sideways scroll; the view and the free view keep most of the window; no control cut by the window or covered at its centre; no text under 12 px; the record's title and a kept sheet's header in view; 44 px targets on touch; every button named; live region present |
| Phone | the bottom sheet peeks (top at 55 to 80% of the window); the inspected part is framed above it with nothing over it; the record comes first; pulling the sheet up does not move the camera |
| Install (later) | joint kit totals; print page count; CSV columns; "Awaiting owner data" on screen, paper and CSV |

The SPM1's suites, for scale: a strip and inspect suite of several thousand checks generated over every part, piece
and sub-part (`strip-check`), a desk suite (`desk-check`), a guide suite that walks the help (`guide-check`), an
Install suite with data, keyboard, layout, print and screen files (`install-check`), and voice and hand suites that
feed synthetic speech results and synthetic hand landmarks (`voice-check`, `hand-check`).

**Generate checks from data.** For every part, piece and sub-part, assert that it is drawn, pickable when inspected,
has a sheet or an honest "no sheet" note, and that its take-apart vector moves it away from its neighbours. This is
how the SPM1's largest suite was built, and it catches geometry mistakes no one would test by hand.

## 4. The release gate: data, gate suites, matrix

The starter's suite proves the page keeps its promises while you build. Before showing a build, and again before a
release, run the gate as well (`acceptance.md` says what it must pass and which items need a screenshot or a hand):

| Tool | Runs in | What it checks |
|---|---|---|
| `scripts/check-data.mjs data.js [--cite-file index.html] [--release]` | Node, no browser | the data contract alone: every row tagged, tags known, `awaiting` rows without a value, sources cited and dated, joins for every connection, the tagged take-apart order, SUBMAP and SUBDOCS. `--release` fails while any `verify` remains |
| `scripts/checks/layout.js` | the page | inside the window, reachable, nothing covered, no text under 12 px, the view's share of the window |
| `scripts/checks/contrast.js` | the page | text contrast against the solid backgrounds behind it; text over the canvas is listed for a screenshot |
| `scripts/checks/provenance.js` | the page | the data against what is drawn: every part drawn or listed as not drawn, orders and SUBMAP naming drawn sub-parts, the verify count; sane meshes and pieces named by place |
| `scripts/matrix.mjs` | Node | writes a scenarios file that runs those three suites at the window sizes, themes, phones, motion and deep links of the acceptance matrix; `--quick` while iterating, `--exempt` for intended behaviour, with a reason each (the release gate for `verify` is `check-data.mjs --release`) |

**Where they go in a project.** The starter's own checks stay in `checks/` (`common.js`, `smoke.js`, `layout.js`,
`explode.js`, `phone.js`, `smoke.json`). Copy the gate suites and `matrix.mjs` to `checks/gate/`, so the two
`common.js` and `layout.js` files never clash, and `check.mjs` and `check-data.mjs` to `checks/`. Both
sets run on the one driver:

```
node checks/check-data.mjs data.js --cite-file index.html
node checks/check.mjs . checks/smoke.json out/smoke
node checks/gate/matrix.mjs --quick > out/gate.json && node checks/check.mjs . out/gate.json out/gate
```

Run them one at a time, and read every FAIL: fix it, or exempt it with the reason it is intended.

## 5. Layouts and devices

Run the layout checks at least at:

| Scenario | Size | Why |
|---|---|---|
| desktop | 1440 × 900 | the main target |
| small laptop | 1366 × 768 | the SPM1's student critic; the panel squeezes the view here first |
| tablet | 820 × 1180, touch | a tablet at the bench |
| phone | 390 × 844, pixel ratio 2, touch | the bottom sheet that peeks; one-row bars that scroll sideways |
| beamer | 1280 × 720, text 2× | a lecturer at a projector |

Plus keyboard only (Tab through everything, Esc ladder), reduced motion, and each theme at the desktop size.

## 6. Performance

- The motion scenario in the starter counts frames during a glide and reports fps and the worst frame; it warns
  under 30 fps.
- Measure on a real GPU and under SwiftShader (`CHECK_FLAGS=--use-angle=swiftshader`). The SPM1 reported both in
  commit messages (about 165 fps on the GPU, about 4 fps in software for the same views), which is how a shader
  change that dropped software rendering to 0.8 fps was caught and fixed.
- Expose draw calls and triangles (`renderer.info.render`) in the test API at scale and warn when they grow past the
  budget (`scale-iter-w7x.md` §6).
- Idle cost should be zero: with nothing moving, the frame loop draws nothing. A check can count draws over a second
  of idling.

## 7. Screenshots and review panels

- **Look at every screenshot you take.** A check proves a number; only a picture shows an inside-out face, a bolt
  through a flange, or a line where none should be. Compare with photos of the real machine from similar angles.
- **Before and after** for every visual change, in every theme touched, at desktop and phone size; show them to the
  user rather than describing them.
- **Review panels.** Before the SPM1's second big plan, eight critics with personas (a first-year student on a small
  laptop, a vacuum technician, a CAD engineer, an interaction designer, an accessibility auditor, a lecturer with a
  beamer, a film-interface designer, a technician with a tablet and gloves) each used the page against the owner's
  goals, wrote findings and proposals, rebutted each other, and voted on decisions (the D1 to D7 in
  `interaction.md`). If your harness can run parallel sub-agents, this is a strong way to plan a major revision;
  write the personas from the owner's real users.

## 8. Flaky checks

- **Run suites one at a time.** Running several at once on one machine once gave the SPM1 189 false failures: the
  GPU and CPU are shared, frames slow down, and anything timing-based breaks.
- A check that passes alone and fails in a suite usually waits a fixed time; make it wait for `still()`.
- A check that fails only under SwiftShader usually counts on a frame rate; give it an observable condition.
- Console errors from the network (a font or CDN hiccup) are real failures for users too; vendor the files with
  `CHECK_VENDOR` in a sandbox rather than allowing the error.

## 9. Without a browser

If your environment cannot run a browser, say so plainly, mark every visual claim as unverified, and give the user
the exact command to run. Do not describe a screenshot you did not take.
