import fs from 'node:fs';
for (const d of ['10.1081/css-120000281','10.1080/00103629309368804','10.1016/S0960-8524(01)00189-4','10.17660/ActaHortic.1997.450.45']) {
  const r = await fetch('https://api.openalex.org/works/doi:' + d);
  if (!r.ok) { console.log(d, r.status); continue; }
  const j = await r.json();
  const inv = j.abstract_inverted_index;
  let t = '(none)';
  if (inv) { const a = []; for (const [w, ps] of Object.entries(inv)) for (const p of ps) a[p] = w; t = a.join(' '); }
  console.log(d, '\n', t, '\n');
  fs.appendFileSync('tmp/coco-src/abstracts.txt', d + '\n' + t + '\n\n');
}
