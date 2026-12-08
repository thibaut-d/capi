import fs from 'node:fs';
const ids = process.argv.slice(2);
for (const id of ids) {
  const p = JSON.parse(fs.readFileSync(`packages/content/pages/${id}.json`, 'utf8'));
  console.log(`\n##### ${id} (level ${p.level}) related: ${p.related.join(',')}`);
  for (const s of p.screens) {
    console.log(`- [${s.id}] ${s.title.fr} :: ${s.text.fr}`);
    if (s.block) {
      const b = s.block;
      const items = b.items || [...(b.do || []).map(x=>'DO '+x.fr), ...(b.dont||[]).map(x=>'DONT '+x.fr)];
      console.log(`   block ${b.kind}: ` + JSON.stringify(items.map?.(x => x.fr ?? x) ?? b).slice(0, 600));
    }
  }
}
