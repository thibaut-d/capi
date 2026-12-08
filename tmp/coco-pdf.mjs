import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
fs.writeFileSync('tmp/coco-pdf.py', `import pypdf,sys
r=pypdf.PdfReader(r"C:\\code\\capsicum\\sources\\guide\\12-coco\\comprendre-la-fibre-de-coco\\purdue-ho-255-w-container-substrates.pdf")
t="\\n".join(p.extract_text() for p in r.pages)
open(r"C:\\code\\capsicum\\tmp\\coco-src\\purdue.txt","w",encoding="utf8").write(t)
print(len(t))
`);
console.log(execFileSync('python', ['-X', 'utf8', 'tmp/coco-pdf.py']).toString());
const t = fs.readFileSync('tmp/coco-src/purdue.txt', 'utf8');
for (const m of t.matchAll(/[^.]*\b(coir|coconut|coco)\b[^.]*\./gi)) console.log('-', m[0].replace(/\s+/g, ' ').trim());
