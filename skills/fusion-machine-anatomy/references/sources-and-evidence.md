# Sources and evidence

How to find, rank, read and record what a machine is, so that every number on the page can be traced. Read this
before you research, and again when a number does not fit. The tags themselves are defined in `data-model.md`
section 4; the owner's private material is in `owner-data.md`.

## Contents

1. What the page promises
2. Ranking sources
3. Where to look
4. Researching a machine: the procedure
5. Status of a machine number: read, reported, conflicting
6. Reading a source
7. When sources disagree
8. Standard references (`std`)
9. Photo estimates and photo measurements
10. Derived and assumed values
11. What is never a source
12. Fetching problems
13. Images, copyright and quotation
14. The `verify` pass

## 1. What the page promises

- **Traceable.** Any number opens its source, or says how it was arrived at.
- **Honest about gaps.** What nobody published reads "not published", *Assumed* or *Awaiting owner data*.
- **Reference only.** It helps a reader identify and understand parts. It is never a fabrication drawing, an approved
  procedure, or a substitute for the owner's documents.

## 2. Ranking sources

Prefer the highest tier that states the value. Cite the best one; cite a second when it agrees and adds confidence
(the SPM1 cites its maker's specification page and the maker's company page together on the headline radius).

| Tier | Kind | Examples | Good for | Watch for |
| --- | --- | --- | --- | --- |
| 1 | owner | the machine owner's drawings, as-built data, joint schedule, released with permission | as-built sizes, configuration | confidentiality, revision, units |
| 2 | operator | the operating organisation's technical pages, fact sheets, design documents it made public | counts, main dimensions, systems | pages move; record `date` and `accessed` |
| 3 | paper | peer-reviewed engineering papers, conference proceedings (IAEA Fusion Energy Conference, fusion technology and engineering symposia), theses | detailed geometry, coil data, components | design vs as-built; the paper's year |
| 4 | agency, supplier | the agencies and contractors that built a component; manufacturers' product pages | a component's size, mass, material | marketing roundness ("about 400 t"); each agency's own scope |
| 5 | standard, catalogue | ConFlat and ISO-KF tables, a supplier's catalogue for a standard part | hardware the machine uses but does not document | that the machine really uses that part |
| 6 | operator news | dated news items and newsletters | milestones, counts, photos of a moment | rounded numbers, superseded plans |
| 7 | photo | official galleries, the owner's photos, conference slides | placement, proportion, measurement | perspective; which build is shown |
| — | lead only | encyclopaedias (Wikipedia included), aggregators, popular articles, search snippets | finding a primary source | never cited, whatever they say |

A single tier-2 page beats three lead-only pages that copy each other. If no cited tier states a value, the value is
not sourced: tag it `awaiting` (or `verify` while you keep looking) and add it to the owner's questions.

## 3. Where to look

- The maker's or operator's own site: overview, specification and technology pages, and PDFs of slides or webinars
  linked from them. The SPM1's richest source was a maker's webinar PDF; its photos set most proportions.
- Each subsystem's supplier: the vacuum hardware catalogue, the optical table, the gauge. A name plate in a photo
  identifies the product.
- For big projects: the operator's machine pages; the agency pages for the components each one built; publication
  servers (an institute's repository, arXiv, IAEA conference papers, journals such as Fusion Engineering and Design
  and Nuclear Fusion); public design descriptions.
- Open-source physics and engineering codes, which often ship coil and plasma-boundary data as test files. Check the
  licence before shipping a data file in a public repository; cite the file and its version.

Machine-specific lists, with every number's status: `family-tokamak.md`, `family-stellarator.md`, `family-other.md`.

## 4. Researching a machine: the procedure

1. **Inventory first.** From the operator's overview pages, list every system and component with its count. Start
   from the family file's inventory skeleton; it becomes `GROUPS` and the `PARTS` skeleton, each row tagged.
2. **Pin the configuration** the page describes (design baseline and its year; campaign and divertor stage) before
   collecting numbers, and put it in the headline. Numbers from two eras must not mix.
3. **One system at a time.** For each part: what it is, its count, its main sizes, its material, what it attaches to
   and how, where it sits. Record each fact with the source id and the slide, page or table.
4. **Write the ledger entry when you first cite a source**, with `gives`, `date` and `accessed`. Sources nobody
   cites go in only as `background`.
5. **Look for disagreement on purpose.** For each headline number, find a second source (section 7).
6. **Mark what you could not find**: a row `awaiting`, or a drawn value `assumed`, never a silent default.
7. **Keep one list of questions for the owner** (which port carries what; which configuration; private data), and
   ask them together.

If your harness has sub-agents, split step 3 by system; each returns rows in the data-model format, with a source id,
a locator and a status (section 5) per number. Merge them, then run the `verify` pass yourself (section 14).

## 5. Status of a machine number: read, reported, conflicting

Every machine number this skill gives, and every number a research pass hands you, carries exactly one status:

| Status | Means | Enters the data as |
| --- | --- | --- |
| **read** (page, date) | someone opened the named page on that date and found the statement | the source's id, after you open it again |
| **reported** | found in a search summary, a secondary page, another pass's notes, or a page that refused fetching | `verify` beside the expected source, until read |
| **conflicting** | public sources disagree, or measure different things | both values with both sources, or neither; never an average |

"Read" is not permanent: pages change, so the family files give the date, and you re-read before you cite. A number
"reported" twice is still reported. When you read one, record the page, the sentence's locator and the date in
`gives` and `accessed`, then drop `verify`.

## 6. Reading a source

- **Find the statement, not the impression.** A row's value is what the source says, with its rounding: "about
  5,000 t" stays "≈ 5,000 t". Do not tighten a rounded number.
- **Units as given, converted once.** Keep the source's unit in `gives` (2¾″ CF) and the converted value in the row,
  with the conversion `derived` if it is yours.
- **Design vs as-built.** Papers describe the design of their year. Note the year in `gives`, and in the row if the
  value may have changed ("in the 2001 design").
- **Context beats a number.** The SPM1's webinar said the TF coils are wound directly onto copper formers on the
  chamber; that sentence shaped the drawing more than any dimension.
- **Say what is measured.** "24 m high, 30 m wide" for a whole machine means nothing until you know whether it
  includes the cryostat, the supports or the ports. Show a number only with what it measures.

## 7. When sources disagree

Fusion projects run for decades, so disagreement is normal and informative. The family files list the known cases
(ITER's 1990s design had 20 TF coils, the present one 18; W7-X's port count; W7-X's coil current; W7-X's divertor
target area, which different documents count differently).

1. **Do not average and do not pick silently.** Prefer the newer primary source for the configuration the owner
   chose, and name the other in `gives` or a `know` note ("an earlier design had 20").
2. **Different definitions are not a conflict.** Say what each measures ("mean minor radius"; "highly loaded target
   area" vs "total area") and show the one the row needs.
3. **If it matters and you cannot decide, show both** in the row value with both source ids, and ask the owner.
4. **Photos vs published numbers.** The SPM1's top-down photo showed coils narrower than drawn; the drawing was wrong
   (picked by eye), so the model changed. The same photo showed no outer PF pair, which contradicted an assumed part,
   and the owner had it removed. When a photo contradicts a published number, suspect the photo's build or your camera
   fit first, and ask.

## 8. Standard references (`std`)

Much of a small machine is catalogue hardware. The SPM1 draws every ConFlat flange, tube, gasket and bolt hole from
one supplier's CF table, and its viewports from a supplier's reference parts, saying each time that the machine's own
part is not published.

- Use a standard only when something identifies it: a bolt count and outside diameter seen on a photo, a size printed
  on a cap ("2.75"), a name plate. Say what identified it.
- Values the standard fixes (outside diameter, bolt circle, hole count) cite the catalogue's table as a source id.
  Values it allows but does not fix (M8 or 5/16-24 in an 8.4 mm hole) are `std`.
- Name a reference product when you use one ("values for a standard DN100CF viewport; the make on the machine is not
  published").
- Cite a supplier's technical notes for how a seal works, not an encyclopaedia (the SPM1 cited one; do not copy that).
- Large machines use custom flanges and port interfaces. Do not dress them in catalogue numbers.

## 9. Photo estimates and photo measurements

**Photo estimate (`photo`)**: placed or proportioned by eye. Fine for where a thing sits and roughly how big it is;
write "≈" and name the photo.

**Photo measurement (`measured`)**: a size read off a photo through a camera fitted to parts of known size. The SPM1's
`MEASUREMENTS.md` is the template; its method, generalised:

1. **Camera model.** A pinhole. Looking down the machine's axis, a point at radius R and height z images at
   r = f·R / (H − z), so the scale depends on height (the SPM1's photo: 1.640 px/mm at the midplane, 1.324 px/mm at
   the table top). Read a size only at its own height.
2. **Find the axis.** Fit circles by least squares to edge points along many rays (the SPM1 used 72–144) on several
   rings; they should agree to a few pixels.
3. **Calibrate on published sizes**, at different heights if possible: a standard flange's diameter, ports on a
   published major radius, a breadboard's hole pitch.
4. **Check against an independent reference.** The SPM1 predicted where each joint's 20 bolts should image and found
   the camera right to within 1.7%, with a spread of about ±3% by direction. Quote that uncertainty with every value.
5. **Unwrap when it helps.** Resampled in polar coordinates about the axis, each plane through the axis becomes a
   column, so a coil's angular width can be read row by row.
6. **Bound what you cannot see.** A depth hidden from above is not measured: give the photo's lower bound and the
   clearance's upper bound, draw a value between, and tag it `assumed` with both bounds in the text.
7. **Write it all down**: sources, method, calibration table, readings, the model's value before → now, what was not
   changed and why, and how the result was checked (the new model drawn through the same camera lands on the photo).
8. **Mock up before you rebuild.** The SPM1 showed the rescale through the photo's own camera and agreed it with the
   owner before changing the model.

The photo stays out of the repository unless its owner allows it. On a big machine, main sizes are published and
perspective is severe; use photos to place what sources describe only in words.

## 10. Derived and assumed values

**Derived.** Show the formula and inputs in the value, so a reader can redo it: "≈ 25 L (π a² · 2π R₀)". Derive only
from tagged values and round to what they justify. A derived bolt length states its rule. Derived physics is fine
where it explains structure; stop there.

**Assumed.** The drawing needs a value for everything; the page says which are choices.

- Say "not published" and, if you can, the bounds ("drawn at 20 mm: the photo shows at least 15 mm, the former
  leaves at most 23 mm").
- Keep it consistent with its neighbours (clearances), and record that.
- Prefer leaving a thing out (in `NOT_DRAWN`) over drawing an invented one. The SPM1 drew an outer PF pair that no
  photo showed, and later removed it.
- Never promote an assumed value to a headline.

## 11. What is never a source

- **Encyclopaedias, Wikipedia included**: a lead to the primary source they cite, at most. `check-data.mjs --release`
  fails on an encyclopaedia url.
- **A search snippet or summary** of a page you could not open: its numbers are *reported* (section 5).
- **AI-generated pictures and mock-ups**, including ones the owner supplies for layout. The SPM1's mock-ups invented
  "112 turns" (the real coils have 50) and controls such as "Diagnostics"; the page mapped controls to real features
  and copied no figure.
- **A language model's answer**, including your own memory: a lead, never the source. A local model once described
  a ConFlat seal wrongly.
- **Fan models, game assets, render galleries.**
- **Restricted documents** (an organisation's internal document system, a supplier's confidential drawing), even if
  the user can open them, unless the owner gives permission to publish the specific values (`owner-data.md`).
- **The page itself**: never cite your own earlier drawing as evidence.

## 12. Fetching problems

Some operator sites refuse automated fetches (the ITER Organization's pages returned HTTP 403 while this skill was
written). Then:

- Try the agencies' pages and papers, which often state the same figures (Fusion for Energy's device page did).
- Cite only what you actually read. A number from a snippet you could not open stays *reported* and `verify`; give
  the user the page to open in a browser, and ask.
- Record `accessed` on every source; big projects revise their pages.

## 13. Images, copyright and quotation

- Do not embed others' photos or slides in the page or repository without permission; cite and link them.
- In `gives` and notes, summarise in your own words; quote at most a short phrase, in quotation marks.
- Operators publish image-use terms; read them before using any image, even as a texture.

## 14. The `verify` pass

Drafting is faster if you write a value with its expected source and `verify`, then check them all in one pass:

1. Open the cited page; find the sentence or table cell that states the value.
2. Set the value to what the page says, put the locator in `gives`, set `accessed`, and drop `verify`.
3. If the page does not state it, find one that does, or retag the row (`assumed` with a reason, or `awaiting`).
4. Run `node scripts/check-data.mjs <site>/data.js --release`; it fails while any `verify` remains.

Every machine number in this skill's family files has a status for the same reason: treat them as leads to re-read.
