// plasma.js: the glow is really drawn in every theme, and leaves in the exploded view. Compares pictures, not switches.
if (!T.plasma) { ok(document.getElementById('plasmaSwitch').hidden && !location.hash.includes('plasma'), 'without a plasma the page offers none'); return out; }
const plasma = A.piecesOf.get('plasma')[0].children[0];
A.setMode('explode'); await settle();
ok(!plasma.visible, 'exploding hides the plasma');
A.setMode('cut'); A.setPlasma(true); await settle();
ok(plasma.visible, 'the plasma returns in the cutaway');
const small = document.createElement('canvas'); small.width = 320; small.height = 200;
const ctx = small.getContext('2d', { willReadFrequently: true });
const picture = () => { ctx.drawImage(document.getElementById('canvas'), 0, 0, 320, 200); return ctx.getImageData(0, 0, 320, 200).data; };
for (const theme of ['greyscale', 'blueprint', 'dark', 'lab']) {
  A.setTheme(theme); A.setPlasma(true); await settle(); const on = picture();
  A.setPlasma(false); await settle(); const off = picture();
  let n = 0; for (let i = 0; i < on.length; i += 4) if (Math.abs(on[i] - off[i]) + Math.abs(on[i + 1] - off[i + 1]) + Math.abs(on[i + 2] - off[i + 2]) > 30) n++;
  ok(n > 60, `${theme}: the plasma changes ${n} of 64000 sampled pixels`);
}
A.setPlasma(true); A.inspect('plasma'); A.setGhost(false); await settle();
ok(plasma.visible && A.iso.part === 'plasma', 'the plasma can be inspected on its own');
return out;
