import fs from 'node:fs';
for (const n of process.argv.slice(2)) {
  let h = fs.readFileSync(`C:/code/capsicum/tmp/sondes/${n}.html`, 'utf8');
  h = h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<\/(p|li|h\d|div|tr)>/g, '\n').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#8217;/g, "'").replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n');
  fs.writeFileSync(`C:/code/capsicum/tmp/sondes/${n}.txt`, h);
  console.log(n, h.length);
}
