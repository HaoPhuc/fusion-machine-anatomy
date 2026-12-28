// sample.js: picks this machine's own parts for the shared checks, so that no check names a machine.
// apart: a part that comes apart in steps, sub: the first thing that comes off, other: a second part, open: a part with an unknown value.
const T = window.__sample ??= (() => {
  const D = A.docs, ids = Object.keys(D.ORDER).filter((id) => D.ORDER[id].steps?.length > 1), solid = D.PARTS.filter((p) => p.id !== 'plasma');
  const apart = ids[0] || Object.keys(D.ORDER)[0], sub = D.ORDER[apart].steps[0].subs[0];
  const empty = (p) => p.specs.some((r) => r[1] == null && [].concat(r[2]).includes('awaiting'));
  const pieces = (p) => A.piecesOf.get(p.id).length, most = [...solid].sort((x, y) => pieces(y) - pieces(x));
  return { apart, sub, steps: D.ORDER[apart].steps.length, other: most.find((p) => p.id !== apart).id, open: solid.find(empty)?.id, group: D.PARTS.find((p) => p.id === apart).group, plasma: !!A.piecesOf.get('plasma') };
})();
const slugOf = (t) => String(t).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const nameOf = (id) => A.docs.PARTS.find((p) => p.id === id).name;
