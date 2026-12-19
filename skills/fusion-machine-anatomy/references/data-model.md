# The data model

Every field of `data.js`, the starter's data file, with the reason it exists. The page, the check suites and
`scripts/check-data.mjs` all read this one contract. `architecture.md` covers the geometry (`machine.js`) and the page;
`sources-and-evidence.md` covers where values come from. The SPM1 reference used older names; section 17 maps them.

## Contents

1. Files, the global, loading
2. Units, axes and names
3. `SOURCES`: the ledger
4. Rows and evidence tags
5. `GROUPS` and `PARTS`
6. Pieces
7. Sheets: `SUBDOCS`, `SUBMAP`, sheet factories
8. `JOINS`: how two parts attach
9. `ORDER`: the tagged take-apart order
10. `GLOSSARY`
11. `NOT_DRAWN`, and the optional `HEADLINE` and `RUN`
12. The dimension table in `machine.js`
13. The inventory export
14. The Install data (`joints.js`)
15. Integrity rules and who enforces them
16. Scaling to a big machine
17. Reading the SPM1 reference

## 1. Files, the global, loading

`data.js` is one classic-script IIFE that sets one global:

```js
(function (root) {
  const SOURCES = [/* … */], GROUPS = [/* … */], PARTS = [/* … */];   // and the rest below
  root.MACHINE_DOCS = { SOURCES, GROUPS, PARTS, JOINS, ORDER, SUBMAP, SUBDOCS, GLOSSARY, NOT_DRAWN };
})(typeof window !== 'undefined' ? window : globalThis);
```

The classic script lets the page open from `file://` with no build step, and the `globalThis` fallback lets Node load
the same file (`check-data.mjs` does). Keep DOM and three.js code out of it, so checks, exports and any later voice
or assistant feature reuse it. Keep every section even while it is empty: a field the file lacks becomes a feature
nobody builds.

For a big machine, split by system (`data-sources.js`, `data-magnets.js`, …), each adding to the one
`MACHINE_DOCS` before the page reads it, with `SOURCES` loaded first. Pass all the files to `check-data.mjs`.

## 2. Units, axes and names

- **One geometry unit**, declared in the first comment of `machine.js`: centimetres for a tabletop machine (the
  SPM1), metres for ITER or W7-X. z up, the machine axis through the origin, the midplane at z = 0.
- **Values in the data carry their unit** as text ("203.2 mm", "≈ 25 L", "5.5 m"). Sheets and exports use
  millimetres, as drawings do. Convert once, at intake, never in a row.
- **Angles** in degrees, with the direction they run stated once ("ports at 0°, 90°, … counted from the front").
- **Ids** are short camelCase (`tf`, `pfCoils`, `diagPorts`); names are sentence case ("Toroidal field coils").
- **Piece labels name a place**: "Sector 7", "Coil at 195°", "Upper port 3". Use the machine's own published
  numbering where it exists, and cite where it comes from; the SPM1 replaced "TF coil 1–8" because a bare number told
  a learner nothing.
- **Sub-part names** are what you would say at the bench, with the count for a set: "12 bolts", "DN160CF flange",
  "Window glass". The name is the key that ties a mesh to its sheet, its take-apart step and its kit line, so it must
  be identical in `machine.js`, `SUBMAP`, `ORDER` and `joints.js`.

## 3. `SOURCES`: the ledger

```js
{ id: 'S2', short: 'Operator, device page',
  title: 'The title as the source gives it',
  who: 'The organisation that publishes it',
  url: 'https://…',
  date: '2025-10',            // the version or publication date (designs change)
  accessed: '2026-12-19',     // when you read it
  gives: 'In your own words: what the page takes from it, with the section, slide or table.',
  background: true,           // optional: context only, supports no row
  owner: true,                // optional: the owner's own material, which has no public url (owner-data.md)
}
```

- `gives` is the field reviewers use most: it says which numbers come from where, so a row can be checked without
  re-reading the whole source. Summarise; quote at most a short phrase.
- `date` and `accessed` matter little for a tabletop kit and a lot for ITER or W7-X, whose designs changed over
  decades. The SPM1's ledger had neither; the check warns until both are filled.
- `url` is required for every public source; `--release` fails without it, and fails on an encyclopaedia url
  (`sources-and-evidence.md` section 11). Only an `owner: true` source may have none.
- A source nobody cites fails the check unless it is `background: true`: either its numbers never reached the page, or
  it is context and should say so. The Sources tab shows "Cited by n rows" or "Background", which is how the SPM1 found
  a source listed but backing nothing.

## 4. Rows and evidence tags

Every value is a row `[label, value, tag]`: in specs, pieces and sheets, and in the same spirit the tag slot of joins,
the not-drawn list and each take-apart order. The tag is a source id, one evidence word, or a list:

| Tag | Use it when | Write in the value |
| --- | --- | --- |
| `'S4'`, `['S2', 'S3']` | the source states the value; two ids when two agree | the value as stated, with its rounding |
| `'std'` | a standard or catalogue fixes it, and the machine's own part is not published | which standard, "not published" |
| `'measured'` | read off a photo through a fitted camera (method in MEASUREMENTS.md) | "≈", and the uncertainty |
| `'photo'` | placed or estimated by eye from photos | "≈" and which photo |
| `'derived'` | computed from tagged values | the formula: "≈ 25 L (π a² · 2π R₀)" |
| `'assumed'` | picked for the drawing because something had to be | why, and the bounds if any |
| `'awaiting'` | needed, given by no source | nothing: `null`; the page shows **Awaiting owner data** |
| `'verify'` | drafted and not yet read on its source; alone, or beside an id: `['S7', 'verify']` | the drafted value |

- **A row with no tag fails** the data check, and logs a console error that fails every page suite.
- **There is no `placeholder` tag.** The starter's demonstration values are tagged `verify`, and its banner counts
  them; `check-data.mjs --release` fails while any `verify` remains, on a row or as a part's `basis`.
- **There is no `owner` tag.** A value from the owner's drawing carries that drawing's source id, so the permission to
  publish it stays traceable (`owner-data.md`). It is not `measured` either.
- **An `awaiting` row shows no value.** Write `null`, or text that starts with "Awaiting" ("Awaiting a source"); the
  check fails an `awaiting` row that shows a number.
- **Published and as drawn are two rows.** When the drawing needs a value no source gives, show both: the published
  one `awaiting`, the drawn one `assumed` (or `verify` while drafting). A reader then cannot take the drawing for the
  machine.
- The page spells tags the same way everywhere (screen, print, CSV): *Published · S9*, *Standard reference*, *Photo
  measurement*, *Photo estimate*, *Derived*, *Assumed*, *Awaiting owner data*, *To verify*. A key at the foot of each
  record explains only the tags that record uses.

Write `'derived'` explicitly. The SPM1's early sheet rows used `null` for derived, and its page still reads a `null`
tag that way; a new page does not.

## 5. `GROUPS` and `PARTS`

```js
const GROUPS = [{ id: 'vessel', name: 'Vacuum vessel' }, { id: 'magnets', name: 'Magnets' }];

{ id: 'tf', name: 'Toroidal field coils', group: 'magnets', basis: 'spec', count: 18,
  countNote: 'One sector is drawn in detail; the rest are drawn as outlines.',     // only when count ≠ pieces drawn
  what: 'What it is and does, in two to four plain sentences for a first-year student.',
  specs: [['Count', '18', 'S2'], ['Height', '≈ 17 m', 'S2'], ['Case section, as drawn', '0.9 × 0.8 m', 'assumed']],
  piecesHead: 'Where each sits', pieces: { 'TF coil 1': [['Sector', '1 (as numbered by the operator)', 'S5']] },
  know: 'One practical note a technician or operator would add, sourced like any row.',
  sources: ['S2', 'S5'],
  connects: ['vessel', 'pf'] }
```

- `GROUPS` are list headings in machine order. Group as the operator describes the machine (magnets, vessel,
  in-vessel components, thermal shields, cryostat, heating, diagnostics, vacuum and fuelling); the family files give
  skeletons.
- `basis` is how far to trust the part's drawn shape and place: `spec` (from published geometry), `photo`, or
  `assumed`; `verify` only while drafting. The page shows it as "Drawn from: published spec / photos / a guess". It is
  separate from the row tags, which are about numbers: a coil can be `spec` while its case section is `assumed`.
- `count` is how many the machine has, and also a tagged spec row. The page compares it with the pieces drawn;
  `countNote` says why they differ, if they do.
- `what` explains the part's job; physics only as far as it explains the structure.
- `connects` lists the parts it physically attaches to (empty if none drawn); each pair needs one join.
- `sources` lists the sources the part's text draws on; they count as citations.

## 6. Pieces

A piece is one drawn instance with a label from `machine.js` (`piece(part, parent, { label })`), unique within its
part. Rows that differ by piece go in `pieces`, keyed by label, under `piecesHead`; rows that are the same on every
piece stay in `specs`. The record then shows "Same on all 18" and a Pieces table for the differences, which makes
"compare two coils" a one-glance task. Which port carries which diagnostic is a classic unknown: tag each port's row
by its source, or `awaiting` with "not published".

## 7. Sheets: `SUBDOCS`, `SUBMAP`, sheet factories

A sheet documents one sub-part:

```js
cf160: { title: 'DN160CF flange', material: 'Stainless steel (grade not published)',
  rows: [['Outside diameter', '203.2 mm', 'S9'], ['Bolt holes', '20 × Ø8.4 mm', 'S9']],
  note: 'One practical sentence: what to watch for, what is not published.', sources: ['S9'] }
```

`SUBMAP` says which sheet a drawn sub-part shows: `'part|sub-part'` first, then `'*|sub-part'` for every part with
that sub-part, so one flange sheet is written once. A sub-part with no sheet shows an honest fallback ("No separate
data is published for it") rather than an empty card. Track coverage: the SPM1 began with sheets for 87 of 145
sub-parts.

**Factories** generate sheets for standard hardware from one table, so 16 bolt sheets cannot drift apart: the SPM1
had `cfFlange(dn, …)`, `gasket(…)`, `tube(…)`, `bolts(…)`, `nuts(…)`, `kfRing(…)`, and `fastener(title, rows)` for
small hardware whose size is not published (every row `assumed`, material "Not published"). A factory's numbers
must equal the geometry's hardware table (section 12). How a bolt sheet reasons from a standard without inventing:

- count and hole diameter: the catalogue table's source id;
- thread: `std`, "M8 or 5/16-24 UNF (the hole takes either; not published)";
- grip and length: `derived`, with the rule ("both flanges, the gasket, a nut and two threads, rounded up to stock");
- washers: `assumed`, "none drawn; not published".

## 8. `JOINS`: how two parts attach

```js
['vessel', 'tf', 'Each coil is wound onto a copper former on an elbow, two coils per quarter.', ['S4']],
['viewport', 'camera', 'As drawn, the camera looks in through the left viewport; which one is not published.', ['assumed']],
```

One entry per pair in `connects`, written to read from either side, with its tags (never empty). A sentence that is
partly a guess says which part is not published. The SPM1 had 40 joins: 15 from a source alone, 14 from photos alone,
5 from both, 5 assumed and 1 from a source plus an assumption. Count yours with a short script and report the split;
it tells the owner how much of "how it attaches" is known.

## 9. `ORDER`: the tagged take-apart order

```js
const ORDER = {
  windows: { tag: 'assumed', steps: [
    { subs: ['12 nuts'], say: 'Take off the 12 nuts' },
    { subs: ['12 bolts'], say: 'Draw out the 12 bolts' },
    { subs: ['Window flange', 'Window glass'], say: 'Lift off the window flange with its glass' },
    { subs: ['Gasket'], say: 'Take out the gasket; a metal gasket is not reused' } ] },
};
```

- `tag` covers the whole order: a source id where a procedure is published, otherwise `assumed`. The step caption
  shows it, so nobody takes the order for an approved procedure.
- `subs` are drawn sub-part names that come off together; `say` is the step in words. A sub-part comes off once.
- What does not come off (a weld, the former a coil is wound on) is never a step; draw it with no offset.
- Without a source, the usual order is: nuts, then bolts and screws, then parts in the reverse of how they were
  built, the seal last. For ITER, sector modules have a published assembly sequence (`family-tokamak.md`); cite it.

## 10. `GLOSSARY`

```js
{ id: 'cf', term: 'ConFlat (CF)', def: 'An all-metal vacuum flange: a knife edge on each face bites into a copper gasket.',
  match: /\bConFlat\b|\bCF\b|(?<=\d)CF\b/, src: 'S5' }
```

`match` must find its own term (the check fails otherwise). The first use in a text becomes a button that opens the
definition under its paragraph; hovering opens nothing. A definition taken from a source names it in `src`. Write for
a first-year student. A big machine needs more terms: blanket, divertor, cryostat, first wall, port plug, field period,
rotational transform, island divertor.

## 11. `NOT_DRAWN`, and the optional `HEADLINE` and `RUN`

- `NOT_DRAWN`: `[name, why, tag]` for what exists but is left out: options, upgrades, plant off the machine. It shows
  as "Listed, not drawn". On ITER or W7-X it is long and honest: buildings, cryoplant, power supplies, tritium plant.
- `HEADLINE` (optional, in the data file, not in `index.html`): the overview's key numbers as rows, each with a
  published source; no `assumed` headline. The SPM1 kept its headline in `index.html`, so a check of its data alone
  found a source uncited (`--cite-file index.html` covers that case).
- `RUN` (optional): how the machine is operated, as steps `{ title, text, parts, tags }`, only from a source that
  describes it. The SPM1's four steps followed the maker's webinar and said that no procedure is published.

## 12. The dimension table in `machine.js`

The geometry contract is in `architecture.md` section 4; the data side of it is:

- Every size lives in one table (`D` in the starter) in the geometry unit, each with a comment naming its source id
  or tag, matching the row that shows it. When a value changes, MEASUREMENTS.md or the intake note records before →
  now and why.
- Standard hardware has its own table keyed by size, as the SPM1's `CF` table (`od, bc, n, t, hr, tube, wall,
  gasket, edge, recess, len`) and its `KF` table; `family-other.md` gives the CF values. Bolt length is derived from
  what it clamps, never typed.

## 13. The inventory export

The bridge between drawing and data: every part, its piece labels and its sub-part names. Export it from the running
page through the test API (paste in the console, or call from a check script):

```js
JSON.stringify(Object.fromEntries([...__app.piecesOf].map(([id, ps]) => [id, {
  pieces: ps.map((p) => p.userData.label),
  subs: [...new Set(ps.flatMap((p) => { const s = []; p.traverse((m) => m.userData.sub && s.push(m.userData.sub)); return s; }))],
}])))
```

`check-data.mjs --inventory inventory.json` then checks that every `SUBMAP` key, `ORDER` sub-part, `pieces` label and
kit line names something drawn, that `count` matches the pieces drawn or has a `countNote`, and reports sub-parts
with no sheet. It is also the list an owner's drawings are mapped onto at intake.

## 14. The Install data (`joints.js`)

Only when the owner wants bench use (`addons.md`). It lists every physical joint once, with `RELEASE` (revision, date,
status "Reference only"), its two ends, the pieces that draw it, its tags, and a kit of sheets with quantities counted
**by joint**, never by meshes. Each kit line names the drawn `[part, piece, sub-part]` it is counted from; where one
drawn set ("3 DN40 gaskets") serves several joints, their shares must add up. As-fitted hardware, tightening and leak
acceptance read **Awaiting owner data** until the owner gives them. `check-data.mjs data.js joints.js` checks all of
it. For ITER or W7-X the joints are welds, keys, pins and bellows whose hardware is rarely public: most kit lines
stay `awaiting`.

## 15. Integrity rules and who enforces them

| Rule | Page at load (console error) | `check-data.mjs` |
| --- | --- | --- |
| Every row, join, not-drawn entry and order has a known tag | yes | yes |
| `awaiting` shows no value; no other row is empty | no | yes |
| Every source has who, title and gives; every one is cited or `background` | who, title, citation | all |
| Every public source has a url; no encyclopaedia | no | `--release` |
| Every `connects` pair has one join, and every join is a pair | yes | yes |
| `count` equals pieces drawn, or `countNote` says why | yes | with `--inventory` |
| `pieces` keys, `SUBMAP` keys and `ORDER` sub-parts are drawn | yes | with `--inventory` |
| Every `SUBMAP` target exists; no sheet unused | yes | yes (unused: warning) |
| Glossary `match` finds its own term | yes | yes |
| Ids unique; groups exist; basis known; count a positive integer | partly | yes |
| No `verify` left | banner | `--release` |

Grow both lists when a mistake slips through once.

## 16. Scaling to a big machine

- **Generate, don't list.** Define one sector or one half-period and generate the rest (`scale-iter-w7x.md`). Piece
  labels come from a function of the index that gives the machine's own numbering.
- **Families.** Hundreds of identical parts (blanket modules, divertor cassettes, ports) are one part with many
  pieces, not hundreds of parts. Port allocation is that part's `pieces` table, tagged per row.
- **Several files, one global**; ids unique across them (prefix by system if needed: `vv`, `tfc`, `blk`, `div`).
- **Configuration and date.** Put the configuration in a headline row ("as designed, baseline of 2024"; "divertor of
  campaign OP2"), because two readers comparing screenshots must know they saw the same machine.

## 17. Reading the SPM1 reference

The SPM1 repository (github.com/HaoPhuc/minimak-spm1-anatomy) is the worked example. Its names differ:

| SPM1 | This contract |
| --- | --- |
| `parts.js` setting `window.SPM1_DOCS` | `data.js` setting `window.MACHINE_DOCS` |
| `device.js` (`SPM1Device`), cm | `machine.js` |
| `joints.js` (`SPM1_JOINTS`) | `joints.js` |
| `window.__spm1` test handle | `window.__app` |
| `ORDER.part = [[sub, sub], [sub]]`, untagged | `ORDER.part = { tag, steps: [{ subs, say }] }` |
| a `null` tag read as Derived | `'derived'` written out |
| sources without dates | `date` and `accessed` on every source |

`node scripts/check-data.mjs parts.js joints.js --legacy --cite-file index.html` reads that shape and warns, rather
than fails, on the differences. On the reference it passes with warnings: no source dates, an encyclopaedia cited for
how CF and KF seals work, 10 untagged orders and one `null` tag.
