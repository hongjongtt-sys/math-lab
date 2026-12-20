/* 실험대 틀 (중2) */
'use strict';

/* 1. 분수 → 소수: 유한소수·순환소수 */
LABS.decimal = (root, o) => labFrame(root, sl('a', '분자', 1, 30, 1, o.a || 5, '#2f6fdb') + sl('b', '분모', 2, 40, 1, o.b || 12, '#e2483d'), v => {
  const g = gcd(v.a, v.b), a = v.a / g, b = v.b / g, f = factorMap(b), other = Object.keys(f).filter(p => p !== '2' && p !== '5');
  // 긴 나눗셈으로 순환마디 찾기
  const ip = Math.floor(a / b); let r = a % b; const seen = {}, digs = []; let start = -1;
  while (r && digs.length < 60) { if (seen[r] !== undefined) { start = seen[r]; break; } seen[r] = digs.length; r *= 10; digs.push(Math.floor(r / b)); r %= b; }
  const fin = start < 0, pre = fin ? digs.join('') : digs.slice(0, start).join(''), rep = fin ? '' : digs.slice(start).join('');
  const W = 540, H = 250; let s = '';
  s += T(30, 50, '약분하면', { a: 'start', fs: 15, c: '#646a7a' }) + T(140, 52, `${a} / ${b}`, { a: 'start', fs: 24, w: 800 });
  s += T(30, 100, '분모 소인수', { a: 'start', fs: 15, c: '#646a7a' });
  let x = 140; Object.keys(f).forEach(p => { const ok = p === '2' || p === '5'; s += `<rect x="${x}" y="78" width="${44 + (f[p] > 1 ? 14 : 0)}" height="34" rx="8" fill="${ok ? '#e7f6ea' : '#fdecea'}" stroke="${ok ? '#3aa655' : '#e2483d'}" stroke-width="2"/>` + T(x + 22 + (f[p] > 1 ? 7 : 0), 101, p + (f[p] > 1 ? sup(f[p]) : ''), { fs: 18, w: 800, c: ok ? '#2a7d3f' : '#e2483d' }); x += 56 + (f[p] > 1 ? 14 : 0); });
  if (b === 1) s += T(140, 101, '1 (정수)', { a: 'start', fs: 18, w: 700 });
  s += T(30, 160, '소수로', { a: 'start', fs: 15, c: '#646a7a' });
  const body = fin ? (digs.length ? ip + '.' + pre : String(ip)) : ip + '.' + pre;
  s += `<text x="140" y="165" font-size="26" font-weight="800" fill="#1d2230">${body}${fin ? '' : `<tspan fill="#e2483d" text-decoration="overline">${rep}</tspan><tspan fill="#9aa0ad" font-size="22"> …</tspan>`}</text>`;
  s += T(30, 220, fin ? '나누어떨어지는 유한소수' : `순환마디 ${rep} 가 끝없이 반복되는 순환소수`, { a: 'start', fs: 16, w: 700, c: fin ? '#2a7d3f' : '#e2483d' });
  return { svg: svgWrap(W, H, s), eq: fin ? '유한소수' : '순환소수', note: fin ? `약분한 분모의 소인수가 <b>2와 5뿐</b>이면 유한소수.` : `분모에 <span class="r">2, 5 말고 ${other.join(', ')}</span>가 있으면 무한소수(순환소수).<br>먼저 꼭 <b>약분</b>부터!` };
});

/* 2. 지수법칙 */
LABS.expo = (root, o) => labFrame(root, btns('op', [['mul', 'aᵐ × aⁿ'], ['pow', '(aᵐ)ⁿ'], ['div', 'aᵐ ÷ aⁿ']], o.op || 'mul') + sl('m', 'm', 1, 6, 1, 3, '#2f6fdb') + sl('n', 'n', 1, 5, 1, 2, '#e2483d'), (v, g) => {
  const W = 540, H = 260, m = v.m, n = v.n; let s = '';
  const box = (x, y, c, t = 'a', cross) => `<rect x="${x}" y="${y}" width="30" height="34" rx="6" fill="${c}22" stroke="${c}" stroke-width="2"/>` + T(x + 15, y + 24, t, { fs: 17, w: 800, c, it: 1 }) + (cross ? `<line x1="${x + 3}" y1="${y + 31}" x2="${x + 27}" y2="${y + 3}" stroke="#1d2230" stroke-width="2.5"/>` : '');
  let res, eq, note;
  if (g.op === 'mul') { for (let i = 0; i < m; i++) s += box(20 + i * 34, 40, '#2f6fdb'); for (let i = 0; i < n; i++) s += box(40 + (m + i) * 34, 40, '#e2483d'); s += T(30 + m * 34, 64, '×', { fs: 20 });
    s += T(20, 130, `a를 ${m}개, 또 ${n}개 → 모두 ${m + n}개 곱함`, { a: 'start', fs: 16, c: '#646a7a', w: 500 }); res = m + n; eq = `a^${m} × a^${n} = a^${m + n}`.replace(/\^1(?!\d)/g, ''); note = '곱하면 <b>지수끼리 더하기</b><br>a^m × a^n = a^(m+n)'; }
  if (g.op === 'pow') { for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) s += box(20 + i * 34 + j * (m * 34 + 14), 40, ['#2f6fdb', '#e2483d', '#3aa655', '#f08a1c', '#8b55c9'][j]);
    s += T(20, 130, `a^${m} 묶음이 ${n}개 → a가 ${m}×${n} = ${m * n}개`, { a: 'start', fs: 16, c: '#646a7a', w: 500 }); res = m * n; eq = `(a^${m})^${n} = a^${m * n}`.replace(/\^1(?!\d)/g, ''); note = '거듭제곱의 거듭제곱은 <b>지수끼리 곱하기</b><br>(a^m)^n = a^(mn)'; }
  if (g.op === 'div') { for (let i = 0; i < m; i++) s += box(20 + i * 34, 30, '#2f6fdb', 'a', i < Math.min(m, n)); s += `<line x1="15" y1="74" x2="${Math.max(30 + m * 34, 30 + n * 34)}" y2="74" stroke="#1d2230" stroke-width="2.5"/>`; for (let i = 0; i < n; i++) s += box(20 + i * 34, 82, '#e2483d', 'a', i < Math.min(m, n));
    const d = m - n; res = d; eq = d > 0 ? `a^${m} ÷ a^${n} = a^${d}`.replace(/\^1(?!\d)/g, '') : d === 0 ? `a^${m} ÷ a^${n} = 1` : `a^${m} ÷ a^${n} = {1|a^${-d}}`;
    s += T(20, 160, `위아래 같은 a를 ${Math.min(m, n)}쌍 지우면`, { a: 'start', fs: 16, c: '#646a7a', w: 500 }); note = 'm &gt; n → a^(m−n), m = n → 1, m &lt; n → {1|a^(n−m)}'; }
  return { svg: svgWrap(W, H, s), eq, note };
});

/* 3. 넓이 모형 — 단항식 × 다항식 */
LABS.area = (root, o) => labFrame(root, sl('k', '곱하는 단항식 kx 의 k', 1, 4, 1, 2, '#e2483d') + sl('a', 'x의 계수 a', 1, 4, 1, 3, '#2f6fdb') + sl('b', '상수 b', 1, 5, 1, 2, '#3aa655'), v => {
  const W = 540, H = 330, ux = 46, u1 = 22, h = 50 * v.k, ox = 80, oy = 40, w1 = ux * v.a, w2 = u1 * v.b; let s = '';
  s += `<rect x="${ox}" y="${oy}" width="${w1}" height="${h}" fill="#dbe7fb" stroke="#2f6fdb" stroke-width="2.5"/><rect x="${ox + w1}" y="${oy}" width="${w2}" height="${h}" fill="#e2f3e5" stroke="#3aa655" stroke-width="2.5"/>`;
  s += T(ox + w1 / 2, oy - 10, `${v.a === 1 ? '' : v.a}x`, { fs: 17, c: '#2f6fdb', w: 800, it: 1 }) + T(ox + w1 + w2 / 2, oy - 10, v.b, { fs: 17, c: '#3aa655', w: 800 }) + T(ox - 16, oy + h / 2 + 6, `${v.k === 1 ? '' : v.k}x`, { fs: 17, c: '#e2483d', w: 800, a: 'end', it: 1 });
  s += T(ox + w1 / 2, oy + h / 2 + 7, `${v.k * v.a === 1 ? '' : v.k * v.a}x²`, { fs: 20, w: 800 }) + T(ox + w1 + w2 / 2, oy + h / 2 + 7, `${v.k * v.b}x`, { fs: 18, w: 800 });
  const t = c => c === 1 ? '' : c;
  return { svg: svgWrap(W, H, s), eq: `${t(v.k)}x(${t(v.a)}x + ${v.b}) = ${t(v.k * v.a)}x^2 + ${v.k * v.b}x`, note: '직사각형 넓이 = 세로 × 가로.<br>쪼갠 두 조각 넓이를 더하면 <b>분배법칙</b>이야.' };
});

/* 4. 부등식 — 수직선 위의 해 */
LABS.ineq = (root, o) => labFrame(root, sl('a', 'x의 계수 a', -4, 4, 1, -2, '#e2483d') + sl('b', '상수 b', -6, 6, 1, 3, '#2f6fdb') + sl('c', '오른쪽 c', -8, 8, 1, -5, '#3aa655') + btns('s', [['<', '<'], ['<=', '≤'], ['>', '>'], ['>=', '≥']], '<'), (v, g) => {
  const a = v.a || 1, sg = { '<': '<', '<=': '≤', '>': '>', '>=': '≥' }[g.s], flip = { '<': '>', '<=': '≥', '>': '<', '>=': '≤' }, k = (v.c - v.b) / a, s2 = a < 0 ? flip[g.s] : g.s, s2c = { '<': '<', '<=': '≤', '>': '>', '>=': '≥' }[s2];
  const W = 560, H = 190, X = t => 30 + (t + 8) * (W - 60) / 16, y = 120; let s = `<line x1="14" y1="${y}" x2="${W - 10}" y2="${y}" stroke="#1d2230" stroke-width="2.5"/>`;
  for (let t = -8; t <= 8; t++) { s += `<line x1="${X(t)}" y1="${y - 6}" x2="${X(t)}" y2="${y + 6}" stroke="#1d2230" stroke-width="${t ? 1.4 : 3}"/>`; if (t % 2 === 0) s += T(X(t), y + 28, N(t), { fs: 14, c: '#646a7a', w: 500 }); }
  const kk = Math.max(-8.4, Math.min(8.4, k)), right = s2[0] === '>';
  s += `<path d="M${X(kk)} ${y - 30} L${right ? W - 14 : 14} ${y - 30}" stroke="#e2483d" stroke-width="6"/><path d="M${X(kk)} ${y - 30} L${X(kk)} ${y}" stroke="#e2483d" stroke-width="2" stroke-dasharray="3 3"/>`;
  s += `<circle cx="${X(kk)}" cy="${y - 30}" r="9" fill="${s2.includes('=') ? '#e2483d' : '#fff'}" stroke="#e2483d" stroke-width="3.5"/>` + T(X(kk), y - 46, 'x = ' + (Number.isInteger(k) ? N(k) : fracN(v.c - v.b, a).replace(/\{(\d+)\|(\d+)\}/, '$1/$2')), { fs: 15, w: 800, c: '#e2483d' });
  const lhs = `${a === 1 ? '' : a === -1 ? '−' : N(a)}x ${v.b < 0 ? '−' : '+'} ${Math.abs(v.b)}`;
  return { svg: svgWrap(W, H, s), eq: `${lhs} ${sg} ${N(v.c)}  →  x ${s2c} ${fracN(v.c - v.b, a)}`, note: `① 이항: ${a === 1 ? '' : a === -1 ? '−' : N(a)}x ${sg} ${N(v.c - v.b)}<br>② 양변을 ${N(a)}로 나누기${a < 0 ? '<br><span class="r">음수로 나누면 부등호 방향이 바뀌어!</span>' : ''}<br>● 은 포함(≤, ≥), ○ 은 포함 안 함(&lt;, &gt;)` };
});

/* 5. 일차함수 y = ax + b */
LABS.linear = (root, o) => labFrame(root, sl('a', '기울기 a', -3, 3, 0.5, o.a ?? 2, '#e2483d') + sl('b', 'y절편 b', -4, 4, 1, o.b ?? 1, '#2f6fdb') + btns('m', [['tri', '기울기 삼각형'], ['ghost', 'y = ax 와 비교'], ['int', '절편 보기']], o.show || 'tri'), (v, g) => {
  const p = Plane(520, 400, [-6, 6], [-6, 6]), a = v.a, b = v.b; let s = p.grid() + p.axes();
  if (g.m === 'ghost') s += `<path d="${p.path(x => a * x)}" stroke="#9aa0ad" stroke-width="3" stroke-dasharray="7 7" fill="none"/>` + (b ? `<path d="M${p.X(0)} ${p.Y(0)} L${p.X(0)} ${p.Y(b)}" stroke="#2f6fdb" stroke-width="4" marker-end="url(#la2)"/>` : '');
  s += `<defs>${arrowDef('la2', '#2f6fdb')}</defs><path d="${p.path(x => a * x + b)}" stroke="#1d2230" stroke-width="4" fill="none"/>`;
  if (g.m === 'tri' && a) { const x0 = Math.abs(a) > 1.5 ? -1 : 1; s += `<path d="M${p.X(x0)} ${p.Y(a * x0 + b)} L${p.X(x0 + 1)} ${p.Y(a * x0 + b)} L${p.X(x0 + 1)} ${p.Y(a * (x0 + 1) + b)}" fill="#f08a1c22" stroke="#f08a1c" stroke-width="3"/>` + T((p.X(x0) + p.X(x0 + 1)) / 2, p.Y(a * x0 + b) + (a > 0 ? 20 : -8), '+1', { fs: 15, c: '#f08a1c', w: 800 }) + T(p.X(x0 + 1) + 8, (p.Y(a * x0 + b) + p.Y(a * (x0 + 1) + b)) / 2 + 5, (a > 0 ? '+' : '') + N(a), { fs: 15, c: '#e2483d', w: 800, a: 'start' }); }
  if (g.m === 'int') { s += `<circle cx="${p.X(0)}" cy="${p.Y(b)}" r="7" fill="#2f6fdb"/>` + T(p.X(0) + 10, p.Y(b) - 10, `(0, ${N(b)})`, { a: 'start', fs: 15, w: 800, c: '#2f6fdb' }); if (a) { const xi = -b / a; if (Math.abs(xi) < 6) s += `<circle cx="${p.X(xi)}" cy="${p.Y(0)}" r="7" fill="#e2483d"/>` + T(p.X(xi), p.Y(0) + 24, `(${N(Math.round(xi * 100) / 100)}, 0)`, { fs: 15, w: 800, c: '#e2483d' }); } }
  const ex = `y = ${a === 0 ? '' : a === 1 ? 'x' : a === -1 ? '−x' : N(a) + 'x'}${b ? (a ? (b > 0 ? ' + ' : ' − ') + Math.abs(b) : N(b)) : (a ? '' : '0')}`;
  return { svg: svgWrap(520, 400, s), eq: ex, note: g.m === 'tri' ? `x가 1 늘 때 y는 <b>${N(a)}</b>만큼 ${a >= 0 ? '늘어' : '줄어'}.<br>기울기 = {y의 증가량|x의 증가량} = ${N(a)}${a === 0 ? '<br>a = 0 이면 일차함수가 아니야(상수함수).' : ''}` : g.m === 'ghost' ? `y = ax 의 그래프를 y축 방향으로 <b>${N(b)}</b>만큼 평행이동한 직선.` : `y절편 <b>${N(b)}</b>(x = 0 일 때 y)${a ? `<br>x절편 <b>${fracN(-b * 2, a * 2)}</b>(y = 0 일 때 x)` : ''}` };
});

/* 6. 연립방정식 — 두 직선의 교점 */
LABS.system = (root, o) => labFrame(root, sl('a', '① x의 계수', -3, 3, 1, 1, '#2f6fdb') + sl('b', '① y의 계수', -3, 3, 1, 1, '#2f6fdb') + sl('c', '① 오른쪽', -6, 6, 1, 4, '#2f6fdb') + sl('d', '② x의 계수', -3, 3, 1, 1, '#e2483d') + sl('e', '② y의 계수', -3, 3, 1, -1, '#e2483d') + sl('f', '② 오른쪽', -6, 6, 1, 2, '#e2483d'), v => {
  const p = Plane(520, 400, [-7, 7], [-7, 7]); let s = p.grid() + p.axes();
  const line = (A, B, C, col) => { if (B) return `<path d="${p.path(x => (C - A * x) / B)}" stroke="${col}" stroke-width="4" fill="none"/>`; if (A) return `<line x1="${p.X(C / A)}" y1="0" x2="${p.X(C / A)}" y2="400" stroke="${col}" stroke-width="4"/>`; return ''; };
  s += line(v.a, v.b, v.c, '#2f6fdb') + line(v.d, v.e, v.f, '#e2483d');
  const D = v.a * v.e - v.b * v.d; let note, eqs;
  const term = (A, B, C) => { const t = []; if (A) t.push((A === 1 ? '' : A === -1 ? '−' : N(A)) + 'x'); if (B) t.push((t.length ? (B > 0 ? ' + ' : ' − ') : (B < 0 ? '−' : '')) + (Math.abs(B) === 1 ? '' : Math.abs(B)) + 'y'); return (t.join('') || '0') + ' = ' + N(C); };
  if (D) { const x = (v.c * v.e - v.b * v.f) / D, y = (v.a * v.f - v.c * v.d) / D; s += `<circle cx="${p.X(x)}" cy="${p.Y(y)}" r="9" fill="#f08a1c"/>` + T(p.X(x) + 12, p.Y(y) - 12, `(${N(Math.round(x * 100) / 100)}, ${N(Math.round(y * 100) / 100)})`, { a: 'start', fs: 16, w: 800, c: '#c06a00' });
    note = `두 직선이 <b>한 점</b>에서 만나 → 해가 하나<br>x = ${fracN(v.c * v.e - v.b * v.f, D)}, y = ${fracN(v.a * v.f - v.c * v.d, D)}`; }
  else { const same = v.a * v.f === v.c * v.d && v.b * v.f === v.c * v.e && (v.a || v.b); note = same ? '<span class="r">두 직선이 겹쳐!</span> → 해가 무수히 많아' : '<span class="r">두 직선이 평행</span> → 해가 없어'; }
  return { svg: svgWrap(520, 400, s), eq: `${term(v.a, v.b, v.c)},  ${term(v.d, v.e, v.f)}`, note: `연립방정식의 해 = 두 그래프의 <b>교점</b>.<br>${note}` };
});

/* 7. 함수 — 상자 */
LABS.funcbox = (root, o) => labFrame(root, btns('f', [['2x+1', 'f(x) = 2x + 1'], ['x*x', 'f(x) = x²'], ['12/x', 'f(x) = 12/x'], ['abs', '절댓값']], '2x+1') + sl('x', '넣는 x', -4, 4, 1, 2, '#2f6fdb'), (v, g) => {
  const F = { '2x+1': x => 2 * x + 1, 'x*x': x => x * x, '12/x': x => x ? 12 / x : NaN, abs: x => Math.abs(x) }[g.f], y = F(v.x), W = 540, H = 260; let s = '';
  s += `<rect x="190" y="70" width="160" height="110" rx="16" fill="#1d2230"/>` + T(270, 132, { '2x+1': '× 2 + 1', 'x*x': '제곱', '12/x': '12 ÷', abs: '| |' }[g.f], { fs: 22, c: '#fff', w: 800 });
  s += `<defs>${arrowDef('fa', '#1d2230')}</defs><line x1="90" y1="125" x2="180" y2="125" stroke="#1d2230" stroke-width="3" marker-end="url(#fa)"/><line x1="360" y1="125" x2="450" y2="125" stroke="#1d2230" stroke-width="3" marker-end="url(#fa)"/>`;
  s += `<circle cx="55" cy="125" r="32" fill="#e6eefc" stroke="#2f6fdb" stroke-width="3"/>` + T(55, 133, N(v.x), { fs: 24, w: 800, c: '#2f6fdb' }) + `<circle cx="488" cy="125" r="32" fill="${isFinite(y) ? '#fff2e0' : '#eee'}" stroke="#f08a1c" stroke-width="3"/>` + T(488, 133, isFinite(y) ? N(Math.round(y * 100) / 100) : '없음', { fs: isFinite(y) ? 22 : 16, w: 800, c: '#c06a00' });
  return { svg: svgWrap(W, H, s), eq: isFinite(y) ? `f(${N(v.x)}) = ${N(Math.round(y * 100) / 100)}` : 'x = 0 은 넣을 수 없어', note: 'x를 하나 넣으면 y가 <b>딱 하나</b> 나와 → y는 x의 함수.<br>함숫값 f(a) = x에 a를 넣었을 때 나오는 y.' };
});

/* 8. 이등변삼각형 */
LABS.isos = (root, o) => labFrame(root, sl('t', '꼭지각', 20, 160, 2, 40, '#e2483d') + btns('m', [['base', '밑각'], ['bis', '꼭지각의 이등분선']], 'base'), (v, g) => {
  const W = 520, H = 340, L = 240, t = v.t * Math.PI / 180, A = [260, 40], B = [260 - L * Math.sin(t / 2), 40 + L * Math.cos(t / 2)], C = [260 + L * Math.sin(t / 2), 40 + L * Math.cos(t / 2)], bs = (180 - v.t) / 2; let s = '';
  s += `<path d="M${A} L${B} L${C} Z" fill="#fde7c8" stroke="#1d2230" stroke-width="3.5"/>`;
  [[A, B], [A, C]].forEach(([p, q]) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], d = [q[1] - p[1], p[0] - q[0]], l = Math.hypot(...d); s += `<line x1="${m[0] - d[0] / l * 8}" y1="${m[1] - d[1] / l * 8}" x2="${m[0] + d[0] / l * 8}" y2="${m[1] + d[1] / l * 8}" stroke="#1d2230" stroke-width="2.5"/>`; });
  s += T(A[0], A[1] - 10, 'A', { fs: 17, w: 800 }) + T(B[0] - 14, B[1] + 8, 'B', { fs: 17, w: 800 }) + T(C[0] + 14, C[1] + 8, 'C', { fs: 17, w: 800 });
  s += T(A[0], A[1] + 46, v.t + '°', { fs: 16, w: 800, c: '#e2483d' }) + T(B[0] + 42, B[1] - 12, bs + '°', { fs: 16, w: 800, c: '#2f6fdb' }) + T(C[0] - 42, C[1] - 12, bs + '°', { fs: 16, w: 800, c: '#2f6fdb' });
  if (g.m === 'bis') { const D = [260, B[1]]; s += `<line x1="${A[0]}" y1="${A[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#e2483d" stroke-width="3" stroke-dasharray="7 5"/><path d="M${D[0]} ${D[1] - 14} h14 v14" fill="none" stroke="#1d2230" stroke-width="2"/>` + T(D[0], D[1] + 22, 'D', { fs: 17, w: 800 }); }
  return { svg: svgWrap(W, H, s), eq: `∠B = ∠C = ${bs}°`, note: g.m === 'base' ? `AB = AC 이면 두 밑각이 같아.<br>(180° − ${v.t}°) ÷ 2 = <b>${bs}°</b>` : '꼭지각의 이등분선은 밑변을 <b>수직이등분</b>해.<br>BD = CD, AD ⊥ BC' };
});

/* 9. 외심·내심 */
LABS.center = (root, o) => labFrame(root, btns('m', [['out', '외심'], ['in', '내심']], o.show || 'out') + sl('x', '꼭짓점 A 좌우', 60, 460, 5, 190, '#1d2230') + sl('y', '꼭짓점 A 높이', 30, 230, 5, 60, '#1d2230'), (v, g) => {
  const A = [v.x, v.y], B = [70, 300], C = [450, 300], W = 520, H = 340; let s = '';
  const d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  if (g.m === 'out') {
    const ax = A[0], ay = A[1], bx = B[0], by = B[1], cx = C[0], cy = C[1], D = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
    const ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / D, uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / D, R = d([ux, uy], A);
    s += `<circle cx="${ux}" cy="${uy}" r="${R}" fill="none" stroke="#2f6fdb" stroke-width="2" stroke-dasharray="6 5"/>`;
    [[A, B], [B, C], [C, A]].forEach(([p, q]) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; s += `<line x1="${m[0]}" y1="${m[1]}" x2="${ux}" y2="${uy}" stroke="#2f6fdb" stroke-width="1.6" opacity=".6"/>`; });
    s += `<path d="M${A} L${B} L${C} Z" fill="#fde7c855" stroke="#1d2230" stroke-width="3.5"/>`;
    [A, B, C].forEach(p => s += `<line x1="${ux}" y1="${uy}" x2="${p[0]}" y2="${p[1]}" stroke="#e2483d" stroke-width="2.5"/>`);
    s += `<circle cx="${ux}" cy="${uy}" r="6" fill="#e2483d"/>` + T(ux + 10, uy - 8, 'O', { fs: 17, w: 800, c: '#e2483d', a: 'start' });
    const ang = (p, q, r) => { const a1 = Math.atan2(p[1] - q[1], p[0] - q[0]), a2 = Math.atan2(r[1] - q[1], r[0] - q[0]); let x = Math.abs(a1 - a2) * 180 / Math.PI; return x > 180 ? 360 - x : x; };
    const Aang = Math.round(ang(B, A, C)), where = Aang > 90.5 ? '삼각형 밖' : Aang > 89.5 ? '빗변의 중점' : '삼각형 안';
    const big = R > 330, x0 = big ? 0 : Math.min(0, ux - R - 8), y0 = big ? 0 : Math.min(0, uy - R - 8), x1 = big ? W : Math.max(W, ux + R + 8), y1 = big ? H : Math.max(H, uy + R + 8);
    return { svg: `<svg viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`, eq: `OA = OB = OC = ${Math.round(R / 30 * 10) / 10}`, note: `세 변의 <b>수직이등분선</b>이 만나는 점 = 외심.<br>세 꼭짓점까지 거리가 같아 → 외접원의 중심.<br>∠A = ${Aang}° → 외심은 <b>${where}</b>` };
  }
  const a = d(B, C), b = d(C, A), c = d(A, B), p = a + b + c, I = [(a * A[0] + b * B[0] + c * C[0]) / p, (a * A[1] + b * B[1] + c * C[1]) / p];
  const area = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2, r = 2 * area / p;
  s += `<path d="M${A} L${B} L${C} Z" fill="#e2f3e555" stroke="#1d2230" stroke-width="3.5"/><circle cx="${I[0]}" cy="${I[1]}" r="${r}" fill="none" stroke="#3aa655" stroke-width="2.5" stroke-dasharray="6 5"/>`;
  [A, B, C].forEach(q => s += `<line x1="${q[0]}" y1="${q[1]}" x2="${I[0]}" y2="${I[1]}" stroke="#2f6fdb" stroke-width="2"/>`);
  s += `<line x1="${I[0]}" y1="${I[1]}" x2="${I[0]}" y2="300" stroke="#e2483d" stroke-width="2.5"/><circle cx="${I[0]}" cy="${I[1]}" r="6" fill="#e2483d"/>` + T(I[0] + 10, I[1] - 8, 'I', { fs: 17, w: 800, c: '#e2483d', a: 'start' });
  return { svg: svgWrap(W, H, s), eq: `내접원 반지름 r = ${Math.round(r / 30 * 10) / 10}`, note: '세 내각의 <b>이등분선</b>이 만나는 점 = 내심.<br>세 변까지 거리가 같아 → 내접원의 중심.<br>내심은 언제나 삼각형 <b>안</b>.' };
});

/* 10. 사각형 가족 */
LABS.quad = (root, o) => labFrame(root, sl('w', '가로 변', 2, 8, 1, 6, '#2f6fdb') + sl('h', '옆 변', 2, 8, 1, 4, '#e2483d') + sl('t', '끼인각', 30, 90, 5, 65, '#1d2230') + btns('d', [['off', '대각선 숨기기'], ['on', '대각선 보기']], 'on'), (v, g) => {
  const sc = 34, t = v.t * Math.PI / 180, A = [80, 280], B = [80 + v.w * sc, 280], D = [80 + v.h * sc * Math.cos(t), 280 - v.h * sc * Math.sin(t)], C = [B[0] + D[0] - A[0], D[1]], W = 540, H = 320; let s = '';
  s += `<path d="M${A} L${B} L${C} L${D} Z" fill="#dbe7fb" stroke="#1d2230" stroke-width="3.5"/>`;
  if (g.d === 'on') { const M = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2]; s += `<line x1="${A[0]}" y1="${A[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#e2483d" stroke-width="2.5"/><line x1="${B[0]}" y1="${B[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#f08a1c" stroke-width="2.5"/><circle cx="${M[0]}" cy="${M[1]}" r="5" fill="#1d2230"/>`; }
  const sq = v.t === 90, rh = v.w === v.h, name = sq && rh ? '정사각형' : sq ? '직사각형' : rh ? '마름모' : '평행사변형';
  const prop = { 평행사변형: '두 쌍의 대변이 평행. 대변·대각의 크기가 같고, 대각선이 서로를 이등분.', 직사각형: '네 각이 모두 직각. 대각선의 길이가 같아.', 마름모: '네 변의 길이가 같아. 대각선이 서로를 수직이등분.', 정사각형: '네 변이 같고 네 각이 직각. 대각선이 길이가 같고 수직이등분.' }[name];
  return { svg: svgWrap(W, H, s), eq: name, note: `${prop}<br><span style="color:#646a7a">각을 90°로 → 직사각형, 두 변을 같게 → 마름모, 둘 다 → 정사각형</span>` };
});

/* 11. 닮음 — 닮음비와 넓이비 / 평행선과 선분의 비 */
LABS.similar = (root, o) => {
  if (o.mode === 'parallel') return labFrame(root, sl('k', 'D의 위치 (AD : AB)', 1, 9, 1, 4, '#e2483d'), v => {
    const A = [270, 40], B = [80, 300], C = [480, 300], r = v.k / 10, D = [A[0] + (B[0] - A[0]) * r, A[1] + (B[1] - A[1]) * r], E = [A[0] + (C[0] - A[0]) * r, A[1] + (C[1] - A[1]) * r]; let s = '';
    s += `<path d="M${A} L${B} L${C} Z" fill="#f6f4ee" stroke="#1d2230" stroke-width="3"/><path d="M${A} L${D} L${E} Z" fill="#fde7c8" stroke="none"/><line x1="${D[0]}" y1="${D[1]}" x2="${E[0]}" y2="${E[1]}" stroke="#e2483d" stroke-width="4"/>`;
    s += T(A[0], A[1] - 10, 'A', { fs: 17, w: 800 }) + T(B[0] - 14, B[1] + 6, 'B', { fs: 17, w: 800 }) + T(C[0] + 14, C[1] + 6, 'C', { fs: 17, w: 800 }) + T(D[0] - 16, D[1] + 4, 'D', { fs: 17, w: 800, c: '#e2483d' }) + T(E[0] + 16, E[1] + 4, 'E', { fs: 17, w: 800, c: '#e2483d' });
    return { svg: svgWrap(540, 330, s), eq: `AD : DB = AE : EC = ${v.k} : ${10 - v.k}`, note: `DE ∥ BC 이면 △ADE ∽ △ABC.<br>AD : AB = DE : BC = <b>${v.k} : 10</b>${v.k === 5 ? '<br><span class="r">중점을 이으면 DE = {1|2}BC (삼각형 중점연결정리)</span>' : ''}` };
  });
  return labFrame(root, sl('k', '닮음비 1 : k 의 k', 1, 3, 0.5, 2, '#e2483d'), v => {
    const k = v.k, s0 = 50; let s = '';
    const tri = (ox, sc, col) => `<path d="M${ox} 300 L${ox + 3 * sc} 300 L${ox + 1 * sc} ${300 - 2 * sc} Z" fill="${col}33" stroke="${col}" stroke-width="3"/>`;
    s += tri(30, s0, '#2f6fdb') + tri(220, s0 * k, '#e2483d');
    s += T(30 + 1.5 * s0, 320, '3', { fs: 15, c: '#2f6fdb', w: 800 }) + T(220 + 1.5 * s0 * k, 320, N(3 * k), { fs: 15, c: '#e2483d', w: 800 });
    const kk = Number.isInteger(k) ? k : fracN(k * 2, 2);
    return { svg: svgWrap(540, 330, s), eq: `닮음비 1 : ${N(k)}`, note: `길이는 <b>${N(k)}배</b><br>넓이는 <b>${N(k * k)}배</b> (= ${N(k)}²)<br>부피(입체)는 <b>${N(k ** 3)}배</b> (= ${N(k)}³)` };
  });
};

/* 12. 피타고라스 */
LABS.pythag = (root, o) => {
  if (o.mode === 'judge') return labFrame(root, sl('a', 'a', 1, 12, 1, 5, '#2f6fdb') + sl('b', 'b', 1, 12, 1, 12, '#3aa655') + sl('c', '가장 긴 변 c', 1, 15, 1, 13, '#e2483d'), v => {
    const [a, b, c] = [v.a, v.b, v.c].sort((x, y) => x - y), ok = c < a + b; let s = '', kind = '';
    if (ok) { const sc = 260 / c, cosC = (a * a + b * b - c * c) / (2 * a * b), C0 = [140, 290], A0 = [140 + b * sc, 290], ang = Math.acos(Math.max(-1, Math.min(1, cosC))), B0 = [140 + a * sc * Math.cos(ang), 290 - a * sc * Math.sin(ang)];
      s += `<path d="M${C0} L${A0} L${B0} Z" fill="#fde7c8" stroke="#1d2230" stroke-width="3.5"/>` + T(C0[0] - 4, C0[1] + 22, Math.round(ang * 180 / Math.PI) + '°', { fs: 16, w: 800, c: '#e2483d' });
      kind = c * c === a * a + b * b ? '직각삼각형' : c * c < a * a + b * b ? '예각삼각형' : '둔각삼각형'; }
    return { svg: svgWrap(540, 330, s || T(270, 160, '삼각형이 안 만들어져', { fs: 18, c: '#e2483d' })), eq: ok ? kind : '삼각형 아님', note: ok ? `c² = ${c * c},  a² + b² = ${a * a + b * b}<br>${c * c === a * a + b * b ? '<b>같으면 직각삼각형</b>' : c * c < a * a + b * b ? 'c² &lt; a² + b² → <b>예각삼각형</b>' : 'c² &gt; a² + b² → <b>둔각삼각형</b>'}` : '가장 긴 변 &lt; 나머지 두 변의 합이어야 해.' };
  });
  return labFrame(root, sl('a', '밑변 a', 1, 8, 1, 3, '#2f6fdb') + sl('b', '높이 b', 1, 8, 1, 4, '#3aa655'), v => {
    const a = v.a, b = v.b, c2 = a * a + b * b, c = Math.sqrt(c2), sc = 20, O = [210, 230], A = [O[0] + a * sc, O[1]], B = [O[0], O[1] - b * sc]; let s = '';
    s += `<path d="M${O} L${A} L${A[0]} ${A[1] + a * sc} L${O[0]} ${O[1] + a * sc} Z" fill="#dbe7fb" stroke="#2f6fdb" stroke-width="2"/>` + T(O[0] + a * sc / 2, O[1] + a * sc / 2 + 6, a * a, { fs: 16, w: 800, c: '#2f6fdb' });
    s += `<path d="M${O} L${B} L${B[0] - b * sc} ${B[1]} L${O[0] - b * sc} ${O[1]} Z" fill="#e2f3e5" stroke="#3aa655" stroke-width="2"/>` + T(O[0] - b * sc / 2, O[1] - b * sc / 2 + 6, b * b, { fs: 16, w: 800, c: '#2a7d3f' });
    const dx = A[0] - B[0], dy = A[1] - B[1], P3 = [A[0] - dy, A[1] + dx], P4 = [B[0] - dy, B[1] + dx];
    s += `<path d="M${B} L${A} L${A[0] + dy} ${A[1] - dx} L${B[0] + dy} ${B[1] - dx} Z" fill="#fdecea" stroke="#e2483d" stroke-width="2"/>` + T((B[0] + A[0] + dy) / 2, (B[1] + A[1] - dx) / 2 + 6, c2, { fs: 17, w: 800, c: '#e2483d' });
    s += `<path d="M${O} L${A} L${B} Z" fill="#fff" stroke="#1d2230" stroke-width="3.5"/><path d="M${O[0]} ${O[1] - 12} h12 v12" fill="none" stroke="#1d2230" stroke-width="2"/>`;
    const cs = Number.isInteger(c) ? String(c) : `√${c2}`;
    return { svg: svgWrap(540, 400, s, 'style="max-height:400px"'), eq: `${a}² + ${b}² = ${c2} = ${cs}²`, note: `두 작은 정사각형 넓이의 합 = 큰 정사각형 넓이<br>빗변 c = <b>${cs}</b>${Number.isInteger(c) ? '<br>세 변이 모두 자연수 → 피타고라스 수!' : ''}` };
  });
};

/* 13. 확률 — 실험과 표 */
LABS.prob = (root, o) => {
  if (o.mode === 'grid') return labFrame(root, btns('c', [['sum', '두 눈의 합'], ['diff', '두 눈의 차'], ['both', '둘 다 짝수']], o.show || 'sum') + sl('k', '합/차', 0, 12, 1, 7, '#e2483d'), (v, g) => {
    let s = '', n = 0; const cw = 52, ox = 120, oy = 50;
    for (let i = 1; i <= 6; i++) { s += T(ox + (i - 0.5) * cw, oy - 12, i, { fs: 16, w: 800, c: '#2f6fdb' }) + T(ox - 18, oy + (i - 0.5) * cw + 6, i, { fs: 16, w: 800, c: '#e2483d' }); for (let j = 1; j <= 6; j++) { const hit = g.c === 'sum' ? i + j === v.k : g.c === 'diff' ? Math.abs(i - j) === v.k : i % 2 === 0 && j % 2 === 0; if (hit) n++; s += `<rect x="${ox + (i - 1) * cw + 2}" y="${oy + (j - 1) * cw + 2}" width="${cw - 4}" height="${cw - 4}" rx="6" fill="${hit ? '#f08a1c' : '#fff'}" stroke="#d9d5ca"/>` + T(ox + (i - 0.5) * cw, oy + (j - 0.5) * cw + 5, `${i},${j}`, { fs: 12, c: hit ? '#fff' : '#9aa0ad', w: 600 }); } }
    s += T(ox + 3 * cw, 20, '파란 주사위 →', { fs: 13, c: '#2f6fdb' }) + T(40, oy + 3 * cw, '빨간 ↓', { fs: 13, c: '#e2483d' });
    const what = g.c === 'sum' ? `합이 ${v.k}` : g.c === 'diff' ? `차가 ${v.k}` : '둘 다 짝수';
    return { svg: svgWrap(540, 380, s), eq: `P = ${fracN(n, 36)}`, note: `모든 경우 6 × 6 = <b>36</b>가지<br>${what}인 경우 <b>${n}</b>가지<br>확률 = {${n}|36}${gcd(n, 36) > 1 && n ? ' = ' + fracN(n, 36) : ''}` };
  });
  let rolls = [];
  const up = (v, g) => {
    const W = 540, H = 300, n = rolls.length, hit = rolls.filter(x => x === 1).length; let s = `<line x1="50" y1="250" x2="520" y2="250" stroke="#1d2230" stroke-width="2"/><line x1="50" y1="250" x2="50" y2="30" stroke="#1d2230" stroke-width="2"/>`;
    const p = g.e === 'coin' ? 0.5 : 1 / 6, Y = r => 250 - r * 200;
    for (let t = 0; t <= 1; t += .25) s += T(44, Y(t) + 5, t, { a: 'end', fs: 12, c: '#646a7a', w: 500 }) + `<line x1="50" y1="${Y(t)}" x2="520" y2="${Y(t)}" stroke="#eee"/>`;
    s += `<line x1="50" y1="${Y(p)}" x2="520" y2="${Y(p)}" stroke="#e2483d" stroke-width="2" stroke-dasharray="6 5"/>` + T(518, Y(p) - 6, g.e === 'coin' ? '1/2' : '1/6', { a: 'end', fs: 14, c: '#e2483d', w: 800 });
    if (n) { let c = 0, d = ''; rolls.forEach((x, i) => { c += x; const X = 50 + (i + 1) / n * 470; d += (i ? 'L' : 'M') + X.toFixed(1) + ' ' + Y(c / (i + 1)).toFixed(1); }); s += `<path d="${d}" fill="none" stroke="#2f6fdb" stroke-width="2.5"/>`; }
    s += T(285, 285, `던진 횟수 ${n}`, { fs: 14, c: '#646a7a', w: 600 });
    return { svg: svgWrap(W, H, s), eq: n ? `상대도수 ${(hit / n).toFixed(3)}` : '던져 봐!', note: `${g.e === 'coin' ? '앞면' : '1의 눈'}이 나온 횟수 ${hit} / ${n}<br>많이 던질수록 <b>${g.e === 'coin' ? '{1|2}' : '{1|6}'}</b>에 가까워져.<br>이 값이 바로 확률이야.` };
  };
  up.act = (a, v, g) => { const p = g.e === 'coin' ? 0.5 : 1 / 6; if (a === 'reset') rolls = []; else { const k = +a; for (let i = 0; i < k && rolls.length < 5000; i++) rolls.push(Math.random() < p ? 1 : 0); } };
  const root2 = labFrame(root, btns('e', [['coin', '동전 앞면'], ['die', '주사위 1의 눈']], 'coin') + `<div class="btns"><button data-act="1">1번</button><button data-act="10">10번</button><button data-act="100">100번</button><button data-act="1000">1000번</button><button data-act="reset">지우기</button></div>`, up);
  $$('[data-g="e"] button', root).forEach(b => b.addEventListener('click', () => { rolls = []; root2(); }));
  return root2;
};
