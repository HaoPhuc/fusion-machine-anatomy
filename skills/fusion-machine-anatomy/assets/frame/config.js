// SLOT: how this machine looks and opens. Replace every value; the shared viewer in frame/ reads them.
(function(root) {
  // The line drawing at the top of the panel, as SVG, from the same numbers as the model. IDENTITY.drawing is its viewBox.
  // Classes: "stack" for the coil or column that catches the eye, "bands" for quiet lines behind it.
  function drawing(D) {
    const tilt = 0.3, ring = (r, z) => `<ellipse cx="0" cy="${-z}" rx="${r}" ry="${(r * tilt).toFixed(1)}"/>`;
    const { R, a, kU } = D.plasma;
    return `<g class="bands" opacity=".55">${[-1, -0.5, 0, 0.5, 1].map((k) => ring(R + a * Math.sqrt(1 - k * k * 0.8), k * a * kU)).join('')}</g>`
      + `<g class="stack"><path d="M${-D.sol.r1} ${-D.sol.h}V${D.sol.h}M${D.sol.r1} ${-D.sol.h}V${D.sol.h}"/></g>`;
  }
  root.MACHINE = {
    // Sizes in the unit of machine.js. line: ink and shading thickness (1 for a machine of 2 m, 2.2 for one of 8 m).
    // floorZ and floorR: the floor ring. dist: at least 6 times the largest radius. zMax: closest zoom.
    scale: { unit: 'cm', cmPerUnit: 1, line: 1, floorZ: -165, floorR: 270, dist: 1800, zMax: 120 },
    home: { az: -131, el: 24 },        // first view: look into the cutaway
    start: { cut: false },             // open assembled; true opens in the cutaway
    tones: { vesselSkin: '#aab4c4' },  // colours added to the shared ones (steel, steel2, bolt, copper, bronze, blue, gold, glass, graphite, tungsten, beryllium, iron, wrap, teal)
    matte: ['graphite'],               // tones without a metallic sheen
    fine: ['tungsten'],                // tones left out of the x-ray ghost, like bolts
    legend: [['steel', 'Steel'], ['copper', 'Copper coils'], ['tungsten', 'Tungsten tiles'], ['plasma', 'Plasma']],
    ghost: {},                         // x-ray strength per theme when the default is too faint, such as { lab: 0.08 }
    draft: 'EXAMPLE · DEMONSTRATION',  // title block of the Blueprint theme, in capitals
    say: 'Inspect divertor',           // the example in voice control: "Inspect" and a part name
    drawing,
    // The glow, from the shape in machine.js. null when the machine has no plasma part.
    // Colours follow a camera picture: edge and core. pull: brighter near the X-point. gain: overall strength.
    plasma: (THREE, D) => D.shape.glow({ edge: [0.92, 0.075, 0.61], core: [1.0, 0.27, 0.50], pull: 1 })(THREE),

    // Only for a mode that no other machine has (pulse steps, plasma shapes, scale stages). Delete what you do not use.
    // setup: (app) => { app.addTool({ id: 'bPulse', label: 'Pulse', title: 'Play one pulse', onclick() {} }); },
    // visible: (mesh, state, iso) => true,     hide meshes for the current step
    // frame: (t, dt) => false,                 called every frame; return true to redraw
    // run: (step, app) => {},                  run guide steps with go: 'machine'
    // toLink: () => [['step', '2']], fromLink: (query) => {},   keep the mode in the address
  };
})(globalThis);
