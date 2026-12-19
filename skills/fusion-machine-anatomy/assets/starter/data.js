// data.js: the documentation behind the page, kept apart from the geometry (machine.js) and the renderer (index.html).
// THIS IS DEMONSTRATION CONTENT FOR A GENERIC TORUS, NOT A REAL MACHINE. Replace every part, row and source with the
// machine's own, sourced data. Its values are tagged 'verify', and the page shows a banner counting them until none remain.
//
// Every row is [label, value, tag]. A tag is a source id from SOURCES (the value is published there), one of the words
// below, or a list of them (['S2', 'S3'] when two sources agree; ['S7', 'verify'] while a drafted value waits to be read):
//   'measured'    measured on a photo whose scale was fitted to parts of known size (method in MEASUREMENTS.md).
//                 A value read from the owner's drawing is not 'measured': it carries that drawing's own source id,
//                 so the permission to publish it stays traceable.
//   'photo'       estimated from photographs
//   'std'         follows from a published standard; the machine's own part is not published
//   'derived'     worked out from tagged values (say from which)
//   'assumed'     picked for the drawing; the real part may differ
//   'awaiting'    a value a user needs that no source gives: the value is null and the page shows "Awaiting owner data"
//   'verify'      drafted (from memory, from this skill, or the starter's demonstration value) and not yet read on its
//                 source: the banner counts these, and check-data.mjs --release fails while any remain
// A part's `basis` says how far to trust its drawn shape and placement: 'spec', 'photo' or 'assumed'.
//
// The contract, checked at load (any break is a console error, which fails the check suites):
//   SOURCES   { id, short, title, who, url, date, accessed, gives, background? }  cited by some row, part or join,
//             or marked background: true. date: the version or publication date (designs change); accessed: when read.
//   PARTS     { id, name, group, basis, count?, countNote?, what, specs, piecesHead?, pieces?, know?, sources?, connects }
//             count: how many the machine has (also a tagged spec row); the page compares it with the pieces drawn.
//             pieces: rows that differ by piece, keyed by the piece's label from machine.js.
//   JOINS     [partA, partB, sentence, tags]  one per pair in `connects`, read from either side.
//   ORDER     { part: { tag, steps: [{ subs, say }] } }  the take-apart order, tagged as a whole.
//   SUBMAP    { 'part|sub' or '*|sub': sheetId }  which sheet a drawn sub-part shows; '*|' serves every part.
//   SUBDOCS   { sheetId: { title, material, rows, note } }  every sheet is shown by some drawn sub-part.
//   GLOSSARY  [{ id, term, def, match }]  match must find its own term; the first use in a text opens the definition.
//   NOT_DRAWN [[name, why, tag]]  what exists but is left out, and why.
// Loaded as a classic script so the page also opens from file://.
(function (root) {
  const SOURCES = [
    { id: 'S1', short: 'Example source', title: 'Replace with the first public source (operator site, design paper, standard)', who: 'Who published it',
      url: 'https://example.org/replace-with-the-source', date: 'its version or publication date', accessed: 'when you read it', gives: 'Say exactly what this source gives, so a reader can check it.' },
  ];

  const GROUPS = [
    { id: 'vessel', name: 'Vacuum vessel' },
    { id: 'magnets', name: 'Magnets' },
    { id: 'ports', name: 'Ports and windows' },
  ];

  const PARTS = [
    {
      id: 'vessel', name: 'Vessel sectors', group: 'vessel', basis: 'assumed', count: 6, sources: ['S1'],
      what: 'The toroidal vacuum chamber, drawn as identical sectors. Replace with what the sources say the vessel is made of and how its sectors join.',
      specs: [
        ['Major radius R0, published', null, 'awaiting'],
        ['Major radius R0, as drawn', '60 cm', 'verify'],
        ['Bore radius, as drawn', '18 cm', 'verify'],
        ['Sectors, as drawn', '6', 'verify'],
      ],
      know: 'A torus drawn as identical sectors is built once and repeated round the axis: the same is true of a real machine whose sectors are identical.',
      connects: ['coils', 'ports'],
    },
    {
      id: 'coils', name: 'Field coils', group: 'magnets', basis: 'assumed', count: 12,
      what: 'Coils wound round the vessel, two per sector in this drawing. A stellarator\'s modular coils are swept along a 3D curve: set coil.shape to "nonplanar" in machine.js to see the sweep.',
      specs: [
        ['Coils, as drawn', '12', 'verify'],
        ['Turns', null, 'awaiting'],
      ],
      connects: ['vessel'],
    },
    {
      id: 'ports', name: 'Ports', group: 'ports', basis: 'assumed', count: 6,
      what: 'A port tube welded into each sector, ending in a flange. Welded, so nothing on it comes off.',
      specs: [['Ports, as drawn', '6, one per sector', 'verify']],
      connects: ['vessel', 'windows'],
    },
    {
      id: 'windows', name: 'Window flanges', group: 'ports', basis: 'assumed', count: 6,
      what: 'A window flange bolted to each port with a gasket between them. Taken apart, it comes off in the order of ORDER below.',
      specs: [['Bolts per flange, as drawn', '12', 'verify'], ['Tightening', null, 'awaiting']],
      // Rows that differ by piece go here, keyed by the piece's label; rows that are the same on every piece stay in specs.
      piecesHead: 'What it looks at',
      pieces: {
        'Window at 0°': [['Looks at', 'the bench side, as drawn', 'verify']],
        'Window at 180°': [['Looks at', 'the wall side, as drawn', 'verify']],
      },
      know: 'A metal gasket is crushed between the flanges when the bolts are tightened, so it is used once.',
      connects: ['ports'],
    },
  ];

  // How each connected pair attaches: one sentence read from either side, with its tags. Every pair in a part's
  // `connects` needs one (the page warns in the console otherwise).
  const JOINS = [
    ['vessel', 'coils', 'The coils sit round the vessel; how they are held is not given by any source yet.', ['awaiting']],
    ['vessel', 'ports', 'Each port tube is welded into its sector.', ['verify']],
    ['ports', 'windows', 'The window flange is bolted to the port flange through a gasket.', ['verify']],
  ];

  // The order a part comes off when taken apart, one step per entry. No procedure is published for most machines, so
  // the order is tagged; a weld is never a step.
  const ORDER = {
    windows: {
      tag: 'assumed',
      steps: [
        { subs: ['12 nuts'], say: 'Take off the 12 nuts' },
        { subs: ['12 bolts'], say: 'Draw out the 12 bolts' },
        { subs: ['Window flange', 'Window glass'], say: 'Lift off the window flange with its glass' },
        { subs: ['Gasket'], say: 'Take out the gasket; a metal gasket is not reused' },
      ],
    },
  };

  // Sheets belong to sub-parts (the names machine.js gives meshes), not to pieces. SUBMAP says which sheet each drawn
  // sub-part shows; '*|Gasket' would serve every part with a sub-part named Gasket. A sub-part without a sheet says so
  // honestly rather than showing nothing.
  const SUBMAP = { 'windows|12 bolts': 'bolts-12', '*|Gasket': 'gasket', 'windows|Window glass': 'window-glass' };
  const SUBDOCS = {
    'bolts-12': { title: 'Flange bolts', material: 'Not published: awaiting owner data', rows: [['Count', '12 per flange, as drawn', 'verify'], ['Thread', null, 'awaiting']], note: 'Bolt sizes usually follow the flange standard: cite it and tag them std.' },
    gasket: { title: 'Gasket', material: 'Not published: awaiting owner data', rows: [['Thickness, as drawn', '2 mm', 'verify']] },
    'window-glass': { title: 'Window glass', material: 'Not published: awaiting owner data', rows: [['Clear view, as drawn', '104 mm', 'verify']] },
  };

  // Words a student may not know. The first use in a record's text becomes a button that opens the definition.
  const GLOSSARY = [
    { id: 'torus', term: 'Torus', def: 'A ring with a round cross-section, like a doughnut.', match: /\btor(?:us|i|oidal)\b/i },
    { id: 'gasket', term: 'Gasket', def: 'A ring squeezed between two flanges to seal the joint.', match: /\bgaskets?\b/i },
    { id: 'flange', term: 'Flange', def: 'A flat collar at the end of a tube, bolted to another to join them.', match: /\bflanges?\b/i },
  ];

  // What exists on the real machine but is not drawn, and why. A reader must not take a gap for a fact.
  const NOT_DRAWN = [
    ['Pumps, gauges and cabling', 'not part of the starter drawing', 'verify'],
  ];

  root.MACHINE_DOCS = { SOURCES, GROUPS, PARTS, JOINS, ORDER, SUBMAP, SUBDOCS, GLOSSARY, NOT_DRAWN };
})(typeof window !== 'undefined' ? window : globalThis);
