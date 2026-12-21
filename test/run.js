// 사용: node test/run.js [shots]  — 모든 개념을 열고 카드·설명·실험·게임을 눌러 보며 오류를 찾는다
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const KX = process.env.KATEX_DIR || '/tmp/kx/package/dist'; const R = path.resolve(__dirname, '..'), OUT = process.argv[2];
const FONTCSS = ['Regular:400', 'SemiBold:600', 'ExtraBold:800'].map(s => { const [n, w] = s.split(':'); return `@font-face{font-family:Pretendard;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(R + '/fonts/Pretendard-' + n + '.woff2').toString('base64')})}`; }).join('');
async function page(b, vp, ds = 1) {
  const p = await b.newPage({ viewport: vp, deviceScaleFactor: ds });
  await p.route(/pretendard/, r => r.fulfill({ contentType: 'text/css', body: FONTCSS })); await p.route(/katex@0\.16\.11\/dist\/(.*)$/, r => { const fp = KX + '/' + r.request().url().split('/dist/')[1]; r.fulfill({ path: fp }); });
  p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/favicon/.test(m.text())) p.errs.push(m.text()); });
  return p;
}
(async () => {
  const b = await chromium.launch(); const p = await page(b, { width: 1280, height: 860 });
  await p.goto('file://' + R + '/index.html'); await p.waitForSelector('#map');
  const uids = (await p.evaluate(() => ALL.map(k => k.uid))).filter(u => !process.env.ONLY || u.startsWith(process.env.ONLY)); console.log('개념', uids.length);
  let bad = 0;
  for (const u of uids) {
    await p.evaluate(u => location.hash = '#/k/' + u, u); await p.waitForTimeout(60);
    const info = await p.evaluate(() => { const k = cur; const r = { name: k.name, cards: k.cards.length };
      // 카드 다 넘기기
      for (let i = 0; i < k.cards.length; i++) { cardI = i; pane(); if (!document.querySelector('.card h2').textContent.trim()) r.emptyCard = i; }
      tab = 'easy'; pane(); document.querySelectorAll('[data-a]').forEach(b => b.click());
      // 실험 버튼·막대 흔들기
      document.querySelectorAll('.labroot input[type=range]').forEach(i => { for (const v of [i.min, i.max, (+i.min + +i.max) / 2]) { i.value = v; i.dispatchEvent(new Event('input')); } });
      document.querySelectorAll('.labroot button').forEach(b => { b.click(); b.click(); });
      r.svg = !!document.querySelector('.labroot svg, .labroot table'); r.eq = document.querySelector('.labhead .eq').textContent;
      // 게임 세트 만들기 20번
      for (let t = 0; t < 20; t++) { const s = makeSet(k.game, 10); s.forEach(q => { if (!q.ch.includes(q.a)) r.noAns = q.q; if (new Set(q.ch).size !== q.ch.length) r.dup = q.q + ' :: ' + q.ch.join(' / '); if (/undefined|NaN/.test(q.q + q.ch.join())) r.nan = q.q + ' :: ' + q.ch.join(' / '); }); }
      return r; });
    // 게임 한 판
    await p.evaluate(() => { tab = 'game'; pane(); document.querySelector('[data-go]').click(); });
    for (let i = 0; i < 10; i++) { await p.keyboard.press('1'); await p.waitForTimeout(i < 9 ? 1400 : 1500); }
    const end = await p.evaluate(() => !!document.querySelector('.gend'));
    const prob = info.emptyCard !== undefined || !info.svg || info.noAns || info.dup || info.nan || !end || p.errs.length;
    if (prob) { bad++; console.log('✗', u, JSON.stringify(info), 'end', end, p.errs.splice(0)); }
    if (OUT) { await p.evaluate(() => { tab = 'cards'; cardI = 1; pane(); }); await p.screenshot({ path: `${OUT}/k_${u}.png`, fullPage: true }); }
  }
  console.log(bad ? `문제 ${bad}개` : '모두 통과');
  await b.close();
})();
