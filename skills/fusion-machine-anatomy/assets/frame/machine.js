// SLOT: the shape of this machine. Centimetres, +z up, angles anticlockwise from +x seen from above.
// Give every number its source id in a comment. A number without one is a drawing choice.
(function(root) {
  const D = {
    plasma: { R: 100, a: 38, Z0: 4, kU: 1.5, kL: 1.4, dU: 0.25, dL: 0.2, z0: 0.6, zx: 1.2, legs: [[[92, -60], [80, -76]], [[92, -60], [104, -78]]], w: 3 },
    sol: { r0: 18, r1: 26, h: 95 },
    tube: { r0: 29, r1: 32, h: 100 },
    rod: { r: 14, h: 118 },
    vessel: { t: 4, line: [[40, -96], [130, -96], [158, -62], [166, 0], [158, 62], [130, 96], [40, 96], [36, 0]] },
    tf: { n: 12, line: [[36, -112], [140, -112], [178, -72], [190, 0], [178, 72], [140, 112], [36, 112]], w: 7, d: 12 },
    div: { n: 12, floor: -86 },
    port: { x: 164, len: 34, hy: 11, hz: 16 },
  };
  D.shape = MachinePlasma.dshape(D.plasma); // the same numbers draw the solid and the glow

  function build(THREE, paint) {
    // The cutaway opens these angles. Pieces inside them carry front: true.
    const K = MachineSolids(THREE, paint, { cut: [165, 285] });
    const { piece, add, inst, arc, plate, hoop, drum, box, slab, duct, flange, merge, smooth, offset, zone, shift, seq } = K;

    K.plasma(D.shape);

    // Three nested members: they come apart together as DOCS.ASSEMBLY.
    add(piece('solenoid', 'Winding', 0, { dz: 210, lift: 40 }), arc([[D.sol.r0, -D.sol.h], [D.sol.r1, -D.sol.h], [D.sol.r1, D.sol.h], [D.sol.r0, D.sol.h]]), 'copper', 'Winding');
    add(piece('tube', 'Tube', 0, { dz: 420, lift: 40 }), arc([[D.tube.r0, -D.tube.h], [D.tube.r1, -D.tube.h], [D.tube.r1, D.tube.h], [D.tube.r0, D.tube.h]]), 'steel', 'Tube');
    add(piece('rod', 'Rod', 0, { dz: -230, lift: 40 }), drum(D.rod.r, 2 * D.rod.h, 48).rotateX(Math.PI / 2), 'bronze', 'Conductor');

    // Vessel in eight sectors: a revolved plate between two matching lines.
    const skin = smooth(D.vessel.line, 60, false), out = offset(skin, D.vessel.t, false);
    const sector = plate(skin, out, -22.5, 45);
    for (let n = 0; n < 8; n++) add(piece('vessel', 'Sector at ' + 45 * n + '°', 45 * n, { dx: 120, out: 30, front: zone(45 * n) }), sector, 'vesselSkin', 'Vessel wall');

    // Coils: one closed loop, shared by twelve pieces.
    const loop = smooth(D.tf.line, 90, true), coil = hoop(loop, -D.tf.d / 2, D.tf.d / 2, () => -D.tf.w / 2, () => D.tf.w / 2);
    for (let n = 0; n < D.tf.n; n++) { const q = 15 + 30 * n; add(piece('tf', 'Coil at ' + q + '°', q, { dx: 260, out: 40, front: zone(q) }), coil, 'copper', 'Coil'); }

    // Divertor sectors that come apart: ex is where a sub-part goes. Order and words are in data.js, ORDER.
    for (let n = 0; n < D.div.n; n++) {
      const q = 15 + 30 * n, pc = piece('divertor', 'Sector at ' + q + '°', q, { dz: -190, lift: 40, front: zone(q), best: n === 6 }), z = D.div.floor;
      add(pc, arc([[70, z - 5], [116, z - 5], [116, z - 1], [70, z - 1]], -14, 28), 'steel2', 'Support plate');
      add(pc, merge([-10.5, -3.5, 3.5, 10.5].map((a) => arc([[72, z], [92, z + 2], [114, z], [114, z + 4], [92, z + 6], [72, z + 4]], a - 3.2, 6.4))), 'tungsten', 'Tiles', { ex: [0, 0, 26] });
      inst(pc, drum(1, 7, 12).rotateX(Math.PI / 2), 'bolt', [80, 108].flatMap((r) => [-7, 7].map((a) => K.spin(a, r, z - 7))), 'Bolts', { ex: [0, 0, -24] });
    }

    // Ports with a joint: duct, gasket, cover and bolts along the port axis.
    const P = D.port, bolts = [-1, 1].flatMap((y) => [-1, 0, 1].map((k) => [y * (P.hy + 4), k * (P.hz + 1)]));
    for (const n of [0, 2, 4, 6]) {
      const q = 45 * n, pc = piece('ports', 'Port at ' + q + '°', q, { dx: 210, out: 40, front: zone(q), best: n === 4 }), x = P.x + P.len;
      add(pc, merge([duct([[P.x, P.hy, P.hz], [x, P.hy, P.hz]], 2), flange(x - 3, 3, P.hy + 8, P.hz + 5, [P.hy, P.hz])]), 'steel', 'Port duct');
      add(pc, flange(x, 0.8, P.hy + 2, P.hz + 2, [P.hy, P.hz]), 'teal', 'Gasket', { ex: [10, 0, 0] });
      add(pc, flange(x + 0.8, 3, P.hy + 8, P.hz + 5), 'steel2', 'Cover plate', { ex: [24, 0, 0] });
      inst(pc, merge([drum(1, 9, 12).rotateZ(-Math.PI / 2), drum(1.9, 1.6, 6).rotateZ(-Math.PI / 2).translate(4.4, 0, 0)]), 'bolt', bolts.map(([y, z]) => shift(x + 1, y, z)), 'Bolts', { ex: [42, 0, 0] });
    }
    // Where each member of the assembly goes, side by side.
    return K.done({ tube: [0, -80, 0], solenoid: [0, 0, 0], rod: [0, 80, 0] });
  }
  root.MachineGeometry = { build, D };
})(globalThis);
