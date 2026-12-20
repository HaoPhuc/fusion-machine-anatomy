# Scale: ITER, Wendelstein 7-X and machines with many identical parts

The SPM1 had 29 parts, 71 pieces, 145 sub-parts and a few hundred meshes. Its page loops over every solid each
frame, picks with up to 17 raycasts per touch, and keeps mesh ids in 8 bits. All of that is fine at that size and
breaks at ITER or W7-X size. This file says what to change in the code. The machines themselves (what they are made
of, their counts with a status for each, the inventory to start the parts list from, and where the sources are) are
in `family-tokamak.md` and `family-stellarator.md`; every number here is an example of the mechanics, not a value
to enter.

Contents: 1 Symmetry: build one unit · 2 Instancing and families · 3 Explode and take apart with hundreds of
identical parts · 4 Non-planar coils and a non-axisymmetric vessel · 5 Picking and ids at scale · 6 Level of detail
and the frame budget · 7 Where the machine facts are

## 1. Symmetry: build one unit and repeat it

Build the geometry of one symmetry unit in its own frame and place copies with transforms. Memory and build time
scale with the unit, not the machine, and the code reads like the machine is put together.

- **Tokamak (ITER).** The unit is a 40° sector: one vessel sector, two TF coils, its share of the thermal shield,
  its blanket modules and its divertor cassettes. Rotate by `k × 40°` for k = 0..8. Axisymmetric parts (PF coils,
  the central solenoid, the cryostat) are built once, whole, outside the repetition.
- **Stellarator (W7-X).** The unit is a half-module. Stellarator symmetry maps (R, φ, Z) to (R, −φ, −Z): a rotation
  by 180° about the horizontal radial line through the half-module boundary. That is a proper rotation, not a mirror,
  so instance matrices keep a positive determinant and faces stay wound outward. Place half-module copies with
  `Rz(k × 72°)` and `Rz(k × 72°) · Rx(180°)` for the flipped half, in a frame whose x axis lies on the boundary. Check
  the convention against the published coil data before relying on it.
- **Exceptions are data, not new code.** Real machines break their symmetry: ports differ by sector (heating,
  diagnostics, remote handling), some sectors carry special modules. Keep a per-unit table of what differs
  (`SECTORS[k].ports = [...]`), build the common unit once, and add the exceptions per copy.
- **Mirrors that are real reflections** (a part made in left- and right-handed versions) need a negative-determinant
  matrix. W7-X's half-modules are **not** this case: treating them as mirror images builds coils of the wrong
  handedness, which a stellarator physicist sees at once. A plain `Mesh` with negative scale is handled by three.js;
  inside an `InstancedMesh` it is not, so give truly mirrored copies their own instanced mesh with the geometry
  flipped, or the cut-face shading turns inside out.

The starter already builds one sector and repeats it, sharing geometry (`machine.js`, "Repeat the sector round the
axis").

## 2. Instancing and families

- **One `InstancedMesh` per geometry and material across the whole machine**, not per sector: 440 blanket modules of
  a few shape variants become a few instanced meshes; every bolt of one size in the machine becomes one. For many
  different small geometries, three.js's `BatchedMesh` (in recent releases) draws them in one call; check that your
  pinned version has it.
- **Per-instance state** (lit, ghost, hidden, id) moves from per-mesh uniforms (the SPM1's `onBeforeRender`) into an
  instanced attribute the shaders read. Update only the instances that changed.
- **A family is one part.** "Blanket modules ×440" is one row in the list and one record; its pieces are named by
  place in the machine's own numbering if it publishes one (sector, row, position), otherwise by sector and angle.
  Do not make 440 list rows.
- **Variants sit between family and piece.** A family of modules may have several shapes; each variant has its own
  sheet, and a piece's sheet is its variant's. The record says "Same on all 40 of variant 7" rather than "Same on
  all 440".
- **A family stepper needs more than ‹ ›.** With 440 pieces, add "pick in view" (click one while inspecting), a jump
  by sector, and "nearest to the viewer" as the default focus.

## 3. Explode and take apart with hundreds of identical parts

The SPM1 rules still hold (D1: the ring is the unit; one piece at a time); they just apply one level up.

- **Explode by symmetry unit first.** Level 1 moves whole sectors (or modules) radially, which matches how ITER is
  assembled from sector modules. Inside an inspected sector, level 2 moves its parts apart (shield out, coils out
  and up, blanket modules inward). Moving 440 instances means writing 440 matrices per frame while moving; that is
  cheap, but only while moving: stop when the follow has converged.
- **Inspect a family, see one sector.** Inspecting "Blanket modules" shows all 440 by default (that answers "where
  are they?") with the rest as a ghost; the stepper then focuses one sector's worth, then one module.
- **Take apart one representative piece** (the focused or the nearest). The others stay assembled and ghosted. A
  sheet that holds for all says so.
- **Fasteners at scale.** Thousands of bolts are instanced per size and hidden until a piece is taken apart (see §6).
  The bolt ring of one joint is still the unit you pick.
- **Steps** may come from published assembly sequences (ITER publishes its assembly stages in documents and photo
  books); tag them with that source, or `assumed`.

## 4. Non-planar coils and a non-axisymmetric vessel

- **Sweep along a 3D centre line.** A modular coil is a closed curve with a rectangular winding-pack cross-section.
  Sample the curve densely, compute tangents, carry a frame along it with **rotation-minimising frames** (the double
  reflection method), and distribute the leftover twist at closure evenly so the end meets the start. Sweep the
  rectangle, give each side its own normals, and check that the result is wound outward. The starter's
  `sweepClosed(points, width, height)` in `machine.js` does exactly this; set `coil.shape = 'nonplanar'` to see it.
- **Orientation matters.** A real winding pack is oriented by design, not by a minimal-twist rule. If the source
  gives a second filament, a normal vector per point, or the pack's lateral direction, build the frame from that; use
  rotation-minimising frames only when nothing better is published, and tag the cross-section's orientation `assumed`.
- **Where the curve comes from.** Look for published filament coordinates (papers, data supplements, open
  stellarator datasets that state their source and licence). The open-source optimisation package simsopt ships a
  W7-X coil set, reported to hold the 5 non-planar and 2 planar coils of one half-period as Fourier curves (verify:
  open the file, find the paper it comes from, check the licence, and cite the paper, not the package). If no citable set exists, draw a demonstrative sweep,
  give the part `basis: 'assumed'`, and say in its record that the shape is illustrative.
- **The vessel and plasma boundary** of a stellarator are not tori. Where a paper publishes a Fourier description of
  the boundary (R and Z as sums of cosines and sines of mθ − nNφ), sample it on a grid and build the surface; offset
  it for the vessel wall only if a source gives the gap. Ports are then a table of positions and directions, each
  with its source.
- **Coil cases, supports, cryostat**: draw envelopes with honest bases; these are where "awaiting owner data" is
  most common.

## 5. Picking and ids at scale

- **Read ids instead of casting rays.** The ink pass already renders an id per pixel. Use at least 12-bit IDs packed across alpha and the low 4 bits of blue (`inkId = solids.length + 1`, decoded as `pickBuffer[n+3] + 256*(pickBuffer[n+2]&15) - 1`), or 16 bits once mesh/instance counts exceed 4,095. Read on click and on hover rest, not every frame: a readback stalls the GPU pipeline.
- **Drop collinear triangles (`dropFlat`).** Filter degenerate triangles (`|u × v|² <= |u|²|v|² · 1e-9`) after merging/extruding geometry so provenance reports zero collinear triangles and raycasting stays clean.
- **Split large data & curves cleanly.** Keep Fourier curves in `*-curves.js` and split large machine records across `data-sources.js`, `data-magnets.js`, `data-vessels.js`, and `joints.js`; the generalized `checks/pack.mjs` inlines every local `<link rel="stylesheet">` and `<script src>` automatically.
- **Map id to (mesh, instance).** Allocate ids per instance for instanced families, so a pick names "Module 212".
- **Move the lit state** out of the id's channel (a second target, or the spare channel of a float target) once ids
  need 16 bits.
- **If you keep raycasting**, use a bounding volume hierarchy (for example the `three-mesh-bvh` library from the same
  CDN) and raycast only against the families visible at this zoom level.
- **Per-frame work** must be proportional to what moves: keep a list of animating pieces and traverse only those.

## 6. Level of detail and the frame budget

- **Hide what is smaller than a few pixels.** For each family, compare its typical projected size with the current
  zoom; below a threshold, hide it (fasteners, small brackets) or draw a proxy. Show fasteners fully only for the
  inspected piece and when taken apart. This also keeps the ink pass from drawing lines on lines.
- **Cull by unit.** Give each sector group and instanced mesh a correct bounding sphere so off-screen sectors are
  skipped when zoomed in.
- **Budget, measured.** Starting points to measure against, not facts from the SPM1: at the home view of the whole
  machine, at most a few hundred draw calls and a few million triangles, 30 fps or more on a mid-range laptop GPU,
  and the first complete draw within a few seconds. The SPM1 measured about 165 fps on a laptop GPU and about 4 fps
  under SwiftShader for the whole small machine; report your numbers the same way in each commit that changes
  rendering cost. Capture `lastCalls = renderer.info.render.calls` and `lastTris = renderer.info.render.triangles` **immediately after the colour pass** (`renderer.render(scene, camera)`), before the fullscreen post pass overwrites them with `1 call, 1 triangle`, and expose them from `window.__app.renderInfo()`.
- **Build lazily.** Build the unit geometry on load, but build sub-part detail (bolt rings, gaskets) for a family the
  first time it is inspected.

## 7. Where the machine facts are

Counts, dimensions and their status (read on a named page with its date, reported, or conflicting), the inventory
skeleton for each machine and the list of primary sources are in the family files: `family-tokamak.md` for ITER and
other tokamaks, `family-stellarator.md` for W7-X and other stellarators, `family-other.md` for the rest. How to
tag, date and reconcile them is in `sources-and-evidence.md`; the lab's own drawings are handled as
`owner-data.md` says.
