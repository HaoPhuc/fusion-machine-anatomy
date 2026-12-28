// Helpers and shared facts for data.js. Shared by every machine: do not edit.
// const K = MachineData(); then K.part, K.sheet, K.sources, K.joins, K.glossary, K.lawson, K.headline.
(function(root) {
  // Words that mean the same on every machine. A machine adds its own terms after them.
  const TERMS = {
    'Divertor': ['The part of the chamber where heat and particles leave the plasma.'],
    'Limiter': ['A raised part of the wall that the plasma touches first.'],
    'Toroidal': ['Along the ring, the long way around.'],
    'Poloidal': ['Around the cross-section, the short way.'],
    'X-point': ['The place where field lines cross at the edge of the plasma.'],
    'Strike point': ['Where the edge of the plasma meets a divertor tile.'],
    'Tangency radius': ['The closest distance between a beam and the machine axis.', /\btangency radi(?:us|i)\b/i],
    'Flange': ['A flat rim that joins two parts and carries the seal.'],
    'D-T': ['Deuterium and tritium, the two fuels that fuse most easily.', /\bD-T\b/],
  };
  // Measured triple products, table I of S. E. Wurzel and S. C. Hsu, arXiv:2505.03834: [ion temperature keV, n T tau keV s m^-3].
  const POINTS = {
    'JET 1991': ['Shot 26087, tokamak', 18.6, 6.1e20, [-8, -4, 'end']],
    'TFTR': ['1995, shot 83546, tokamak', 43, 7.9e20, [0, 16, 'middle']],
    'EAST': ['2015, shot 56933, tokamak', 2.1, 9.6e18],
    'W7-X': ['2017, stellarator', 3.5, 6.2e19, [0, 17, 'middle']],
    'C-2W': ['Field-reversed configuration', 3.5, 2.3e17],
    'GDT': ['Gas dynamic trap, mirror', 0.45, 3e15],
    'NIF N210808': ['Laser, indirect drive', 10.9, 1.6e22],
    'Z machine': ['Magnetised liner', 2.6, 1.1e21],
  };
  const IGNITION = {
    name: 'Ignition line, D-T', label: ['D-T ignition', 17, 1.35e22], tag: 'derived',
    what: 'Our own calculation for a clean half and half D-T plasma with equal temperatures and bremsstrahlung losses. Lowest at 3.0 × 10²¹ near 14 keV',
    points: [[4.6, 3.64e22], [5, 1.64e22], [6, 7.55e21], [7, 5.26e21], [8, 4.24e21], [10, 3.35e21], [12, 3.04e21], [14, 2.95e21], [17, 3.04e21], [20, 3.28e21], [25, 3.9e21], [30, 4.74e21], [40, 7.03e21], [50, 1.02e22], [70, 1.94e22], [100, 4.22e22]],
  };
  root.MachineData = function() {
    const PARTS = [], SUBMAP = {}, SUBDOCS = {};
    const word = (term, def, match) => ({ id: term.toLowerCase().replace(/[^a-z0-9]+/g, '-'), term, def, match: match || new RegExp('\\b' + term + 's?\\b', 'i') });
    return {
      PARTS, SUBMAP, SUBDOCS,
      // One row per source: [short name, title, who, url, date, what it gives]. They become S1, S2, ... in this order.
      sources: (rows, accessed) => rows.map(([short, title, who, url, date, gives], i) => ({ id: 'S' + (i + 1), short, title, who, url, date, gives, accessed })),
      // specs: [[label, value or null, tag or [tags]], ...]. basis: 'spec' when the shape follows published sizes, else 'assumed'.
      part: (id, name, group, count, color, what, specs, know = '', basis = 'assumed') => { PARTS.push({ id, name, group, count, color, what, specs, know, basis, connects: [] }); },
      sheet: (id, sub, rows, note) => { const k = id + '|' + sub; SUBMAP[k] = k; SUBDOCS[k] = { title: sub, rows, note }; },
      // How the parts meet: [part, part, sentence, tag or [tags]]. Call after the last part.
      joins: (rows) => rows.map(([x, y, text, tag]) => {
        const p = PARTS.find((q) => q.id === x), q = PARTS.find((r) => r.id === y); if (!p || !q) throw new Error('Join ' + x + ' and ' + y + ': no such part');
        p.connects.push(y); q.connects.push(x); return [x, y, text, [].concat(tag)];
      }),
      // Shared terms by name, then the machine's own as [term, definition, optional pattern].
      glossary: (shared, own = []) => [...shared.map((t) => { if (!TERMS[t]) throw new Error('No shared term ' + t); return word(t, ...TERMS[t]); }), ...own.map((t) => word(...t))],
      // Figures at the top of the panel, taken from the parts' own rows so a number stands in one place only.
      headline: (rows) => rows.map(([id, key, label]) => { const r = PARTS.find((p) => p.id === id)?.specs.find((x) => x[0] === key); if (!r) throw new Error('No row ' + key + ' on ' + id); return [label || key, r[1], r[2]]; }),
      // source: the id under which this machine lists arXiv:2505.03834. own: this machine's published points; without one, `none`
      // says why. refs: names from the table above. t and n change the axis ranges.
      lawson: ({ source, own = [], refs = ['JET 1991', 'TFTR', 'W7-X'], none, notes = [], t, n }) => {
        const shown = [...own.map((p) => ({ kind: 'own', tag: source, ...p })), ...refs.map((name) => { if (!POINTS[name]) throw new Error('No shared point ' + name); const [what, x, y, at] = POINTS[name]; return { name, what, t: x, n: y, tag: source, kind: 'ref', ...(at ? { at } : {}) }; })];
        if (!own.length && !none) throw new Error('LAWSON needs a published point of this machine, or `none` with the reason');
        const low = (key, floor) => Math.min(floor, 10 ** Math.floor(Math.log10(Math.min(...shown.map((p) => p[key])))));
        return { lead: 'A power plant needs hot, dense plasma that keeps its heat. The triple product combines the three in one number.',
          t: t || [low('t', 1), 100], n: n || [low('n', 1e18), 1e23], curve: IGNITION, points: shown, ...(none ? { none } : {}), notes };
      },
    };
  };
})(globalThis);
