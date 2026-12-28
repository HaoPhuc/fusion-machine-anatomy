# <Machine> anatomy

<One paragraph: the machine, the configuration drawn and its date, and what is published versus schematic.>

A study reference, not a fabrication drawing or a simulation. Every value on the page shows its source or an honest tag.

Open `index.html` in a browser, or `<NAME>.html` for the offline copy in one file. There is no build step.

## What is where

| File | Holds |
| --- | --- |
| `data.js` | parts, values with their tags, sources, joints, run guide, Lawson point |
| `machine.js` | the geometry, from one table of sizes `D` |
| `config.js` | scale, opening view, extra colours, plasma glow, overview drawing, own modes |
| `machine.css` | styles only this machine needs |
| `checks/machine.js` | tests only this machine needs |
| `frame/`, the other checks, `hub/render.mjs` | shared by every machine; never edited here (`node checks/frame.mjs`) |

## Checks

    node checks/frame.mjs --release
    node checks/check-data.mjs frame/data-kit.js data.js --cite-file index.html --release
    node checks/check.mjs . checks/smoke.json out/smoke
    node checks/check.mjs . checks/parity.json out/parity
    node checks/pack.mjs <NAME>.html
    cp <NAME>.html offline.html && node checks/check.mjs . checks/offline.json out/offline

## How true it is

<What is published, what is read off a drawing, what is assumed, what is left out.>
