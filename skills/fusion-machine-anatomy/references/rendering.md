# Rendering: ink, colour, post, themes, selection

What the drawing is made of and why it looks the way it does. The starter implements the core (ink pass, colour
pass, post pass with outlines and selection line, ghost, cut faces, one shipped theme and a second ready in the
code); the SPM1 adds metals, shadows, a hologram and the blueprint's paper.

Contents: 1 The look you are after · 2 Three passes · 3 Edges · 4 Selection, hover, ghost · 5 Cut faces and glass ·
6 Themes · 7 Choosing selection colours · 8 Performance rules for shaders · 9 What not to do

## 1. The look you are after

A technical illustration, not a game render: crisp dark outlines of constant pixel width, quieter inner lines,
believable materials (copper coils, stainless steel, thin glass), a calm paper background, and a selection that reads
at a glance in every theme. The user's corrections pointed one way each time: thin coloured glass rather than flat
solid colour; metal shinier but still like the real device; lines that keep their pixel width at every zoom;
nothing glowing more than it must.

Use an **orthographic** camera. Sizes compare honestly across the view, a turntable feels like handling an object on a
table, and depth in the ink pass is linear, which makes outline thresholds in real units possible.

## 2. Three passes

```
ink pass     every solid with one ShaderMaterial (INK) into rtInk (RGBA8 + DepthTexture):
             rg = view-space normal xy, b = lit state (0 rest, 0.35 hover, 1 selected), a = mesh id
colour pass  every solid with its own material into rtColor; ghosts with the GHOST material, fasteners of ghosts hidden
post pass    one fullscreen triangle reads both and writes the screen: colour, then ink lines, then the selection line
```

- **The colour pass** gives metals a reflection term compiled in only for metal materials (§8).
- **Per-mesh uniforms without per-mesh materials.** One INK material is shared; `mesh.onBeforeRender` writes the
  mesh's id and lit state into its uniforms and sets `uniformsNeedUpdate`. The starter's `perMesh` does this.
- **Swap materials, not scenes.** `draw()` sets `m.material = INK` for every solid, renders the ink target, then
  restores each mesh's colour material (or GHOST) and renders the colour target. One scene graph, two looks.
- **Render on demand.** Nothing is drawn when nothing changed; see `architecture.md` §5.
- **Antialiasing**: the post pass decides line coverage itself, so the canvas can run without MSAA; render at
  `devicePixelRatio` capped at 2 and scale the line offsets by it (`uDpr`), so lines are the same width on every
  screen.

## 3. Edges

The post pass looks at the four neighbours of each pixel:

- **Depth jumps**: the depth Laplacian (four neighbours minus four times the centre), in scene units because the
  camera is orthographic. The SPM1 uses two thresholds (its index.html, `edgeOf` and the camera update):
  - *Is there a line at all?* `smoothstep(uDepthT, 3·uDepthT, lap)`, where `uDepthT` follows the view: about
    2.5 pixels' worth of depth at the current zoom, clamped to 0.05–0.45 cm
    (`clamp((2·half / height) · 2.5, 0.05, 0.45)`, with `half` the orthographic half-height). A fixed
    threshold would either draw lines across curved surfaces at home or lose small steps when zoomed in.
  - *Is it an outline?* A jump ramping from 1.5 to 4 cm (`smoothstep(1.5, 4.0, lap)`) counts as an outline and
    stays full at every zoom: a part against the background, or a part well in front of another. Smaller jumps
    (a bolt head on its flange, under about 2 cm) are detail lines and fade with zoom like creases (below).
  At a different scale, set both from the machine's own sizes: the outline ramp should sit above the smallest
  step you want drawn as detail and below the gap between neighbouring parts.
- **Crease**: one minus the dot product of neighbouring view normals; a flange's rim and a coil's corners.
- **Part border**: the mesh id changes. Two touching parts get a line between them even when their depth and normals
  match (a gasket between flanges).
- **Detail fades with zoom.** Inner lines (creases, borders) fade towards a theme's `lineFar` when zoomed out
  (SPM1: 0.45 light, 0.7 greyscale, 0.55 blueprint) and are full from about twice the home zoom inward; outlines and
  every line of the selected part stay full. The SPM1 also made lines a little thinner when zoomed far in. Without
  this a whole machine at home turns into a grey mesh of lines.
- **Ids wrap.** An 8-bit alpha channel holds about 250 ids; the starter and the SPM1 wrap them, which can make two
  neighbours share an id once in a while. That is harmless at a few hundred meshes. For a big machine, see
  `scale-iter-w7x.md` (16-bit ids in two channels, or a second target).

## 4. Selection, hover, ghost

- **The selection line** is drawn just inside the lit part's own silhouette, and only where the neighbour behind it
  is farther away, so it never paints over a part in front of the selection. The SPM1 adds a soft glow outside.
- **The selection fill** mixes the theme's `lit` colour into the part's colour (about half), so it reads as a colour
  of the part, not a sticker on top (taste rules H1–H7: a selection colour the machine does not use, mixed in).
- **Hover is quieter than selection** (about a third of the strength). Hover previews; selection commits.
- **The ghost** is an x-ray: ink colour with alpha rising towards the silhouette (rim), no depth write, no outlines,
  and its fasteners hidden. It gives place without competing. The user can turn it off (Ghost button, `G`).
- **A see-through wash** (the SPM1's "Show me") fades the rest of the part to a wash without outlines, so one
  sub-part shows even through what is in front of it, while the camera frames that sub-part without turning
  (`interaction.md` §10).

## 5. Cut faces and glass

- **Back faces are cuts.** Every solid is closed and wound outward, so a back face is visible only where geometry is
  cut away (an explode gap, a clipping plane, a hole in the near wall). The colour pass shades back faces with a
  hatch; the ink pass writes them as facing the viewer. This is why `machine.js` must flip inner walls, wind holes opposite to the outline (E4) and use
  right-handed bases.
- **Glass** is drawn without depth write after the solids, as a thin tinted layer whose opacity rises at grazing angles,
  so the window reads as glass and what is behind it stays visible (taste rule M1).
- **Only what carries energy glows**: the plasma is the one bright emitter, and only while it is on (M1, M3). Use
  the viewer’s existing pick target, whether a dedicated boundary or a documented component.
- **Holes** the geometry cannot afford (the SPM1 had a few) can be discarded in the fragment shader inside a list of
  cylinders; prefer real holes in extruded shapes.

### Plasma appearance

**Identify the discharge first.** Find operator records or a paper for the machine, campaign and operating phase.
Distinguish the working gas from wall conditioning, injected impurities and planned fuels. Record the source
for each gas claim. When several gases are used, choose a representative case and name it. If the gas in a
clip is unknown, leave it unknown. A violet image alone cannot establish helium use or exclusive operation.

**Choose a visible-light reference.** Prefer footage of that discharge from a visible-light camera. Check the
caption for optical filters, false colour or an illustrative render. Compare several steady frames for hue,
falloff and where the light concentrates. Exposure, white balance and saturation can shift the apparent colour.
Keep supplied footage private unless cleared for publication. Label the palette and brightness as illustrative
unless calibrated for that shot. A gas name alone does not determine an RGB value.

| Study example | What to reproduce when adapting that viewer |
|---|---|
| MinimaK SPM1 | The video-inspired diffuse blue-violet volume with lavender highlights. Keep the gas attribution separate. |
| WEST Phase 2 | A translucent pink-magenta edge with a brighter lower region. [ITER's WEST example](https://www.iter.org/node/20687/be-clean-be-strong) documents deuterium and cooler visible edges. The precise hue and lower accent are artistic choices. |
| Wendelstein 7-X OP2 | The [2023 campaign report, §3.1](https://www.ipp.mpg.de/5529768/17_IEA-SH-TCP-Annual-Briefing-2023.pdf#page=2) documents a hydrogen discharge. The violet and pale pink-white highlights illustrate the twisted boundary over five periods. The report does not establish those colours. |

These are examples for the existing viewers. Reassess both colour and spatial distribution for a new machine.
In a hot hydrogen-isotope discharge the [cooler edge can glow while the core is nearly transparent](https://www.iter.org/fr/node/20687/colour-me-plasma?untranslated=1).
Keep that distinction separate from the diffuse volume visible in some teaching discharges.

**Render the glow in machine coordinates.** See `plasmaMaterial()` in the [workbench](../assets/workbench/index.html).
For its orthographic camera, accumulate emission along each sight line inside the boundary. Scale the sampling
step to the machine. Use the stencil to composite overlapping lobes once. Keep the boundary for picking and
selection, suppress solid outlines and contact shadows on the gas, and leave the hardware visible through it.
Replace WEST's D-section and lower-target weighting together when changing geometry. For a stellarator, sample
the actual equilibrium sections across field periods and check the seam when rotating the model.

**Check the whole viewer.** Compare settled cutaway, isolated and rotated views on desktop and phone.
Keep the hue in Greyscale, preserve drafting marks in Blueprint and avoid clipping in Hologram. Verify that
switching off or exploding removes the glow and that returning to Colour restores the intended appearance.
Update part notes, swatches, thumbnails, portable builds and any associated hub images and alternative text.
Adapt [the WEST pixel checks](../assets/workbench/checks/plasma.js) to the chosen reference. They catch
missing colour and highlights. Judge transparency, occlusion and light placement from the screenshots.

## 6. Themes

Each theme is one entry: page tokens in CSS (`--page`, `--paper`, `--card`, `--ink`, `--muted`, `--edge`,
`--accent`) and drawing constants in JS (`paper`, `ink`, `lit`, `flat`, `ghost`, `lineFar`, ...). `setTheme` sets
the `<html>` class, copies the constants into shared uniforms and saves the choice; a pre-paint script restores it
before the first paint. The workbench defaults to Colour. An explicit theme in the link takes precedence over
the saved choice. Accept legacy WEST links using `theme=drawing` as Colour. The minimal starter uses a
single drawing style and is only an engine example.

The SPM1's themes, for reference:

| Theme | Look | Selection | Notes |
|---|---|---|---|
| Colour (light) | light grey studio with a faint grid; copper, steel, glass | teal `#008080` | metals have a studio reflection term |
| Greyscale | white parts, grey lines, cast shadows from a 4096 shadow map | orange `#ff7a1a` ("amber" in its README) | the one warm colour on grey |
| Blueprint | Prussian-blue paper, white drafting lines, nearly flat faces, paper grain, a grid and a title block | red, like a red pencil on a print | dimensions drawn in the sheet's style |
| Hologram | blue glass, ice-white edges, the device-specific plasma glow, a projector base with a fan of light, on a navy background the user asked to make lighter | orange `#ff7a1a` | additive blending into a half-float target and a tone curve; bloom takes only the bright parts (lines, plasma, emitter) at half size, blurred narrow and wide, so the drawing stays crisp; keep it dim |

Keep all four looks when adapting the MinimaK workspace. A change of appearance updates the stage, material
shaders, outlines, selection, thumbnails, inspector, controls and saved link. Preserve the current camera,
part, piece, inspection step and open sheets. Keep hologram exposure low enough to distinguish stacked coils.
Test the theme chooser with touch, keyboard and mouse in both the editable and packed pages.

Rules that survived every redesign:

- **The frame is as considered as the drawing**: sentence-case labels, no monospace captions, a neutral background,
  a proper title (machine name and "Interactive anatomy · Reference only").
- A mock-up picture from the user sets the layout of every theme; each theme keeps its own colours.
- A theme never changes the geometry, only how it is drawn; checks run in every theme.

## 7. Choosing selection colours

Pick each theme's selection colour against the colours already in that theme's drawing, not from a palette:

1. List the hues the drawing already uses (copper, steel, glass, cable, board).
2. Take the widest free band of hue, ideally near the complement of the dominant material (the SPM1: copper's
   opposite is blue, but blue was taken by the cable and the glass, so teal, the split complement in the free band).
3. Check the distance in OKLab from every drawing colour, also under simulated colour blindness (the SPM1's teal kept
   0.134 or more from the cable and glass; a cyan candidate came within 0.077, and 0.012 for a protanope).
4. Check contrast of 3:1 or more against the paper and against the part's own colour (the SPM1's settled decision:
   selection visible at 3:1 or more in every theme).
5. Use the same colour as the interface accent if it is dark enough; one accent is calmer than two.

## 8. Performance rules for shaders

- **Gate expensive code with `#define`, not uniforms** (taste rule E9). The SPM1's metal reflection behind a uniform branch took
  software rendering (SwiftShader) from about 4 fps to 0.8; compiled only into the metals' materials it was back to
  about 4, with the GPU unchanged at about 165 fps.
- Measure in both: a real GPU and SwiftShader (what headless Chrome falls back to in sandboxes, and close to a weak
  laptop). Write the numbers into the commit message, as the SPM1 did.
- Heavy work that runs once (a baked plasma texture in the SPM1) belongs in a Worker with `OffscreenCanvas`; the
  SPM1's plasma took 10 s to appear until the encoding moved there, then 0.5 s.
- Do not add passes for one effect; extend the post pass.

## 9. What not to do

- Do not reach for `EdgesGeometry` line meshes or an outline post effect per selected object. The ink pass already
  gives outlines, creases and part borders for every mesh, instanced or not, for one extra render, and one place to
  tune them; extra line geometry multiplies with the part count and has to be kept in step with explode and ghosts.
- Do not use a perspective camera for the main view: thresholds in real units stop working, and comparisons of size
  lie.
- Do not brighten for impact. When in doubt, make it calmer.
