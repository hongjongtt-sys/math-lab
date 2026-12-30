/* ---------- 한 장 정리 (개념 하나 = A4 한 장) ----------
   데이터: 개념의 sheet: { core?, rule:[], step:[], ex:{q, s:[], a}, use, line, miss?:[[틀림, 바름]], fig?(카드 번호 또는 그림) }
   sheet 가 없으면 카드·쉬운 설명에서 자동으로 채움(공식=카드 큰 글씨, 예제=예시). */
const SH_FIGS = ['fn', 'pts', 'svg', 'tree', 'nl', 'sieve', 'tbl'];
function shFig(k) {
  const s = k.sheet || {};
  if (s.fig && typeof s.fig === 'object') return s.fig;
  if (s.fig != null && k.cards[s.fig]) return k.cards[s.fig].f;
  const c = k.cards.find(c => c.f && SH_FIGS.some(t => c.f[t])) || k.cards.find(c => c.f && c.f.big);
  return c ? c.f : null;
}
function shMiss(k) { // '틀린 것 — 바른 것' 을 ✗ / ✓ 로 나눔
  return (k.easy.miss || []).map(m => { const i = m.search(/\s—\s/); return i < 0 ? { x: m } : { x: m.slice(0, i), o: m.slice(i + 3) }; });
}
function shNo(k) { const ks = ALL.filter(x => x.course === k.course); return ks.indexOf(k) + 1; }
function sheetHTML(k) {
  const s = k.sheet || {}, e = k.easy, c = k.course, auto = !k.sheet;
  const f = shFig(k), no = shNo(k);
  const rule = s.rule || k.cards.filter(x => x.f && x.f.big && x.f !== f && /[a-zA-Z가-힣]/.test(x.f.big.replace(/\\[a-z]+/g, ''))).map(x => x.f.big).slice(0, 4);
  const std = (typeof STD_OF_UID !== 'undefined' && STD_OF_UID[k.uid]) || [];
  const li = a => a.map(x => `<li>${md(x)}</li>`).join('');
  const sec = (cls, ic, t, body) => `<section class="sh-${cls}"><h4><i>${ic}</i>${t}</h4>${body}</section>`;
  const ex = s.ex ? `<div class="sh-q">${md(s.ex.q)}</div><ol class="sh-sol">${li(s.ex.s)}</ol><div class="sh-a">답 ${md(s.ex.a)}</div>`
    : `<ul class="sh-exl">${li(e.ex)}</ul>`;
  return `<article class="sheet" style="--line:${c.color}">
  <header class="sh-head"><div class="sh-no"><b>${String(no).padStart(2, '0')}</b><small>${esc(c.id)}</small></div>
    <div class="sh-title"><small>${esc(c.name)}선 · ${esc(k.unit.name)}</small><h2>${md(k.name)}</h2></div>
    <div class="sh-std">${std.map(i => `<span>${esc(i.code)}</span>`).join('')}</div></header>
  <div class="sh-grid">
    <div class="sh-col">
      ${sec('core', '●', '핵심 개념', `<p>${md(s.core || e.one)}</p>`)}
      ${rule.length ? sec('rule', '=', '공식·규칙', `<ul class="sh-rules">${li(rule)}</ul>`) : ''}
      ${s.step ? sec('step', '→', '푸는 순서', `<ol class="sh-steps">${li(s.step)}</ol>`) : ''}
      ${sec('miss', '!', '자주 하는 실수', `<ul class="sh-miss">${(s.miss ? s.miss.map(([x, o]) => ({ x, o })) : shMiss(k)).map(m => `<li><span class="x">✗ ${md(m.x)}</span>${m.o ? `<span class="o">✓ ${md(m.o)}</span>` : ''}</li>`).join('')}</ul>`)}
    </div>
    <div class="sh-col">
      ${f ? `<section class="sh-fig">${figure(f)}</section>` : ''}
      ${sec('ex', '✎', s.ex ? '예제 (한 단계씩)' : '예', ex)}
      ${s.use ? sec('use', '◎', '언제 쓰나', `<p>${md(s.use)}</p>`) : ''}
    </div>
  </div>
  <footer class="sh-line"><b>한 줄 정리</b><span>${md(s.line || e.one)}</span></footer>
  <div class="sh-foot">수학 노선도 · ${esc(c.name)}선 ${no}번째 역${auto ? ' · 자동 정리본' : ''}</div>
</article>`;
}
/* #/p/<uid> 한 장, #/p/<과목id> 그 과목 전체(인쇄하면 책처럼) */
function sheetPage(arg) {
  const k = byUid(arg), c = !k && MATH.courses[arg];
  if (!k && !c) { go('#/'); return; }
  const ks = k ? [k] : ALL.filter(x => x.course === c);
  const crs = k ? k.course : c, done = ks.filter(x => x.sheet).length;
  document.documentElement.style.setProperty('--line', crs.color);
  document.body.classList.add('sheetmode');
  app.innerHTML = barHTML(`<button class="chip" data-back>← ${k ? '개념으로' : '노선도'}</button>`) +
    `<div class="sheettools"><div><b>${k ? '한 장 정리' : esc(crs.name) + ' 한 장 정리 모음'}</b><small>${k ? 'A4 한 장으로 인쇄돼요.' : `${ks.length}장 · 손으로 다듬은 정리 ${done}장, 나머지는 카드·설명에서 자동으로 모은 것`}</small></div>
    <div class="sheetbtns">${k ? `<button class="chip" data-all>${esc(crs.name)} 전체 보기</button>` : ''}<button class="act main" data-pp>인쇄 · PDF로 저장</button></div></div>
    <div class="sheets">${ks.map(sheetHTML).join('')}</div>`;
  bindBar();
  $('[data-back]').onclick = () => go(k ? '#/k/' + k.uid : '#/');
  if (k) $('[data-all]').onclick = () => go('#/p/' + crs.id);
  $('[data-pp]').onclick = () => window.print();
  window.scrollTo(0, 0);
}
