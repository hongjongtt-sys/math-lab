/* ---------- 성취기준 찾아보기: 성취기준·해설·적용 시 고려 사항 ----------
   기본 자료는 std/2022.js (STD_BUILTIN). 선생님이 새 교육과정 PDF(또는 내보낸 JSON)를 올리면
   그 기기의 localStorage(mr_std_custom)에 저장해 기본 자료 대신 쓴다. */
let STD = null, STD_BY = {}, STD_OF_UID = {};
const stdNz = s => String(s || '').replace(/[\s\[\]]/g, '').replace(/Ⅰ/g, '1').replace(/Ⅱ/g, '2').toLowerCase();
const STD_STOP = ['활용', '관계', '성질', '계산', '여러', '가지', '그래프', '문제', '함수', '뜻과', '그의', '방법', '이용', '실생활'];
function stdGuess(it) { // 새로 올린 교육과정에서 개념 연결이 없는 성취기준은 낱말이 겹치는 개념으로 이어 준다
  const txt = stdNz(it.text + it.expl), sc = k => [k.name, k.short || '', ...(k.kw || '').split(/\s+/)].join(' ').split(/[\s·,()/]+/).filter(w => w.length >= 2 && !STD_STOP.includes(w)).reduce((a, w) => a + (txt.includes(stdNz(w)) ? w.length : 0), 0);
  const r = ALL.map(k => [k, sc(k)]).filter(x => x[1] >= 4).sort((a, b) => b[1] - a[1]);
  return r.length ? r.filter(x => x[1] === r[0][1]).slice(0, 2).map(x => x[0].uid) : [];
}
function stdLoad() {
  const c = LS.get('std_custom', null);
  STD = c && c.items && c.items.length ? c : STD_BUILTIN; STD.custom = STD !== STD_BUILTIN;
  const bmap = {}; STD_BUILTIN.items.forEach(i => { if (i.u) bmap[i.code] = i.u; });
  STD_BY = {}; STD_OF_UID = {};
  STD.items.forEach(i => { i.u = (i.u || bmap[i.code] || (STD.custom ? stdGuess(i) : [])).filter(byUid); STD_BY[i.code] = i; i.u.forEach(u => (STD_OF_UID[u] = STD_OF_UID[u] || []).push(i)); });
}
function stdSearch(q, n = 6) {
  const t = stdNz(q); if (t.length < 2) return [];
  const byCode = STD.items.filter(i => stdNz(i.code).includes(t)), byText = STD.items.filter(i => !byCode.includes(i) && stdNz(i.text + i.expl + i.unit).includes(t));
  return [...byCode, ...byText].slice(0, n);
}
const stdSubjects = () => [...new Set(STD.items.map(i => i.subj))];
const stdCons = it => (STD.cons || {})[it.ck] || [];
const stdLine = it => { const k = it.u.map(byUid)[0]; return k ? k.course.color : '#8a8f9c'; };

/* 성취기준 한 개 */
function stdPage(code) {
  const it = STD_BY[code]; if (!it) { go('#/std'); return; }
  const sib = STD.items.filter(i => i.ck === it.ck), ix = sib.indexOf(it), pv = sib[ix - 1], nx = sib[ix + 1];
  document.documentElement.style.setProperty('--line', stdLine(it));
  app.innerHTML = barHTML(`<button class="chip" data-home2>← 노선도</button><button class="chip" data-stdall>성취기준 모아 보기</button>`) +
    `<div class="stdpage"><div class="stdhead"><span class="scode">[${esc(it.code)}]</span><small>${esc(STD.name)} · ${esc(it.school || '')} · ${esc(it.subj)} · ${esc(it.area)}${it.unit && it.unit !== it.area ? ' · ' + esc(it.unit) : ''}</small>
    <h1>${esc(it.text)}</h1></div>
    <div class="stdgrid"><section class="panel"><h3>성취기준 해설</h3>${it.expl ? `<p>${esc(it.expl)}</p>` : '<p class="muted">이 성취기준은 따로 해설이 없어요.</p>'}
    <h3 style="margin-top:18px">이어지는 개념</h3>${it.u.length ? `<div class="recent">${it.u.map(byUid).map(k => `<button class="stn" data-u="${k.uid}"><span class="ldot" style="border-color:${k.course.color}"></span>${k.course.name} · ${esc(k.name)}</button>`).join('')}</div>` : '<p class="muted">앱에 이어진 개념이 없어요.</p>'}</section>
    <section class="panel"><h3>성취기준 적용 시 고려 사항 <small class="muted">(${esc(it.area)} 영역 전체)</small></h3>${stdCons(it).length ? `<ul class="cons">${stdCons(it).map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : '<p class="muted">고려 사항을 찾지 못했어요.</p>'}</section></div>
    <div class="nav stdnav"><button class="navbtn" data-sc="${pv ? esc(pv.code) : ''}" ${pv ? '' : 'disabled'}>← ${pv ? esc(pv.code) : ''}</button><button class="navbtn" data-sc="${nx ? esc(nx.code) : ''}" ${nx ? '' : 'disabled'}>${nx ? esc(nx.code) : ''} →</button></div>
    <p class="muted stdsrc">원문: ${esc(STD.src || STD.name)}${STD.custom ? ' (이 기기에서 바꾼 자료)' : ''}. 수식은 PDF에서 글자만 옮겨서 원문과 모양이 다를 수 있어요.</p></div>`;
  bindBar(); stdBindCommon();
}
/* 모아 보기 + 교육과정 바꾸기 */
let stdSubj = null, stdQ = '';
function stdList() {
  const subs = stdSubjects(); if (!subs.includes(stdSubj)) stdSubj = null;
  document.documentElement.style.setProperty('--line', '#1d2230');
  app.innerHTML = barHTML(`<button class="chip" data-home2>← 노선도</button>`) +
    `<div class="stdpage"><div class="stdhead"><h1>성취기준 모아 보기</h1><small>${esc(STD.name)} · 성취기준 ${STD.items.length}개${STD.custom ? ' · <b>이 기기에서 바꾼 자료</b>' : ''}. 코드(예: 10공수2-01)나 낱말로 찾을 수 있어요.</small></div>
    <div class="stdtools"><input id="sq" placeholder="이 목록에서 찾기 (코드, 낱말)" value="${esc(stdQ)}" autocomplete="off"><div class="chips"><button class="chip ${stdSubj ? '' : 'on'}" data-sj="">전체</button>${subs.map(s => `<button class="chip ${s === stdSubj ? 'on' : ''}" data-sj="${esc(s)}">${esc(s)}</button>`).join('')}</div></div>
    <div class="stdlist"></div>
    <details class="panel stdadmin"><summary>교육과정 바꾸기 (선생님용)</summary>
    <p>교육과정이 바뀌면 새 교육과정 PDF를 올려 주세요. 성취기준·해설·적용 시 고려 사항을 뽑아 이 목록과 검색을 바꿔요. 내보낸 JSON 파일도 올릴 수 있어요.</p>
    <p class="warn">바꾼 내용은 <b>이 기기(이 브라우저)에만</b> 저장돼요. 학생 기기와 다른 기기에는 그대로 2022 개정이 보여요. 모두에게 바꾸려면 PDF나 내보낸 파일을 Claude에게 주고 앱에 넣어 달라고 하세요.</p>
    <div class="row"><input id="sname" placeholder="이름 (예: 2030 개정)" value=""><label class="chip filebtn">PDF·JSON 고르기<input type="file" id="sfile" accept=".pdf,.json,application/pdf,application/json" hidden></label></div>
    <div class="sstat muted"></div>
    <div class="row"><button class="chip" data-sexp>지금 자료 내보내기 (JSON)</button>${STD.custom ? '<button class="chip" data-sreset>기본(2022 개정)으로 되돌리기</button>' : ''}</div></details></div>`;
  bindBar(); stdBindCommon();
  const draw = () => {
    const t = stdNz(stdQ), rows = STD.items.filter(i => (!stdSubj || i.subj === stdSubj) && (!t || stdNz(i.code + i.text + i.expl + i.unit).includes(t)));
    let h = '', last = '';
    rows.forEach(i => { const g = i.subj + ' · ' + i.area; if (g !== last) { h += `<h3>${esc(g)}</h3>`; last = g; } h += `<button class="srow" data-sc="${esc(i.code)}"><span class="scode" style="color:${stdLine(i)}">[${esc(i.code)}]</span><span>${esc(i.text)}</span><small>${i.expl ? '해설 ' : ''}${i.u.length ? '개념 ' + i.u.length : ''}</small></button>`; });
    $('.stdlist').innerHTML = h || '<p class="muted">찾는 성취기준이 없어요.</p>';
    $$('.stdlist [data-sc]').forEach(b => b.onclick = () => go('#/s/' + encodeURIComponent(b.dataset.sc)));
  };
  draw();
  $('#sq').oninput = e => { stdQ = e.target.value; draw(); };
  $$('[data-sj]').forEach(b => b.onclick = () => { stdSubj = b.dataset.sj || null; stdList(); });
  $('[data-sexp]').onclick = () => { const d = { name: STD.name, src: STD.src, items: STD.items.map(({ code, school, subj, area, unit, text, expl, ck, u }) => ({ code, school, subj, area, unit, text, expl, ck, u })), cons: STD.cons };
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(d, null, 1)], { type: 'application/json' })); a.download = 'math-lab-std.json'; a.click(); };
  const rs = $('[data-sreset]'); if (rs) rs.onclick = () => { if (!confirm('이 기기에서 바꾼 교육과정 자료를 지우고 기본(2022 개정)으로 돌아갈까요?')) return; localStorage.removeItem('mr_std_custom'); stdLoad(); toast('기본 자료로 돌아왔어요.'); stdList(); };
  $('#sfile').onchange = async e => {
    const f = e.target.files[0], st = $('.sstat'); if (!f) return; st.textContent = '읽는 중…';
    try {
      let d;
      if (/\.json$/i.test(f.name)) { d = JSON.parse(await f.text()); if (!d.items || !d.items.length) throw new Error('성취기준이 없는 파일이에요.'); }
      else { d = stdParsePages(await stdPdfPages(f, n => st.textContent = `읽는 중… ${n}쪽`)); d.src = f.name; }
      d.name = $('#sname').value.trim() || d.name || f.name.replace(/\.[^.]+$/, '');
      const cnt = {}; d.items.forEach(i => cnt[i.subj] = (cnt[i.subj] || 0) + 1);
      if (!d.items.length) throw new Error('성취기준 코드([9수01-01] 같은)를 찾지 못했어요.');
      const nE = d.items.filter(i => i.expl).length, nC = Object.keys(d.cons || {}).length;
      if (!confirm(`「${d.name}」에서 성취기준 ${d.items.length}개, 해설 ${nE}개, 고려 사항 ${nC}개 영역을 찾았어요.\n\n${Object.entries(cnt).map(([k, v]) => `${k} ${v}개`).join(', ')}\n\n이 기기의 성취기준 자료를 이것으로 바꿀까요?`)) { st.textContent = '바꾸지 않았어요.'; return; }
      d.items.forEach(i => delete i.u); LS.set('std_custom', d);
      if (!LS.get('std_custom', null)) throw new Error('이 기기에 저장할 공간이 모자라요.');
      stdLoad(); toast('성취기준 자료를 바꿨어요.'); stdList();
    } catch (err) { st.textContent = '읽지 못했어요: ' + (err.message || err); }
    e.target.value = '';
  };
}
function stdBindCommon() {
  $('[data-home2]').onclick = () => go('#/');
  const all = $('[data-stdall]'); if (all) all.onclick = () => go('#/std');
  $$('[data-u]').forEach(b => b.onclick = () => go('#/k/' + b.dataset.u));
  $$('.stdnav [data-sc]').forEach(b => { if (b.dataset.sc) b.onclick = () => go('#/s/' + encodeURIComponent(b.dataset.sc)); });
}
/* 개념 화면 아래에 붙는 성취기준 */
function stdForConcept(uid) {
  const l = STD_OF_UID[uid] || []; if (!l.length) return '';
  return `<div class="stdbox"><b>성취기준</b>${l.map(i => `<button class="srow" data-sc="${esc(i.code)}"><span class="scode">[${esc(i.code)}]</span><span>${esc(i.text)}</span><small>해설·고려 사항 →</small></button>`).join('')}</div>`;
}

/* ---------- PDF 읽기 (pdf.js) ---------- */
const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/';
async function stdPdfPages(file, prog) {
  const lib = await import(PDFJS + 'pdf.min.mjs'); lib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs';
  const doc = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise, out = [];
  for (let n = 1; n <= doc.numPages; n++) { prog && prog(n); const tc = await (await doc.getPage(n)).getTextContent(); out.push(tc.items.filter(i => i.str && i.str.trim()).map(i => ({ s: i.str, x: i.transform[4], y: i.transform[5], w: i.width, h: Math.abs(i.transform[3]) || 10 }))); }
  return out;
}
/* 한컴 수식 글꼴(개인 영역 글자) → 보통 글자. tools/std_extract.py 와 같은 표 */
const STD_PUA = (() => { const m = {}; 'abcdefghijklmnopqrstuvwxyz'.split('').forEach((c, i) => { m[0xe0e5 + i] = c; m[0xe000 + i] = c.toUpperCase(); }); '123456789'.split('').forEach((c, i) => m[0xe034 + i] = c);
  Object.assign(m, { 0xe03d: '0', 0xe044: '(', 0xe045: ')', 0xe046: '−', 0xe047: '=', 0xe048: '+', 0xe049: '[', 0xe04a: ']', 0xe04b: '{', 0xe04c: '}', 0xe04d: '|', 0xe04f: ':', 0xe052: ',', 0xe053: '.', 0xe054: '/', 0xe056: '>', 0xe05b: '∫', 0xe05c: '√', 0xe05f: '·', 0xe063: '^', 0xe065: '⌒', 0xe067: 'Σ', 0xe06c: '', 0xe06d: '', 0xe06e: '', 0xe088: 'Δ', 0xe0ac: '∽', 0xe0ae: 'σ', 0xe101: '±', 0xf000: '■' }); return m; })();
const stdPua = s => [...s].map(c => { const k = c.codePointAt(0); return k in STD_PUA ? STD_PUA[k] : (k >= 0xe000 && k <= 0xf8ff ? '' : c); }).join('');
const STD_CODE = /\[((?:9|10|12)[^\[\]\s]{1,10}?\d{2}-\d{2})\]/g;
/* 쪽마다 [{s,x,y,w,h}] → { items, cons }.
   한컴 PDF는 표의 칸 하나씩 차례로 글자를 적으므로, 글자가 적힌 차례대로 읽으며
   [코드]가 처음 나오면 성취기준, 두 번째로 나오면 해설, ①②… 로 시작하는 글은 고려 사항으로 본다.
   고등학교 표의 '(1) 영역 이름' 칸은 내용 영역, 쪽 맨 위 '2022 개정_고등학교_과목' 줄은 과목 이름. */
function stdParsePages(pages) {
  const items = {}, order = [], cons = {}, seen = {}; let subj = '', school = '', area = '', st = null, tgt = null, unit = '';
  const clean = s => s.replace(/\s{2,}/g, ' ').replace(/\s+([,.)])/g, '$1').replace(/([(‘])\s+/g, '$1').replace(/\s+’/g, '’').trim();
  const LAB = /^(내용|영역|내용영역|성취기준|성취기준해설|성취기준적용시고려사항|적용|시|고려|사항|해설)+$/;
  pages.forEach(raw => {
    const its = raw.map(i => ({ ...i, s: stdPua(i.s) })).filter(i => i.s.trim()); if (!its.length) return;
    const runs = []; its.forEach((it, i) => { const p = its[i - 1]; if (!p || Math.abs(it.y - p.y) > 3 || it.x < p.x - 2 || it.x > p.x + p.w + 30) runs.push({ x: it.x, y: it.y, t: it.s, last: it }); else { const r = runs[runs.length - 1]; r.t += (it.x - (p.x + p.w) > 1.8 ? ' ' : '') + it.s; r.last = it; } });
    const top = runs.reduce((a, b) => b.y > a.y ? b : a);
    if (/_/.test(top.t) && /(중학교|고등학교)/.test(top.t)) { const nsub = clean(top.t.split('_').pop()); if (nsub !== subj) { area = ''; unit = ''; tgt = null; st = null; } subj = nsub; school = /중학교/.test(top.t) ? '중학교' : '고등학교'; }
    if (!runs.some(r => /^성취기준/.test(r.t.replace(/\s/g, '')))) { st = null; return; }
    const codeX = Math.min(...runs.filter(r => /^\[\d/.test(r.t.trim())).map(r => r.x), 1e9);
    const key = () => subj + '|' + (area || subj);
    let areaRun = null;
    runs.forEach(r => {
      if (r === top) return; const t = r.t.trim(), tn = t.replace(/\s/g, '');
      if (LAB.test(tn)) return;
      if (school === '고등학교' && r.x < codeX - 4) { // 내용 영역 칸
        if (/^\(\d+\)/.test(t)) { area = clean(t); areaRun = r; } else if (areaRun && areaRun.y - r.y < 30) area = clean(area + ' ' + t);
        return; }
      let rest = t;
      if (/^[①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮]/.test(rest)) { st = 'cons'; const k = key(); (cons[k] = cons[k] || []).push(''); tgt = { cons: k }; }
      const ms = [...rest.matchAll(STD_CODE)];
      if (st === 'cons' && !ms.length) { const l = cons[tgt.cons]; l[l.length - 1] = clean(l[l.length - 1] + ' ' + rest); return; }
      if (ms.length && st === 'cons' && ms[0].index > 0) st = null;
      const pre = ms.length ? rest.slice(0, ms[0].index) : rest;
      const add = txt => { txt = txt.replace(/■\s*([^■\[]*)$/, (m, u) => { unit = clean(u); return ''; }); if (!tgt || !txt.trim()) return; const it = items[tgt.code]; it[tgt.f] = clean(it[tgt.f] + ' ' + txt); };
      if (/^■/.test(pre.trim())) unit = clean(pre.replace('■', '')); else add(pre);
      ms.forEach((m, i) => { const code = m[1], body = rest.slice(m.index + m[0].length, i + 1 < ms.length ? ms[i + 1].index : rest.length);
        if (!items[code]) { items[code] = { code, school, subj, area: area || subj, unit: school === '중학교' ? unit : '', text: '', expl: '', ck: key() }; order.push(code); tgt = { code, f: 'text' }; }
        else tgt = { code, f: 'expl' };
        st = 'std'; add(body); });
    });
  });
  order.forEach(c => { const i = items[c]; if (i.unit === i.area) i.unit = ''; });
  Object.keys(cons).forEach(k => cons[k] = cons[k].filter(Boolean));
  return { name: '', items: order.map(c => items[c]), cons };
}
