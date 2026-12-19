// machine.js: the geometry, built procedurally from one table of parameters (D). Units: cm, z up, the torus axis at
// the origin, the midplane at z = 0. EVERY NUMBER IN D IS A DEMONSTRATION VALUE for a generic torus (tagged verify in data.js):
// replace each with a sourced value and tag that value in data.js.
//
// Symmetry: one sector is built in its own frame (its middle on +x: x radial, y toroidal, z up) and repeated round the
// axis, sharing geometry. A stellarator repeats a field period the same way. Inside each period the second half is
// the first turned 180° about the horizontal line through their boundary (stellarator symmetry): a rotation, never a
// mirror, so every copy keeps a positive determinant and coils keep their handedness.
//
// Contract with the page (index.html), which owns the materials:
//   paint(geometry, tone, { part }) -> Mesh;  paint.instanced(geometry, tone, matrices, { part }) -> InstancedMesh
// This file only knows shapes, tones, part ids, sub-part names and how things come apart:
//   piece  a Group: one physical piece of a part (one coil of 12). userData: part, label (named by place), apart (its
//          offset when the machine is exploded, at spread 1), detach (how it lifts out when inspected)
//   mesh   userData.sub: the sub-part it belongs to (sheets attach to these names); userData.ex: where it goes when its
//          piece is taken apart (at spread 1). ex = 0 means it stays (a weld, a tube welded on).
// Classic script, so the page opens from file:// without a build: window.MachineGeometry.build(THREE, paint).
(function (root) {
  const D = {
    R0: 60, a: 18, wall: 1.2, sectors: 6,
    coil: { rIn: 21, rOut: 27, halfW: 2.5, at: 15, shape: 'planar' }, // 'planar' or 'nonplanar' (a demonstration sweep)
    nonplanar: { wobble: 4, lean: 3 },                                  // cm of toroidal excursion of the swept coil
    port: { rOut: 6, wall: 0.4, face: 96 },                             // tube radius; radius of the port flange's face
    flange: { r: 9.5, t: 1.4, holes: 12, holeR: 0.45, boltR: 8.2 },
    bolt: { r: 0.4, len: 5, head: 0.55, af: 1.3 },
    nut: { af: 1.3, h: 0.65 },
    gasket: { t: 0.2 },
    glass: { r: 5.2, t: 0.6 },
  };

  function build(THREE, paint) {
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const DEG = Math.PI / 180;
    const X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const radial = (deg) => V(Math.cos(deg * DEG), Math.sin(deg * DEG), 0);
    const toroidal = (deg) => V(-Math.sin(deg * DEG), Math.cos(deg * DEG), 0);
    const rootGroup = new THREE.Group();
    const pieces = [];

    // A basis (columns x, y, z must be right-handed, or faces turn inside out) placed at `o`.
    const basis = (x, y, z, o) => new THREE.Matrix4().makeBasis(x, y, z).setPosition(o);
    const at = (g, m) => g.applyMatrix4(m);
    // Position and normal only, indexed or not, merged into one indexed geometry.
    function merge(list) {
      const pos = [], nor = [], idx = [];
      for (const g of list) {
        const p = g.attributes.position, n = g.attributes.normal, base = pos.length / 3;
        for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); }
        if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(base + g.index.getX(i));
        else for (let i = 0; i < p.count; i++) idx.push(base + i);
        g.dispose();
      }
      const out = new THREE.BufferGeometry();
      out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
      out.setIndex(idx);
      out.computeBoundingBox(); out.computeBoundingSphere();
      return out;
    }
    // Swap a surface's winding and normals, for an inner wall that must face into the bore.
    function flip(g) {
      const n = g.attributes.normal;
      for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i));
      const ix = g.index;
      for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i + 1); ix.setX(i + 1, ix.getX(i + 2)); ix.setX(i + 2, a); }
      return g;
    }
    // A closed ring (annulus with optional extra holes) extruded `depth` along local z from z = 0: flanges, tubes,
    // gaskets, coils. Closed solids keep their winding outward, so a back face seen on screen is a cut.
    function ring(rIn, rOut, depth, holes = [], seg = 48) {
      const s = new THREE.Shape(); s.absarc(0, 0, rOut, 0, Math.PI * 2, false);
      const bore = new THREE.Path(); bore.absarc(0, 0, rIn, 0, Math.PI * 2, true); s.holes.push(bore);
      for (const h of holes) { const p = new THREE.Path(); p.absarc(h.x, h.y, h.r, 0, Math.PI * 2, true); s.holes.push(p); }
      const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: seg });
      g.deleteAttribute('uv');
      return g;
    }
    function hexNut(af, h, r) {
      const R = af / Math.sqrt(3), s = new THREE.Shape();
      for (let k = 0; k <= 6; k++) { const a = (k / 6) * Math.PI * 2; k ? s.lineTo(R * Math.cos(a), R * Math.sin(a)) : s.moveTo(R, 0); }
      const bore = new THREE.Path(); bore.absarc(0, 0, r, 0, Math.PI * 2, true); s.holes.push(bore); // bored, so a bolt fits
      const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 12 });
      g.deleteAttribute('uv');
      return g;
    }
    // A bolt along local y: head from y = 0 to `head`, shank down to -len.
    function bolt(b) {
      const head = new THREE.CylinderGeometry(b.af / Math.sqrt(3), b.af / Math.sqrt(3), b.head, 6).translate(0, b.head / 2, 0);
      const shank = new THREE.CylinderGeometry(b.r, b.r, b.len, 12).translate(0, -b.len / 2, 0);
      head.deleteAttribute('uv'); shank.deleteAttribute('uv');
      return merge([head, shank]);
    }
    // A rectangular section swept along a closed 3D curve with rotation-minimising frames, the twist left at the end
    // spread back over the loop: how a non-planar (stellarator) coil is drawn from its centre line. `w` is the width
    // toward the curve's inside (the frame's normal), `h` the thickness across it.
    function sweepClosed(pts, w, h) {
      const n = pts.length, T = [], N = [], B = [];
      for (let i = 0; i < n; i++) T.push(pts[(i + 1) % n].clone().sub(pts[(i - 1 + n) % n]).normalize());
      const c0 = pts.reduce((a, p) => a.add(p), V(0, 0, 0)).multiplyScalar(1 / n);
      N.push(c0.clone().sub(pts[0]).projectOnPlane(T[0]).normalize());
      for (let i = 1; i <= n; i++) { // the double-reflection method: reflect the frame across each chord, then the tangent
        const j = i % n, v1 = pts[j].clone().sub(pts[i - 1]), c1 = v1.dot(v1);
        const rL = N[i - 1].clone().sub(v1.clone().multiplyScalar((2 / c1) * v1.dot(N[i - 1])));
        const tL = T[i - 1].clone().sub(v1.clone().multiplyScalar((2 / c1) * v1.dot(T[i - 1])));
        const v2 = T[j].clone().sub(tL), c2 = v2.dot(v2);
        N[i] = c2 < 1e-12 ? rL : rL.sub(v2.multiplyScalar((2 / c2) * v2.dot(rL))).normalize();
      }
      const end = N[n], miss = Math.atan2(end.clone().cross(N[0]).dot(T[0]), end.dot(N[0]));
      for (let i = 0; i < n; i++) { N[i].applyAxisAngle(T[i], (miss * i) / n).normalize(); B[i] = T[i].clone().cross(N[i]); }
      const pos = [], nor = [], idx = [];
      const corner = (i, sn, sb) => pts[i].clone().addScaledVector(N[i], sn * w / 2).addScaledVector(B[i], sb * h / 2);
      const faces = [[[-1, -1], [-1, 1], N, -1], [[1, -1], [1, 1], N, 1], [[-1, -1], [1, -1], B, -1], [[-1, 1], [1, 1], B, 1]];
      for (const [[a1, b1], [a2, b2], F, sgn] of faces) {
        const base = pos.length / 3;
        for (let i = 0; i <= n; i++) {
          const k = i % n, nn = F[k].clone().multiplyScalar(sgn);
          for (const p of [corner(k, a1, b1), corner(k, a2, b2)]) { pos.push(p.x, p.y, p.z); nor.push(nn.x, nn.y, nn.z); }
        }
        for (let i = 0; i < n; i++) {
          const q = [base + 2 * i, base + 2 * i + 1, base + 2 * i + 2, base + 2 * i + 3];
          // Wind each quad so its face points along its normal.
          const p0 = V(pos[3 * q[0]], pos[3 * q[0] + 1], pos[3 * q[0] + 2]), p1 = V(pos[3 * q[1]], pos[3 * q[1] + 1], pos[3 * q[1] + 2]), p2 = V(pos[3 * q[2]], pos[3 * q[2] + 1], pos[3 * q[2] + 2]);
          const out = p1.clone().sub(p0).cross(p2.clone().sub(p0)).dot(V(nor[3 * q[0]], nor[3 * q[0] + 1], nor[3 * q[0] + 2])) > 0;
          idx.push(...(out ? [q[0], q[1], q[2], q[2], q[1], q[3]] : [q[0], q[2], q[1], q[2], q[3], q[1]]));
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
      g.setIndex(idx);
      g.computeBoundingBox(); g.computeBoundingSphere();
      return g;
    }

    function piece(part, parent, o = {}) {
      const g = new THREE.Group();
      Object.assign(g.userData, { part, label: o.label || null, apart: o.apart || V(0, 0, 0), detach: o.detach || V(0, 0, 0) });
      parent.add(g);
      pieces.push(g);
      return g;
    }
    function tag(pc, m, o) { m.userData.sub = o.sub; m.userData.ex = (o.ex || V(0, 0, 0)).clone(); pc.add(m); return m; }
    const add = (pc, geometry, tone, o) => tag(pc, paint(geometry, tone, { part: pc.userData.part }), o);
    const addInst = (pc, geometry, tone, matrices, o) => tag(pc, paint.instanced(geometry, tone, matrices, { part: pc.userData.part }), o);

    // ---------- One sector's geometry, in the sector's own frame, built once ----------
    const arc = 360 / D.sectors, c = D.coil, P = D.port, F = D.flange;
    const vessel = (() => {
      const outer = new THREE.TorusGeometry(D.R0, D.a + D.wall, 32, 40, arc * DEG).rotateZ(-arc / 2 * DEG);
      const inner = flip(new THREE.TorusGeometry(D.R0, D.a, 32, 40, arc * DEG).rotateZ(-arc / 2 * DEG));
      const cap = (deg, s) => at(new THREE.RingGeometry(D.a, D.a + D.wall, 32), basis(radial(deg), s > 0 ? Z.clone().negate() : Z, toroidal(deg).multiplyScalar(s), radial(deg).multiplyScalar(D.R0)));
      for (const g of [outer, inner]) g.deleteAttribute('uv');
      const caps = [cap(-arc / 2, -1), cap(arc / 2, 1)];
      for (const g of caps) g.deleteAttribute('uv');
      return merge([outer, inner, ...caps]);
    })();
    // A planar coil: an annulus round the tube in the poloidal plane at `deg`.
    const planarCoil = (deg) => at(ring(c.rIn, c.rOut, 2 * c.halfW, [], 64), basis(radial(deg), Z.clone().negate(), toroidal(deg), radial(deg).multiplyScalar(D.R0).addScaledVector(toroidal(deg), -c.halfW)));
    // A non-planar coil: its centre line wanders toroidally as it goes round the tube (a demonstration only; a real
    // stellarator coil comes from the published coil filament coordinates).
    const nonPlanarCoil = (deg) => {
      const rc = (c.rIn + c.rOut) / 2, pts = [];
      for (let i = 0; i < 160; i++) {
        const th = (i / 160) * Math.PI * 2, phi = deg + (D.nonplanar.wobble * Math.sin(2 * th) + D.nonplanar.lean * Math.sin(th)) / D.R0 / DEG;
        pts.push(radial(phi).multiplyScalar(D.R0 + rc * Math.cos(th)).add(Z.clone().multiplyScalar(rc * Math.sin(th))));
      }
      return sweepClosed(pts, c.rOut - c.rIn, 2 * c.halfW);
    };
    const coilGeom = (deg) => (c.shape === 'nonplanar' ? nonPlanarCoil(deg) : planarCoil(deg));
    const coils = [coilGeom(-c.at), coilGeom(c.at)];
    // Radial stack on the sector's middle (+x), from the vessel out: tube, port flange, gasket, window flange.
    const toX = (x0) => basis(Y, Z, X, V(x0, 0, 0)); // local z (the extrusion) along +x, starting at x0
    // Start the tube just inside the vessel wall where its edge meets the torus, so no gap shows top or bottom.
    const tubeStart = D.R0 + Math.sqrt((D.a + D.wall) ** 2 - P.rOut ** 2) - 0.25, pfStart = P.face - F.t;
    const holes = Array.from({ length: F.holes }, (_, i) => { const t = ((i + 0.5) / F.holes) * Math.PI * 2; return { x: F.boltR * Math.cos(t), y: F.boltR * Math.sin(t), r: F.holeR }; });
    const tube = at(ring(P.rOut - P.wall, P.rOut, pfStart - tubeStart), toX(tubeStart));
    const portFlange = at(ring(P.rOut - P.wall, F.r, F.t, holes, 64), toX(pfStart));
    const gasket = at(ring(P.rOut - P.wall + 0.3, F.boltR - F.holeR - 0.2, D.gasket.t, [], 64), toX(P.face));
    const wfStart = P.face + D.gasket.t, wfEnd = wfStart + F.t;
    const windowFlange = at(ring(D.glass.r, F.r, F.t, holes, 64), toX(wfStart));
    const glass = new THREE.CylinderGeometry(D.glass.r, D.glass.r, D.glass.t, 48).rotateZ(-Math.PI / 2).translate(wfStart + F.t / 2, 0, 0);
    glass.deleteAttribute('uv');
    // Bolt heads on the window flange's outer face, nuts on the port flange's back face: one InstancedMesh each.
    const boltMats = holes.map((p) => basis(Z, X, Y, V(wfEnd, p.x, p.y)));            // local y along +x
    const nutMats = holes.map((p) => basis(Y, Z, X, V(pfStart - D.nut.h, p.x, p.y)));  // local z along +x
    const boltGeom = bolt(D.bolt), nutGeom = hexNut(D.nut.af, D.nut.h, D.bolt.r + 0.03);
    // The ring of bolts is the unit you pick: one sheet for all of them; one bolt is named only by its place in the ring.

    // ---------- Repeat the sector round the axis ----------
    for (let k = 0; k < D.sectors; k++) {
      const deg = k * arc;
      const s = new THREE.Group();
      s.rotation.z = deg * DEG;
      rootGroup.add(s);
      const name = `at ${Math.round(deg)}°`;
      // Pieces are named by where they sit. Use the machine's own names where it has them (ITER numbers its sectors).
      const vs = piece('vessel', s, { label: `Sector ${name}`, apart: V(16, 0, 0), detach: V(8, 0, 0) });
      add(vs, vessel, 'steel', { sub: 'Sector shell' });
      coils.forEach((g, j) => {
        const cp = piece('coils', s, { label: `Coil at ${Math.round(deg + (j ? c.at : -c.at))}°`, apart: V(16, 0, 22), detach: V(0, 0, 18) });
        add(cp, g, 'coil', { sub: 'Winding pack' });
      });
      const pp = piece('ports', s, { label: `Port ${name}`, apart: V(32, 0, 0), detach: V(10, 0, 0) });
      add(pp, tube, 'steel', { sub: 'Port tube' });
      add(pp, portFlange, 'steel2', { sub: 'Port flange' }); // welded: no ex, it never comes off
      const wp = piece('windows', s, { label: `Window ${name}`, apart: V(46, 0, 0), detach: V(12, 0, 0) });
      add(wp, windowFlange, 'steel2', { sub: 'Window flange', ex: V(9, 0, 0) });
      add(wp, glass, 'glass', { sub: 'Window glass', ex: V(9, 0, 0) });
      add(wp, gasket, 'copper', { sub: 'Gasket', ex: V(4.5, 0, 0) });
      addInst(wp, boltGeom, 'bolt', boltMats, { sub: `${F.holes} bolts`, ex: V(14, 0, 0) });
      addInst(wp, nutGeom, 'bolt', nutMats, { sub: `${F.holes} nuts`, ex: V(-4, 0, 0) });
    }
    return { root: rootGroup, pieces, dims: D };
  }

  root.MachineGeometry = { build, dims: D };
})(typeof window !== 'undefined' ? window : globalThis);
