# Stellarators: Wendelstein 7-X and others

What a stellarator anatomy needs beyond a tokamak: non-planar coils, field periods, stellarator symmetry, a plasma
vessel shaped like the plasma inside an outer vessel, many ports and an island divertor. W7-X is the main case. The
mechanics of building at scale are in `scale-iter-w7x.md`.

Every machine number here has one status (`sources-and-evidence.md` section 5): **read** with the page and the date,
**reported**, or **conflicting**. None is a citation yet: open the page, find the statement, then enter it with that
source's id. W7-X's sources disagree on several numbers, so check each one.

## Contents

1. Inventory skeleton
2. W7-X numbers and their status
3. Sources for W7-X
4. Field periods and stellarator symmetry
5. Non-planar coils from published filament data
6. Sweeping a winding pack along a coil
7. The plasma boundary
8. Plasma vessel, outer vessel and ports
9. The island divertor
10. Naming, pieces and inspect
11. Other stellarators and heliotrons

## 1. Inventory skeleton

Pin the configuration first: which campaign or divertor stage, and which magnetic configuration the page describes.
Counts are in section 2 with their status.

| Group | Parts (the pick unit) | Repeats by | Check against |
| --- | --- | --- | --- |
| Superconducting coils | non-planar coils (five types), planar coils (two types) | half-module: 5 + 2 coils, placed by the symmetry in section 4 | IPP magnet papers; a coil filament data set (section 5) |
| Coil support | central support ring, supports between coils | module | IPP design papers |
| Plasma vessel | vessel segments following the plasma | half-module | vessel papers |
| Outer vessel | the cryostat's warm wall, with domes and port openings; thermal insulation inside it | module | IPP pages |
| Ports | port ducts from plasma vessel to outer vessel, with bellows; each with position, direction, shape and use | a table per half-module, with exceptions | port tables in papers; counts only from a primary source |
| Divertor and in-vessel | island divertor units (targets, baffles), wall panels, port liners, cryopumps | half-module or module | divertor papers |
| Other coils | trim coils outside the cryostat, control coils behind the divertor baffles | listed one by one | IPP pages and papers |
| Heating and diagnostics | electron cyclotron heating, neutral beam injection, ion cyclotron heating; diagnostics through ports | per port | per-system pages and papers |
| Not drawn | buildings, cryoplant, power supplies, cooling | | `NOT_DRAWN` |

## 2. W7-X numbers and their status

"IPP" is the Max Planck Institute for Plasma Physics, which operates W7-X; its pages show no date of their own.

| Quantity | Value | Where | Status |
| --- | --- | --- | --- |
| Non-planar coils | 50, superconducting | `ipp.mpg.de/w7x` | read 2026-12-19 |
| Major radius, minor radius | 5.5 m; 0.53 m | `ipp.mpg.de/16931/einfuehrung` (technical data) | read 2026-12-19 |
| Plasma volume, field | 30 m³; 3 T | the same page | read 2026-12-19; an encyclopaedia gives 2.5 T, so name the configuration |
| Heating power, pulse length | 14 MW; up to 30 minutes | the same page | read 2026-12-19 |
| Planar coils | 20 | IPP magnet-system papers (`pure.mpg.de`) | reported |
| Coil types | five non-planar, two planar | IPP magnet-system papers | reported |
| Field periods | 5 modules, each two half-modules related by stellarator symmetry | IPP papers; an IAEA FEC 2008 paper (`www-pub.iaea.org/MTCD/Meetings/FEC2008/ft_1-4.pdf`) | reported |
| Coils per half-module | 5 non-planar + 2 planar | derived from 50 and 20 over 10 half-modules | `derived` once both counts are read |
| Superconductor | NbTi | IPP magnet-system papers | reported |
| Non-planar coil current | 17.6 kA nominal (an IPP coil paper) vs 12.8 kA (an encyclopaedia) | as named | conflicting: show both with sources, or neither |
| Coil height | about 3 to 3.5 m | an IAEA design table; an encyclopaedia | reported |
| Machine diameter | about 16 m | IPP fact sheet | reported |
| Machine height | 5 m (IPP fact sheet) vs 4.5 m (an IAEA paper) | as named | conflicting: say what each includes |
| Cold mass | about 425 t | an encyclopaedia only | reported: find a primary source |
| Plasma vessel | built of 20 parts | an encyclopaedia only | reported: find a primary source |
| Ports | 254 in most secondary sources; 299 in an early IPP presentation; 253 and 254 in one talk | as named | conflicting: show none without a primary source, never "about 250" |
| Island divertor units | 10, one above and one below the helical axis in each period | IPP divertor papers | reported |
| Divertor target modules | about 100 | IPP divertor papers, IPP newsletter | reported |
| Divertor target area | 19, 19.6 or 25.6 m² | different IPP documents | conflicting definitions: say which surface |
| Minor radius, as a mean | 0.52 m | IPP fact sheet | conflicting definition with the 0.53 m read above: say which |
| Coil filament data | the 5 non-planar and 2 planar coils of one half-period as Fourier curves, with the magnetic axis; the planar coils carry no current in the standard configuration | simsopt's `zoo.py` and `W7-X.dat` | read 2026-12 in the repository; check your version |

## 3. Sources for W7-X

| Kind | Where | What it gives | Watch for |
| --- | --- | --- | --- |
| operator | IPP W7-X pages (`ipp.mpg.de/w7x`, `ipp.mpg.de/16931/einfuehrung`) and the fact sheet PDF (`ipp.mpg.de/3766317/W7X_en.pdf`) | headline numbers, systems, photos | German and English pages differ; date the PDF |
| operator | IPP plasma boundary page (`ipp.mpg.de/14839/plasmabegrenzung`) and newsletters | divertor and wall, upgrades | newsletters round numbers |
| paper | IPP publication server (`pure.mpg.de`): the superconducting magnet system, the divertor's design and progress, the device's setup and operation | coil types and currents, divertor units and target modules, vessel and port layout | the paper's year and campaign; cite by title, venue and year |
| proceedings | IAEA Fusion Energy Conference papers (`www-pub.iaea.org`), stellarator workshops, fusion technology symposia | construction details, machine size | design vs as-built |
| code data | simsopt (`github.com/hiddenSymmetries/simsopt`): `simsopt.configs.get_data('w7x', …)` reads `W7-X.dat`; the older `get_w7x_data()` is deprecated | coil centrelines | the licence before shipping the file; cite the file and version |
| lead only | encyclopaedia articles | pointers; several numbers above | never cited |

## 4. Field periods and stellarator symmetry

- **Field periods.** W7-X has Nfp = 5 (reported): the machine repeats every 72° about its vertical axis.
- **Stellarator symmetry.** Each period is two half-modules related by a 180° rotation about a horizontal line
  through the machine's axis: in cylindrical coordinates (R, φ, Z) → (R, −φ, −Z), in Cartesian (x, y, z) →
  (x, −y, −z) for the line along x at φ = 0. Its determinant is +1: a rotation, never a mirror or a point
  reflection. A reflection (a negative scale in three.js) builds coils of the wrong handedness, which any
  stellarator physicist sees at once.
- **Generate everything from one half-period.** For each unique object c (coil, divertor unit, vessel segment):

  ```js
  for (let k = 0; k < NFP; k++) {
    const rot = rotZ(2 * Math.PI * k / NFP);
    place(rot, c);                          // the half-module as given
    place(rot.multiply(FLIP), c);           // FLIP = diag(1, -1, -1): a 180° rotation about x, determinant +1
  }
  ```

  Seven unique coils × 2 × 5 = 70 = 50 + 20. Because FLIP is a rotation, the copies keep their faces wound outward:
  do not re-wind faces and do not use a negative scale. Only current arrows notice the flip: in the flipped copy the
  current runs the other way along the curve's parameter (simsopt scales a flipped coil's current by −1; check in its
  source). **Watch explode vectors under `FLIP`:** `FLIP` negates local `z` for half B, so any vertical explode/detach
  offset (e.g. divertor units moving away from `z = 0`) must use the base half-module's vertical sign (`zs = divBaseUpper ? 1 : -1`),
  and coils should explode purely radially so both halves move outward identically.
- **Check where the unique set sits.** Compute each coil's centroid angle; a half-period set lies between φ = 0 and
  π/Nfp. A file that already holds every coil must not be multiplied again.
- **Ports and diagnostics break the symmetry**: place them by symmetry only if a source says they repeat; otherwise
  place each from its source.

## 5. Non-planar coils from published filament data

Never draw a "wiggly" coil by eye: a non-planar coil's shape is the design. Use published centreline data:

- **Fourier curves** (simsopt's `CurveXYZFourier`): for t ∈ [0, 1), x(t) = x_c0 + Σₘ [x_s,m·sin(2πmt) +
  x_c,m·cos(2πmt)], and the same for y and z. Read the column order from the loader that ships with the file
  (`load_curves_from_file`) rather than guessing it.
- **Point lists** from papers or a coil database: close the curve with a periodic cubic spline.
- Sample 256 to 512 points per coil, convert to the geometry unit, and check one known size: the coil set's mean
  radius should land near the published major radius.
- Put the data's source, version and configuration in `SOURCES` and on the coil part's rows; the coil's `basis` is
  `spec` when its centreline comes from published data.

If no filament data exists for a stellarator, say so: list the coils in `NOT_DRAWN`, or draw a clearly labelled
schematic with `basis: 'assumed'`, and ask the owner. A convincing invented coil is the worst outcome.

## 6. Sweeping a winding pack along a coil

- The winding pack is a rectangle (its width and height from a source) swept along the centreline; the coil case a
  slightly larger rectangle. Tag the section's size by its source.
- **The frame matters.** Frenet frames flip at inflection points, which non-planar coils have. Use a
  rotation-minimising frame (the double-reflection method) with the closing twist spread evenly round the loop, or a
  centroid frame (normal = direction from the coil's centroid to the point, made perpendicular to the tangent), which
  finite-build coil papers use (for example arXiv 2009.00196).
- The real winding pack's orientation is part of the engineering design; unless it is published, tag it `assumed`
  ("frame chosen for the drawing").
- Do not draw leads, terminals or cooling connections unless a source shows them.

## 7. The plasma boundary

For a stellarator-symmetric equilibrium the last closed flux surface is a double Fourier series (the VMEC
convention): R(θ, φ) = Σ R_mn·cos(mθ − n·Nfp·φ), Z(θ, φ) = Σ Z_mn·sin(mθ − n·Nfp·φ).

- Take the coefficients from a published equilibrium for the chosen configuration (standard, high-mirror, high-iota
  and so on); open codes ship example equilibria as test files. Cite the file and the configuration.
- Evaluate on a grid (θ: 64–128 points; φ: 64 per period) and draw it as the plasma.
- **Global outward normal sign for concave bean sections:** Do **not** test `norm.dot(rel) < 0` per point — inside the concave waist of a W7-X bean cross-section, per-point radial checks invert patches of quads into hatched cut faces. Compute **one global sign** at the outboard midplane `(θ = 0, φ = 0)` (`VMEC_SIGN = evalVmecRaw(0, 0).norm.x >= 0 ? 1 : -1`) and apply it uniformly over the whole surface.
- Without an equilibrium file, do not trace flux surfaces from the coils for a first version: draw no plasma and say
  why, or a plain torus tagged `assumed` ("schematic plasma").

## 8. Plasma vessel, outer vessel and ports

- **Plasma vessel.** It follows the plasma's twisting shape with a gap; its CAD is usually not public. In order of
  preference: a published cross-section at a few toroidal angles, lofted with the period and stellarator symmetry
  (`photo` or the source id); or an offset of the plasma boundary by a stated gap (`assumed`, "offset surface"). Say
  which on the vessel's rows and set `basis` to match.
- **Outer vessel.** The cryostat's warm wall: a large torus-like shell with domes and port openings. Between the two
  vessels sit the coils, their support structure and thermal insulation, in the cryostat's vacuum.
- **Ports.** Each port is a duct from the plasma vessel to the outer vessel, with bellows to take up movement
  (reported), round, oval or rectangular. Make ports one part with many pieces; a `pieces` row per port gives its size
  and use where published. Instance by shape.
- **Explode in layers**: outer vessel up and away, coils out by half-module, plasma vessel segments apart, divertor
  units inward.

## 9. The island divertor

- Divertor units sit above and below the helical axis in each period (section 2). Each has target plates, baffles and
  pumping gaps with cryopumps behind; control coils sit behind the baffles.
- It intercepts the edge magnetic islands: the one sentence of physics a learner needs to see why it is shaped as it
  is.
- It changed between campaigns (an uncooled test divertor first, a water-cooled one later; reported). Ask which
  configuration the owner wants, and put it in the headline with its date.
- Generate one unit in the first half-period and place the rest by symmetry.

## 10. Naming, pieces and inspect

- Use W7-X's own numbering of modules and half-modules and its coil type names, if you can source the scheme;
  otherwise name by place ("Module 3, upper half, non-planar type 2").
- A coil type is a natural part: "Non-planar coil, type 1", count 10. Its sheet reads "Same on all 10", and the
  Pieces table tells the ten apart by module and half-module.
- Inspect one coil, then step through its ten copies: the learner sees the symmetry for themselves.

## 11. Other stellarators and heliotrons

- **HSX, NCSX**: coil sets ship with simsopt (`get_data('hsx')`, `get_data('ncsx')`); same method, a different Nfp
  (read it from the data).
- **Heliotrons such as LHD**: continuous helical coils rather than modular ones. Draw the helical winding from its
  published poloidal multiplicity, toroidal pitch and radii, plus the vertical field coils.
- **Heliacs such as TJ-II**: a central conductor with helical windings and planar coils; draw from published geometry.
- **New quasi-isodynamic and quasi-symmetric designs**: coil sets are often published as Fourier coefficients in
  papers or data repositories; same method.
