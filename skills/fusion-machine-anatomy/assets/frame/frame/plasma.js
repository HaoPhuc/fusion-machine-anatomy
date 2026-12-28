// Ready plasma shapes: the solid that is picked and the glow that is seen come from the same numbers. Shared: do not edit.
// A shape gives { line, solid(THREE, kit), glow(look) }. machine.js calls K.plasma(shape); config.js returns shape.glow({...}).
// A machine whose plasma is neither (a twisted stellarator, a stagnating shell) writes its own glsl in config.js.
(function(root) {
  const LOOK = { edge: [0.92, 0.075, 0.61], core: [1.0, 0.27, 0.50] };
  const list = (a) => a.length;

  // A tokamak section turned about the axis. P: R, a, Z0 (cm), kU and kL elongation, dU and dL triangularity, up and down.
  // Add z0 and zx for a lower X-point (z0: where the side starts to close, zx: its depth in units of a*kL), and
  // legs [[[r, z], ...], ...] with half width w for the divertor legs.
  function dshape(P) {
    const { R, a, Z0 = 0, kU, kL, dU, dL, legs = [], w = 1 } = P, X = P.zx != null;
    const z0 = X ? P.z0 : 2, zx = X ? P.zx : 1, g0 = X ? Math.sqrt(1 - z0 * z0) : 0, s0 = X ? -z0 / g0 : 0, U0 = zx - z0;
    const c = X ? (-g0 - s0 * U0) / (U0 * U0) : 0;
    const half = (t, up) => (up || t < z0 ? Math.sqrt(Math.max(0, 1 - t * t)) : g0 + s0 * (t - z0) + c * (t - z0) ** 2);
    const at = (t, up, side) => { const A = Math.asin(up ? dU : dL) * t, g = half(t, up); return [R + a * (side * g * Math.cos(A) - t * Math.sin(A)), Z0 + (up ? 1 : -1) * a * (up ? kU : kL) * t]; };
    const up = Array.from({ length: 29 }, (_, i) => Math.sin(i / 28 * Math.PI / 2));
    const low = X ? Array.from({ length: 29 }, (_, i) => zx * i / 28) : up;
    const line = [...[...up].reverse().map((t) => at(t, true, 1)), ...low.slice(1).map((t) => at(t, false, 1)),
      ...[...low].reverse().slice(1).map((t) => at(t, false, -1)), ...up.slice(1, -1).map((t) => at(t, true, -1))];
    return {
      line,
      solid(THREE, { geometry, merge, arc, offset }) {
        const ring = [...line].reverse(), n = ring.length, steps = 144, pos = [], idx = [];
        for (let k = 0; k <= steps; k++) for (const [r, z] of ring) { const q = 2 * Math.PI * k / steps; pos.push(r * Math.cos(q), r * Math.sin(q), z); }
        for (let k = 0; k < steps; k++) for (let j = 0; j < n; j++) { const p = k * n + j, q = k * n + (j + 1) % n; idx.push(p, p + n, q, q, p + n, q + n); }
        return merge([geometry(pos, idx), ...legs.map((l) => arc([...offset(l, w, false), ...offset(l, -w, false).reverse()], 0, 360, 144))]);
      },
      // look: edge and core colours, `pull` 0 to 1 for how much brighter the plasma is near the X-point, gain, tint.
      glow: (look = {}) => (THREE) => {
        const seg = legs.flatMap((l) => l.slice(1).map((q, i) => [...l[i], ...q])), n = list(seg);
        return {
          ...LOOK, ...look, reach: R + 1.02 * a, top: Z0 + a * kU, bottom: Math.min(Z0 - a * kL * zx, ...legs.flat().map((q) => q[1] - w)), step: a / 15,
          uniforms: {
            uShape: { value: new THREE.Vector4(R, a, Z0, z0) }, uK: { value: new THREE.Vector4(kU, kL, Math.asin(dU), Math.asin(dL)) },
            uClose: { value: new THREE.Vector4(g0, s0, c, zx) }, uPull: { value: look.pull ?? (X ? 1 : 0) },
            ...(n ? { uLegs: { value: seg.map((q) => new THREE.Vector4(...q)) }, uLegW: { value: w } } : {}),
          },
          glsl: `
  uniform vec4 uShape, uK, uClose;
  uniform float uPull;
  ${n ? `uniform vec4 uLegs[${n}]; uniform float uLegW;` : ''}
  // Invert the section above at this height.
  float interior(float r, float h) {
    bool up = h > uShape.z;
    float z = abs(h - uShape.z) / (uShape.y * (up ? uK.x : uK.y)), a = (up ? uK.z : uK.w) * z, g2;
    if (up || z < uShape.w) g2 = 1.0 - z * z;
    else { float u = z - uShape.w, g = uClose.x + uClose.y * u + uClose.z * u * u; g2 = z > uClose.w ? -1.0 : g * g; }
    float x = ((r - uShape.x) / uShape.y + z * sin(a)) / max(0.01, cos(a));
    return g2 - x * x;
  }
  float leg(vec2 q) {
    float d = 1e6;
    ${n ? `for (int i = 0; i < ${n}; ++i) {
      vec2 a = uLegs[i].xy, b = uLegs[i].zw - a, c = q - a;
      d = min(d, length(c - b * clamp(dot(c, b) / dot(b, b), 0.0, 1.0)));
    }
    return max(0.0, 1.0 - d / uLegW);` : 'return 0.0;'}
  }
  // A thin cooler edge, strongest near the X-point and along the legs. The hot core stays clear.
  vec2 glow(vec3 p) {
    float r = length(p.xy), d = interior(r, p.z), weight = 0.0;
    float lower = smoothstep(0.45, 1.05, (uShape.z - p.z) / (uShape.y * uK.y)) * uPull;
    if (d > 0.0) weight = smoothstep(0.0, 0.10, d) * (1.0 - smoothstep(0.10, 0.46, d)) * (0.34 + 0.95 * lower + 0.35 * (1.0 - uPull)) + 0.008;
    if (p.z < uShape.z - uShape.y * uK.y) { float l = leg(vec2(r, p.z)); weight += 1.7 * l * l * (3.0 - 2.0 * l); }
    return vec2(weight, lower);
  }`,
        };
      },
    };
  }

  // A round plasma along a straight line: mirrors, pinches, beams, and a ball when the radii draw one.
  // profile [[position, radius], ...] along `axis`, 'x' or 'z', in centimetres, from one end to the other.
  function column(profile, axis = 'z') {
    const s0 = profile[0][0], s1 = profile[profile.length - 1][0], rm = Math.max(...profile.map((q) => q[1])), n = profile.length, x = axis === 'x';
    return {
      line: profile,
      solid(THREE, { geometry }) {
        const steps = 48, pos = [], idx = [], put = (s, r, q) => { const u = r * Math.cos(q), v = r * Math.sin(q); pos.push(...(x ? [s, u, v] : [u, v, s])); };
        for (const [s, r] of profile) for (let k = 0; k < steps; k++) put(s, r, 2 * Math.PI * k / steps);
        for (let j = 0; j < n - 1; j++) for (let k = 0; k < steps; k++) { const p = j * steps + k, q = j * steps + (k + 1) % steps; idx.push(p, q, p + steps, q, q + steps, p + steps); }
        for (const end of [0, n - 1]) { const [s, r] = profile[end], c = pos.length / 3; if (r <= 0) continue; put(s, 0, 0); for (let k = 0; k < steps; k++) { const p = end * steps + k, q = end * steps + (k + 1) % steps; idx.push(c, ...(end ? [p, q] : [q, p])); } }
        return geometry(pos, idx);
      },
      glow: (look = {}) => (THREE) => ({
        ...LOOK, ...look, reach: x ? Math.hypot(Math.max(Math.abs(s0), Math.abs(s1)), rm) : rm * 1.02, top: x ? rm : s1, bottom: x ? -rm : s0,
        step: look.step ?? Math.max(rm / 12, (x ? Math.max(Math.abs(s0), Math.abs(s1)) : rm) / 240),
        uniforms: { uLine: { value: profile.map((q) => new THREE.Vector2(...q)) } },
        glsl: `
  uniform vec2 uLine[${n}];
  // Brightest on the axis, fading to the edge given by the profile.
  vec2 glow(vec3 p) {
    float s = ${x ? 'p.x' : 'p.z'}, r = length(${x ? 'p.yz' : 'p.xy'}), edge = 0.0;
    for (int i = 0; i < ${n - 1}; ++i) {
      vec2 a = uLine[i], b = uLine[i + 1];
      if (s >= a.x && s <= b.x) edge = mix(a.y, b.y, (s - a.x) / max(b.x - a.x, 1e-5));
    }
    if (edge <= 0.0 || r >= edge) return vec2(0.0);
    float d = 1.0 - r / edge;
    return vec2(0.10 + 0.42 * smoothstep(0.0, 0.9, d), smoothstep(0.35, 1.0, d));
  }`,
      }),
    };
  }
  root.MachinePlasma = { dshape, column };
})(globalThis);
