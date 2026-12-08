import fs from 'node:fs';
for (const id of process.argv.slice(2)) {
  const p = JSON.parse(fs.readFileSync(`C:/code/capsicum/packages/content/pages/${id}.json`, 'utf8'));
  console.log('=====', id, '|', p.summary?.fr);
  for (const s of p.screens ?? []) {
    console.log('--', s.id, '|', s.title?.fr, '|', s.text?.fr);
    const b = s.block;
    if (b) console.log('   ', b.kind, JSON.stringify(b.items ?? { do: b.do, dont: b.dont }));
    console.log('   DET:', (s.details?.text?.fr ?? '').slice(0, 700));
  }
  if (!p.screens?.length) console.log(JSON.stringify(p.body));
}
