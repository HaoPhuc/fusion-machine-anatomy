# Shared MinimaK study workspace

Use this layout for a new anatomy viewer and for any request to make one machine look like the MinimaK SPM1. An explicit design from the owner takes priority.

## Establish the reference

1. Read the target README and project rules. Record the branch, status and upstream of both projects. Treat the MinimaK project as read-only when adapting a different machine.
2. If the owner has a current MinimaK checkout, use its actual entry page, linked stylesheets and selected theme as the visual reference. Check for local changes. A published version can lag behind the owner's working copy.
3. Open the live reference at 1440 × 900 and 390 × 844. Capture assembled, selected, isolated, exploded and phone states after fonts, movement and layout have settled. Compare the same states at the same sizes after adapting. Preserve the controls, hierarchy, spacing and behaviour. Recheck a narrow laptop and a 320 px phone.
4. A new machine starts from [the frame](frame.md), not from this checklist. The bundled `assets/workbench/` shows the SPM1 workspace applied to a different machine, WEST Phase 2. Open `index.html` for the working reference. Read its README for the tests. Use `assets/starter/` to study a smaller implementation of the underlying geometry and actions.

## What to keep

- Ship all **4 MinimaK workbench themes** (`lab` = Colour default, `greyscale`, `blueprint`, `dark` = Hologram) via the `#looks` radio menu (`role="radiogroup"`), with a pre-paint inline `<script>` that restores `#theme=` or `localStorage.getItem('anatomy-theme')` without a flash. Hide `#themeWrap` via CSS since `#looks` is the switcher. Generate per-theme thumbnails in `makeThumbnails()` (`dark`, `greyscale`, `blueprint`) so part tiles match every theme.
- Keep the graphite studio, copper accents, cool metal highlights, blue thumbnail grid, clear selected silhouettes and subtle scale ring in Colour (`lab`); 5-band CAD shading on white paper with orange selection in Greyscale (`greyscale`); Prussian-blue paper with `#draft` frame & title block in Blueprint (`blueprint` — apply `.dl-left` / `.dl-right` CSS classes on `<text>` elements to override `workspace.css`'s `.draft text { text-anchor: middle }`); and dim steel-blue additive glass with cool `holoTone` exposure (`1 - exp(-x * vec3(1.05, 1.24, 1.48))`) in Hologram (`dark`).
- Use one **`SCALE` config object** (`{ unit: 'cm', cmPerUnit: 1, floorZ: -184, floorR: 450, dist: 2000, zMax: 450 }` for centimetre tokamaks like WEST; `{ unit: 'm', cmPerUnit: 100, floorZ: -2.25, floorR: 9.2, dist: 200, zMax: 80 }` for metre-scale stellarators/tokamaks like W7-X or ITER) so `DIST`, `ZMAX`, `uDepthT`, post-pass outline ramp, SSAO, selection behind-offset, `metal()` reflection distance & brushed frequencies, `uFloor`, and the scale bar all scale from one place (`S = 1 / SCALE.cmPerUnit`).
- Let CSS draw the arrow on `.viewport-link` so it appears only once.
- For long machine names, swap `.brand-long` / `.brand-short` (e.g. `Wendelstein 7-X` → `W7-X` under `@media (max-width: 660px)`) with `font-size: inherit !important; text-transform: none !important;` so `workspace.css` span rules do not shrink the brand label.
- Update `--tools-bottom` from a `ResizeObserver` on both `#toolbar` and `#rowExplore` so the `#gSelected` pill sits cleanly beneath `#rowExplore` without overlapping `Explode` / `Cutaway` / `Plasma`.
- **12-bit GPU picking & hover alignment (avoid `inkId = 256` & DPR drift):**
  - Always size `rtInk` and `rtColor` with exact integer pixels (`const pw = Math.max(1, Math.floor(W * dpr)), ph = Math.max(1, Math.floor(H * dpr))`) and set `post.uniforms.uTexel.value.set(1 / pw, 1 / ph)`.
  - In `pixel(x, y)`, map pointer coordinates using `canvas.getBoundingClientRect()` (`px = clamp(Math.floor(x * rtInk.width / r.width), 0, rtInk.width - 1)`, `py = clamp(Math.floor(y * rtInk.height / r.height), 0, rtInk.height - 1)`), not `Math.floor(x * dpr)`. Guard with `id > 0 ? solids[id - 1] || null : null`.
  - In `frame()`, render (`placeCamera(); draw();`) **before** running `if (hoverAt && !drag && !active && hasDrawn)` so hover never reads a stale `rtInk` buffer; if `setHover()` dirties the scene, immediately redraw in the same frame.
  - In the `post` fragment shader, detect background with `d0 > uRange - 0.1 * uScale` (never `c0.a == 0.0`, which collides with `inkId = 256` since `256 mod 256 === 0`) and compare edges/creases with full 12-bit `inkIdAt(v)` (`floor(mod(floor(v.b * 255.0 + 0.5), 16.0)) * 256.0 + floor(v.a * 255.0 + 0.5)`).
- **Ghost x-ray compositing & on-stage HUD Sheets:**
  - Calibrate `THEMES` ghost opacity so surrounding context reads clearly without overpowering the isolated part (e.g. `lab: 0.11`, `greyscale: 0.12`, `blueprint: 0.15`, `dark: 0.12`; `GHOST` uses `side: THREE.FrontSide`, `transparent: true`, `depthWrite: false`, and `uHolo` tint).
  - Clear `rtColor` to transparent black `(0x000000, 0)` (not opaque `(0, 1)`), and composite premultiplied alpha in `post`: `bg * (1.0 - col.a) + col.rgb` for background/ghosts (or `bg + holoTone(col.rgb)` when `uHolo > 0.5`), and blend semi-transparent solids/glass over `backgroundAt(px)` before ink/SSAO/selection line.
  - When implementing the MinimaK-style on-stage `#hud` Sheets column (outside the right inspector), keep `.sheets` at `256px` wide and reserve `insets().r = 268` px while open so the free 3D view still exceeds 40% of a `1440×900` window; draw `#leader` from the active `#hud .screen` card's left edge to `subPoint(sub)`, and have the **Sheets** button toggle `#hud` and immediately release/restore `insets().r`.
- The reference uses Archivo and Red Hat Mono. Keep the bundled font licences and the Three.js licence with any copy.
- Retain the identity and study navigation on the left and the find, appearance, help, panel and link controls on the right. Every visible button must act on the displayed machine. Leave optional inputs out when unsupported. Camera and microphone access always follow an explicit user action.
- Start assembled. Put Explode and Cutaway in the upper left and the orientation triad in the upper right. Use the bottom camera dock for Home, Views, Orbit, Pan, Zoom and axis controls. Rotation is off at startup and stops on request. Measure the room left by toolbars when framing the camera. The inspection controls and camera share the top in the desktop inspection state.
- Give the right inspector a machine drawing, configuration, operator or location, overview and one meaningful example link. Preserve Components, Run guide, contextual Part record, search, group filter, numbered rows, visibility and inspect actions. Generate the thumbnails from the actual component geometry. Keep key figures and citations near the source and controls links.
- On touch screens stack the inspector below the diagram. Keep the selected record first. Diagram returns to the same camera. Scroll the page vertically, keep controls at least 44 px tall on touch and text at least 12 px. Check the visible, clipped portions of scrolling rows against fixed controls and test their centres with real pointer hit tests.
- Route buttons, keyboard, search, links and optional inputs through the same actions. A share link must restore the part, piece, visible layers, sheets, detail state and camera. Keep the existing public test hook and preserve old links when replacing a viewer.

## What must change

| Area | Adaptation |
| --- | --- |
| Existing viewer | Keep its data, mesh generator, picking, action functions and deep links. Port the workspace around those functions. Keep the target's more detailed views. |
| New viewer | Copy [the frame](frame.md) into a new project and fill its slots with a sourced machine inventory. Run the unmodified example once before changing it. Never overwrite an existing project with an example. |
| Identity | Replace the browser title, header, overview, accessible names, diagram, help, links, download name and exported content. Check hidden controls, empty states and document titles too. |
| Data | Rebuild part IDs, counts, units, labels, hardware, evidence and glossary. Derive headline figures from tagged rows. A display choice or a value from the example conveys no evidence about the new machine. |
| Model | Adapt the material palette, field period or sector count, `SCALE` (`cm` vs `m`), cut geometry (`front: true` pieces for Cutaway vs outer-cryostat cutaway so all inner plasma-vessel half-modules stay drawn assembled), axis, clipping, floor position and framing. Use the correct device silhouette (live-projected `.winding` SVG when coil curves exist). |
| Plasma | [Match the discharge](rendering.md#plasma-appearance). Replace the WEST profile in `plasmaMaterial()`, the geometry, swatches, part note and `checks/plasma.js` together. The example expects a single closed boundary mesh. |
| Detailed example | In WEST the path is lower divertor → sector → plasma-facing unit → cooling tube. Choose an equivalent machine-specific detail (e.g. equatorial port cover take-apart in W7-X). Replace every WEST-only branch, including PFU-specific selectors, quantities, shortcuts, view links, steps and tests. Bonded layers stay together in a section. |
| Procedures | Use a full-page `#install` view driven by `joints.js` (`window.MACHINE_JOINTS`, summed kit quantities, `#instPack` print/PDF sheets, UTF-8 CSV download) marked **Reference only** with unsupported entries empty and tagged `awaiting`. Derive any documentation download from current evidence. Never transfer operating limits, installation steps or settings from another machine. |

## Machine artwork

Keep the workspace layout and use the target machine's distinctive shape for its artwork. Respect an existing
owner-approved identity. For a new design, compare the assembled model with its sources and choose a recognisable
feature. WEST has circular coils around a central stack, W7-X has a five-period outline and twisted windings,
and a linear mirror has magnets along a straight axis. These are design examples. Use the target's own evidence.

- **Header** — Draw a compact inline SVG in `.brand .coil-mark`. Try an overhead view and an oblique view at
  the actual header size. Retain the name in the heading, mark the decorative SVG `aria-hidden`, and use the
  theme's ink and accent colours. If using a dashed circle for radial segments, use flat caps so gaps stay open.
- **Tab** — Simplify the same shape for 16–32 px. Embed a self-contained SVG in `link[rel=icon]` with explicit
  colours and URL-encoded `#` signs. The tab icon cannot inherit the page's CSS.
- **Overview** — Replace the WEST-specific `magnetDrawing`, its inputs and viewBox together. Project the same
  geometry used in the model into `.winding`. The example reads circular coil count, radii and band positions
  from `MachineGeometry.D`. A stellarator can project its actual coil curves from Fourier coefficients.
  Fade rear lines for depth. Keep the title and example link clear on narrow panels and let clicks pass through.
  If geometry is incomplete, use a simplified supported silhouette and omit uncertain repetitions.

Adapt the artwork checks in `checks/west.js` and `checks/workspace.js` to the new device. Compare settled
screenshots with the model in every theme and at 320 px. Verify the header, tab icon and inspector after packing
and reopening offline. A renamed heading can still leave the previous machine's SVG or encoded favicon behind.

## Outer vessel visibility

Keep the **Outer vessel** eye beside **Cutaway** on machines with an enclosing shell. Use **H** in
the assembly view. Cutaway opens a section while the eye hides the entire configured enclosure.
Replace the example's `VESSEL_VIEW` field in `MACHINE_DOCS` when you replace the device data.

| Model | Value of `VESSEL_VIEW` |
| --- | --- |
| W7-X with the shield inside the outer shell part | `{ label: 'Outer vessel', parts: ['outerVessel'] }` |
| Separate shell and shield that obscure the same structure | `{ label: 'Outer vessel', parts: ['shell', 'shield'] }` using the actual IDs |
| Bundled WEST example with only a vacuum vessel drawn | `{ label: 'Vacuum vessel', parts: ['vessel'] }` |
| No enclosure geometry | `null` |

If the field is omitted, only an exact `outerVessel` part ID enables the control automatically.
The button is unavailable if any configured part is missing or undrawn. Fix stale IDs before delivery.
Keep ports, coils, support structures and the inner plasma vessel out of the outer shell set. Include
a separate shield only when it should disappear with the shell. Preserve the full assembly for inspection.
Run `checks/vessel.js` through the smoke and offline suites. Check the same view in all four themes.

## Verify the theme menu

Choose Colour, Greyscale, Blueprint and Hologram from the visible cube menu. Verify the canvas, labels,
checked option and saved appearance change together. Use a link to override a different saved preference.
Repeat the switch on a detailed part with a kept sheet and verify the camera, selected part and sheet stay put.
Check the menu at 320 px on touch, then test arrow keys and Escape on desktop.
Include `--themes lab,greyscale,blueprint,dark` in the matrix command. Check the page actually loaded the
requested theme before recording results. Verify the same choices in the packed file.

## Verify and hand off

Run the release data check, smoke suite, full state matrix with representative links and the local-file check sequentially. In a fork, adapt the fixture IDs, assertions, packer output and test filenames before treating results as evidence. Verify selection, a group filter, visibility, camera presets, collapse and restore, a deep inspection, sheet pinning, Esc and a copied link. Confirm that documentation downloads, references and optional input menus are reachable. Report when physical inputs were not exercised.

Regenerate the portable HTML from source after every source edit with the generalized `checks/pack.mjs [output.html]` (inlines all local `<link rel="stylesheet">` and `<script src>` tags, including split `data-*.js`, `*-curves.js`, and `joints.js`). Check it without a server. Keep captures and test output outside version control. Inspect settled screenshots and show the owner before any requested commit. Editing a viewer or a skill does not itself request a commit, push, pull request or merge.
