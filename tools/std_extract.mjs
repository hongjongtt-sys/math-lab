/* 교육과정 PDF → std/<이름>.js (앱 안 'PDF로 바꾸기'와 같은 src/std.js 의 stdParsePages 를 씀)
   준비: npm i pdfjs-dist@4.10.38 (아무 폴더에서), PDFJS=그 폴더/node_modules/pdfjs-dist
   쓰는 법: node tools/std_extract.mjs 교육과정.pdf "2022 개정" std/2022.js [이전 std 파일(개념 연결을 이어받음)] */
import fs from 'fs'; import vm from 'vm'; import path from 'path';
const PDFJS = process.env.PDFJS || '/tmp/pdfjs/node_modules/pdfjs-dist';
const pdfjs = await import(path.join(PDFJS, 'legacy/build/pdf.mjs'));
const [src, name, out, prev] = process.argv.slice(2);
const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(src)) }).promise, pages = [];
for (let n = 1; n <= doc.numPages; n++) { const tc = await (await doc.getPage(n)).getTextContent(); pages.push(tc.items.filter(i => i.str && i.str.trim()).map(i => ({ s: i.str, x: i.transform[4], y: i.transform[5], w: i.width, h: Math.abs(i.transform[3]) || 10 }))); }
const ctx = { PAGES: pages }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL('../src/std.js', import.meta.url), 'utf8') + '\n;this.R = stdParsePages(PAGES);', ctx);
const d = ctx.R; d.name = name; d.src = process.env.SRCNAME || path.basename(src);
if (prev) { const t = fs.readFileSync(prev, 'utf8'), p = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)), m = {}; p.items.forEach(i => { if (i.u) m[i.code] = i.u; }); d.items.forEach(i => { if (m[i.code]) i.u = m[i.code]; }); }
fs.writeFileSync(out, `/* ${name} 교육과정 성취기준·해설·적용 시 고려 사항 (tools/std_extract.mjs 로 뽑음, u = 이어지는 개념) */\nconst STD_BUILTIN = ${JSON.stringify(d)};\n`);
console.log(d.items.length, '개 성취기준,', d.items.filter(i => i.expl).length, '개 해설,', Object.keys(d.cons).length, '개 영역 고려 사항,', d.items.filter(i => i.u).length, '개 개념 연결');
