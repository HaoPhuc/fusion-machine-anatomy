// SLOT: what is known about this machine. Every value has a tag: a source id (S1), or
// derived, assumed, measured, photo, std, awaiting (no public value: leave null), verify (drafted, not yet read on its source).
// Example values are tagged verify, and `check-data.mjs --release` fails while one is left.
(function(root) {
  const K = MachineData(), { part, sheet } = K;
  const a = 'assumed', d = 'derived', u = 'awaiting', v = 'verify';
  const w = ['S1', v]; // drafted with a source in mind: drop the v once you have read the number there

  // One row per source: short name, title, who, address, date, what it gives. They become S1, S2, ... in this order.
  const SOURCES = K.sources([
    ['Triple products', 'Continuing progress toward fusion energy breakeven and gain as measured against the Lawson criteria', 'S. E. Wurzel and S. C. Hsu, arXiv:2505.03834', 'https://arxiv.org/abs/2505.03834', '2025', 'Table I gives temperature, density, confinement time and triple product by shot.'],
  ], '2026-12-28');

  const IDENTITY = {
    name: 'Example', model: 'Placeholder', kind: 'Demonstration tokamak', place: 'No real machine',
    intro: 'This placeholder shows the frame at work. Replace its parts, numbers and words with those of a real machine.',
    tags: [v], drawing: '-150 -112 300 224',
    line: 'A placeholder tokamak, not a real machine.',
    schematic: 'Every size is a demonstration value.',
  };
  const VESSEL_VIEW = { label: 'Vacuum vessel', parts: ['vessel'] }; // the shell that hides the machine; leave out when there is none
  const GROUPS = [{ id: 'inside', name: 'Plasma and wall' }, { id: 'field', name: 'Magnets' }, { id: 'boundary', name: 'Vessel and ports' }];

  // part(id, name, group, count, colour, what it does in one or two sentences, rows, good to know, basis)
  part('plasma', 'Plasma', 'inside', 1, '#f6509e', 'Hot, electrically charged gas held by magnetic fields.', [['Major radius', '1.00 m', w], ['Minor radius', '0.38 m', w], ['Ion temperature', null, u]], 'The outline is schematic.');
  sheet('plasma', 'Plasma boundary', [['X-point drawn', 'R 0.92 m, Z −0.60 m', a]], 'The edge of the confined plasma.');

  part('divertor', 'Divertor', 'inside', 12, '#60758b', 'Heat and particles that leave the plasma end on these tiles.', [['Sectors drawn', '12', a], ['Tile material', 'Tungsten', v], ['Tile fixing', null, u]], 'The sector split is a drawing choice.');
  sheet('divertor', 'Tiles', [['Material', 'Tungsten', v], ['Thickness', null, u]], 'The surface that faces the plasma.');
  sheet('divertor', 'Bolts', [['Size and torque', null, u]], 'Drawn to show that the tiles come off.');
  sheet('divertor', 'Support plate', [['Material', null, u]], 'Carries four rows of tiles.');

  part('solenoid', 'Central solenoid', 'field', 1, '#cc6637', 'Its changing current drives the current in the plasma.', [['Outer radius', '0.26 m', v], ['Turns', null, u]], '');
  sheet('solenoid', 'Winding', [['Conductor', null, u]], 'Drawn as one block.');
  part('tube', 'Centre tube', 'field', 1, '#d6d9df', 'Separates the solenoid from the vessel.', [['Outer radius', '0.32 m', v], ['Material', null, u]], '');
  sheet('tube', 'Tube', [['Wall', '3 cm', v]], 'A plain tube in this drawing.');
  part('rod', 'Centre rod', 'field', 1, '#ce8047', 'Carries the inner legs of the coils.', [['Radius', '0.14 m', v], ['Material', null, u]], '');
  sheet('rod', 'Conductor', [['Cooling', null, u]], 'Drawn solid.');
  part('tf', 'Toroidal field coils', 'field', 12, '#cc6637', 'They make the field that runs the long way around the ring.', [['Coils', '12', w], ['Field on axis', '2 T', w], ['Turns per coil', null, u]], '');
  sheet('tf', 'Coil', [['Conductor', null, u]], 'One closed loop.');

  part('vessel', 'Vacuum vessel', 'boundary', 8, '#aab4c4', 'Holds the vacuum around the plasma.', [['Sectors drawn', '8', a], ['Wall thickness', '4 cm', v], ['Material', null, u]], '');
  sheet('vessel', 'Vessel wall', [['Openings', 'Not cut in this drawing', a]], 'A smooth shell.');
  part('ports', 'Ports', 'boundary', 4, '#d6d9df', 'Openings for heating, pumps and instruments.', [['Ports drawn', '4', a], ['Seal type', null, u]], 'The bolted joint is illustrative.');
  sheet('ports', 'Port duct', [['Bore drawn', '22 × 32 cm', a]], 'Ends in a flange.');
  sheet('ports', 'Gasket', [['Type', null, u]], 'Illustrative flat seal.');
  sheet('ports', 'Cover plate', [['Material', null, u]], 'Closes the port.');
  sheet('ports', 'Bolts', [['Bolts drawn', '6 per port', a], ['Size and torque', null, u]], 'Drawn to show the joint.');

  // How the parts meet: [part, part, sentence, tag]
  const JOINS = K.joins([
    ['plasma', 'divertor', 'The edge of the plasma ends on the tiles.', a], ['plasma', 'vessel', 'The vessel surrounds the plasma.', a],
    ['solenoid', 'tube', 'The tube slides over the solenoid.', a], ['rod', 'solenoid', 'The rod passes through the solenoid.', a],
    ['rod', 'tf', 'The coils close through the centre.', a], ['ports', 'vessel', 'Each duct meets the vessel wall.', a], ['divertor', 'vessel', 'The support plates stand in the vessel.', a],
  ]);

  // The order in which a part comes apart. subs are the sub-part names of machine.js.
  const ORDER = {
    ports: { tag: a, steps: [{ subs: ['Bolts'], say: 'Draw the bolts out' }, { subs: ['Cover plate'], say: 'Pull the cover clear' }, { subs: ['Gasket'], say: 'Lift the seal off the flange' }] },
    divertor: { tag: a, steps: [{ subs: ['Bolts'], say: 'Take the bolts out from below' }, { subs: ['Tiles'], say: 'Lift the tiles off the plate' }] },
  };
  // Optional: parts that come apart together. K.done() in machine.js says where each one goes. Leave out when not needed.
  const ASSEMBLY = { id: 'column', name: 'Centre column', button: 'Whole column', tag: a, parts: ['tube', 'solenoid', 'rod'],
    note: 'The three members sit one inside the other. They are laid side by side here so each can be read.',
    steps: [{ parts: ['tube'], say: 'Lift the tube off' }, { parts: ['solenoid'], say: 'Take out the solenoid' }, { parts: ['rod'], say: 'The rod stays' }] };

  const EXAMPLE = { part: 'divertor', button: 'Take the divertor apart' }; // the link under the title. assembly: true opens ASSEMBLY
  const HEADLINE = K.headline([['plasma', 'Major radius'], ['plasma', 'Minor radius'], ['tf', 'Field on axis'], ['tf', 'Coils', 'Field coils']]); // four figures

  // The run guide. go: home | part | example | machine (config.js, run). A home step can set mode: 'cut', 'full' or 'explode'.
  const RUN_LEAD = 'Follow one pulse. Each button moves the view to the part that does the work.';
  const RUN = [
    { title: 'Charge the coils', text: 'The field that runs around the ring comes up first.', tags: [v], go: 'part', part: 'tf' },
    { title: 'Start the plasma', text: 'The solenoid swings and drives a current in the gas.', tags: [v], go: 'home' },
    { title: 'Take the heat', text: 'The edge of the plasma ends on the divertor tiles.', tags: [v], go: 'example' },
  ];
  const HISTORY = [['2026', 'The frame was made from the viewers of the hub.', [v]]]; // [date, sentence, tags]; leave empty when nothing is published
  const RUN_NOTES = [];

  const GLOSSARY = K.glossary(['Divertor', 'Toroidal', 'Poloidal', 'X-point', 'Flange', 'D-T'], [['Solenoid', 'A long coil along the axis.']]);
  const NOT_DRAWN = [['Heating systems', 'This placeholder has none.', a], ['Building and supports', 'Outside this model.', a]];
  // own: [{ name, what, t (keV), n (keV s m^-3), at: [dx, dy, 'start'] }] with a published point. Without one, none says why.
  const LAWSON = K.lawson({ source: 'S1', own: [], refs: ['JET 1991', 'TFTR', 'W7-X', 'EAST'], none: 'This placeholder is no real machine, so it has no point.', notes: [['All values come from table I of the paper.', ['S1']]] });

  const INSTALL = {
    machine: IDENTITY.name, status: 'Reference only', rev: 'Study R1', date: '2026-12-28', config: IDENTITY.model,
    note: 'The joints and the order of the steps are illustrative. Quantities count what is drawn.',
    // Unknowns per part, or `any` for the rest, and `assembly` for ASSEMBLY.
    gaps: { any: [['Fasteners', 'Size, grade, number and torque'], ['Lifting', 'Weight, lifting points and clearances'], ['Procedure', 'Approved sequence and acceptance criteria']],
      ports: [['Seal', 'Seal type, material and replacement rule'], ['Fasteners', 'Thread, grade and torque'], ['Acceptance', 'Leak test and limit']] },
  };
  // Extra entries of the controls guide: [title, sentence]
  const HELP = [['Take the divertor apart', 'Inspect the divertor and press Take apart, or use the link beside the machine name. The arrows beside All go through the steps.']];

  root.MACHINE_DOCS = { IDENTITY, VESSEL_VIEW, EXAMPLE, HEADLINE, RUN_LEAD, RUN, HISTORY, RUN_NOTES, SOURCES, GROUPS, PARTS: K.PARTS, JOINS, ORDER, ASSEMBLY,
    SUBMAP: K.SUBMAP, SUBDOCS: K.SUBDOCS, GLOSSARY, NOT_DRAWN, LAWSON, INSTALL, HELP };
})(globalThis);
