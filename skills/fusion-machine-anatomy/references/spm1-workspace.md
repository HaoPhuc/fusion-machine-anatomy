# Shared MinimaK study workspace

Use this layout for a new anatomy viewer and for any request to make one machine look like the MinimaK SPM1. An explicit design from the owner takes priority.

## Establish the reference

1. Read the target README and project rules. Record the branch, status and upstream of both projects. Treat the MinimaK project as read-only when adapting a different machine.
2. If the owner has a current MinimaK checkout, use its actual entry page, linked stylesheets and selected theme as the visual reference. Check for local changes. A published version can lag behind the owner's working copy.
3. Open the live reference at 1440 × 900 and 390 × 844. Capture assembled, selected, isolated, exploded and phone states after fonts, movement and layout have settled. Compare the same states at the same sizes after adapting. Preserve the controls, hierarchy, spacing and behaviour. Recheck a narrow laptop and a 320 px phone.
4. The bundled `assets/workbench/` runs with no build step. It shows the SPM1 workspace applied to a different machine, WEST Phase 2. Open `index.html` for the working reference. Read its README for the tests. Use `assets/starter/` to study a smaller implementation of the underlying geometry and actions.

## What to keep

- Use the single Colour technical drawing theme by default. Keep the graphite studio, copper accents, cool metal highlights, blue thumbnail grid, clear selected silhouettes and subtle scale ring. The reference uses Archivo and Red Hat Mono. Keep the bundled font licences and the Three.js licence with any copy.
- Retain the identity and study navigation on the left and the find, appearance, help, panel and link controls on the right. Every visible button must act on the displayed machine. Leave optional inputs out when unsupported. Camera and microphone access always follow an explicit user action.
- Start assembled. Put Explode and Cutaway in the upper left and the orientation triad in the upper right. Use the bottom camera dock for Home, Views, Orbit, Pan, Zoom and axis controls. Rotation is off at startup and stops on request. Measure the room left by toolbars when framing the camera. The inspection controls and camera share the top in the desktop inspection state.
- Give the right inspector a machine drawing, configuration, operator or location, overview and one meaningful example link. Preserve Components, Run guide, contextual Part record, search, group filter, numbered rows, visibility and inspect actions. Generate the thumbnails from the actual component geometry. Keep key figures and citations near the source and controls links.
- On touch screens stack the inspector below the diagram. Keep the selected record first. Diagram returns to the same camera. Scroll the page vertically, keep controls at least 44 px tall on touch and text at least 12 px. Check the visible, clipped portions of scrolling rows against fixed controls and test their centres with real pointer hit tests.
- Route buttons, keyboard, search, links and optional inputs through the same actions. A share link must restore the part, piece, visible layers, sheets, detail state and camera. Keep the existing public test hook and preserve old links when replacing a viewer.

## What must change

| Area | Adaptation |
| --- | --- |
| Existing viewer | Keep its data, mesh generator, picking, action functions and deep links. Port the workspace around those functions. Keep the target's more detailed views. |
| New viewer | Copy the workbench source into a new project. Replace the example data and geometry with a sourced machine inventory. Run the unmodified example once before changing it. Never overwrite an existing project with an example. |
| Identity | Replace the browser title, header, overview, accessible names, diagram, help, links, download name and exported content. Check hidden controls, empty states and document titles too. |
| Data | Rebuild part IDs, counts, units, labels, hardware, evidence and glossary. Derive headline figures from tagged rows. A display choice or a value from the example conveys no evidence about the new machine. |
| Model | Adapt the material palette, field period or sector count, cut geometry, axis, clipping, floor position and framing to the new scale. Use the correct device silhouette in the inspector. |
| Detailed example | In WEST the path is lower divertor → sector → plasma-facing unit → cooling tube. Choose an equivalent machine-specific detail. Replace every WEST-only branch, including PFU-specific selectors, quantities, shortcuts, view links, steps and tests. Bonded layers stay together in a section. |
| Procedures | Use a study-only installation reference where installation data are missing. Keep unsupported entries empty and tagged awaiting. Derive any documentation download from current evidence. Never transfer operating limits, installation steps or settings from another machine. |

## Verify and hand off

Run the release data check, smoke suite, full state matrix with representative links and the local-file check sequentially. In a fork, adapt the fixture IDs, assertions, packer output and test filenames before treating results as evidence. Verify selection, a group filter, visibility, camera presets, collapse and restore, a deep inspection, sheet pinning, Esc and a copied link. Confirm that documentation downloads, references and optional input menus are reachable. Report when physical inputs were not exercised.

Regenerate the portable HTML from source after every source edit. Check it without a server. Keep captures and test output outside version control. Inspect settled screenshots and show the owner before any requested commit. Editing a viewer or a skill does not itself request a commit, push, pull request or merge.
