# Taste catalogue: every rule, its reason, its evidence

Each rule came from a correction, a complaint, a rejection or a stated preference during the SPM1 build, or from a bug
that cost a round. The rule is written for any machine; the reason lets you judge a case the rule does not name; the
evidence is the owner's own words (in quotes, spelling kept), the subject of the commit that settled it, or the plan
or README section that records it. Ids are stable: SKILL.md, acceptance.md and anti-patterns.md cite them. A new
owner's word wins over any rule here; record their choice in the plan file (P11).

Read § P, § S and § D before you start, § G to § X before you build each area, § E and § R before you run
the checks.

Contents: P Working with the owner · S Scope · D Data and sourcing · G Geometry and hardware · M Materials and light ·
H Selection and hover · C Camera and motion · I Inspect, pieces and sheets · L Layout · T Text and labels · V Themes
and line work · O Overlays · X Input · E Engineering pitfalls · R Checks and review · Q Privacy and documents

## P. Working with the owner

- **P1. Restate the request before acting on anything ambiguous.** One misread request costs a full round of build,
  screenshots and correction. *Evidence:* asked to lock the spin axis, the agent restated it as locking the tilt too;
  the owner corrected the restatement before anything was built: "I mean just fix the z-axis when we move".
- **P2. Ask little, in one batch, and only what the owner alone can answer.** Decide everything this skill has a
  default for; the owner wants progress to look at. A "do you think it is a good idea" question wants an opinion with
  reasons and a recommendation. *Evidence:* "can we tell the original to ask less"; a standing permission relayed
  between sessions began "don't ask to much".
- **P3. Draft visual changes and show them before building them.** Taste is judged by eye; a still is cheap, a wrong
  build is not. *Evidence:* "Mock it up first"; "Don't change anything yet. Draft and send me photos first."
- **P4. Screenshots before any commit. Never commit, push, merge or deploy unless asked.** The repository is public
  and the owner decides what goes in it, sometimes merging on GitHub themselves. *Evidence:* "Photos first before
  commiting".
- **P5. Change only what was asked. Re-read any file the owner edited before you touch it.** The owner edits by hand
  between rounds; a stale copy undoes their work. *Evidence:* "I changed the design a bit, read it and don't change
  what I don't ask"; "check the file again as hologram is not in emeral anymore. I changed it".
- **P6. Follow a mock-up's layout, map its controls to real features, drop the rest, never copy its figures.**
  Mock-ups fill space with plausible numbers; a copied figure becomes a false fact on a sheet. *Evidence:* a mock-up
  showed a coil with "112 turns"; the real coil has 50.
- **P7. Apply every visual change in every theme that exists, in the same round. Add themes one at a time.** A fix in
  one theme is a new inconsistency in the others, and each theme multiplies that cost: ship one theme first.
  *Evidence:* "remember to do for all 4 themes"; themes were added one by one, Night removed ("Themes: Blueprint
  replaces Night"), the Hologram removed and later restored redrawn.
- **P8. When a request hides a taste choice, show the options side by side.** The owner picks in seconds from two
  pictures. For a new theme or a layout overhaul, offer competing drafts critiqued against a reference picture; never
  for data. *Evidence:* "for grayscale, can you give me a draft of whether warm or neutral background would look
  like?" ("Warm cream" won); the owner asked more than once for several agents to draw designs and criticise each other.
- **P9. "Suggest" means suggest; a plan round is plan only.** A build in a deciding round is work nobody asked to
  review. A plan says what changes on screen, which functions and fields change, the effort and how to check it.
  *Evidence:* "only suggest, dont do anything yet"; the review rounds produced plans the owner ranked before any edit.
- **P10. Respect a stated boundary of the task.** A fix in one subsystem that also restyles the page forces a review
  of everything. *Evidence:* a hand-tracking fix came with "Just fix the computer vision stuff".
- **P11. Write down what was decided and what was rejected, with the reason.** Later agents re-propose rejected ideas
  unless the rejection is on file. *Evidence:* each plan ends with a "rejected ideas" section that later rounds read
  first.
- **P12. Hold the user guide and printed documents until features settle; then rewrite them whole.** A guide patched
  after every feature drifts out of order. *Evidence:* saved preference: no guide or PDF updates for new features
  until a planned feature set is in, then a full rewrite.

## S. Scope

- **S1. Explain the structure. Leave out physics simulation and physics controls.** A run simulation explains
  operating the machine, not its structure, and every value it shows needs a source. *Evidence:* "The main goal is to
  understand the structure of the device, not to model the physics inside the coil"; a control desk built later was
  removed with the tour, quiz and wheel when the owner asked to "Optimize it for professional use" (commit "Phase 1:
  put parts and sources first").
- **S2. Keep the three teaching goals in view: each part in detail, where each part goes, the small parts up close.**
  The owner tested every feature against them. *Evidence:* the review panel's brief.
- **S3. Remove a feature that teaches nothing, even a finished one.** Every control competes for the machine's room
  and the user's attention. *Evidence:* "also remove the 'section' feature as it is not useful. the user does not gain
  anything looking at the section"; commit "Inspect: no Section, no seat ring, no quarter names".
- **S4. Explode means every component, far enough apart to see, with the spread under the user's control.** A timid
  explode shows nothing about assembly. *Evidence:* "It should be able to detach more components if not all and
  further away from each other (maybe let the user decide the distance with a slider)".
- **S5. Take apart from the part's description, into its real pieces, not a cut.** A technician needs to know which
  bolt comes out first and what sits under it. *Evidence:* the section view "just cuts everything in half. It should
  detach the component into smaller parts (like another explode mode) like bolts and pieces".
- **S6. Small components get real technical documentation.** The small hardware is what people handle. *Evidence:*
  "materials, diameters, thickness, etcs., just technical documentation in general (be accurate)."
- **S7. Optional inputs (hand tracking, voice, AR) are add-ons; the core works with mouse, touch and keys alone.**
  Optional inputs fail on many machines and in many rooms. *Evidence:* the hand and voice modules took many rounds
  after the core was stable; see addons.md.
- **S8. Tours, quizzes and pickers are extras; build them only when asked, and they must give nothing away.** Each
  competes with the parts list; a quiz that leaves a gap where the part was gives the answer. *Evidence:* commit "Quiz:
  what stays behind of the asked part gives nothing away"; all were removed in "Phase 1: put parts and sources first".
- **S9. Fewer rules: one visible behaviour beats several clever ones; one job per surface.** Hidden caps, fold-to-fit,
  auto-close and timers interacting caused most of the layout bugs. *Evidence:* PLAN.md: "The plan has one idea:
  fewer rules"; "Fewer rules" wins ties: the design with fewer modes, timers and special cases.
- **S10. A control that duplicates a gesture is clutter.** Dragging already turns the machine. *Evidence:* the owner
  asked to replace the 360° button with hold-to-spin arrows, then "maybe remove it completely" the same minute; it was
  removed and no arrows were built (PR 74).

## D. Data and sourcing

- **D1. Every value carries a tag; a row with no tag fails the checks. One tag key per sheet. A gap reads "Awaiting
  owner data".** A plausible unsourced number is indistinguishable from a real one. *Evidence:* the brief: "a source
  tag on every value. Don't invent specs; a number that isn't published stays marked that way."
- **D2. Keep the tag vocabulary small and fixed:** a source id, `measured`, `photo`, `std` (a published standard),
  `derived`, `assumed`, `awaiting` (no value yet), `verify` (drafted, not yet read on its source; the release check
  fails on it). Readers learn a few tags once. *Evidence:* the README's "How true it is" section; the tag key shown
  once per sheet. Full definitions: sources-and-evidence.md.
- **D3. Every part says what its drawn shape is based on: "Drawn from: published spec / photos / a guess".** Shape and
  numbers have different evidence; "Shape: Spec" was read as the shape's name. *Evidence:* commit "Q6: say what the
  basis is about: "Drawn from"".
- **D4. Give piece-specific figures where the pieces differ.** "Same on all pieces" is false when one port carries a
  smaller window. *Evidence:* commit "Model: the front viewport on a zero-length reducer, DN100CF to DN63CF".
- **D5. Count citations. A source nobody cites is marked background, or its numbers are missing.** An uncited source
  implies support it does not give. *Evidence:* the README shows "Cited by n rows"; this skill's check found a source
  in the example cited only in a headline.
- **D6. When nothing is published, measure from photos with a stated method, and tag it `measured`.** A measured value
  with a method can be checked; a guess cannot. *Evidence:* commit "Model: true size, measured on a top-down photo"
  (camera model, known-size references, circle fits, written up in MEASUREMENTS.md).
- **D7. Explain what the photos show that the design does not.** An unexplained ring is a missed part or a wrong model.
  *Evidence:* an extra ring on the front port turned out to be a zero-length reducer (D4).
- **D8. Identify real catalogue products from name plates and photos.** A product brings a datasheet, and the datasheet
  brings sourced dimensions. *Evidence:* commit "Table: the real Thorlabs B9090B breadboard on a PFR9090-8 frame".
- **D9. Never take a number from a mock-up, a placeholder or an earlier guess without a source.** Placeholders survive
  by looking finished; that is why the starter's demo values are tagged `verify`. *Evidence:* "112 turns" against 50.
- **D10. A fitting or take-apart order is `assumed` unless a published procedure gives it.** An order looks
  authoritative; say when it is a reasoned guess. *Evidence:* commit "Phase 4 of PLAN-2: in order": bolts in star
  order after ASME PCC-1, a CF gasket last, "new gasket, never reused"; the order is tagged assumed.
- **D11. When sources disagree, pick one, say which, and keep the other in a note.** Big machines have numbers from
  many design stages. *Evidence:* public pages give an ITER TF coil mass from 310 to 360 t; W7-X port counts and coil
  currents differ by source (family-stellarator.md).
- **D12. Every sheet and export is marked "Reference only".** A reader may machine a part from it. *Evidence:* commit
  text "Every sheet is marked Reference only."

## G. Geometry and hardware

- **G1. Draw at true scale from one dimensions table. If one part looks wrong, measure all of them.** Proportions are
  what people remember. *Evidence:* "TF coils too thick and the inside radius is too small. Measure every components
  and rescale to real life scale".
- **G2. A flange that comes off has bolt holes.** *Evidence:* "Components like the viewport flange should have holes
  when using take apart mode to have space for the bolts to make logical senses."
- **G3. A bolted joint is complete: gasket between the faces, knife edges, bolts through both flanges, nuts, stock
  lengths.** People with vacuum experience check exactly these. *Evidence:* plan phase 0 "make the small hardware
  true" lists missing gaskets, bolts ending in air and knife edges; bolts were cut to stock lengths.
- **G4. A nut has a bore. A sensor nut is wider than the tube it sits on.** Both are visibly impossible once taken off.
  *Evidence:* "The nuts should have holes to fit the bolts in"; commit "Draw the gauge's sensor nut wider than its
  tube".
- **G5. Welds never come apart. Where nothing can move, Take apart is off and says why.** A welded flange sliding off
  teaches the wrong assembly. *Evidence:* "Welds and welded flanges no longer slide off"; "Welds never become a step".
- **G6. Draw each standard joint the way the standard builds it.** Standards are free, sourced geometry (`std`).
  *Evidence:* KF joints redrawn as two flanges, a centring ring and a clamp; CF flanges from a ConFlat table.
- **G7. Leave out what the evidence does not show, and list it under "not drawn" with the reason.** A guessed part
  that collides with real ones is worse than a gap. *Evidence:* two assumed poloidal field coils, absent from the
  photos and colliding with the satellite coils, were removed at the owner's choice.
- **G8. A part with several identical pieces lets the user look at one piece at a time.** Three pieces lit together
  tell nothing about any one. *Evidence:* commit "Add information screens, a piece stepper and foldable panels".
- **G9. Services stay connected when the machine is exploded.** A floating cable misstates what connects to what.
  *Evidence:* the explode rounds kept cables and hoses plugged into their parts.
- **G10. Exploit symmetry: draw one sector, one field period or one coil type, and instance it.** Large machines are
  built that way; it keeps the scene fast and the data consistent. A stellarator's other half-modules are rotations
  (determinant +1), never mirrors. *Evidence:* the example instances one vessel quarter and one TF coil; ITER and
  W7-X are built from identical sectors and modules (family-tokamak.md, family-stellarator.md).
- **G11. Take-apart directions follow how a part really comes off, in steps.** An outward push hides which way a part
  leaves its seat. *Evidence:* step labels such as "Bolt 7 of 20 · star 3".
- **G12. Name a material only as far as the source does: "Stainless steel (grade not published)".** A guessed grade
  looks like a specification. *Evidence:* the vessel elbow sheet in the example's data.

## M. Materials and light

- **M1. Glass is clear. Nothing glows unless it carries energy; the plasma is off while the machine is apart.** A
  purple window says plasma is behind it. *Evidence:* "The viewports shouldn't have purple emission (should be
  transparent instead) since there is no plasma."; commit "Explode every component, take parts apart, clear viewport
  glass".
- **M2. Openings are real openings.** Closed tubes cannot be looked or pumped through. *Evidence:* elbows redrawn with
  real openings where ports meet them.
- **M3. White is reserved for the hottest thing.** Brightness reads as energy. *Evidence:* "Don't use the color white
  unless the object carries a lot energy so they emit (in this case the plasma)."
- **M4. Metal reads as the real metal, compared with photos; the expensive look is switchable.** Students compare the
  screen with the machine in front of them; software renderers crawl on reflections. *Evidence:* "It looks metallic
  but not quite like the real device. can you make it shinier"; reflection compiled behind a shader define (E9).
- **M5. The plasma keeps its colour in a greyscale theme.** A grey glow on grey disappears. *Evidence:* commit "Show
  the plasma in the greyscale theme".
- **M6. The background is quieter than the machine.** *Evidence:* "Too vibrant. So I need it to be less vibrant for
  the... device to stand out"; "make the background color in hologram lighter so the minimak is highlighted more".
- **M7. Never blur the machine for effect.** A blurred model cannot be inspected. *Evidence:* "Dont make the whole
  minimak blurry in the hologram."

## H. Selection and hover

- **H1. The selection colour must not occur on the machine.** A highlight the colour of copper is invisible on copper.
  *Evidence:* "The selected components shouldn't have orange as the highlighted color as some of the components have
  that same color."; commit "Selection in teal #008080 in Colour and Greyscale".
- **H2. Selection is a thin tinted glass layer that keeps the material visible, with a thin line.** A solid fill hides
  the material; a thick rim reads as a cartoon. The ladder that held: hover is a light layer and a pale line just
  inside the edge; a preview the same with the line dashed; selected a fuller layer, a deeper line and a soft glow
  outside, with the rest fading back. *Evidence:* "i like it to look like a thin layer of colored glass rather than
  solid like that"; "They should be noticable but not as lines that are too thick like this".
- **H3. No hatching on selected or hovered parts.** Hatching is the sign of a cut face. *Evidence:* "No stripes:
  diagonal hatching stays the sign of a cut face."
- **H4. Hover shows where the pointer is; it does not open the part up.** *Evidence:* "I dont want to see inside. I
  just want to make it clear that my mouse is at the location of that specific object".
- **H5. Choose the highlight with colour theory and measure it against every material.** A colour picked by eye clashes
  with a material that appears in one theme only. *Evidence:* teal as the split-complement of copper, kept at an OKLab
  distance of 0.134 or more from the cable and the window glass; "pick based on color theory". Method: rendering.md.
- **H6. One selection colour per theme, chosen for that theme's palette.** *Evidence:* "change the selected object
  color of the greyscale theme (and only it!) to amber like the hologram".
- **H7. Mix the highlight into the material, not over it.** A teal wash over copper turned it green-grey. *Evidence:*
  the rounds "A quieter highlight", "The highlight as glass", "Glass highlight: a thin outline, less see-through".
- **H8. Hover never makes text unreadable.** *Evidence:* "the words go black when my mouse is at the button, that makes
  the user unable to see."
- **H9. The line and glow follow only the part's own outer edge, never a part standing in front of it.** A glow drawn
  across a nearer part marks the wrong thing. *Evidence:* README, highlight section, after five merged rounds.

## C. Camera and motion

- **C1. Every camera glide runs at one calm speed, and the same speed back.** A slow move shows where a part goes; a
  snap loses the user's place. *Evidence:* "When you press "Back to assembly", it suddenly switch the view very fast.
  Instead, we should make it slower like "put together" or "explode"."
- **C2. Moving into inspect, between pieces and back out all glide the same way.** *Evidence:* make inspect and the
  piece buttons "as smooth as "back to assembly" to know where the pieces come from".
- **C3. The view never turns by itself. Explicit actions may re-frame with a glide; any input takes over at once.**
  Inspect, piece picks, Take apart, steps, Show me, Home and links may glide to a new framing; a click that only
  selects, and opening a sheet, move nothing; nothing orbits on its own. Fighting the camera loses a user, automatic
  orbits make people feel sick, and a lecturer matches the screen to the real machine. *Evidence:* the plan review
  rejected an automatic orbit; "Turn to see" is a button that never runs by itself.
- **C4. Reduced motion cuts glides and stops decorative motion, but keeps the lesson's timing.** *Evidence:* commit
  text "keeps the same timing for everyone; only decorative motion stops."
- **C5. Turns go about the machine's own vertical axis. Panning does not move that axis.** A tumbling machine stops
  looking like an object on a table. *Evidence:* "The spin should always turn the MinimaK about its vertical z-axis";
  commit "Camera: turns go about the machine's own axis".
- **C6. Start every visit from the same defaults.** Leftover state confuses the next user at a shared screen.
  *Evidence:* commit "Start: the axis lock on and the cutaway off on every visit".
- **C7. The first view waits until the view has room.** *Evidence:* "why is the machine on one side of the screen";
  commit "Start-up: the first view waits for room".
- **C8. Idle spin is optional, off at start, and stops at the first touch.** Motion on its own is decoration.
  *Evidence:* the example's turntable spin starts off and stops on any input.
- **C9. An inspected part centres itself in the free room.** *Evidence:* "I want the component to centre itself in the
  free space, without me switching to pan mode and guessing".

## I. Inspect, pieces and sheets

- **I1. Sheets sit beside the part, in room reserved before they open.** A sheet over the part hides what it
  describes; the camera never jumps to dodge one. *Evidence:* "The information screens sit on top of the component's
  figure, so they cover the part I'm looking at."; commit "Keep sheets in a column beside the part, click to keep,
  tag every row".
- **I2. Hover previews a sheet, a click keeps it, and only the user closes it.** *Evidence:* "I dont want the
  information to be pinned just because I click there once. I want to be the one who decides whether to pin or not.";
  "Esc never closes sheets".
- **I3. Sheets can be moved and resized, and put back in order with one Tidy action.** *Evidence:* "I want to also be
  able to move the info cells freely".
- **I4. One meaning per click. A click selects and names the part; it never moves the camera.** A click that also
  inspects turns every exploratory click into a camera trip. Inspect is its own action (double-click, `I`, a button)
  and, like the other explicit actions in C3, may glide. *Evidence:* review rule "one meaning per click"; commit
  "Select without leaving Explore; one Inspecting tab; Done in one place".
- **I5. A preview appears after a short rest and never races the click.** *Evidence:* previews wait about 150 ms; a
  click during the wait keeps that sheet.
- **I6. Multi-piece parts show what is the same on all pieces and what is on this piece.** *Evidence:* the brief kept
  "same on all 8 pieces" and "On this piece" as things that work.
- **I7. Esc and Done step back one level at a time.** One key that throws away the whole inspection gets avoided.
  *Evidence:* commit "Select without leaving Explore; one Inspecting tab; Done in one place".
- **I8. Every state has a link, and Back works.** A lecturer sends "the TF coil, taken apart"; a student presses Back
  after a wrong click. *Evidence:* the README's hash links and history handling.
- **I9. Offer an action only where it means something.** *Evidence:* commit "Show Open this joint only on gaskets and
  joint flanges".
- **I10. Give sheets structure and some character; keep the data identical across themes.** *Evidence:* the owner did
  not want "a lame bland sheet of data"; large titles and sections in slightly different tones followed.
- **I11. A folded sheet names its sub-part in full.** *Evidence:* folded bars widened after reading "DN40…".

## L. Layout and the machine's room

- **L1. Give the machine the screen.** The machine is the content; panels serve it, like a game's character in the
  middle of the screen. *Evidence:* "Give the machine the screen"; the view went from about half the window to about
  70% at laptop sizes.
- **L2. A restyle must never shrink the machine's room; measure its share before and after.** *Evidence:* "although
  it look better, but the space for the minimak has been shrinked. rearrange again the way the last version did.";
  commit "UI: the machine's room back from the showroom".
- **L3. The machine sits in the middle of its room.** *Evidence:* "why is the machine on one side of the screen".
- **L4. No dead space, no overlaps.** *Evidence:* "don't leave dead space"; "they are still overlapping. fix and show
  me photos".
- **L5. Calm, not busy. Tools in one strip, a part's tools only while it is inspected.** *Evidence:* "The current
  design is too busy. Although every function is displayed, too many things appearing at once make the user hard to
  follow"; commit "Toolstrip: one strip at the top instead of everything at once", after engineering tools.
- **L6. Nothing moves the view when the interface changes size.** *Evidence:* commit "Title: sized by its own room, so
  Explode never moves the view".
- **L7. Wrap, don't hide.** A hidden scroll strip hides controls nobody finds. *Evidence:* commit "Q10: the modebar
  wraps instead of hiding".
- **L8. A control stays inside the frame it belongs to.** *Evidence:* commit "Blueprint: the groups' wheel stands
  inside the sheet's frame".
- **L9. The machine is framed at the same size in every theme.** A theme is a way of drawing, not a zoom level.
  *Evidence:* commit "Frame Blueprint's machine at the other themes' size and drop the resting labels".
- **L10. Secondary information folds away where it would cover controls.** *Evidence:* commit "View: the hint folds
  into an i where it would cover the view's buttons".
- **L11. On a phone: a one-row bar and a bottom sheet that peeks. Tools under the sheet are inert.** A tap meant for
  the sheet must not reach a hidden tool. *Evidence:* commit "Inspecting on a phone: one-row bar, a bottom sheet that
  peeks"; a round where taps reached tools under the drawer.
- **L12. Check the awkward widths, not only the round ones.** 1366 px laptops are common in lecture rooms.
  *Evidence:* commit "Keep Find a part its room beside Voice and Hand at 1366 px".
- **L13. A searchable parts list is the picker. A novel picker is a draft until it beats the list.** A list with
  search reaches any part in one step, reads at 2x text and works with keys and screen readers. *Evidence:* a groups'
  wheel inspired by game weapon wheels had to be changed to reach any part directly, then was removed in "Phase 1:
  put parts and sources first".

## T. Text and labels

- **T1. Sentence case, one typeface, no monospace captions, a neutral frame and a proper title.** The frame should be
  as considered as the drawing. *Evidence:* commit "Make the frame as considered as the drawing: sentence-case labels,
  no monospace captions, a neutral background and a proper title."
- **T2. A 12 px floor and WCAG AA contrast in every theme, from named tokens.** The page is read on beamers and by
  people with low vision. *Evidence:* commits "Q4: contrast tokens", "Q5: a 12 px floor for screen and inspector
  text"; this skill's check still found 11 px text added later.
- **T3. Name pieces by place, not by number; use the machine's official numbering where it has one.** "Upper outboard
  leg" says where to look; "Leg 3" does not. ITER sector numbers are real names. *Evidence:* commits "Q12: name the
  TF coils, posts and gauge by place, not number" and "Q12: no numbered fallback for unlabelled pieces".
- **T4. A label says what it is about.** *Evidence:* "Shape: Spec" was read as the shape's name (D3).
- **T5. No text is ever cut off.** *Evidence:* "the letter "screen" is cut off".
- **T6. Explain jargon in a glossary, linked from the words.** First-year students meet "ConFlat", "knife edge" and
  "poloidal" on the first sheet. *Evidence:* the example's glossary, linked from sheet text.
- **T7. The same title format in every theme.** *Evidence:* "why is the format of the hologram different. Make them
  consistent".
- **T8. Tabular figures where numbers line up.** *Evidence:* commit text "One typeface: no monospace left; tabular
  figures where numbers line up".

## V. Themes and line work

- **V1. Themes differ in how they draw, never in what they can do.** A one-theme feature is one most users never find.
  *Evidence:* the owner asked whether features "should be consistent across themes?"; the answer kept since: a theme
  owns a way of drawing, never a feature.
- **V2. Remove a theme that adds nothing.** *Evidence:* "eliminate the dark theme, the night theme, because I don't
  think it's doing anything".
- **V3. Restyle the frame without touching the machine unless asked.** *Evidence:* "no dont touch the minimak. change
  the info panels, sheets, the background etc."
- **V4. Improve the existing themes before adding new ones; the first build ships one.** Each theme multiplies the
  matrix and the places a fix must land. *Evidence:* "modify the current themes to make them look better, not
  creating new ones".
- **V5. A hologram theme is dim, soothing and one hue; brightness follows importance; the glow is the model's alone.**
  Start dim and offer a dimmer variant each round. The ground is dark navy, not black. It is never a first-build theme.
  *Evidence:* "too bright" in four messages over two months; "the scan lines maybe remove?"; commits "Soften the
  hologram to a dim ice blue", "Flat Hologram controls: the glow is the model's alone", "Hologram on navy".
- **V6. When redoing a look, analyse a reference picture point by point and compare against it.** Words like
  "soothing" mean different things; a picture fixes the target. *Evidence:* "analyse these carefully. you can see that
  the information sheet is a bit transparent, the title is large, background has gradient color"; commit "Bring back
  the Hologram, redrawn after a reference picture".
- **V7. Greyscale is white paper with grey and black shading only; the paper may be warm.** *Evidence:* "turn the
  minimak greyscale mode into all white like the example i gave you. only use grey or black for shades."
- **V8. Measure a drawing property before changing it.** "Lines look thick" may be constant pixel width, zoom scaling
  or density, each with a different fix. *Evidence:* "are the lines of the blueprint theme thick when zoomed out?
  check if they have constant pixel."
- **V9. Give the page its own identity, from the machine and the lab, not a generic dashboard look.** *Evidence:* "the
  current one is too popular, too AI".
- **V10. Theme effects stay behind the content and subtle.** An effect that moves over text hurts reading (E12).
  *Evidence:* commit "Hologram: plasma behind the panels; the whole table lit like the machine".
- **V11. When the owner rejects a proposed change, revert it completely and record the rejection.** *Evidence:* "no I
  keep the light as before." (a proposed light beam); saved note: keep the fan beam, not too bright.
- **V12. Inked outlines on solid shading, about a pixel wide at every zoom; the edge tests scale with the machine.**
  A technical illustration, not a game render: outlines separate parts. Inner lines fade as you zoom out while the
  outline stays; past Home lines thin with the square root of the zoom. The SPM1 used two depth tests, in scene units
  (cm): a line appears where depth jumps by about 2.5 px worth of depth at the current zoom (clamped to 0.05–0.45 cm),
  and the jump becomes a full outline as it ramps from 1.5 to 4 cm. The first follows the view; the second is a fixed
  length that suits a desk-size machine, so scale it with the machine (a 4 cm step is surface detail on a 30 m one).
  *Evidence:* commit "Lines: thinner past Home, with the square root of the zoom"; index.html, `uDepthT` and the
  outline ramp; rendering.md.
- **V13. Borrow a reference's choreography, not its rendering.** *Evidence:* PLAN-2's one idea, taken from a film's
  holographic workshop: keep its choreography, not its rendering. A part comes out of the assembly, grows to fill the
  view, names itself, comes apart in build order, and you never lose where it came from; the beats work in every
  theme.

## O. Overlays and annotations

- **O1. Every dot, ring, trail and leader touches the thing it points at. If it can end in empty space, remove it.**
  *Evidence:* "the dot it pointing nowhere"; "where is the black dot at? it is in the middle of nowhere."; commit
  "Remove the dotted trail from taken-apart parts".
- **O2. No marks on things seen only through glass.** A dot on a part behind a window seems to float on the glass.
  *Evidence:* commit "Readable main button on hover; trail and label dots on the part itself".
- **O3. Callouts settle when the camera stops.** Sliding labels are unreadable. *Evidence:* the example's callouts
  redraw once the camera is still.
- **O4. No resting labels on the whole machine. A selected part gets its own label.** *Evidence:* commit "Frame
  Blueprint's machine at the other themes' size and drop the resting labels".
- **O5. One mark per action, not one per bolt.** *Evidence:* the take-apart trail was cut to one before it was removed.
- **O6. Dimensions move with the model.** *Evidence:* commit "Blueprint: a grid on the paper, and dimensions that
  move".

## X. Input: pointer, touch, keys, hand, voice

- **X1. Small parts are easy to hit.** *Evidence:* README: a click that hits nothing picks the smallest part within
  12 px; a tap, within 24 px, even over a bigger one.
- **X2. A press counts as a click unless it moves 10 px.** On a turntable view every click starts as a tiny drag.
  *Evidence:* README, picking section.
- **X3. Everything is reachable from the keyboard, and Esc steps back.** *Evidence:* the lecturer-at-a-beamer review
  persona; the README's keys table.
- **X4. Touch targets suit gloves (44 px).** *Evidence:* the technician-with-gloves review persona; the phone layout.
- **X5. Hand control: the open palm releases and is the resting state; gestures trigger on hold; direction matches.**
  *Evidence:* commit "Fix hand-check and step back like Esc with an open palm"; feedback that release matters most and
  a swipe left must go left.
- **X6. Voice calls the same actions as the buttons, and questions keep the inspection.** *Evidence:* commit text
  "inspection-preserving Q&A".
- **X7. A camera preview's overlay is aligned to the video, not to the panel around it.** *Evidence:* hand landmarks
  sat off the hand until the overlay used the video's own height.
- **X8. An optional input's preview never covers its own buttons.** *Evidence:* commit "Keep hand preview layers from
  covering its buttons".

## E. Engineering pitfalls

- **E1. Drop triangles with collinear corners at load.** In three.js r160 a ray grazing one threw while interpolating
  (an extruded nut). *Evidence:* `dropFlat` in the example. The gate counts them by collinearity, not area, and warns:
  a sweep of 80,000 picks on the starter's extrusions did not throw, so drop them or show picking never throws.
- **E2. A missing shader uniform freezes the render. Fail the checks on any console error.** *Evidence:* a material
  without its metal uniform stopped drawing; console errors became a failing check.
- **E3. SVG elements have no `hidden` property. Use `toggleAttribute('hidden', on)`.** *Evidence:* a leader line that
  never showed.
- **E4. Wind extruded holes opposite to the outline.** Otherwise hole walls render as back faces. *Evidence:* flange
  hole walls looked hatched until the winding was reversed.
- **E5. Never pass replacement text containing `$` to `String.replace` as a string; use a function.** *Evidence:* an
  automated edit corrupted the main page and had to be restored from git.
- **E6. Write shader code with backticks or `$` with a file tool, not a shell heredoc.** Quoting breaks it.
- **E7. Keep the repository's line endings.** A CRLF/LF flip turns every line into a diff.
- **E8. Compute framing only once the view has a real size.** A hidden pane reports zero size (C7).
- **E9. Guard expensive shader paths behind a define, and give software rendering longer waits.** CI renders with
  SwiftShader. *Evidence:* checks timed out on software GL until the reflection was behind a define.
- **E10. Give every test scenario a fresh browser tab.** *Evidence:* Chrome kept a coarse pointer from a phone scenario
  into the next one.
- **E11. Run check suites one at a time.** Timing-based checks flake under load. *Evidence:* 189 false failures from
  three suites run at once.
- **E12. Check text over animated backgrounds at the worst frame, or give it a solid backing.** *Evidence:* the aurora
  check in the example.
- **E13. Headless printing may need `--no-sandbox`; check the page count of every PDF.** *Evidence:* saved note on
  guide printing: measure sections if it spills to 17 pages.
- **E14. Clone materials per mesh only when they must differ, and copy every uniform when you do.** *Evidence:* the
  ghost-fade bug that copied metal settings into every ghost.
- **E15. One unit across the code; convert owner drawings at intake.** A factor of ten is easy and invisible.
  *Evidence:* the CAD-export plan lists units as an intake risk.

## R. Checks and review

- **R1. The README is the spec. Every difference between it and the app is a finding.** *Evidence:* the adversarial
  review rounds were briefed this way.
- **R2. Review with personas, adversarially, for real bugs.** *Evidence:* "I want real bugs, not reassurance"; the
  eight-persona panel (acceptance.md).
- **R3. Every check prints PASS, FAIL or WARN with the numbers behind it.** *Evidence:* the example's suites print lines
  such as "1267 x 672, 26 px overlap", fixable without a rerun.
- **R4. Look at every screenshot yourself before the owner does.** Scripts miss taste. *Evidence:* most of § M, § H and
  § O were found by the owner in screenshots that passed the scripts.
- **R5. Check every shipped theme at every width, at 1x and 2x text.** *Evidence:* each layout bug in the example
  appeared in one cell of that matrix only.
- **R6. Turn each complaint into a check.** *Evidence:* the 12 px floor drifted to 11 px after a hand fix; the generic
  check found it.

## Q. Privacy and documents

- **Q1. Owner drawings are confidential until the owner says otherwise.** A drawing pushed once is public forever.
  *Evidence:* the CAD-export plan keeps drawings in a git-ignored private folder and publishes only allowed values
  (owner-data.md).
- **Q2. No names, e-mails or internal details in the public repository or the page.** *Evidence:* the plan's
  confidentiality section.
- **Q3. Every export carries its units, "Reference only", and "Awaiting owner data" where a value is missing.**
  *Evidence:* commit text: missing values show as "Awaiting owner data" on screen, in print and in the CSV.
- **Q4. A printed guide is measured, not hoped.** *Evidence:* the guide suite prints the PDF and checks its page count.
