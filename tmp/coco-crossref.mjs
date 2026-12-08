const dois = [
  '10.1081/css-120000281', '10.1080/00103629309368804', '10.1016/S0960-8524(01)00189-4',
  '10.17660/ActaHortic.1997.450.45', '10.3390/horticulturae9040412', '10.1371/journal.pone.0180529',
  '10.1590/s0102-05362011000300003', '10.3390/foods15030505', '10.3389/fpls.2017.01327',
  '10.1007/s13580-015-0154-6',
];
for (const d of dois) {
  try {
    const r = await fetch('https://api.crossref.org/works/' + d);
    if (!r.ok) { console.log(d, 'HTTP', r.status); continue; }
    const j = (await r.json()).message;
    const upd = (j['updated-by'] || []).map((u) => u.type + ':' + u.label);
    const rel = j['update-to'] ? 'update-to' : '';
    console.log(d, '|', (j.title || [])[0]?.slice(0, 70), '| updated-by:', JSON.stringify(upd), rel);
  } catch (e) { console.log(d, 'ERR', e.message); }
}
