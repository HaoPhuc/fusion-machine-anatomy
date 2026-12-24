# The shared feature set

Every machine in the hub offers the same tools, so a student who has learned one can use them all. Read this before you
build a machine, and before you call one finished. `assets/workbench/checks/parity.js` and `parity-phone.js` test it.
They name no machine: copy them unchanged, and fix the machine when they fail.

    node checks/check.mjs . checks/parity.json out/parity

## What every machine has

| Where | Feature | Control |
| --- | --- | --- |
| Top bar | Study, Install, Documentation, search, theme menu, settings, help, copy link | `tsExplore` `tsInstall` `tsDocs` `search` `bLook` `bSettings` `bHelp` `bLinkHere` |
| Top bar | Voice control and hand control, both optional and asking before they use hardware | `bVoice` `bHand` |
| View | Explode with spread, Cutaway, home, saved views, orbit, zoom, axis, rotate | `bExplode` `sSpread` `bCut` `bHome` `bViews` |
| Panel | Components, a guide (Run guide or Story), Lawson chart, the selected part | `tMachine` `tRun` or `tStory` `tChart` `tPart` |
| Inspecting | Ghost, take apart with a slider, step through, turn toward you, back, copy link, to the record | `bGhost` `bApart` `bSteps` `bTurn` `bBack` `bLink` `toRecord` |
| Sheets | Keep several, drag, resize, fold all, tidy, close all; a pull-up drawer on a phone | `bSheets` `bFoldAll` `bTidy` `bCloseAll` `bSheetUp` `bCardPrev` `bCardNext` |
| Install | A kit view in the study area with selection, print and CSV | `install` `instKit` `instAll` `instNone` `instPrint` `instCsv` |
| Themes | Colour, Greyscale, Blueprint, Hologram | `#looks` |

Show **Outer vessel** only when a shell encloses the machine, and **Plasma** only when a plasma is drawn. Modes that belong
to one machine (scale stages, pulse steps, an assembly view) are welcome on top. They never replace a shared feature.

## The same feature, honest content

A shared control does not license made-up data.

- **Install** lists the interfaces that are drawn. Quantities are drawn quantities. Unknown seals, torques and fastener
  sizes read "Awaiting owner data". If the joints are illustrative or schematic, the view says so at the top. A machine
  with no public joint data still gets the view, with its drawn interfaces and their gaps.
- **Lawson chart** marks the machine with `.own` and its source. When no triple product is published, plot only the
  reference points and add a sentence with `data-lawson="none"` that says why. Never borrow a predecessor's point.
- **Turn, Step through and Take apart** use documented or clearly illustrative steps from `ORDER`.

## Where to copy each part from

The workbench is the source. If a machine was started from an older copy, port the missing parts into its own page and
keep its data, geometry and machine-specific modes.

## What it cost to skip this

Ten machines were built in parallel from two different starting points, a full viewer and an older workbench. Each passed
its own checks, and together they did not match: ten viewers lacked the sheet tools, six had no Install tab and three had
no voice or hand control. Each machine's own suite could not see that. Run the shared check on every machine before publishing.
