/* 수학 노선도 — 화면 */
'use strict';
const app = $('#app');
let ALL = [];                       // 모든 개념 [{uid, name, unit, course, ...}]
function indexAll() {
  ALL = [];
  Object.values(MATH.courses).forEach(c => c.units.forEach((u, ui) => u.ks.forEach((k, ki) => {
    k.uid = c.id + '.' + (ui + 1) + '.' + (ki + 1); k.course = c; k.unit = u; k.ui = ui; k.ki = ki; ALL.push(k);
  })));
  ALL.forEach((k, i) => { k.prev = ALL[i - 1] && ALL[i - 1].course === k.course ? ALL[i - 1] : null; k.next = ALL[i + 1] && ALL[i + 1].course === k.course ? ALL[i + 1] : null; });
}
const byUid = uid => ALL.find(k => k.uid === uid);
const lineOf = id => LINES.find(l => l.id === id);
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }
function go(h) { if (location.hash === h) route(); else location.hash = h; }

/* ---------- 상단 띠 ---------- */
function barHTML(right) {
  return `<div class="bar"><button class="logo" data-home><i></i>수학 노선도</button><div class="search"><input id="q" placeholder="개념·성취기준 찾기 (예: 부채꼴, 10공수2-01)" autocomplete="off"><div class="results hide"></div></div><div class="chips">${right || ''}</div></div>`;
}
function bindBar() {
  $('[data-home]').onclick = () => go('#/');
  const q = $('#q'), box = $('.results'); let sel = 0, hits = [];
  const render = () => {
    const t = q.value.trim().replace(/\s/g, ''); if (!t) { box.classList.add('hide'); return; }
    hits = ALL.filter(k => (k.name + k.unit.name + (k.kw || '')).replace(/\s/g, '').includes(t)).slice(0, 10);
    const soon = LINES.flatMap(l => l.st.map(s => [l, s])).filter(([l, s]) => !MATH.courses[l.id] && s.replace(/\s/g, '').includes(t)).slice(0, 4);
    const sh = stdSearch(q.value, hits.length > 6 ? 3 : 5);
    box.innerHTML = (hits.map((k, i) => `<button data-u="${k.uid}" class="${i === sel ? 'sel' : ''}"><span class="ldot" style="border-color:${k.course.color}"></span><span><b>${esc(k.name)}</b> <small>${k.course.name} · ${esc(k.unit.name)}</small></span></button>`).join('') + soon.map(([l, s]) => `<button disabled><span class="ldot" style="border-color:${l.color};opacity:.5"></span><span style="color:#999">${s} <small>${l.name} · 준비 중</small></span></button>`).join('') || (sh.length ? '' : '<div class="empty">찾는 개념·성취기준이 없어요.</div>')) + (sh.length ? `<div class="rhead">성취기준</div>` + sh.map(i => `<button data-s="${esc(i.code)}"><span class="scode">[${esc(i.code)}]</span><span>${esc(i.text)}</span></button>`).join('') : '');
    box.classList.remove('hide'); $$('[data-u]', box).forEach(b => b.onclick = () => { q.value = ''; box.classList.add('hide'); go('#/k/' + b.dataset.u); });
    $$('[data-s]', box).forEach(b => b.onclick = () => { q.value = ''; box.classList.add('hide'); go('#/s/' + encodeURIComponent(b.dataset.s)); });
  };
  q.oninput = () => { sel = 0; render(); };
  q.onkeydown = e => { if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, hits.length - 1); render(); e.preventDefault(); } else if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); render(); e.preventDefault(); } else if (e.key === 'Enter' && hits[sel]) { q.value = ''; box.classList.add('hide'); go('#/k/' + hits[sel].uid); } else if (e.key === 'Enter' && !hits.length && $('[data-s]', box)) $('[data-s]', box).click(); else if (e.key === 'Escape') { q.value = ''; box.classList.add('hide'); } };
  q.onblur = () => setTimeout(() => box.classList.add('hide'), 200);
}

/* ---------- 노선도 ---------- */
let mapFilter = 'all';
function mapSVG() {
  const show = LINES.filter(l => mapFilter === 'all' || l.band === mapFilter);
  const X0 = 150, X1 = 1190, gap = 80, bandGap = 22; let y = 50, pos = {}, rowsY = {}, last = null, bands = {};
  show.forEach(l => { if (last && last !== l.band) y += bandGap; rowsY[l.id] = y; (bands[l.band] = bands[l.band] || [y, y]); bands[l.band][1] = y; last = l.band; y += gap; });
  const H = y - gap + 50;
  show.forEach(l => l.st.forEach((s, i) => pos[l.id + ':' + i] = [X0 + (X1 - X0) * (i / (l.st.length - 1)), rowsY[l.id]]));
  let h = '';
  const bandCol = { mid: '#f1f7ef', com: '#fdf4ea', sel: '#f5f1fb' }, bandName = { mid: '중학교', com: '고등 공통', sel: '고등 선택' };
  Object.keys(bands).forEach(b => h += `<rect x="8" y="${bands[b][0] - 36}" width="1204" height="${bands[b][1] - bands[b][0] + 72}" rx="12" fill="${bandCol[b]}"/>`);
  show.forEach(l => { const ready = !!MATH.courses[l.id]; h += `<line x1="${X0}" y1="${rowsY[l.id]}" x2="${X1}" y2="${rowsY[l.id]}" stroke="${l.color}" stroke-width="9" stroke-linecap="round" opacity="${ready ? 1 : .4}"/><rect x="14" y="${rowsY[l.id] - 15}" width="118" height="30" rx="15" fill="${l.color}" opacity="${ready ? 1 : .55}"/>` + T(73, rowsY[l.id] + 6, l.name, { fs: 15, c: '#fff', w: 800 }); });
  const xs = new Set();
  XFER.forEach(([a, i, b, j]) => { const p = pos[a + ':' + i], q = pos[b + ':' + j]; if (!p || !q) return; xs.add(a + ':' + i); xs.add(b + ':' + j); const m = (p[1] + q[1]) / 2; h += `<path d="M${p[0]} ${p[1]} C ${p[0]} ${m}, ${q[0]} ${m}, ${q[0]} ${q[1]}" stroke="#1d2230" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round" fill="none" opacity=".6"/>`; });
  const recent = LS.get('recent', [])[0], curU = recent && byUid(recent);
  show.forEach(l => { const c = MATH.courses[l.id]; l.st.forEach((s, i) => {
    const [x, yy] = pos[l.id + ':' + i], isX = xs.has(l.id + ':' + i), up = i % 2 === 0, u = c && c.units[i], name = u ? u.name : s, now = curU && curU.course.id === l.id && curU.ui === i;
    h += `<g class="st" data-line="${l.id}" data-i="${i}">`;
    h += `<rect x="${x - 40}" y="${yy - 34}" width="80" height="68" fill="transparent"/>`;
    if (now) h += `<circle cx="${x}" cy="${yy}" r="18" fill="none" stroke="${l.color}" stroke-width="3" opacity=".5"/>`;
    h += isX ? `<rect x="${x - 11}" y="${yy - 11}" width="22" height="22" rx="11" fill="#fff" stroke="#1d2230" stroke-width="3.5"/>` : `<circle cx="${x}" cy="${yy}" r="8" fill="#fff" stroke="${l.color}" stroke-width="4" opacity="${c ? 1 : .6}"/>`;
    h += T(x, yy + (up ? -16 : 26), name, { fs: 13, w: now ? 800 : 500, c: c ? '#1d2230' : '#9aa0ad' });
    if (u) { const kinds = ['cards', 'easy', 'lab', 'game'].filter(t => u.ks.some(k => k[t])), cs = { cards: '#1d2230', easy: '#2f6fdb', lab: '#f08a1c', game: '#e2483d' }; kinds.forEach((t, k) => h += `<rect x="${x - kinds.length * 4 + k * 8}" y="${yy + (up ? 14 : -24)}" width="6" height="6" rx="1.5" fill="${cs[t]}"/>`); }
    h += '</g>';
  }); });
  return `<svg id="map" viewBox="0 0 1220 ${H}" width="100%">${h}</svg>`;
}
function home() {
  const rec = LS.get('recent', []).map(byUid).filter(Boolean).slice(0, 6);
  const nC = ALL.length;
  app.innerHTML = barHTML(['all:전체', 'mid:중학교', 'com:고등 공통', 'sel:고등 선택'].map(s => { const [k, t] = s.split(':'); return `<button class="chip ${mapFilter === k ? 'on' : ''}" data-f="${k}">${t}</button>`; }).join('')) +
    `<div class="home"><div class="hrow"><div><h1>어디로 갈까?</h1><p>과목이 노선, 단원이 역이야. 역을 누르면 그 단원의 개념 카드가 열려. (지금 ${nC}개 개념 준비됨)</p><button class="chip stdlink" data-stdall>성취기준·해설·고려 사항 모아 보기 →</button> <button class="chip stdlink" data-packs>한 장 정리 내 순서로 묶기 →</button></div>
    <div class="legend"><span><span class="badge b-k">카</span> 카드뉴스</span><span><span class="badge b-s">설</span> 쉬운 설명</span><span><span class="badge b-x">실</span> 실험</span><span><span class="badge b-g">게</span> 게임</span><span>◯ 환승 = 이어지는 개념</span></div></div>
    <div class="mapbox">${mapSVG()}</div>
    <div class="below"><div class="panel"><h3>내 수업 도구로 바로 가기</h3><div class="apps">${APPS.map(a => `<a class="app" href="${a.url}" target="_blank" rel="noopener"><span class="dot" style="background:${a.c}"></span><div><b>${a.name}</b><small>${a.sub}</small></div></a>`).join('')}</div></div>
    <div class="panel"><h3>최근에 연 역</h3><div class="recent">${rec.length ? rec.map(k => `<button class="stn" data-u="${k.uid}"><span class="ldot" style="border-color:${k.course.color}"></span>${esc(k.name)}</button>`).join('') : '<span class="muted">아직 없어. 노선도에서 역을 눌러 봐.</span>'}</div></div></div></div>`;
  bindBar();
  $('[data-stdall]').onclick = () => go('#/std');
  $('[data-packs]').onclick = () => go('#/pack');
  $$('[data-f]').forEach(b => b.onclick = () => { mapFilter = b.dataset.f; home(); });
  $$('#map .st').forEach(g => g.onclick = () => { const c = MATH.courses[g.dataset.line]; if (!c) { toast(lineOf(g.dataset.line).name + ' 노선은 준비 중이에요.'); return; } go('#/k/' + c.id + '.' + (+g.dataset.i + 1) + '.1'); });
  $$('[data-u]').forEach(b => b.onclick = () => go('#/k/' + b.dataset.u));
}

/* ---------- 개념 화면 ---------- */
const FIG_LABS = ['coord', 'prop', 'angle', 'polygon', 'sector', 'solid', 'tri3', 'construct', 'cube'];
let cur = null, cardI = 0, tab = 'cards', phTab = 'card';
const BG = ['#eef3fc', '#eef8f0', '#fff6e5', '#fdf0ee', '#f3effb'];
function cardHTML(k, i) {
  const c = k.cards[i]; return `<div class="card" style="background:${c.bg || BG[i % BG.length]};--line:${k.course.color}"><div class="no">${i + 1} / ${k.cards.length}</div><h2>${md(c.t)}</h2><div class="fig">${figure(c.f)}</div><p><span>${md(c.p)}</span></p><button class="tapL" aria-label="이전 카드"></button><button class="tapR" aria-label="다음 카드"></button></div>`;
}
function concept(uid) {
  const k = byUid(uid); if (!k) { go(UID_MOVE[uid] ? '#/k/' + UID_MOVE[uid] : '#/'); return; } // 없어진 옛 주소(c2b.4~6)는 기하로
  if (cur !== k) { cardI = 0; tab = 'cards'; phTab = 'card'; }
  cur = k; const c = k.course, u = k.unit, L = lineOf(c.id);
  const rec = LS.get('recent', []).filter(x => x !== uid); rec.unshift(uid); LS.set('recent', rec.slice(0, 8));
  document.documentElement.style.setProperty('--line', c.color);
  const links = (k.link || []).map(l => { const t = byUid(l); if (t) return `<button class="xfer" data-u="${t.uid}"><span class="ldot" style="border-color:${t.course.color}"></span>${t.course.name} · ${esc(t.name)}</button>`; const [lid, nm] = l.split(':'); const ln = lineOf(lid); return `<span class="xfer soon"><span class="ldot" style="border-color:${ln ? ln.color : '#999'}"></span>${ln ? ln.name : ''} · ${esc(nm)} (준비 중)</span>`; }).join('');
  app.innerHTML = barHTML(`<button class="chip" data-home2>← 노선도</button><button class="chip" data-present>⛶ 크게 보기</button>`) +
    `<div class="concept"><div class="sign"><div class="line"><i></i>${c.name}선</div><div class="name"><small>${['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ', 'Ⅵ', 'Ⅶ', 'Ⅷ', 'Ⅸ', 'Ⅹ'][k.ui]}. ${esc(u.name)} · ${k.ki + 1}번째 역</small><b>${md(k.name)}</b></div>
    <div class="nav"><button class="navbtn" data-prev ${k.prev ? '' : 'disabled'}>← ${k.prev ? esc(k.prev.name) : ''}</button><button class="navbtn" data-next ${k.next ? '' : 'disabled'}>${k.next ? esc(k.next.name) : ''} →</button></div></div>
    <div class="track">${u.ks.map((x, i) => `${i ? `<div class="seg ${i > k.ki ? 'later' : ''}"></div>` : ''}<button class="st ${i < k.ki ? 'done' : i === k.ki ? 'now' : ''}" data-u="${x.uid}" title="${esc(x.name)}"><span>${esc(x.short || x.name)}</span></button>`).join('')}</div>
    <div class="tabs" style="justify-content:center"><button class="tab ph ${phTab === 'card' ? 'on' : ''}" data-ph="card"><span class="badge b-k">카</span>카드·설명·게임</button><button class="tab ph ${phTab === 'lab' ? 'on' : ''}" data-ph="lab"><span class="badge b-x">실</span>실험</button></div>
    <div class="grid ph-${phTab}"><div class="box cardbox"><div class="tabs"><button class="tab" data-t="cards"><span class="badge b-k">카</span>카드뉴스</button><button class="tab" data-t="easy"><span class="badge b-s">설</span>쉬운 설명</button><button class="tab" data-t="game"><span class="badge b-g">게</span>게임</button></div><div class="pane"></div></div>
    <div class="box labbox lab"><div class="labhead"><h3><span class="badge b-x">실</span> 실험대 — ${esc(k.labTitle || '숫자를 움직여 봐')}</h3><div class="eq"></div></div><div class="labroot"></div>
    <div class="actions"><button class="act main" data-t2="game">▶ 게임: ${esc(k.name)} 10문제</button>${k.lab && FIG_LABS.includes(k.lab.t) ? `<a class="act" href="${APPS[0].url}" target="_blank" rel="noopener">수학 그림에서 열기 ↗</a>` : ''}<button class="act" data-sheet>한 장 정리</button><button class="act" data-print>학습지로 인쇄</button></div>
    ${links ? `<div class="transfer">이어지는 역: ${links}</div>` : ''}</div></div></div>${stdForConcept(k.uid)}<div class="printsheet"></div>`;
  bindBar();
  $('[data-home2]').onclick = () => go('#/');
  $('[data-present]').onclick = present;
  if (k.prev) $('[data-prev]').onclick = () => go('#/k/' + k.prev.uid);
  if (k.next) $('[data-next]').onclick = () => go('#/k/' + k.next.uid);
  $$('[data-u]').forEach(b => b.onclick = () => go('#/k/' + b.dataset.u));
  $$('.stdbox [data-sc]').forEach(b => b.onclick = () => go('#/s/' + encodeURIComponent(b.dataset.sc)));
  $$('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; pane(); });
  $('[data-t2]').onclick = () => { tab = 'game'; phTab = 'card'; $('.grid').className = 'grid ph-card'; $$('[data-ph]').forEach(x => x.classList.toggle('on', x.dataset.ph === 'card')); pane(); $('.cardbox').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  $$('[data-ph]').forEach(b => b.onclick = () => { phTab = b.dataset.ph; $('.grid').className = 'grid ph-' + phTab; $$('[data-ph]').forEach(x => x.classList.toggle('on', x === b)); });
  $('[data-print]').onclick = printSheet;
  $('[data-sheet]').onclick = () => go('#/p/' + k.uid);
  const lr = $('.labroot');
  if (k.lab && LABS[k.lab.t]) LABS[k.lab.t](lr, k.lab, $('.labhead .eq')); else lr.innerHTML = '<p class="muted">이 개념의 실험대는 준비 중이에요.</p>';
  pane();
  window.scrollTo(0, 0);
}

function pane() {
  const k = cur, p = $('.pane'); $$('[data-t]').forEach(b => b.classList.toggle('on', b.dataset.t === tab));
  if (tab === 'cards') {
    p.innerHTML = cardHTML(k, cardI) + `<div class="cardnav"><button data-cp>← 이전</button><div class="dots">${k.cards.map((_, i) => `<i class="${i === cardI ? 'on' : ''}"></i>`).join('')}</div><button class="main" data-cn>${cardI === k.cards.length - 1 ? '설명 보기 →' : '다음 →'}</button></div>`;
    const prev = () => { if (cardI > 0) { cardI--; pane(); } }, next = () => { if (cardI < k.cards.length - 1) { cardI++; pane(); } else { tab = 'easy'; pane(); } };
    $('[data-cp]', p).onclick = prev; $('[data-cn]', p).onclick = next; $('.tapL', p).onclick = prev; $('.tapR', p).onclick = next;
  } else if (tab === 'easy') {
    const e = k.easy;
    p.innerHTML = `<div class="easy"><div class="one">${md(e.one)}</div><h4>예를 들면</h4><ul>${e.ex.map(x => `<li>${md(x)}</li>`).join('')}</ul><h4>자주 하는 실수</h4><ul class="miss">${e.miss.map(x => `<li>${md(x)}</li>`).join('')}</ul><h4>확인 문제</h4><div class="chk">${e.chk.map((q, i) => `<div class="chkq"><b>${i + 1}. ${md(q[0])}</b><button data-a="${i}">답 보기</button></div>`).join('')}</div></div>`;
    $$('[data-a]', p).forEach(b => b.onclick = () => { b.outerHTML = `<span class="ans">${md(e.chk[+b.dataset.a][1])}</span>`; });
  } else runGame(p, k);
}
document.addEventListener('keydown', e => {
  if (!cur || location.hash.indexOf('#/k/') !== 0 || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if ($('.present')) return;
  if (tab === 'cards' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { const n = cur.cards.length; cardI = Math.max(0, Math.min(n - 1, cardI + (e.key === 'ArrowRight' ? 1 : -1))); pane(); }
});

/* ---------- 크게 보기(프로젝터) ---------- */
function present() {
  const k = cur, ov = document.createElement('div'); ov.className = 'present'; document.body.appendChild(ov);
  const draw = () => { ov.innerHTML = cardHTML(k, cardI) + `<button class="pclose">✕ 닫기 (Esc)</button><div class="phint">← → 키나 화면 양쪽을 눌러 넘겨요</div>`; $('.pclose', ov).onclick = close; $('.tapL', ov).onclick = () => mv(-1); $('.tapR', ov).onclick = () => mv(1); };
  const mv = d => { cardI = Math.max(0, Math.min(k.cards.length - 1, cardI + d)); draw(); };
  const key = e => { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { mv(1); e.preventDefault(); } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') mv(-1); };
  const close = () => { document.removeEventListener('keydown', key); ov.remove(); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); tab = 'cards'; pane(); };
  document.addEventListener('keydown', key); draw();
  if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
}

/* ---------- 학습지 인쇄 ---------- */
function printSheet() {
  const k = cur, e = k.easy, set = k.game ? makeSet(k.game, 5) : [];
  $('.printsheet').innerHTML = `<h1>${md(k.name)}</h1><div class="meta">${k.course.name} · ${esc(k.unit.name)} &nbsp;&nbsp; ___학년 ___반 ___번 이름 __________</div><div class="one">${md(e.one)}</div>
  <b>예시</b><ul>${e.ex.map(x => `<li>${md(x)}</li>`).join('')}</ul><b>조심할 것</b><ul>${e.miss.map(x => `<li>${md(x)}</li>`).join('')}</ul>
  <b>확인 문제</b>${[...e.chk.map(q => q[0]), ...set.map(q => q.q.replace(/<br>/g, ' '))].map((q, i) => `<div class="q">${i + 1}. ${md(q)}</div>`).join('')}
  <div class="ans">정답 — ${[...e.chk.map(q => q[1]), ...set.map(q => q.a)].map((a, i) => `${i + 1}) ${md(a)}`).join(' &nbsp; ')}</div>`;
  window.print();
}

/* ---------- 길 찾기 ---------- */
function route() {
  const h = location.hash || '#/';
  document.body.classList.remove('sheetmode');
  if (h.indexOf('#/pack') === 0) { cur = null; packPage(h.slice(7)); }
  else if (h.indexOf('#/p/') === 0) { cur = null; sheetPage(decodeURIComponent(h.slice(4))); }
  else if (h.indexOf('#/k/') === 0) concept(h.slice(4));
  else if (h.indexOf('#/s/') === 0) { cur = null; stdPage(decodeURIComponent(h.slice(4))); }
  else if (h === '#/std') { cur = null; stdList(); }
  else { cur = null; home(); }
}
indexAll();
stdLoad();
window.addEventListener('hashchange', route);
route();
document.body.dataset.ready = 1;
