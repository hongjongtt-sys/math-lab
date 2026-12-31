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
  const pk = arg.indexOf('pack:') === 0 && packsGet().find(x => x.id === arg.slice(5));
  const k = !pk && byUid(arg), c = !pk && !k && MATH.courses[arg];
  if (!pk && !k && !c) { go('#/'); return; }
  const ks = pk ? pk.uids.map(byUid).filter(Boolean) : k ? [k] : ALL.filter(x => x.course === c);
  const crs = k ? k.course : c, done = ks.filter(x => x.sheet).length;
  document.documentElement.style.setProperty('--line', crs ? crs.color : '#20263a');
  document.body.classList.add('sheetmode');
  const title = pk ? esc(pk.name) : k ? '한 장 정리' : esc(crs.name) + ' 한 장 정리 모음';
  const sub = k ? 'A4 한 장으로 인쇄돼요.' : `${ks.length}장${pk ? ' · 내가 정한 순서' : ''}${done < ks.length ? ` · ${ks.length - done}장은 카드·설명에서 자동으로 모은 것` : ''}`;
  app.innerHTML = barHTML(`<button class="chip" data-back>← ${pk ? '묶음 고치기' : k ? '개념으로' : '노선도'}</button>`) +
    `<div class="sheettools"><div><b>${title}</b><small>${sub}</small></div>
    <div class="sheetbtns">${k ? packAddBox(k) + `<button class="chip" data-all>${esc(crs.name)} 전체 보기</button>` : ''}${!pk ? '<button class="chip" data-packs>내 순서로 묶기</button>' : ''}<button class="act main" data-pp>인쇄 · PDF로 저장</button></div></div>
    <div class="sheets">${ks.map(sheetHTML).join('')}</div>`;
  bindBar();
  $('[data-back]').onclick = () => go(pk ? '#/pack/' + pk.id : k ? '#/k/' + k.uid : '#/');
  if (k) { $('[data-all]').onclick = () => go('#/p/' + crs.id); packAddBind(k); }
  const pb = $('[data-packs]'); if (pb) pb.onclick = () => go('#/pack');
  $('[data-pp]').onclick = () => window.print();
  window.scrollTo(0, 0);
}

/* ---------- 내 순서로 묶기 (#/pack) ----------
   교과서마다 순서·학년 배치가 달라서, 선생님이 개념을 골라 순서대로 묶어 두고 한 번에 인쇄.
   저장: localStorage mr_packs = [{id, name, uids:[...]}] (이 기기에만), 파일로 내보내기/불러오기. */
const packsGet = () => LS.get('packs', []);
const packsSet = a => LS.set('packs', a);
let packCur = null, packCourse = null;
function packNew(name) { const a = packsGet(), p = { id: 'p' + Date.now().toString(36), name: name || '새 묶음 ' + (a.length + 1), uids: [] }; a.push(p); packsSet(a); return p; }
function packSave(p) { const a = packsGet(), i = a.findIndex(x => x.id === p.id); if (i < 0) a.push(p); else a[i] = p; packsSet(a); }
function packPage(id) {
  let a = packsGet();
  if (id) packCur = id;
  if (!a.find(p => p.id === packCur)) packCur = a[0] ? a[0].id : null;
  const p = a.find(x => x.id === packCur);
  if (!packCourse) packCourse = Object.keys(MATH.courses)[0];
  const crs = MATH.courses[packCourse];
  document.documentElement.style.setProperty('--line', '#20263a');
  app.innerHTML = barHTML(`<button class="chip" data-home2>← 노선도</button>`) +
  `<div class="pack"><div class="packhead"><div><h1>내 순서로 묶기</h1><p>교과서 순서대로 개념을 담아 두면, 한 장 정리를 그 순서대로 한 번에 인쇄할 수 있어요. 학년이 달라도 한 묶음에 넣을 수 있어요.</p></div></div>
  <div class="packgrid">
   <aside class="packlist"><h3>내 묶음</h3>${a.map(x => `<button class="pk ${x.id === packCur ? 'on' : ''}" data-pk="${x.id}"><b>${esc(x.name)}</b><small>${x.uids.length}장</small></button>`).join('') || '<p class="muted">아직 묶음이 없어요.</p>'}
    <button class="act" data-pnew>＋ 새 묶음</button>
    <div class="pkfile"><button class="chip" data-pexp ${a.length ? '' : 'disabled'}>파일로 저장</button><label class="chip">파일 불러오기<input type="file" accept=".json" data-pimp hidden></label></div>
    <p class="muted small">묶음은 이 기기에만 저장돼요. 다른 컴퓨터에서 쓰려면 파일로 저장해 옮겨 불러오세요.</p></aside>
   ${p ? `<section class="packmain">
    <div class="pkname"><input data-pname value="${esc(p.name)}" placeholder="묶음 이름 (예: 2027 중2 ○○출판사)"><button class="act main" data-pview ${p.uids.length ? '' : 'disabled'}>한 장 정리로 보기 · 인쇄 (${p.uids.length}장)</button></div>
    <div class="pkcols"><div class="pkorder"><h3>순서 <small>끌어서 옮기거나 ↑↓ 를 눌러요</small></h3>
     <ol class="pkitems">${p.uids.map((u, i) => { const k = byUid(u); return k ? `<li draggable="true" data-i="${i}"><span class="grip">⋮⋮</span><span class="ldot" style="border-color:${k.course.color}"></span><span class="nm"><b>${md(k.name)}</b><small>${k.course.name} · ${esc(k.unit.name)}</small></span><button data-up="${i}" ${i ? '' : 'disabled'}>↑</button><button data-dn="${i}" ${i < p.uids.length - 1 ? '' : 'disabled'}>↓</button><button class="rm" data-rm="${i}">✕</button></li>` : ''; }).join('') || '<li class="empty0">오른쪽에서 개념을 담아 주세요.</li>'}</ol>
     ${p.uids.length ? `<div class="pkbtm"><button class="chip" data-pclear>모두 빼기</button><button class="chip" data-pdel>이 묶음 지우기</button></div>` : `<div class="pkbtm"><button class="chip" data-pdel>이 묶음 지우기</button></div>`}</div>
    <div class="pkadd"><h3>개념 담기</h3><input data-pq placeholder="개념 찾기 (예: 일차함수, 피타고라스)"><div class="pkres"></div>
     <div class="pkcourse">${Object.values(MATH.courses).map(c => `<button class="chip ${c.id === packCourse ? 'on' : ''}" data-pc="${c.id}">${c.name}</button>`).join('')}</div>
     <div class="pkunits">${crs.units.map((u, ui) => `<div class="pku"><div class="pkuh"><b>${['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ', 'Ⅵ', 'Ⅶ', 'Ⅷ', 'Ⅸ', 'Ⅹ'][ui]}. ${esc(u.name)}</b><button class="chip" data-addu="${ui}">단원째 담기</button></div>${u.ks.map(k => `<button class="pkk ${p.uids.includes(k.uid) ? 'in' : ''}" data-add="${k.uid}">${p.uids.includes(k.uid) ? '✓' : '＋'} ${md(k.name)}</button>`).join('')}</div>`).join('')}</div></div></div>
   </section>` : `<section class="packmain packempty"><p>왼쪽의 <b>＋ 새 묶음</b>을 눌러 시작해요.</p></section>`}
  </div></div>`;
  bindBar();
  $('[data-home2]').onclick = () => go('#/');
  $$('[data-pk]').forEach(b => b.onclick = () => { packCur = b.dataset.pk; packPage(); });
  $('[data-pnew]').onclick = () => { packCur = packNew().id; packPage(); setTimeout(() => { const i = $('[data-pname]'); if (i) { i.focus(); i.select(); } }, 0); };
  $('[data-pexp]').onclick = () => { const b = new Blob([JSON.stringify({ app: 'math-lab', kind: 'packs', packs: packsGet() }, null, 1)], { type: 'application/json' }), l = document.createElement('a'); l.href = URL.createObjectURL(b); l.download = 'math-lab-packs.json'; l.click(); };
  $('[data-pimp]').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { let d; try { d = JSON.parse(t); } catch (er) { toast('파일을 읽을 수 없어요.'); return; } const inn = (d.packs || []).filter(x => x && x.name && Array.isArray(x.uids)); if (!inn.length) { toast('묶음이 들어 있지 않은 파일이에요.'); return; } const cur = packsGet(); inn.forEach(x => { const same = cur.find(c => c.id === x.id); if (same) Object.assign(same, x); else cur.push({ id: x.id || 'p' + Math.random().toString(36).slice(2, 8), name: x.name, uids: x.uids }); }); packsSet(cur); toast(`묶음 ${inn.length}개를 불러왔어요.`); packPage(); }); };
  if (!p) return;
  const upd = () => { packSave(p); packPage(); };
  $('[data-pname]').onchange = e => { p.name = e.target.value.trim() || p.name; upd(); };
  $('[data-pview]').onclick = () => go('#/p/pack:' + p.id);
  $$('[data-up]').forEach(b => b.onclick = () => { const i = +b.dataset.up; [p.uids[i - 1], p.uids[i]] = [p.uids[i], p.uids[i - 1]]; upd(); });
  $$('[data-dn]').forEach(b => b.onclick = () => { const i = +b.dataset.dn; [p.uids[i + 1], p.uids[i]] = [p.uids[i], p.uids[i + 1]]; upd(); });
  $$('[data-rm]').forEach(b => b.onclick = () => { p.uids.splice(+b.dataset.rm, 1); upd(); });
  const cl = $('[data-pclear]'); if (cl) cl.onclick = () => { if (confirm('이 묶음의 개념을 모두 뺄까요?')) { p.uids = []; upd(); } };
  $('[data-pdel]').onclick = () => { if (confirm(`'${p.name}' 묶음을 지울까요? 되돌릴 수 없어요.`)) { packsSet(packsGet().filter(x => x.id !== p.id)); packCur = null; packPage(); } };
  $$('[data-pc]').forEach(b => b.onclick = () => { packCourse = b.dataset.pc; packPage(); });
  const add = u => { if (!p.uids.includes(u)) p.uids.push(u); };
  $$('[data-add]').forEach(b => b.onclick = () => { const u = b.dataset.add; if (p.uids.includes(u)) p.uids = p.uids.filter(x => x !== u); else add(u); upd(); });
  $$('[data-addu]').forEach(b => b.onclick = () => { crs.units[+b.dataset.addu].ks.forEach(k => add(k.uid)); upd(); });
  const pq = $('[data-pq]'), pr = $('.pkres');
  pq.oninput = () => { const t = pq.value.replace(/\s/g, ''); if (!t) { pr.innerHTML = ''; return; } const hs = ALL.filter(k => (k.name + k.unit.name + (k.kw || '')).replace(/\s/g, '').includes(t)).slice(0, 8); pr.innerHTML = hs.map(k => `<button class="pkk ${p.uids.includes(k.uid) ? 'in' : ''}" data-add2="${k.uid}">${p.uids.includes(k.uid) ? '✓' : '＋'} ${md(k.name)} <small>${k.course.name}</small></button>`).join('') || '<span class="muted">없어요.</span>'; $$('[data-add2]', pr).forEach(b => b.onclick = () => { add(b.dataset.add2); packSave(p); const keep = pq.value; packPage(); const q2 = $('[data-pq]'); q2.value = keep; q2.oninput(); q2.focus(); }); };
  // 끌어서 순서 바꾸기 (컴퓨터)
  let from = null;
  $$('.pkitems li[draggable]').forEach(li => {
    li.ondragstart = e => { from = +li.dataset.i; li.classList.add('drag'); e.dataTransfer.effectAllowed = 'move'; };
    li.ondragend = () => li.classList.remove('drag');
    li.ondragover = e => { e.preventDefault(); li.classList.add('over'); };
    li.ondragleave = () => li.classList.remove('over');
    li.ondrop = e => { e.preventDefault(); const to = +li.dataset.i; if (from == null || from === to) return; const [m] = p.uids.splice(from, 1); p.uids.splice(to, 0, m); from = null; upd(); };
  });
}
/* 한 장 정리 화면의 '묶음에 담기' */
function packAddBox(k) {
  const a = packsGet(); const last = LS.get('packLast', a[0] && a[0].id);
  return `<span class="pkaddbox"><select data-psel>${a.map(p => `<option value="${p.id}" ${p.id === last ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}<option value="__new">＋ 새 묶음</option></select><button class="chip" data-padd>묶음에 담기</button></span>`;
}
function packAddBind(k) {
  const b = $('[data-padd]'); if (!b) return;
  b.onclick = () => { const v = $('[data-psel]').value; const p = v === '__new' ? packNew() : packsGet().find(x => x.id === v); if (!p) return; if (!p.uids.includes(k.uid)) p.uids.push(k.uid); packSave(p); LS.set('packLast', p.id); toast(`'${p.name}'에 담았어요 (${p.uids.length}장).`); if (v === '__new') sheetPage(k.uid); };
}
