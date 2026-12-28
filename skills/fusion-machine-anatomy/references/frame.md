# The frame

`assets/frame/` is a complete viewer with a demonstration tokamak in it. Everything that every machine shares is already
written: the page, four themes, colours, materials, plasma glow, menus, inspect and take apart, sheets, Install, Lawson
chart, links, voice, hand control, phone layout, checks, packer and hub pictures. **Copy it and write only the slots.**

## Start a machine

    cp -r assets/frame <name>-anatomy        # copy the whole folder, dot files included
    cd <name>-anatomy && node checks/check.mjs . checks/parity.json out/parity     # the example passes before you change anything

## The slots: all that you write

| Slot | Write | Take from the frame |
| --- | --- | --- |
| `data.js` | parts, values with tags, sources, joints, order of removal, run guide, Lawson point | `MachineData()` in `frame/data-kit.js`: `part`, `sheet`, `sources`, `joins`, `glossary`, `headline`, `lawson` with the shared reference points |
| `machine.js` | the table of sizes `D` and one block per part | `MachineSolids()` in `frame/solids.js` and `MachinePlasma` in `frame/plasma.js` |
| `config.js` | scale, opening view, extra colours, plasma colours, overview drawing, voice example, hooks for an own mode | the comments in the file |
| `index.html` | between the two `SLOT` marks only: title, description, tab icon, header mark, name | |
| `machine.css` | styles of an own mode; empty for most machines | the theme variables |
| `checks/machine.js` | counts, positions and modes that only this machine has | `checks/common.js` |
| `hub/hub-entry.json`, `README.md`, `AGENTS.md` | the text in capitals or angle brackets | |

Everything else is shared. Do not edit it, restyle it, or copy parts of it into the slots.

## Shapes

`S = MachineSolids(THREE, paint, { cut: [from, to] })`. Angles are in degrees, +z is up.

| Call | Gives |
| --- | --- |
| `box` `slab` `drum` `area` | block, plate from an outline, cylinder, flat area |
| `arc` `hoop` `shell` `duct` | a profile swept round the axis, a ring coil, a closed double wall, a port tube |
| `rect` `smooth` `offset` `plate` | helpers for outlines: rectangle, rounded, moved outward, flat D-shaped coil |
| `flange` `bar` `inst` | flange with bolts, a bar between two points, many copies of one shape |
| `piece` `add` `parted` | one selectable piece, a mesh with its tone and sub-part name, a sub-part with its direction of removal |
| `unit` `shift` `spin` `zone` `seq` | how pieces group, move in Explode, and follow in order |

An outline that crosses itself is reported in the console, and a console error fails every check. `MachinePlasma.dshape(P)`
serves tokamaks and tori; `MachinePlasma.column(profile, axis)` serves mirrors, pinches and linear machines. For a
stellarator, or another shape that neither covers, build the surface in `machine.js` and pass it through the glow in `config.js`.
A machine without a plasma part sets `plasma: null`; the Plasma switch then leaves the page.

## A mode that only this machine has

Use the hooks at the end of `config.js`: `setup(app)` with `app.addTool(...)`, `visible`, `frame`, `run`, `toLink` and `fromLink`.
Pulse steps, plasma shapes and scale stages fit in them. Parts that sit inside one another can come apart as one assembly:
add `ASSEMBLY` to `data.js`, as the example does. If a mode needs something that the hooks cannot do, add a hook to the frame in the
skill, so that the next machine has it too.

## Prove it

    node checks/frame.mjs --release      # the shared files are unchanged and nothing of the example is left
    node checks/check-data.mjs frame/data-kit.js data.js --cite-file index.html --release
    node checks/check.mjs . checks/smoke.json out/smoke
    node checks/check.mjs . checks/parity.json out/parity
    node checks/pack.mjs <NAME>.html && cp <NAME>.html offline.html && node checks/check.mjs . checks/offline.json out/offline
    node checks/gate/matrix.mjs --states checks/states.json > out/gate.json && node checks/check.mjs . out/gate.json out/gate
    node hub/render.mjs <id>             # the five pictures for the hub

Then look at it: assembled, cutaway, exploded, one part apart, each theme, and a phone size.

## Change the frame

A fault in a shared file exists in every machine. Fix it here, not in one machine:

1. Edit `assets/frame/frame/` and run every command above on the example (without `--release`).
2. `node checks/frame.mjs --seal <next version>`.
3. For each machine built on the frame: `node <skill>/assets/frame/checks/frame.mjs --update <machine folder>`, repack, run its checks.
   The update keeps the slots and stops if someone edited a shared file in that machine.

The first twenty machines were built before the frame and carry their own copy of the viewer inside `index.html`. They offer the same
features (`shared-features.md`), but `--update` does not reach them.
