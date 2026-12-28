// SLOT: what makes this machine this machine. Check what the shared suites cannot know: counts and positions from the sources,
// the plasma inside the wall, and every mode of its own. `D` holds the numbers of machine.js.
await settle();
const D = MachineGeometry.D, of = (id) => A.piecesOf.get(id);
ok(of('tf').length === D.tf.n, `${D.tf.n} toroidal field coils`);
ok(D.shape.line.every(([r, z]) => r > D.tube.r1 && Math.abs(z) < 96), 'the plasma stays inside the vessel and clear of the centre column');
return out;
