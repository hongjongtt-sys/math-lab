const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const KX = process.env.KATEX_DIR || '/tmp/kx/package/dist'; const R = path.resolve(__dirname, '..'), OUT = process.argv[2];
const FONTCSS = ['Regular:400', 'SemiBold:600', 'ExtraBold:800'].map(s => { const [n, w] = s.split(':'); return `@font-face{font-family:Pretendard;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(R + '/fonts/Pretendard-' + n + '.woff2').toString('base64')})}`; }).join('');
(async () => {
  const b = await chromium.launch();
  const mk = async (vp, ds) => { const p = await b.newPage({ viewport: vp, deviceScaleFactor: ds }); await p.route(/pretendard/, r => r.fulfill({ contentType: 'text/css', body: FONTCSS })); await p.route(/katex@0\.16\.11\/dist\/(.*)$/, r => { const fp = KX + '/' + r.request().url().split('/dist/')[1]; r.fulfill({ path: fp }); }); p.on('pageerror', e => console.log('ERR', e.message)); return p; };
  const p = await mk({ width: 1280, height: 860 }, +(process.argv[3] || 1));
  const go = async h => { await p.goto('file://' + R + '/index.html' + h); await p.waitForSelector('body[data-ready]'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150); };
  const list = (process.argv[4] || '').split(',').filter(Boolean);
  for (const s of list) {
    const [h, name, js] = s.split('|');
    await go(h); if (js) { await p.evaluate(js); await p.waitForTimeout(200); }
    await p.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
  }
  if (process.argv[5]) { const q = await mk({ width: 390, height: 844 }, 3); for (const s of process.argv[5].split(',')) { const [h, name, js] = s.split('|'); await q.goto('file://' + R + '/index.html' + h); await q.waitForSelector('body[data-ready]'); await q.evaluate(() => document.fonts.ready); if (js) { await q.evaluate(js); await q.waitForTimeout(200); } await q.screenshot({ path: `${OUT}/${name}.png`, fullPage: false }); } }
  await b.close();
})();
