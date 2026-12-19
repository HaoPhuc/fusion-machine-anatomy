# Other machines: spherical tokamaks, small lab devices, mirrors and linear machines

Notes for machines that are neither large tokamaks (`family-tokamak.md`) nor stellarators
(`family-stellarator.md`). The method does not change: ledger first, tagged rows, geometry from one table, checks.
Numbers carry a status as in the other family files (`sources-and-evidence.md` section 5).

## 1. Spherical tokamaks

MAST Upgrade (UKAEA) and NSTX-U (PPPL) are the usual examples. What differs from a conventional tokamak:

- **The centre column** carries the inner legs of the TF coils (merged into a centre rod) and a small solenoid, or
  none. It is the part students ask about first: give it its own group and let it come apart.
- **Coils inside the vessel.** The vessel is often a large cylinder with domed ends rather than a torus hugging the
  plasma, so many PF and divertor coils sit inside it (MAST-U's divertor coils; reported).
- **Divertor chambers** at top and bottom, and an up-down symmetry you can use: generate the upper half and place the
  lower by a 180° rotation about a horizontal axis through the midplane, which for axisymmetric parts gives the same
  shape as the reflection and keeps faces wound outward. Check the published layout first.
- This skill carries no numbers for them: take each from the operator's machine pages and engineering papers.

## 2. Small lab devices and tabletop tori (the SPM1)

The SPM1 is a simple magnetised torus: four stainless-steel 90° elbows bolted into a ring, eight copper TF coils
wound on formers on the elbows, inner PF coils on a central former, two larger PF coils, a solenoid, a glow
discharge, a rotary pump, a gauge stack, on an optical table. Its repository (github.com/HaoPhuc/minimak-spm1-anatomy,
with `parts.js`, `device.js` and `MEASUREMENTS.md`) is the worked example. What made it work:

- **Sparse published data, used fully.** The maker's pages and a webinar PDF gave counts, radii, currents and
  construction; its photos set proportions; a top-down photo, measured properly, fixed the coils and the bore
  (`sources-and-evidence.md` section 9).
- **Catalogue hardware drawn to the catalogue.** Every ConFlat flange, tube, gasket and bolt hole follows one
  supplier's CF table; viewports follow a supplier's reference parts; the optical table follows its maker's drawings,
  identified from name plates in photos. Each sheet says when the machine's own part is not published.
- **Few pieces, many sub-parts.** The inventory is shallow, but every joint is a take-apart lesson, and the Install
  add-on counts kits by joint (`addons.md`).

For any small machine built from catalogue parts, start from the SPM1's hardware tables and sheet factories, and
re-source every value against the catalogue you actually cite.

## 3. Standard vacuum hardware

**ConFlat (CF).** Named by outside diameter: 2¾″ is DN40, 4½″ DN63, 6″ DN100, 8″ DN160. A knife edge on each face
bites into a single-use OFHC copper gasket, for an all-metal seal good to ultra-high vacuum. The SPM1's `CF` table
(in `device.js`, in cm; shown here in mm) holds, per size:

| Size | Outside Ø | Bolt circle | Bolts | Hole Ø | Flange thickness | Bolt class |
| --- | --- | --- | --- | --- | --- | --- |
| DN40CF (2¾″) | 69.9 | 58.7 | 6 | 6.8 | 12.5 | M6 |
| DN63CF (4½″) | 114.3 | 92.2 | 8 | 8.4 | 17.0 | M8 |
| DN100CF (6″) | 152.4 | 130.3 | 16 | 8.4 | 19.5 | M8 |
| DN160CF (8″) | 203.2 | 181.0 | 20 | 8.4 | 21.0 | M8 |

Status: read 2026-12-19 in the SPM1 repository's `device.js`, whose source is a supplier's ConFlat dimension table.
Cite the catalogue you use, not this table; the thread (metric or imperial) is `std` unless the machine's is published.

**ISO-KF (KF).** Two sexless chamfered flanges, an elastomer O-ring on a centring ring, and a clamp: quick to open,
meant for rough and high vacuum rather than ultra-high vacuum. Sizes (KF16, KF25, KF40, …) name the nominal bore.
The SPM1's KF sizes were not published, so it drew them `assumed`; take ring and clamp sizes from the supplier's
catalogue you cite.

## 4. Magnetic mirrors

A mirror is linear: a central cell between two end plugs, with strong coils at the ends.

- **Parts**: central-cell solenoid coils, high-field end coils (often superconducting), the vacuum vessel (a long tube
  with end tanks), end plates or expander tanks, heating (neutral beams, RF), diagnostics, pumping.
- **Symmetry.** Rotational about the axis, and often end to end about the midplane. For axisymmetric parts, place the
  second half by a 180° rotation about a horizontal axis through the midplane: the same shape as the reflection, with
  faces still wound outward. For non-axisymmetric coils (baseball or yin-yang shapes), check which symmetry the
  published layout has; if it is a true reflection, build the second half's geometry with z negated and its faces
  re-wound, never with a negative scale on an instanced mesh. Tandem and asymmetric mirrors are not symmetric end to
  end.
- **Explode along the axis**, not radially.

## 5. Linear plasma devices and test stands

Plasma-wall test devices and linear plasma generators share the mirror's layout: a source, a magnetised column, a
target. Draw the column's coils (one instanced section, placed by position along the axis), the vessel sections and
their flanges (often catalogue CF or ISO hardware, so section 3 applies), the source and the target holder.

For both mirrors and linear devices there is no torus axis: the turntable turns about the device's long axis laid
horizontally, and home must frame a long thin shape, so plan the free area for a wide layout.

## 6. Anything else

- Identify the repeat unit (sector, period, cell, coil section) and generate from it.
- Identify the catalogue hardware and source it from the catalogue.
- For each part, write down the three or four facts a learner needs (what it is, where it sits, what it attaches
  to, its main size) and find a source for each before drawing it.
