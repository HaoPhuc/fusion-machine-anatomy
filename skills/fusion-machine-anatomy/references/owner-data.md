# The owner's drawings and data

What to do when the machine's owner (a lab, a company, an operating organisation) gives drawings, CAD, as-built data
or private photos, and before you export anything to CAD or simulation. This follows the SPM1's plan for its owner's
drawings, written while the drawings were awaited; its repository is public, so they were treated as confidential
from the start. Do not start this work until files actually arrive: the page stays "a reference drawn from published
sources and photographs" until then.

## 1. What to ask for

Ask once, together, in the intake questions; each item can arrive on its own.

| Ask for | What it settles |
| --- | --- |
| Drawings or CAD as built (native CAD or STEP, or dimensioned PDFs), with revision and units | sizes in `machine.js`'s table and the spec rows now `photo`, `measured` or `assumed` |
| The configuration: which port carries which window, feedthrough, gauge or pump line; which way the machine faces | piece and join rows now `assumed` for "which port" |
| The as-built parts list and joint schedule: fasteners (thread, length, grade), washers, seals, clamps, spares | the Install kit's as-fitted hardware and confirmed stock |
| Tightening and leak acceptance, with their sources | the Install sheets' gaps (still Reference only) |
| **Permission**: what may be published, and how to cite it | what reaches the repository and the page |

For a large organisation the owner is the organisation. A user with a login to its document system is not an owner
who can grant publication.

## 2. Keeping it private

- Add `private/` to `.gitignore` **before** the first file arrives; keep received files there or outside the
  repository, and check that `git status` shows nothing from it.
- Never commit, push, attach to an issue or pull request, paste into another service, or upload a received file
  without the owner's permission. That includes screenshots of a drawing, scans, and file names or drawing numbers
  that reveal internal project details.
- Received data goes to other agents or tools only if the owner allows it; brief sub-agents with the values they may
  use, not the files.
- No names, signatures, e-mail addresses or contact details from drawings or correspondence go into the page, the
  data, commit messages, pull requests or skills.

## 3. Intake

1. **List** every received file with its revision, date and units.
2. **Convert units once, here.** Drawings are usually in millimetres; the geometry may be in centimetres or metres.
3. **Take values in through one intake table**, kept in `private/`:

   | Item | Value | Unit | From (drawing and sheet, or "owner, verbal") | Cleared to publish | Date |
   | --- | --- | --- | --- | --- | --- |

4. **Map** each value to the part, piece and sub-part it sets, using the inventory export (`data-model.md`
   section 13), and make **one difference table** for the owner to confirm before anything changes:

   | Part / piece / sub-part | Field | Now | Its tag | Drawing | Difference | Owner decision |
   | --- | --- | --- | --- | --- | --- | --- |

5. A drawing that disagrees with a **published** source goes in the table too, flagged. The owner decides; the chosen
   value carries the source it came from.

## 4. Applying

- Add the owner's material as a source with no public url:
  `{ id: 'S14', short: 'Owner drawings, rev B', title: '<machine> drawings, revision B', who: 'the machine owner',
  url: '', owner: true, date, accessed, gives }`. Only rows cleared to publish cite it.
- A value read from the drawing carries that source id. It is not `measured` (that is a photo method) and there is no
  `owner` tag, so the permission behind each value stays traceable.
- Retag the rows the drawings settle and change the dimension table to match; record before → now in
  MEASUREMENTS.md or an intake note.
- Move the Install data's `RELEASE` to a new revision ("Reference R2") and name the configuration.
- Update the README's "How true it is", the Sources tab text, and any printed guide.
- Re-run every check; counts and sizes in the checks change with the hardware.

## 5. Three levels of permission

| The owner says | Do |
| --- | --- |
| Publish | the value goes on the page with the owner's source id |
| Use, but do not publish | keep it in `private/`; the page keeps its public value and tag, or `awaiting` |
| Do not use | delete it from your working notes as well |

## 6. Reference only, and exports

Even with the owner's drawings, the page is a reference, not the drawing set. Every sheet, printout and file says
*Reference only*, its revision and a summary of its evidence, so nobody takes an estimate for a measured size.

If the owner asks for CAD or simulation files (the SPM1 planned GLB, one STL per part, MuJoCo MJCF and STEP):

- Export in millimetres. Check one known size in every file (the SPM1 chose the DN160CF flange's 203.2 mm).
- Name every part and piece as on the page. Give masses and inertias only where the owner gives them.
- Where the owner has CAD, theirs is the master; link or ship it if allowed rather than a generated copy.
- Each file carries the revision, *Reference only* and its evidence summary, in its metadata or a readme beside it.
- Add an export check: every part exported once, files parse, the simulation file finds every mesh it names.
