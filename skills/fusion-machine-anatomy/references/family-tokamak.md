# Tokamaks: ITER and other large tokamaks

What a large tokamak anatomy needs beyond the SPM1, with ITER as the main case. Spherical tokamaks and small lab
tokamaks are in `family-other.md`; the mechanics of building at scale (instancing, picking, level of detail) are in
`scale-iter-w7x.md`.

Every machine number here has one status (`sources-and-evidence.md` section 5): **read** with the page and the date
it was read, **reported** (from a search summary or a page that refused fetching), or **conflicting**. None is a
citation yet: open the page, find the statement, and only then enter it with that source's id. ITER's design has
changed more than once and its site has been restructured, so re-read even the "read" ones.

## Contents

1. Inventory skeleton
2. ITER numbers and their status
3. Sources for ITER
4. Symmetry, sectors and numbering
5. Parametric geometry
6. Nesting, cutaways and level of detail
7. How the parts attach
8. Ports, heating and diagnostics

## 1. Inventory skeleton

Start `GROUPS` and `PARTS` from this, grouped as the operator describes the machine. Counts are in section 2 with their
status; a count missing there is left blank on purpose: find it, cite it, or mark it `awaiting`.

| Group | Parts (the pick unit) | Repeats by | Check against |
| --- | --- | --- | --- |
| Magnets | TF coils (case, winding pack, gravity support); central solenoid modules; PF coils; correction coils; feeders | TF by sector; the CS and PF coils once, whole | operator and agency magnet pages, design papers |
| Vacuum vessel | sectors (inner and outer shells, in-wall shielding); port extensions on three levels | sector | vessel and port pages; cite a port count that says what it counts |
| Port plugs | one plug per port, named by port; heating and diagnostics live in them | per port, from an allocation table | port plug and diagnostics pages |
| In-vessel | blanket modules (shield block and first-wall panel); divertor cassettes (body, inner and outer targets, dome) | a family each; pieces named by sector, row and column | agency device page, blanket and divertor papers |
| Thermal shields | vessel thermal shield, cryostat thermal shield | sector | thermal shield pages |
| Cryostat | base, cylinder sections, lid | once; it hides everything, so start cut away | cryostat pages |
| Supports and services | TF gravity supports, intercoil structures, PF clamps, CS pre-compression structure, vessel supports, cryopumps, cryolines | sector, or per port | assembly documents, magnet-structure papers |
| Heating | neutral beam injectors, electron cyclotron launchers, ion cyclotron antennas, transmission lines | per port | heating pages and papers |
| Not drawn | buildings, tritium plant, cryoplant, power supplies, cooling water, hot cell, remote-handling casks | | `NOT_DRAWN`, each with its reason |

## 2. ITER numbers and their status

"F4E device page" is fusionforenergy.europa.eu/the-device (Fusion for Energy, the EU agency); it shows no date of its
own. The ITER Organization's pages (iter.org) refused automated fetches, so their numbers are reported.

| Quantity | Value | Where | Status |
| --- | --- | --- | --- |
| TF coils | 18 | F4E device page | read 2026-12-19 |
| TF coil size, mass | about 17 × 9 m; 320 t | F4E device page | read 2026-12-19; other pages give 310–360 t (reported) |
| TF coil current, field | 68,000 A; 11.8 T | F4E device page | read 2026-12-19; the page does not say where 11.8 T is reached, so never show it as the field on the plasma axis |
| PF coils | 6 | F4E device page | read 2026-12-19 |
| PF coils built in Europe | 17–25 m in diameter, 200–400 t | F4E device page | read 2026-12-19 |
| Central solenoid | 6 modules; Nb3Sn; 13 T | ITER Organization magnet pages | reported |
| Correction coils | 18 | ITER Organization magnet pages | reported |
| Vessel sectors | 9, each about 500 t, 12 m high, 6.5 m wide, 6.3 m deep | F4E device page | read 2026-12-19 |
| Vessel mass | 5,000 t welded (F4E device page, read 2026-12-19) vs about 5,200 t, 19.4 m across, 11.4 m high (an F4E vessel poster of 2025, reported) | as named | conflicting: say what each includes |
| Ports | 44: 18 upper, 17 equatorial, 9 lower | the F4E vessel poster (2025) | reported |
| Lower ports' use | 4 for pumping; 5 for divertor remote handling and diagnostics | not traced to a primary page | reported |
| Blanket modules | 440 | F4E device page | read 2026-12-19 |
| Blanket module size | about 1 × 1.5 m | agency pages, as summarised | reported |
| Divertor | 54 cassettes | F4E device page | read 2026-12-19 |
| First wall material | beryllium in earlier baselines; tungsten in the 2024 baseline | ITER Organization baseline news | reported: pin the baseline |
| Thermal shield | panels at about 80 K | ITER Organization thermal shield page | reported |
| Cryostat | about 29 m across and high | ITER Organization cryostat page | reported |
| Whole machine | 24 m high, 30 m wide; 23,000 t | F4E device page | read 2026-12-19; what the size includes is not stated |
| Plasma volume | 830 m³ | F4E device page | read 2026-12-19 |
| Major and minor radius | about 6.2 m and 2.0 m | ITER Organization facts page | reported |
| Plasma current, field on axis | 15 MA; 5.3 T | ITER Organization facts page | reported |
| Diagnostics | about 50 instruments | F4E device page | read 2026-12-19 |
| Cryopumps | six (the page does not say which) | F4E device page | read 2026-12-19 |
| Neutral beam injectors | 2, a third an optional upgrade | F4E device page | read 2026-12-19 |
| US-scope ports | equatorial ports 3 and 9; plugs up to 48 t | US ITER port integration fact sheets | reported |
| TF coils in the 1990s design | 20, not 18 | older IAEA design records | reported; an old era: never mix it with the present design |

## 3. Sources for ITER

| Kind | Where | What it gives | Watch for |
| --- | --- | --- | --- |
| operator | ITER Organization machine pages: "The machine" (`iter.org/node/2308`), TF coils (`iter.org/node/15746`), vacuum vessel (`iter.org/node/15736`), upper ports (`iter.org/node/15999`), tokamak assembly (`iter.org/construction/tokamakassembly`) | counts, roles, assembly sequence, photos | node URLs replaced older paths; automated fetches refused (open in a browser); record `accessed` |
| operator news | ITER newsline and magazine | milestones (which sector module is in the pit, which coil passed testing), photos | rounded numbers, superseded plans |
| operator | the ITER Research Plan and baseline documents made public | the configuration and its date | the 2024 re-baseline changed parts of the design |
| agency | Fusion for Energy: device page (read above), vessel poster and news (`fusionforenergy.europa.eu`) | vessel, coil and in-vessel figures; sector manufacture | each agency describes its own scope |
| agency | US ITER fact sheets (`usiter.ornl.gov`), such as port integration | US-scope ports, CS modules | scope-specific |
| agency | Japan's QST and the other domestic agencies; the 2001 design description documents hosted by QST (`fusion.qst.go.jp/ITER/FDR/PDD/`, for example `PDD_2_10_Assembly.pdf`) | detailed design descriptions: assembly from 9 sector modules, each a vessel sector with two TF coils (reported) | the 2001 design is old: use it for shapes and roles, check numbers against newer sources |
| paper | the ITER Physics Basis (Nuclear Fusion 39, 1999) and its 2007 update (Nuclear Fusion 47); Fusion Engineering and Design papers on each system | plasma shape, coil and vessel geometry, supports | design vs as-built |
| proceedings | IAEA Fusion Energy Conference papers; fusion technology symposia | component details | the paper's year |
| lead only | encyclopaedia articles | pointers to the above | never cited |

## 4. Symmetry, sectors and numbering

- **Generate one 40° sector** (vessel sector, its two TF coils, its thermal-shield panels, its share of blanket rows
  and divertor cassettes) and rotate it nine times. The machine is assembled the same way, from nine sector modules
  (reported; confirm on the assembly page before saying so on the page).
- **Ports break the symmetry.** Port positions repeat; their contents do not. Generate port stubs by symmetry, then
  fill contents from an allocation table, one `pieces` row per port, each tagged; a port whose use is not published
  reads "not published".
- **Numbering.** ITER numbers its sectors, sector modules and TF coils, and its news uses those numbers. Use them in
  piece labels ("Sector 7", "TF coil 17") and cite where the scheme comes from; fall back to places only if it cannot
  be sourced.
- **Up-down asymmetry.** A single-null divertor sits at the bottom, so the machine is not symmetric about the
  midplane. Do not mirror it.

## 5. Parametric geometry

Draw from a few parameters per part, so one corrected number redraws everything that depends on it.

- **Plasma cross-section.** A smooth D from the major radius R₀, minor radius a, elongation κ and triangularity δ:
  R(θ) = R₀ + a·cos(θ + arcsin(δ)·sin θ), Z(θ) = κ·a·sin θ (the standard shaped-plasma local-equilibrium
  parametrisation, Physics of Plasmas 5, 1998). It has no X-point; tag the shape `assumed` ("simplified shape") unless you draw a published
  boundary. ITER's κ and δ come from the ITER Physics Basis (reported; they differ between the 95% flux surface and
  the separatrix, so say which).
- **TF coil.** A D-shape: a constant-tension "Princeton D" fixed by its inner and outer leg radii, or arcs and
  straights fitted to a published outline. Sweep the case section with the winding pack inside. Tag the outline by
  how you got it (`photo` if fitted to a published figure; the source id if its points are published).
- **Vacuum vessel.** Two D-shaped shells offset from a centre line, closed into sectors; port extensions on three
  levels cut through both shells. The gap holds in-wall shielding: a volume, not blocks, unless sourced.
- **PF coils and CS.** Rectangles in (R, Z) revolved: PF coils from their published radius, height and section; the
  CS as a stack of module rectangles.
- **Blanket.** Tiles on the vessel's inner wall in poloidal rows and toroidal columns, instanced. Use the published
  row layout; if only the total is published, say the layout is assumed.
- **Divertor.** One cassette instanced round the bottom: body, inner and outer targets, dome.
- **Cryostat and thermal shields.** Cylinders and shells around everything, with port openings.

## 6. Nesting, cutaways and level of detail

A big tokamak is shells inside shells (cryostat, thermal shield, coils, vessel, blanket, plasma), so its first view
is a closed cylinder.

- **The first view must show the inside.** The SPM1's owner wanted the cutaway off at start because the open torus
  already showed everything; ITER's cryostat hides everything, so start cut away or faded, and show that choice to
  the owner in the first screenshots.
- **Explode in layers**: cryostat up and out, thermal shield out, coils out, vessel sectors apart. Inspect then lifts
  one sector module or one coil.
- **Stop at the level the sources describe.** A blanket module is a tile with a first-wall panel and a shield block; do
  not draw invented keys and bolts. A TF coil has a case, a winding pack and a gravity support; draw those.
- **Units**: metres in the geometry, millimetres on sheets, metres on the scale bar. A person-sized figure helps at
  this size; draw one only if the owner wants it, labelled as a scale figure.

## 7. How the parts attach

Each `JOINS` sentence needs a source like any row. At ITER scale the attachments are not catalogue hardware (all
reported; confirm each before use):

- Vessel sectors are welded together in the pit, with splice plates between sectors.
- TF coils are tied to each other by intercoil structures and stand on gravity supports; PF coils are clamped to the
  TF coil cases; the CS stands on its own support with a pre-compression structure.
- Blanket modules attach to the vessel through supports and keys; divertor cassettes sit on rails at the bottom and are
  moved through lower ports by remote handling.
- Port plugs sit in port extensions that pass through the cryostat with bellows.

Where a source gives only the principle, the sentence says so ("held by supports and keys; how many per module is not
published here").

## 8. Ports, heating and diagnostics

- Make ports one part with a piece per port and a `pieces` row for its use, from an allocation table (section 2 gives
  the reported counts by level).
- Heating systems are parts of their own (beam injector, EC launcher, IC antenna), each joined to its port.
- Diagnostics are many and small: draw a port plug as a block and list its diagnostics in its sheet, unless the owner
  asks for more.
