# Anti-patterns

Each row is something a capable agent will do on a first build unless told not to, because it looks reasonable in
isolation. The third column is what to do instead; the last column points to the rule and its evidence in
`taste-catalogue.md`. Use this file to review your own build or someone else's: go down the rows with the screenshots
open.

## Scope and data

| Anti-pattern | What it looks like | Do instead | Rule |
|---|---|---|---|
| Physics toys | Sliders for field strength, a "fire plasma" button, live temperatures | Structure only; label any glow "a sketch, not a simulation" | S1 |
| Feature kept because it was built | A section view that "just cuts everything in half" | Remove what teaches nothing, record why | S3 |
| Plausible guesses | Round numbers with no tag; "about 5 mm" walls | A tag on every row; "Awaiting owner data" | D1 |
| Mock-up numbers | A figure copied from a design concept ("112 turns") | Map controls only; take numbers from sources | P6, D9 |
| Silent source choice | One of three published masses, no note | Say which source, keep the others in a note | D11 |
| Authoritative order | A take-apart order with no tag | Tag `assumed` unless a procedure is published | D10 |
| Guessed material grade | "316L" where the source says stainless steel | "Stainless steel (grade not published)" | G12 |
| Generic stand-ins | A grey box where a catalogue product sits | Identify the product from name plates and photos | D8 |
| An encyclopedia as the source | A value cited to an encyclopedia or news page | Follow it to the primary document and cite that | D5 |
| Demo values shipped | The starter's example numbers on a shared page | They are tagged `verify`; `check-data.mjs --release` fails on them | D9 |

## Geometry and hardware

| Anti-pattern | What it looks like | Do instead | Rule |
|---|---|---|---|
| Hole-less flanges | A taken-off flange that is a plain disc | Bolt holes in every flange that comes off | G2 |
| Solid nuts | A hex prism with no bore; a nut narrower than its tube | Bored nuts, wider than what they sit on | G4 |
| Bolts in air | Bolts that stop short of the second flange or have no nut | Bolts through both flanges and a nut, at stock lengths | G3 |
| Missing gaskets | Two flange faces touching | A gasket between knife edges | G3 |
| Welds that slide | A welded flange coming off its tube | Welds never come apart; Take apart off with a reason | G5 |
| Explode as a push | Everything moves outward a little along the radius | Every component, along its real exit direction, user-set spread | S4, G11 |
| A mirrored half-module | A stellarator half-module copied with a negative scale | A 180° rotation about a horizontal axis (det +1); family-stellarator.md § 4 | G10 |
| Rough proportions | Coils too thick, bore too small | Measure every part; true scale from one table | G1 |
| Guessed parts that collide | A coil from a generic design that hits a real part | Leave it out; list it as not drawn | G7 |
| Free-floating services | Cables and hoses left behind in Explode | Keep them plugged into their parts | G9 |
| Every bolt drawn on a giant machine | Hundreds of thousands of meshes for ITER | Instance one sector; fine hardware only for the piece taken apart | G10 |

## Look and light

| Anti-pattern | What it looks like | Do instead | Rule |
|---|---|---|---|
| Glowing glass | A purple or tinted viewport with no plasma | Clear glass | M1 |
| White everywhere | A bright hologram, white edges on every part | White only for the plasma; dim, one hue | M3, V5 |
| Highlight in a material's hue | Orange selection on copper | A hue absent from the machine, checked in OKLab | H1, H5 |
| Thick rims | A heavy outline that fills slanted faces | Thin tinted glass layer, thin outline | H2 |
| Hatching as emphasis | Stripes on the selected part | No hatching; it means a cut face | H3 |
| X-ray hover | Hover turns the part see-through | Hover only marks where the pointer is | H4 |
| Loud background | Saturated gradients, a vibrant aurora behind the machine | A background quieter than the machine | M6, V10 |
| Bloom as blur | Glow spread over the whole model | Glow on the plasma and edges only; never blur the model | M7 |
| Glowing controls | Neon buttons in the hologram theme | Flat controls; the glow is the model's alone | V5 |
| Generic dashboard style | The look of every generated app | An identity from the machine and the lab | V9 |
| Blank or inherited favicon | `<link rel="icon" href="data:,">` (generic browser globe) or another device's icon left in place | Self-contained inline SVG data-URI tab icon matching the target machine's silhouette | V9 |
| Glow across a nearer part | The selected part's line drawn over a part in front of it | Line and glow on the part's own outer edge only | H9 |
| Fixed-length edge tests | The desk-size machine's 4 cm outline ramp reused on a 30 m machine | Tie depth tests to the pixel size and the machine's scale | V12 |
| Copying a reference's rendering | A film HUD's scan lines and glare | Borrow its choreography; draw in your own theme | V13, V5 |

## Camera and motion

| Anti-pattern | What it looks like | Do instead | Rule |
|---|---|---|---|
| Every click a camera trip | A click on a part inspects it and flies the camera there | A click selects and names; Inspect is its own action | I4 |
| Snap back | "Back to assembly" jumps instantly | One calm glide speed, in and out | C1 |
| Camera fights the user | A glide that continues after a drag | Any input takes over at once | C3 |
| Auto orbit | The camera circles a part after Take apart | Offer "Turn to see"; never run it by itself | C3 |
| Screen-axis tumble | Turning about the screen centre | Turn about the machine's own vertical axis | C5 |
| Reduced motion skips content | Steps of a lesson vanish | Cut glides and decoration; keep the timing | C4 |
| Framing at load in a hidden pane | The machine off-screen on first view | Wait for room before framing | C7 |

## Sheets and layout

| Anti-pattern | What it looks like | Do instead | Rule |
|---|---|---|---|
| Sheet over the part | The info panel covers what it describes | Reserved room beside the part | I1 |
| Camera dodge | The view jumps sideways when a sheet opens | Reserve the room before the sheet opens | I1, L6 |
| Hidden closing rules | Sheets that fold, cap or close on their own | Only the user closes; Tidy on request | I2 |
| Click with two meanings | A click that sometimes picks, sometimes keeps | One meaning per click | I4 |
| Preview race | A hover preview replaces the sheet just clicked | Preview after a rest; a click wins | I5 |
| Lost room | A restyle that shrinks the machine | Compare the machine's size to the last version | L2 |
| Off-centre machine | The machine sits to one side | Centre it in its room | L3 |
| Busy screen | Every function visible at once | One tool strip; the rest behind a fold | L5 |
| A button for a gesture | A 360° button beside a view you can already drag | Leave it out | S10 |
| Clever layout rules | Caps, fold-to-fit, auto-close and timers that interact | One visible behaviour, such as a column that scrolls | S9 |
| Hidden scroll strips | Controls in an invisible horizontal scroller | Wrap | L7 |
| Theme-dependent framing | The machine smaller in one theme | Same framing in every theme | L9 |
| Live tools under a sheet | A phone tap reaches a hidden button | Make covered tools inert | L11 |

## Text and annotations

| Anti-pattern | What it looks like | Do instead | Rule |
|---|---|---|---|
| Numbered pieces | "Coil 3", "Vacuum gauge 1" | Names by place, or the machine's official names | T3 |
| Monospace captions, all caps | A terminal look on every label | Sentence case, one typeface | T1 |
| Tiny text | 10–11 px captions and tool labels | A 12 px floor, checked every round | T2, R6 |
| Clipped words | "scree" in a button | Nothing cut off | T5 |
| A dot pointing at nothing | A ring or dotted trail ending in empty space | Marks touch their part, or are removed | O1 |
| Marks on glass | A dot on a part seen through a viewport | Mark only what is in direct view | O2 |
| Label clouds | Names on every part at rest | A label for the selected part only | O4 |
| Static dimensions | A dimension left behind when the part moves | Dimensions move with the model | O6 |

## Process

| Anti-pattern | What it looks like | Do instead | Rule |
|---|---|---|---|
| A questionnaire first | Ten questions before anything is shown | One batch of owner-only questions; defaults for the rest | P2 |
| Building on a guess | A misread request built in full | Restate it first | P1 |
| Committing before showing | A pushed change the owner has not seen | Screenshots first; commit only when asked | P4 |
| Scope creep in a fix | A tracking fix that also restyles the page | Change only what was asked | P5, P10 |
| Overwriting the owner's edits | A stale copy saved over their change | Re-read the file first | P5 |
| A fix in one theme only | A fix that lands in Colour and not in the other themes | Every theme that exists, in the same round | P7 |
| Missing themes | Only Colour is available in a MinimaK adaptation | Check that the cube menu offers all four themes | P7, V4 |
| Reassurance reviews | "Looks good overall" | Personas, adversarial, real bugs with evidence | R2 |
| Scripts as the only judge | All checks green, a dot in empty space | Look at every screenshot | R4 |
| Silencing a check | A threshold raised or a check deleted to get green | Fix it, or exempt the element with its reason (acceptance.md § 3) | R6 |
| Suites in parallel | Three suites at once: 189 false failures | One suite at a time; edit nothing while it runs | E11 |
| Docs patched per feature | A guide that drifts | Hold the guide; rewrite it whole when features settle | P12 |
| Drawings in the public repo | An owner's drawing committed | A git-ignored private folder; publish only allowed values | Q1 |
