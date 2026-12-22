/* 수학 노선도 — 공통 도구, 노선 목록, 그림(카드용) */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LS = { get(k, d) { try { const v = localStorage.getItem('mr_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('mr_' + k, JSON.stringify(v)); } catch (e) {} } };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
/* 음수는 진짜 빼기표(−) */
const N = v => { if (typeof v !== 'number') return v; const r = Math.round(v * 1000) / 1000; return r < 0 ? '−' + Math.abs(r) : String(r); };
const P = v => v < 0 ? '(' + N(v) + ')' : N(v);           // 괄호 친 수
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const sup = n => String(n).split('').map(c => SUP[c]).join('');
const fracHTML = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
/* 분수는 {a|b} 표기로 만들고 md()가 수식으로 그림 */
const frac = (a, b) => `{${a}|${b}}`;
/* 분수 a/b를 약분해서 보여줌 */
function fracN(a, b) { if (b < 0) { a = -a; b = -b; } const g = gcd(a, b) || 1; a /= g; b /= g; if (b === 1) return N(a); return (a < 0 ? '−' : '') + frac(Math.abs(a), b); }
/* π 계수: (a/b)π */
function piStr(a, b) { const g = gcd(a, b) || 1; a /= g; b /= g; if (a === 0) return '0'; if (b === 1) return (a === 1 ? '' : a) + 'π'; return frac(a, b) + 'π'; }

/* ---------- 수식(KaTeX) ----------
   글 속의 수식 부분을 찾아 KaTeX로 그린다. $...$ 로 직접 쓴 TeX도 그대로 그린다.
   표기: {a|b} 분수, x^2 · 2^a · a^(n+1) 지수, ² ³ 위첨자, − × ÷ ≤ ≥ ≠ π ∠ ° ∥ ⊥ ≡ △ √ */
const SUPC = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9, 'ⁿ': 'n' };
const SYM = [['−', '-'], ['×', '\\times '], ['÷', '\\div '], ['≤', '\\le '], ['≥', '\\ge '], ['≠', '\\ne '], ['π', '\\pi '], ['θ', '\\theta '], ['∠', '\\angle '], ['∦', '\\nparallel '], ['∥', '\\parallel '], ['⊥', '\\perp '], ['≡', '\\equiv '], ['∽', '\\backsim '], ['△', '\\triangle '], ['…', '\\cdots '], ['·', '\\cdot '], ['%', '\\%'], ['→', '\\to '], ['±', '\\pm '], ['′', "'"], ['α', '\\alpha '], ['β', '\\beta '], ['γ', '\\gamma '], ['Σ', '\\sum '], ['∫', '\\int '], ['Δ', '\\Delta '], ['∞', '\\infty '], ['∩', '\\cap '], ['∪', '\\cup '], ['ᶜ', '^{c}'], ['σ', '\\sigma '], ['X̄', '\\overline{X}'], ['x̄', '\\overline{x}'], ['≈', '\\approx ']];
const PCH = (a, o, b) => { const u = x => x.replace(/^\((.*)\)$/, '$1'); return `{}_{${u(a)}}\\mathrm{${o === 'Π' ? '\\Pi' : o}}_{${u(b)}}`; };
function toTex(t) {
  t = t.replace(/(?<![A-Za-z0-9)])(\d+|[nr]|\([^()]+\))([PCHΠ])(\d+|[nrk]|\([^()]+\))(?![A-Za-z0-9(])/g, (m, a, o, b) => PCH(a, o, b));
  SYM.forEach(([a, b]) => t = t.split(a).join(b));
  for (let i = 0; i < 4; i++) t = t.replace(/\{([^{}|]*)\|([^{}|]*)\}/g, '\\frac{$1}{$2}');
  t = t.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]+)√/g, (m, d) => '√[' + [...d].map(c => SUPC[c]).join('') + ']');
  t = t.replace(/√(\[\w+\])?\s*(\\frac\{[^{}]*\}\{[^{}]*\})/g, '\\sqrt$1{$2}');
  t = t.replace(/√(\[\w+\])?\s*\(((?:[^()]|\([^()]*\))*)\)/g, '\\sqrt$1{$2}').replace(/√(\[\w+\])?\s*(\d+(?:\.\d+)?|[a-z])/g, '\\sqrt$1{$2}');
  t = t.replace(/(?<![A-Za-z\\])(log|lim|ln)(?![a-zA-Z])\s*/g, '\\$1 ').replace(/\\(log|lim|ln) _/g, '\\$1_');
  t = t.replace(/(?<![A-Za-z\\])(sin|cos|tan|sec|csc|cot)(?![a-z])\s*/g, '\\$1 ');
  t = t.replace(/_\(((?:[^()]|\([^()]*\))*)\)/g, '_{$1}').replace(/_(\d+|[a-zA-Z])/g, '_{$1}');
  t = t.replace(/\^\(([^()]*)\)/g, '^{$1}').replace(/\^(\d+|[a-zA-Z])/g, '^{$1}');
  t = t.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]+)/g, m => '^{' + [...m].map(c => SUPC[c]).join('') + '}');
  t = t.replace(/\s+d([xtu])(?![A-Za-z0-9])/g, '\\,d$1');
  t = t.replace(/°/g, '^{\\circ}').replace(/(\d)\s*(km|cm|mm|kg)\b/g, '$1\\,\\text{$2}');
  return t;
}
const MATHRUN = /[!≈Π∩∪ᶜσ\u0304Δ∫∞Σⁿαβγ′±0-9A-Za-z_+\-−×÷=()<>≤≥≠.,:|{}^⁰¹²³⁴⁵⁶⁷⁸⁹ πθ∠°∥∦⊥≡∽△√…·%'→]+/g;
const TRIG = /log|lim|ln|\d!|≈|\d[PCHΠ]|[nr][PCHΠ][nrk]|\)[PCHΠ]|[Π∩∪ᶜσ\u0304Δ∫∞Σⁿαβ±=+×÷<>≤≥≠^⁰¹²³⁴⁵⁶⁷⁸⁹{πθ∠°∥∦⊥≡∽△√]|−\s*[\d(a-z]|(^|[^A-Za-z])[a-z]([^A-Za-z]|$)|\d[a-z]|[a-z]\d/;
const texCache = new Map();
function katexOK() { return typeof window !== 'undefined' && window.katex && window.katex.renderToString; }
function tex(t, display) {
  const k = (display ? 'D' : 'I') + t; if (texCache.has(k)) return texCache.get(k);
  let h; try { h = window.katex.renderToString(t, { throwOnError: false, strict: false, displayMode: !!display }); } catch (e) { h = esc(t); }
  texCache.set(k, h); return h;
}
function plainHTML(s) { return s.replace(/\{([^{}|]+)\|([^{}|]+)\}/g, (m, a, b) => fracHTML(a, b)).replace(/\^\(([^()]*)\)/g, (m, d) => `<sup>${d}</sup>`).replace(/\^(\d+|[a-z])/g, (m, d) => /\d/.test(d) ? sup(d) : `<sup>${d}</sup>`); }
function autoMath(text) {
  const raw = text.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
  if (!katexOK()) return plainHTML(text);
  let out = '', last = 0; MATHRUN.lastIndex = 0; let m;
  const keep = s => esc(s).replace(/\{([^{}|]+)\|([^{}|]+)\}/g, (q, a, b) => fracHTML(a, b));
  while ((m = MATHRUN.exec(raw))) {
    let run = m[0], st = m.index, en = st + run.length;
    // 앞뒤 공백·문장부호·짝 안 맞는 괄호는 수식 밖으로
    let lead = run.match(/^[\s,.:)]*/)[0], trail = run.match(/[\s,.:(]*$/)[0];
    let core = run.slice(lead.length, run.length - trail.length);
    while (core.endsWith(')') && (core.match(/\(/g) || []).length < (core.match(/\)/g) || []).length) { core = core.slice(0, -1); trail = ')' + trail; }
    while (core.startsWith('(') && (core.match(/\(/g) || []).length > (core.match(/\)/g) || []).length) { core = core.slice(1); lead = lead + '('; }
    const braces = (core.match(/\{/g) || []).length === (core.match(/\}/g) || []).length;
    const isMath = core && braces && /[0-9A-Za-zπθ√∠△°αβ]/.test(core) && !/\^$/.test(core) && TRIG.test(core) && !/^\d+(\.\d+)?\s*(km|cm|mm|m|kg|g|L)$/.test(core) && !/^[A-Z]{2,}$/.test(core);
    out += keep(raw.slice(last, st));
    out += isMath ? keep(lead) + tex(toTex(core)) + keep(trail) : keep(run);
    last = en;
  }
  return out + keep(raw.slice(last));
}
/* 데이터 글 꾸미기: *강조*, $TeX$, 그리고 글 속 수식 자동 인식 */
function md(s) {
  s = String(s == null ? '' : s);
  const store = [];
  s = s.replace(/\$\$([^$]+)\$\$/g, (m, t) => { store.push(katexOK() ? tex(t, true) : esc(t)); return '\u0001' + (store.length - 1) + '\u0002'; })
       .replace(/\$([^$]+)\$/g, (m, t) => { store.push(katexOK() ? tex(t) : esc(t)); return '\u0001' + (store.length - 1) + '\u0002'; });
  // 한글이 든 분수 {y의 증가량|x의 증가량} → 글자 분수
  s = s.replace(/\{([^{}|]*[가-힣][^{}|]*)\|([^{}|]+)\}|\{([^{}|]+)\|([^{}|]*[가-힣][^{}|]*)\}/g, (m, a, b, c, d) => { const t = x => x.replace(/[가-힣 ]+/g, w => `\\text{${w}}`).replace(/−/g, '-'); const A = a ?? c, B = b ?? d; store.push(katexOK() ? tex(`\\dfrac{${t(A)}}{${t(B)}}`) : fracHTML(esc(A), esc(B))); return '\u0001' + (store.length - 1) + '\u0002'; });
  s = s.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  s = s.split(/(<\/?[a-zA-Z][^>]*>)/).map(p => /^<\/?[a-zA-Z][^>]*>$/.test(p) ? p : autoMath(p)).join('');
  return s.replace(/\u0001(\d+)\u0002/g, (m, i) => store[+i]);
}
/* 소인수분해 */
function factorize(n) { const f = []; let m = n; for (let p = 2; p * p <= m; p++) { while (m % p === 0) { f.push(p); m /= p; } } if (m > 1) f.push(m); return f; }
function factorMap(n) { const o = {}; factorize(n).forEach(p => o[p] = (o[p] || 0) + 1); return o; }
function factorStr(n) { const o = factorMap(n); return Object.keys(o).map(p => p + (o[p] > 1 ? sup(o[p]) : '')).join(' × '); }
const isPrime = n => n > 1 && factorize(n).length === 1;

/* ---------- 노선 목록(모든 과목) ---------- */
const LINES = [
  { id: 'm1', name: '중1', color: '#3aa655', band: 'mid', st: ['소인수분해', '정수와 유리수', '문자와 식', '일차방정식', '좌표평면과 그래프', '기본 도형', '작도와 합동', '평면도형', '입체도형', '자료의 정리'] },
  { id: 'm2', name: '중2', color: '#00a3a3', band: 'mid', st: ['유리수와 순환소수', '식의 계산', '일차부등식', '연립방정식', '일차함수', '삼각형·사각형의 성질', '닮음', '피타고라스 정리', '확률'] },
  { id: 'm3', name: '중3', color: '#2f6fdb', band: 'mid', st: ['제곱근과 실수', '곱셈공식·인수분해', '이차방정식', '이차함수', '삼각비', '원의 성질', '대푯값과 산포도', '상관관계'] },
  { id: 'c1', name: '공통수학1', color: '#f08a1c', band: 'com', st: ['다항식의 연산', '나머지정리', '인수분해', '복소수', '이차방정식과 이차함수', '여러 가지 방정식·부등식', '경우의 수', '순열과 조합', '행렬'] },
  { id: 'c2', name: '공통수학2', color: '#e2483d', band: 'com', st: ['평면좌표', '직선의 방정식', '원의 방정식', '도형의 이동', '집합', '명제', '함수', '유리함수', '무리함수'] },
  { id: 'al', name: '대수', color: '#8b55c9', band: 'sel', st: ['지수', '로그', '지수·로그함수', '삼각함수', '삼각함수 그래프', '사인·코사인법칙', '등차·등비수열', '수열의 합', '수학적 귀납법'] },
  { id: 'ca', name: '미적분Ⅰ', color: '#9a6a3a', band: 'sel', st: ['함수의 극한', '연속', '미분계수', '도함수', '도함수의 활용', '부정적분', '정적분', '정적분의 활용'] },
  { id: 'pr', name: '확률과 통계', color: '#e04d93', band: 'sel', st: ['중복순열', '같은 것이 있는 순열', '중복조합', '이항정리', '확률의 뜻', '조건부확률', '확률분포', '정규분포', '통계적 추정'] },
  { id: 'c2b', name: '미적분Ⅱ', color: '#4b5a6e', band: 'sel', st: ['수열의 극한', '미분법', '적분법'] },
  { id: 'gm', name: '기하', color: '#b8892a', band: 'sel', st: ['이차곡선', '공간도형과 공간좌표', '벡터'] },
];
/* 환승(학년을 넘어 이어지는 단원) [노선, 역번호, 노선, 역번호] */
const XFER = [['m1', 4, 'm2', 4], ['m2', 4, 'm3', 3], ['m3', 3, 'c1', 4], ['m2', 7, 'm3', 4], ['m1', 7, 'm3', 5], ['c1', 7, 'pr', 0], ['c2', 6, 'al', 2], ['m2', 8, 'pr', 4], ['m1', 9, 'm3', 6]];
const APPS = [
  { name: '수학 그림', sub: '그래프·도형을 시험지 그림으로', url: 'https://hongjongtt-sys.github.io/math-figure/', c: '#e07b2a' },
  { name: '프린트 슬라이드', sub: '학습지 PDF를 문항별 화면으로', url: 'https://hongjongtt-sys.github.io/class_slides/', c: '#7a2e3b' },
  { name: '확통 방탈출', sub: 'LAPLACE 연구소', url: 'https://hongjongtt-sys.github.io/laplace-escape/', c: '#0a9fb0' },
];


/* 2026-12 「미적분Ⅱ · 기하」를 두 노선으로 나누고 개념을 넣으며 바뀐 주소. 옛 주소의 기록(최근에 연 역, 게임 최고 점수)을 새 주소로 옮긴다. */
const UID_MOVE = { 'c2b.2.2': 'c2b.2.3', 'c2b.2.3': 'c2b.2.4', 'c2b.2.4': 'c2b.2.5', 'c2b.2.5': 'c2b.2.7', 'c2b.3.1': 'c2b.3.2', 'c2b.3.2': 'c2b.3.3', 'c2b.3.3': 'c2b.3.4', 'c2b.3.4': 'c2b.3.6',
  'c2b.4.1': 'gm.1.1', 'c2b.4.2': 'gm.1.2', 'c2b.4.3': 'gm.1.3', 'c2b.4.4': 'gm.1.4', 'c2b.5.1': 'gm.2.1', 'c2b.5.2': 'gm.2.2', 'c2b.5.3': 'gm.2.3', 'c2b.6.1': 'gm.3.1', 'c2b.6.2': 'gm.3.3', 'c2b.6.3': 'gm.3.4' };
(function moveOldRecords() {
  if (LS.get('uidmove1', false)) return;
  try {
    const old = {}; Object.keys(UID_MOVE).forEach(u => { const v = LS.get('best_' + u, null); if (v != null) old[u] = v; });
    const rec = LS.get('recent', []);
    if (Object.keys(old).length || rec.some(u => UID_MOVE[u])) LS.set('uidmove1_backup', { best: old, recent: rec }); // 옮기기 전 모습을 그대로 남겨 둠
    Object.keys(UID_MOVE).forEach(u => localStorage.removeItem('mr_best_' + u)); // 같은 주소가 다른 개념이 되므로 비우고 새 주소에 다시 씀
    Object.entries(old).forEach(([u, v]) => LS.set('best_' + UID_MOVE[u], v));
    LS.set('recent', [...new Set(rec.map(u => UID_MOVE[u] || u))]);
  } catch (e) {}
  LS.set('uidmove1', true);
})();

/* 과목 데이터 저장소: courses/*.js 가 MATH.add(...)로 넣음 */
const MATH = window.MATH = { courses: {}, add(c) { this.courses[c.id] = c; } };

/* ---------- SVG 좌표평면 도우미 ---------- */
function Plane(W, H, xr, yr, pad = 0) {
  const sx = (W - 2 * pad) / (xr[1] - xr[0]), sy = (H - 2 * pad) / (yr[1] - yr[0]);
  const X = x => pad + (x - xr[0]) * sx, Y = y => H - pad - (y - yr[0]) * sy;
  return {
    W, H, X, Y, sx, sy, xr, yr,
    grid(step = 1, col = '#e9e6dc') { let s = ''; for (let x = Math.ceil(xr[0] / step) * step; x <= xr[1]; x += step) s += `<line x1="${X(x)}" y1="0" x2="${X(x)}" y2="${H}" stroke="${col}"/>`; for (let y = Math.ceil(yr[0] / step) * step; y <= yr[1]; y += step) s += `<line x1="0" y1="${Y(y)}" x2="${W}" y2="${Y(y)}" stroke="${col}"/>`; return s; },
    axes(ticks = true, fs = 13) {
      let s = `<line x1="0" y1="${Y(0)}" x2="${W}" y2="${Y(0)}" stroke="#6b7080" stroke-width="1.6"/><line x1="${X(0)}" y1="0" x2="${X(0)}" y2="${H}" stroke="#6b7080" stroke-width="1.6"/>`;
      s += `<text x="${W - 12}" y="${Y(0) - 8}" font-size="${fs + 2}" fill="#6b7080" font-style="italic">x</text><text x="${X(0) + 8}" y="16" font-size="${fs + 2}" fill="#6b7080" font-style="italic">y</text>`;
      if (ticks) { const st = (xr[1] - xr[0]) > 24 ? 5 : (xr[1] - xr[0]) > 14 ? 2 : 1; for (let x = Math.ceil(xr[0]); x <= xr[1]; x++) if (x && x % st === 0) s += `<text x="${X(x)}" y="${Y(0) + fs + 4}" font-size="${fs}" fill="#8a8f9c" text-anchor="middle">${N(x)}</text>`;
        for (let y = Math.ceil(yr[0]); y <= yr[1]; y++) if (y && y % st === 0) s += `<text x="${X(0) - 6}" y="${Y(y) + 4}" font-size="${fs}" fill="#8a8f9c" text-anchor="end">${N(y)}</text>`;
        s += `<text x="${X(0) - 5}" y="${Y(0) + fs + 3}" font-size="${fs}" fill="#8a8f9c" text-anchor="end">O</text>`; }
      return s;
    },
    path(f, a = xr[0], b = xr[1], n = 400) { let d = '', on = false; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = f(x); if (!isFinite(y) || y > yr[1] + 50 || y < yr[0] - 50) { on = false; continue; } d += (on ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); on = true; } return d; },
  };
}
const svgWrap = (W, H, inner, extra = '') => `<svg viewBox="0 0 ${W} ${H}" ${extra} xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.fs || 16}" fill="${o.c || '#1d2230'}" text-anchor="${o.a || 'middle'}" font-weight="${o.w || 600}"${o.it ? ' font-style="italic"' : ''}>${t}</text>`;
const arrowDef = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;

/* ---------- 카드 그림 ---------- */
function figure(f, line) {
  if (!f) return '';
  if (f.big) { const n = f.big.replace(/<[^>]+>|\{|\}|\*/g, '').length; return `<div class="big ${n > 26 ? 's' : n > 15 ? 'm' : ''}">${md(f.big)}${f.sub ? `<small>${md(f.sub)}</small>` : ''}</div>`; }
  if (0) return `<div class="big">${md(f.big)}${f.sub ? `<small>${md(f.sub)}</small>` : ''}</div>`;
  if (f.svg) return svgWrap(400, 220, f.svg);
  if (f.tree) return treeSVG(f.tree, 400, 220);
  if (f.sieve) return sieveSVG(f.sieve);
  if (f.nl) return nlSVG(f.nl);
  if (f.fn || f.pts) return fnSVG(f);
  if (f.tbl) return tblHTML(f.tbl);
  return '';
}
function fnSVG(f) {
  const W = 400, H = 220, p = Plane(W, H, f.x || [-6, 6], f.y || [-3.3, 3.3]);
  let s = (f.grid !== 0 ? p.grid() : '') + p.axes(true, 11);
  (f.fn || []).forEach(g => { const fn = new Function('x', 'return ' + g.e); s += `<path d="${p.path(fn, g.dom ? g.dom[0] : undefined, g.dom ? g.dom[1] : undefined)}" fill="none" stroke="${g.c || '#2f6fdb'}" stroke-width="${g.w || 4}" ${g.d ? 'stroke-dasharray="6 6"' : ''} stroke-linecap="round"/>`; if (g.lab) s += T(p.X(g.lab[0]), p.Y(g.lab[1]), g.lab[2], { c: g.c || '#2f6fdb', fs: 15, w: 800 }); });
  (f.pts || []).forEach(q => { s += `<circle cx="${p.X(q[0])}" cy="${p.Y(q[1])}" r="6" fill="${q[3] || '#e2483d'}"/>`; if (q[2]) s += T(p.X(q[0]) + (q[4] || 10), p.Y(q[1]) - 10, q[2], { a: 'start', fs: 15, w: 800, c: q[3] || '#e2483d' }); });
  return svgWrap(W, H, s);
}
function nlSVG(o) {
  const W = 400, H = 150, a = o.min ?? -5, b = o.max ?? 5, X = v => 24 + (v - a) * (W - 48) / (b - a), y = 96;
  let s = `<defs>${arrowDef('nla', '#1d2230')}${arrowDef('nlr', '#e2483d')}${arrowDef('nlb', '#2f6fdb')}</defs><line x1="10" y1="${y}" x2="${W - 8}" y2="${y}" stroke="#1d2230" stroke-width="2.5" marker-end="url(#nla)"/>`;
  const step = (b - a) > 16 ? 2 : 1;
  for (let v = a; v <= b; v++) { s += `<line x1="${X(v)}" y1="${y - 6}" x2="${X(v)}" y2="${y + 6}" stroke="#1d2230" stroke-width="${v ? 1.5 : 3}"/>`; if (v % step === 0) s += T(X(v), y + 26, N(v), { fs: 14, w: v ? 500 : 800, c: v ? '#646a7a' : '#1d2230' }); }
  (o.arrows || []).forEach((q, i) => { const c = q[2] || '#2f6fdb', yy = y - 16 - i * 26; s += `<path d="M${X(q[0])} ${yy} L${X(q[1])} ${yy}" stroke="${c}" stroke-width="4" marker-end="url(#${c === '#e2483d' ? 'nlr' : 'nlb'})"/>`; if (q[3]) s += T((X(q[0]) + X(q[1])) / 2, yy - 8, q[3], { fs: 14, c, w: 800 }); });
  (o.pts || []).forEach(q => { s += `<circle cx="${X(q[0])}" cy="${y}" r="7" fill="${q[2] || '#e2483d'}"/>`; if (q[1]) s += T(X(q[0]), y - 16, q[1], { fs: 15, w: 800, c: q[2] || '#e2483d' }); });
  (o.brace || []).forEach(q => { const c = q[3] || '#f08a1c'; s += `<path d="M${X(q[0])} ${y + 38} q0 8 8 8 L${X(q[1]) - 8} ${y + 46} q8 0 8 -8" fill="none" stroke="${c}" stroke-width="2.5"/>`; s += T((X(q[0]) + X(q[1])) / 2, y + 66 > H ? H - 2 : y + 52, '', {}); if (q[2]) s += T((X(q[0]) + X(q[1])) / 2, y - 20, q[2], { fs: 15, w: 800, c }); });
  return svgWrap(W, H, s);
}
function treeSVG(n, W = 400, H = 220, big = false) {
  const levels = []; let m = n; while (!isPrime(m) && m > 1) { const p = factorize(m)[0]; levels.push([m, p, m / p]); m = m / p; }
  const dy = Math.min(big ? 70 : 52, (H - 40) / (levels.length + 1)), fs = big ? 22 : 17, r = big ? 20 : 16;
  let s = '', x = big ? W * 0.35 : W * 0.38, y = 26;
  if (!levels.length) return svgWrap(W, H, `<circle cx="${W / 2}" cy="${H / 2}" r="${r + 6}" fill="#fdecea" stroke="#e2483d" stroke-width="3"/>` + T(W / 2, H / 2 + 6, n, { fs: fs + 4, w: 800, c: '#e2483d' }));
  s += T(x, y + 6, n, { fs: fs + 2, w: 800 });
  const step = big ? 46 : 34;
  levels.forEach(([v, p, q], i) => {
    const y1 = y + dy, lx = x - step, rx = x + step;
    s += `<line x1="${x}" y1="${y + 12}" x2="${lx}" y2="${y1 - r}" stroke="#9aa0ad" stroke-width="2"/><line x1="${x}" y1="${y + 12}" x2="${rx}" y2="${y1 - r + 6}" stroke="#9aa0ad" stroke-width="2"/>`;
    s += `<circle cx="${lx}" cy="${y1 - 5}" r="${r}" fill="#fdecea" stroke="#e2483d" stroke-width="2.5"/>` + T(lx, y1 + 1, p, { fs, w: 800, c: '#e2483d' });
    if (isPrime(q)) s += `<circle cx="${rx}" cy="${y1 - 5}" r="${r}" fill="#fdecea" stroke="#e2483d" stroke-width="2.5"/>` + T(rx, y1 + 1, q, { fs, w: 800, c: '#e2483d' });
    else s += T(rx, y1 + 1, q, { fs: fs + 1, w: 800 });
    x = rx; y = y1;
  });
  return svgWrap(W, H, s);
}
function sieveSVG(n) {
  const cols = 10, rows = Math.ceil(n / cols), W = 400, H = 220, cw = Math.min(38, (W - 20) / cols), ch = Math.min(38, (H - 10) / rows), ox = (W - cw * cols) / 2, oy = (H - ch * rows) / 2;
  let s = '';
  for (let i = 1; i <= n; i++) { const c = (i - 1) % cols, r = Math.floor((i - 1) / cols), pr = isPrime(i); s += `<rect x="${ox + c * cw + 2}" y="${oy + r * ch + 2}" width="${cw - 4}" height="${ch - 4}" rx="6" fill="${pr ? '#fdecea' : i === 1 ? '#eee' : '#fff'}" stroke="${pr ? '#e2483d' : '#d9d5ca'}" stroke-width="${pr ? 2.5 : 1}"/>` + T(ox + c * cw + cw / 2, oy + r * ch + ch / 2 + 5, i, { fs: 14, c: pr ? '#e2483d' : '#9aa0ad', w: pr ? 800 : 500 }); }
  return svgWrap(W, H, s);
}
function tblHTML(t) {
  return `<table style="border-collapse:collapse;font-size:17px;background:#fff;border-radius:8px;overflow:hidden">${t.map((r, i) => `<tr>${r.map(c => `<${i ? 'td' : 'th'} style="border:1.5px solid #c9c5ba;padding:6px 12px;text-align:center;${i ? '' : 'background:#f0ede4'}">${md(c)}</${i ? 'td' : 'th'}>`).join('')}</tr>`).join('')}</table>`;
}
