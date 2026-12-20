# Interaction: camera, picking, explode, inspect, take apart, sheets, labels, links, keys, touch, layout

The interaction model the SPM1 settled after many rounds, with the reasons. The starter implements sections 2 to 9
and 11 to 14 at small size.

Contents:
1. Settled decisions (do not reopen them without the user)
2. The camera
3. Picking and hover
4. Select and the record
5. Explode and spread
6. Inspect, pieces and history
7. Take apart
8. Steps
9. Sheets
10. Show me
11. Labels and the leader line
12. Back: the Esc ladder
13. Keyboard
14. Touch
15. Layout: give the machine the screen
16. Accessibility
17. Rejected ideas

## 1. Settled decisions

These came out of a review with several critics arguing in rounds (the SPM1's `PLAN-2.md`). Treat them as the
user's decisions:

| # | Decision | Why |
|---|---|---|
| D1 | The bolt ring is the unit you pick; one bolt matters only as a number in the tightening order | the sheet is the same for all 20; picking one makes targets 20 times smaller |
| D2 | The view never turns by itself; a "Turn to see" button gives the square-on view | motion sickness risk; it breaks matching the screen to the real machine and a lecturer's narration |
| D3 | Highlighting is one command, "Show me", with several triggers; double-click is never the only one | discoverable, keyboard-reachable |
| D4 | The fitting order lives inside Take apart as `‹ step n / N ›`, not a separate player or mode | no new mode to learn |
| D5 | Labels never move while read: hidden while the camera moves, laid out when it stops; one leader line from the sheet to its sub-part. *Superseded in part:* the names on every part at rest, and their Labels button, were removed later; only a selected part is named | readable at any zoom and text size |
| D6 | The selection is visible in every theme at 3:1 or more against the unlit material | it is the one thing that must always read |
| D7 | The hardware is made true before the views that magnify it ship | take-apart exposes every missing hole |

Everything works in every theme: an earlier hologram-only feature was dropped because the hologram makes copper and
steel the same blue.

## 2. The camera

- **An orthographic turntable**, z up: state `{ az, el, zoom, target }`; the camera sits at `target + dir * DIST`
  looking at the target. A drag turns azimuth and elevation (elevation clamped to about ±85°); right-drag or
  Shift-drag pans; the wheel zooms towards the pointer, so what is under it stays under it; zoom is clamped (SPM1
  0.3 to 120 times home).
- **Turning spins about the machine's own axis where it now sits.** A pan moves the target in the view plane, so
  after a pan, turning spins the machine in place; it never swings round some other point. The user asked for
  exactly this ("moving it around shouldn't move the axis").
- **Goal and view.** Input changes the goal; each frame the view follows it exponentially (instant under reduced
  motion). Explicit actions (Inspect, Done, Home, a link) play a **timed glide** (about 0.8 to 1.2 s, eased) from the
  current view to a new goal. Any input during a glide stops it where it is.
- **Framing uses the free rectangle**: the view minus the inspect bar, floating sheets and anything else on top
  (`insets()`), with a padding factor (about 1.2 for a whole part, 1.35 for one piece). The camera frames the box
  the pieces are headed for, including the resting position, so the part never leaves the frame while it lifts out.
- **Home** frames the whole machine (exploded or not) from a fixed azimuth and elevation. The first home **waits for
  room**: a view framed while the layout is still zero-sized lands far off to one side ("why is the machine on one
  side of the screen" was a real bug).
- **The view never turns by itself** (D2), but it may **re-frame** after an action the user took, without turning:
  picking a piece glides to it, Take apart and each step re-frame so nothing flies out of view (the SPM1 uses a 0.8 s
  glide for Take apart), and Show me frames its sub-part. Selecting a part and opening or closing a sheet move
  nothing. When the user has turned the view, explode and spread leave it alone; until then home keeps the whole
  exploded machine in view.
- **No automatic rotation by default.** The SPM1 ended with automatic rotation off at start, behind a button that
  starts and pauses it; any input, keyboard focus included, stops it. Leave it out, or make it opt-in the same way,
  and never run it under reduced motion.
- **Turn to see** glides to the view square-on to the take-apart direction, on request only.

## 3. Picking and hover

- Raycast against the solids that are visible and not ghosts. Use `instanceId` to name a fastener ("Bolt 7 of 20"),
  but select the ring (D1).
- **Near-miss picking**: if the ray hits nothing, try a ring of rays around the pointer (SPM1: 12 px with a mouse,
  24 px on touch) and take the smallest part found, so a bolt ring or a thin gasket can be hit without pixel aim.
- A click is a press and release within a few pixels (about 6 px mouse, 10 px touch); anything more is a drag.
- **Hover** lights the part at about a third of the selection's strength and shows a small tooltip with its name and
  piece. Hover is computed in the frame loop from the last pointer position, at most once a frame.
- **Touch**: a loupe (a magnified inset around the finger) helped hit small parts in the SPM1.

## 4. Select and the record

- A click (or a list row, search, `I` key target, link) selects a part. Selection lights the part, fills the record
  and writes the link. It does not move the camera.
- The **record** shows: name and count; the focused piece if any; "Drawn from" (spec, photos, assumed); what it is;
  the specification table with evidence chips; "Made of" (each sub-part with "6/6" counts, each opening its sheet);
  kept sheet cards; "How it attaches" (each JOIN, read from this side, with its tags and a link to the other part).
- **Search** filters the list by name, description and spec values ("M8", "DN100") and focuses with `/`.

### Outer vessel visibility

Place a labelled eye button next to Cutaway. Start with the vessel visible unless the link or owner says otherwise.
Use the same hidden part IDs for the toolbar, group and part eyes, Hide in the record and the `hide=` link.
Hide all configured parts if any are visible. Restore them together on the next press. Indicate a partial selection
with `aria-pressed="mixed"`. Clear selection only if the selected component disappears. Selecting or inspecting
a hidden component reveals that component. Leave unrelated components, sheet state and the camera alone.
Filter hidden meshes from the drawing, picking, outlines, shadows and ghost context. Keep their records and
evidence accessible. See [the configuration examples](spm1-workspace.md#outer-vessel-visibility).

## 5. Explode and spread

- Explode moves each piece by its own `apart` vector times the spread, with a short stagger per group so the eye can
  follow. The SPM1 spread runs 0.4 to 2.5; `[` and `]` step it by 0.2.
- Directions come from the machine: sectors radially, coils radially and up, ports outward along their axis, windows
  further out than their ports. A uniform "scale from the centre" puts the small parts on top of each other.
- Explode and inspect combine: inspecting while exploded frames the part where it is.

## 6. Inspect, pieces and history

- **Going in mirrors coming back.** On Inspect, the rest turns to a ghost first, then (after about 0.3 s) the part
  lifts out by its `detach` vector while the camera glides to frame it; Done reverses it and glides back to the view
  saved on entry. The elevation is clamped into a readable band (about 14° to 40°) on entry.
- **Pieces.** A part with several pieces shows all of them first, with a stepper `‹ All 12 ›`: `‹` and `›` (or `,` and
  `.`) focus one piece at a time ("Coil at 195° · 7/12"); All shows every piece again. The user asked for this: seeing
  all copies at once is good for finding them, but they also wanted to look at one alone.
- **Pieces are named by place**, so the name can be found on the real machine.
- **History.** Inspecting another part from a JOIN link pushes the current one; Backspace returns. Kept sheets are
  remembered per part.
- **Ghost** toggles the context (`G`); some users prefer the part alone.

## 7. Take apart

- **One piece at a time.** With all pieces shown, Take apart chooses the piece nearest the viewer and focuses it;
  taking 12 coils apart at once is clutter, and the others stay as they are.
- **Sub-parts move along their `ex` vectors** times the take-apart spread (its own slider, 0.4 to 2.5), with the same
  follow as everything else. Directions are the real ones: nuts off the back, bolts drawn out of the front, the
  window flange lifted off, the gasket last.
- **What does not come off says so.** A welded part's Take apart button is disabled with the reason as its title
  ("Nothing on this part comes off: it is one piece, or welded").
- **Open this joint** (SPM1): on a gasket or a joint flange, show the whole joint as one sequence across the parts
  it joins (nuts, bolts, flanges apart, gasket last), which is how you see a gasket between two flanges.
- **Hardware true**: this is the view that shows missing holes, unbored nuts and bolts too short to pass both flanges
  (D7). Check them in a screenshot before shipping a part's take-apart.

## 8. Steps

- Steps come from `ORDER[part].steps`, each a list of sub-parts and a sentence. Step n shows steps 1 to n done (their
  sub-parts off), the rest in place; "All" shows everything off.
- The caption reads "Step 2 of 4: Draw out the 12 bolts." followed by the order's evidence chip. Most machines publish
  no assembly order, so the SPM1 tagged its order *assumed* and asked the builder for theirs.
- A weld is never a step. Tightening order (a star pattern) is a number on the ring, not 20 steps.

## 9. Sheets

- **A sheet belongs to a sub-part**: flange, gasket, bolt ring, glass. Hovering a sub-part (on the model or in "Made
  of") previews its sheet after a short rest (SPM1: 150 ms); a click keeps it.
- **A click never closes a sheet.** Only its × does (or Close all). The SPM1 learned that sheets closing on stray
  clicks made people lose what they were reading.
- Kept sheets stack in the record; the SPM1 also let them float (drag out of the panel), fold, Fold all, Close all,
  and Tidy (put floating sheets back in a column), and showed them as a bottom sheet under 660 px wide.
- A sheet says whether it holds for every piece ("Same on all 6") or only for one.
- Values carry chips like everywhere else; an empty field says "Awaiting owner data", not nothing.

## 10. Show me

One command with several triggers (D3): a button on a sheet's bar or a "Made of" row, a key, a double-click with a
mouse, a voice phrase. In the SPM1's final form it brings one sub-part close up: it frames the sub-part, on the
piece in view, at about two thirds of the free view, clear of the bars and sheets, with the usual glide (a cut
under reduced motion). It **never turns the view**. The rest of the part fades to a see-through wash without
outlines, so the sub-part shows even through what is in front of it. Turning or zooming keeps it; Esc glides back
to the view you had before. The starter does not include it; build it on `frameBox` and the ghost material.

## 11. Labels and the leader line

- **One leader line** runs from the hot (hovered or last kept) sheet card to its sub-part on screen. It ends on a
  point of the sub-part's surface nearest the card (a sampled vertex, or the nearest instance of a ring), never at a
  box centre, which for a ring is empty space. The starter's suite checks that `pickAt` at the line's end returns the
  same sub-part.
- **Laid out only while still.** The overlay hides the moment anything moves (camera, explode, take apart, panel
  scroll) and is laid out again once everything has stopped (D5). That also keeps the frame loop cheap.
- **Names on the model**: the SPM1 tried names on every part at rest and later removed them and their toggle; the
  selected part still gets its own name label. On a narrow view, numbered balloons are the fallback, with names in
  the panel.

## 12. Back: the Esc ladder

Esc steps back one level at a time, in this order: leave the step (all off), put the piece back together, show every
piece, leave inspect (the part stays selected), clear the selection. It never closes a kept sheet. The starter's
suite presses Esc five times and checks each rung.

## 13. Keyboard

Single letters toggle, nothing needs a modifier, and none fire while typing in a field:

| Key | Action | Key | Action |
|---|---|---|---|
| `/` | search | `E` | explode |
| `[` `]` | spread | `I` | inspect the selection |
| `T` | take apart | `,` `.` | previous, next piece |
| `H` | hide or restore the vessel in assembly view, when available | `C` | cutaway |
| `G` | ghost | Backspace | back in inspect history |
| `0` | home | `+` `-` | zoom |
| arrows | turn (Shift: pan) | Esc | the ladder above |

Every key has a button; every button says its key in its title. List the keys in the README and the in-page help.

## 14. Touch

- One finger turns, two fingers pinch-zoom and pan together, a tap selects, a double tap inspects.
- Targets are 44 px or more under `(pointer: coarse)`. Mind CSS specificity: the starter's first suite run found the
  search box at 32 px because `input[type=search]` outweighed the coarse rule's `input`.
- Near-miss picking with a larger radius (section 3), and a loupe for the smallest parts.
- No gesture-only action and no flick inertia: on a bench the model must stop where it is left.

## 15. Layout: give the machine the screen

- Laptop: the view takes about 70% of the width; the panel the rest. The SPM1 changed its layout around this rule
  ("Give the machine the screen") after sheets kept covering the figure.
- Tablet (the SPM1's breakpoints were 1180 px, 960 px and 640 px wide, plus 760 px tall): the panel moves below the
  view; the view keeps at least about half the screen.
- **Phone.** Stack the inspector below the diagram as in the current MinimaK workspace. The selected record comes
  first, followed by its sheets. Provide a Diagram button to scroll back without moving the camera. Keep page
  scrolling separate from canvas gestures. See [the layout guide](spm1-workspace.md). The smaller legacy starter
  uses a peeking panel and tests it separately.
- The inspect bar sits at the top of the view, compact; framing accounts for it. On a desktop it wraps rather than
  overflows; on a phone its row scrolls sideways.
- Text size: the SPM1 offered 1×, 1.5× and 2× (one setting instead of a presenter mode).

## 16. Accessibility

- **Live region**: every action announces itself ("Inspecting Field coils, all 12", "Step 2 of 4: ...").
- **A view description** for screen readers, updated when the view settles ("Seen from the front-right, 24° above,
  inspecting Window flanges").
- Toggle buttons carry `aria-pressed`; every visible button has a name; a skip link jumps to the parts list; the panel
  is an `aside` with a label.
- **Reduced motion**: glides and follows become instant, the stagger and the idle spin go; nothing else changes.
- Selection colours checked for colour blindness (see `rendering.md` §7).
- The page works without WebGL for reading: list, records and sheets stay.

## 17. Rejected ideas

From the SPM1, with the reason each failed:

| Idea | Why not |
|---|---|
| Callouts on every sub-part, re-sorted every frame | unreadable while turning and at 200% text; they cross |
| Picking one bolt of 20 by default | targets 20 times smaller for a sheet that is the same on all |
| The camera orbiting by itself on Take apart | D2 |
| A trail line per moved part (later: any dotted trail) | dozens of hairlines where the parts are smallest; the trail was removed in the end |
| Numbered balloons without names | a lookup and a recall; names, with balloons only as a narrow fallback |
| A separate step player or workshop mode | a new mode; steps live in the Take apart bar |
| Gesture-only actions, flick inertia | no keyboard path; the model must stop where left |
| A confirmation dialog on Esc | people learn to click through it |
| Tour, quiz, guided analysis, control desk, radial wheel, section view, night theme, 360° button | each tried and removed: "too busy"; the section view gave nothing for this device |
