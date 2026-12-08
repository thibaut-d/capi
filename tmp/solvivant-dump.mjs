import fs from 'node:fs';
for (const id of process.argv.slice(2)) {
  const p = JSON.parse(fs.readFileSync(`C:/code/capsicum/packages/content/pages/${id}.json`, 'utf8'));
  console.log('=====', id, p.level, p.status);
  console.log('BRIEF', p.brief?.fr);
  for (const s of p.screens ?? []) {
    console.log('--', s.id, '|', s.title?.fr, '|', s.text?.fr);
    console.log('   DET:', s.details?.text?.fr);
  }
  console.log('related', p.related);
}
