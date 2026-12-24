# Add-ons: Install sheets, print and CSV, voice, assistant, hand control, AR/VR, CAD export

Each of these came after the core viewer worked, and each plugs into the same action functions (`architecture.md`
§5). The workbench already ships Install, print and CSV, voice and hand control, and every machine in the hub keeps them
(`shared-features.md`). Use §1, §2, §3 and §5 to extend or repair them. Build the rest only when the users need it.

Contents: 1 Install sheets · 2 Print and CSV · 3 Voice commands · 4 A grounded assistant · 5 Hand control ·
6 AR and VR · 7 CAD export · 8 What every add-on must keep

## 1. Install sheets (when the users assemble or maintain the machine)

The SPM1's phase 3 added an Install view: one reference sheet per physical vacuum joint, for finding a joint and
checking its kit, never an approved procedure.

- **Its own data file** (`joints.js`, a classic script like the others):
  - `RELEASE`: configuration, revision, date, status "Reference only", and a note saying what is not covered.
  - `GROUPS`: navigation groups by area and size ("Vessel joints, DN160CF"), explicitly *not* an order of work when
    no procedure is published.
  - `GAPS`: what a bench needs that no source gives, by kind of joint (as-fitted hardware, tightening, leak
    acceptance), shown as "Awaiting owner data".
  - `JOINTS`: one entry per physical joint, keyed to the drawn pieces and to the sub-part sheets.
- **Kits count per joint, not per mesh.** Each kit item names the drawn sub-part it is counted from as
  `[part, piece, sub-part]` with the quantity for this one joint. Where one drawn sub-part holds the hardware of
  several joints, each joint takes its share, and a check asserts the shares add up to the drawn count. Otherwise
  instancing and shared meshes double-count bolts.
- **Link the sheet and the model both ways**: a joint's sheet should lead to that joint on the model (inspect and
  take apart its flanges), and a joint on the model to its sheet. The SPM1's "Open this joint" (on a gasket or a joint
  flange) already shows a whole joint as one sequence: nuts, bolts, flanges apart, gasket out.
- **Every gap shows the same everywhere**: "Awaiting owner data" on screen, on paper and in the CSV.

## 2. Print and CSV

- **Print** builds a print pack (one page or more per selected joint, a cover with the release and its status) and
  calls `window.print()`; `@media print` hides the viewer and shows the pack. Every printed page says Reference only
  and carries the revision.
- **CSV**: one line per joint and kit item, one line per owner-data gap, then kit totals. Write it with a UTF-8
  byte-order mark so spreadsheet programs read units and symbols correctly, and name the file after the revision.
- **Check both**: the driver's `pdf` step prints to PDF and checks the page count range; a check reads `csvOf(ids)`
  and asserts columns, totals and that unknowns stay "Awaiting owner data". If headless printing hangs on a machine,
  a `--no-sandbox` browser flag for your own local page fixed it for the SPM1.

## 3. Voice commands

- **A DOM-free brain** (`voice.js`): it turns a transcript into one validated action, or answers a question from the
  page's own documentation. The page performs the action with the same functions its buttons use. Keeping the brain
  free of DOM and three.js lets a check feed it transcripts directly.
- **Aliases per part**, including common mis-hearings by speech recognisers ("view port", "conflat"); the longest
  exact phrase wins.
- **Answers are grounded**: only from the data files (parts, sheets, joins, glossary, run steps, joints). If the
  documentation does not say, the answer says so; it never fills the gap.
- Speech recognition comes from the browser (the Web Speech API); it is not available everywhere, so the button hides
  itself where it is missing and every voice action has a button or key.
- **Checks** feed synthetic transcripts and assert the resulting action or answer (the SPM1's `voice-check`).

## 4. A grounded assistant (an LLM)

- **An adapter** (`llm.js`, DOM-free) builds a prompt from a digest of the page's documentation, a snapshot of the
  scene (what is inspected, what is apart, which sheets are kept) and short usage guidance; calls a provider the user
  chooses; and expects a structured action plan back.
- **Validate before acting.** Every action in the plan is checked against the real ids (parts, pieces, sub-parts,
  themes, steps) and the allowed verbs before the page runs it; anything unknown is dropped and reported. The model
  never drives the page directly.
- **Keys belong to the user.** The SPM1 let the user pick a provider (several hosted APIs, a local OpenAI-compatible
  server, or a built-in offline mode with no key) and paste their own key; it is kept for the session unless they
  ask to remember it. Never ship a key in the page or the repository.
- **Model names change.** Treat a built-in list of model names as suggestions and let the user type one; a local or
  custom OpenAI-compatible server covers the rest.
- **Grounding rule**: the assistant answers from the digest only; numbers must carry the same source tags as on the
  page, and "Awaiting owner data" stays awaiting.

## 5. Hand control by webcam

- **Lazy and optional.** The hand tracker (MediaPipe tasks-vision, loaded from a CDN with its model file only when the
  user turns hand control on) runs in the page; nothing loads for users who never use it. Ask for the camera only on
  that click, and say that video stays on the device.
- **A DOM-free brain** (`hand.js`) turns landmarks into semantic events (point, pinch, grab, release) with hysteresis,
  and those call the same actions as everything else. Camera coordinates drive a mirrored cursor; finger bends are
  measured in hand-local 3D.
- **Profiles and calibration**: laptop webcam, external monitor, big screen or projector, each with its own active
  area; a short calibration maps the user's reach onto the view, and repeated calibration must not shrink it.
- **Robustness** that real use demanded: handedness and bystander filtering, timeouts adapted to 5 to 15 fps cameras,
  clean exits from each gesture.
- **Checks** replay synthetic landmark sequences (noisy holds, sweeps, stops at 24, 30 and 60 fps) and measure
  cursor movement; they say plainly that they do not measure webcam accuracy (the SPM1's `hand-check`).

## 6. AR and VR

The user asked about letting people see the model at real size in a headset, and whether that needs a new stack.
The SPM1 had not built it when this skill was written; treat this as a plan, not evidence.

- **No stack change is needed for a first version.** three.js supports WebXR (`renderer.xr`, `VRButton`,
  `ARButton` from `three/addons/webxr/`) and the same scene, data and actions can drive it.
- **What changes**: the camera becomes the headset's; the orthographic turntable, the ink post pass (screen-space,
  per eye) and the DOM panels do not carry over. Plan for world-space panels (or a wrist panel), a ray pointer from the
  controller or hand that calls the same `pickAt` logic, and real scale from the geometry's units (cm in the SPM1, so
  scale 0.01 to metres).
- **Real scale is the point**: ITER or W7-X at true size is larger than any room. Offer true scale with teleport, a
  tabletop scale, and a "one sector at true size" view.
- **Comfort**: no camera moves the user did not ask for (D2 matters even more in a headset).
- Prototype the WebXR session on a device the lab owns before promising it; ask the owner which headset.

## 7. CAD export (only with the owner's files)

The SPM1 planned an export for physics and CAD tools (a GLB, one STL per part, a MuJoCo MJCF file, STEP) after
asking the owner for drawings. The plan waits for those files; the order of work is:

1. An intake table of every difference between the owner's data and the current model, for the owner to confirm.
2. Update the geometry and data files with a new source id on each changed value.
3. Export (three.js exporters for GLB and STL can run in a page or in Node from the classic geometry script; STEP is
   the owner's own if they allow it).
4. An export check suite (part counts, units, bounding boxes against the source).

Keep received files in a git-ignored folder, never push them, and publish only the values the owner allows.

## 8. What every add-on must keep

- It calls the existing actions; it adds no second way to change state.
- It works in every theme and degrades cleanly where the browser lacks the feature.
- It has a check suite that runs without the hardware (synthetic transcripts, synthetic landmarks).
- It says Reference only and keeps every unknown as "Awaiting owner data".
- The user guide is rewritten as a whole once a batch of add-ons is in; the SPM1's user asked to leave the guide and
  its PDF alone while add-ons were still landing, and to keep the README and in-page help current instead.
