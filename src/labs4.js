/* 실험대 틀 (공통수학1) */
'use strict';
/* 다항식 글: 계수 배열(높은 차수부터) */
const pStr = (cs, v = 'x') => { const n = cs.length - 1; let s = ''; cs.forEach((c, i) => { const d = n - i; if (!c) return; const a = Math.abs(c), body = d === 0 ? String(a) : (a === 1 ? '' : a) + v + (d > 1 ? '^' + d : ''); s += (s ? (c < 0 ? ' − ' : ' + ') : (c < 0 ? '−' : '')) + body; }); return s || '0'; };
/* 조립제법: f ÷ (x − a) */
const synth = (cs, a) => { const q = [cs[0]]; for (let i = 1; i < cs.length; i++) q.push(cs[i] + q[i - 1] * a); return { q: q.slice(0, -1), r: q[q.length - 1], row: q }; };
const nCr = (n, r) => { let x = 1; for (let i = 0; i < r; i++) x = x * (n - i) / (i + 1); return Math.round(x); };
const nPr = (n, r) => { let x = 1; for (let i = 0; i < r; i++) x *= n - i; return x; };

/* 1. 조립제법·나머지정리 */
LABS.divide = (root, o) => labFrame(root, sl('p', 'x³ 계수', 1, 3, 1, 1, '#1d2230') + sl('q', 'x² 계수', -6, 6, 1, o.q ?? -2, '#2f6fdb') + sl('r', 'x 계수', -9, 9, 1, o.r ?? -5, '#3aa655') + sl('s', '상수항', -9, 9, 1, o.s ?? 6, '#f08a1c') + sl('a', '나누는 식 x − a 의 a', -4, 4, 1, o.a ?? 1, '#e2483d') + btns('m', [['syn', '조립제법'], ['graph', '그래프로']], o.show || 'syn'), (v, g) => {
  const cs = [v.p, v.q, v.r, v.s], a = v.a, S = synth(cs, a), f = x => ((v.p * x + v.q) * x + v.r) * x + v.s;
  const dv = a === 0 ? 'x' : `x ${a > 0 ? '−' : '+'} ${Math.abs(a)}`;
  if (g.m === 'graph') {
    const p = Plane(520, 400, [-5, 5], [-20, 20]); let s = p.grid(1) + p.axes(false);
    for (let y = -20; y <= 20; y += 5) if (y) s += T(p.X(0) - 6, p.Y(y) + 4, y, { a: 'end', fs: 12, c: '#8a8f9c', w: 500 }); for (let x = -5; x <= 5; x++) if (x) s += T(p.X(x), p.Y(0) + 16, N(x), { fs: 12, c: '#8a8f9c', w: 500 });
    s += `<path d="${p.path(f)}" stroke="#2f6fdb" stroke-width="4" fill="none"/><line x1="${p.X(a)}" y1="0" x2="${p.X(a)}" y2="400" stroke="#e2483d" stroke-width="2" stroke-dasharray="6 5"/>`;
    const fa = f(a), yy = Math.max(-20, Math.min(20, fa)); s += `<circle cx="${p.X(a)}" cy="${p.Y(yy)}" r="8" fill="#e2483d"/>` + T(p.X(a) + 12, p.Y(yy) - 10, `(${N(a)}, ${N(fa)})`, { a: 'start', fs: 15, w: 800, c: '#e2483d' });
    return { svg: svgWrap(520, 400, s), eq: `f(${N(a)}) = ${N(fa)}`, note: `f(x) 를 ${dv} 로 나눈 나머지 = <b>f(${N(a)}) = ${N(fa)}</b> (나머지정리)${fa === 0 ? `<br><span class="r">f(${N(a)}) = 0 → ${dv} 는 f(x) 의 인수! (인수정리)</span>` : ''}` };
  }
  const W = 540, cw = 80, x0 = 130, y0 = 60; let s = '';
  s += T(60, y0 + 6, N(a), { fs: 24, w: 800, c: '#e2483d' }) + `<line x1="95" y1="${y0 - 26}" x2="95" y2="${y0 + 56}" stroke="#1d2230" stroke-width="2.5"/><line x1="95" y1="${y0 + 56}" x2="${x0 + cw * 4}" y2="${y0 + 56}" stroke="#1d2230" stroke-width="2.5"/>`;
  cs.forEach((c, i) => s += T(x0 + i * cw, y0 + 6, N(c), { fs: 22, w: 800 }));
  S.row.forEach((q, i) => { if (i) s += T(x0 + i * cw, y0 + 44, N(S.row[i - 1] * a), { fs: 18, c: '#646a7a', w: 600 }); s += T(x0 + i * cw, y0 + 92, N(q), { fs: 24, w: 800, c: i === 3 ? '#e2483d' : '#2f6fdb' }); });
  s += `<rect x="${x0 + 3 * cw - 30}" y="${y0 + 64}" width="60" height="40" rx="8" fill="none" stroke="#e2483d" stroke-width="2.5"/>` + T(x0 + 1 * cw, y0 + 140, '← 몫의 계수', { fs: 14, c: '#2f6fdb', w: 700 }) + T(x0 + 3 * cw, y0 + 140, '나머지', { fs: 14, c: '#e2483d', w: 700 });
  return { svg: svgWrap(W, 220, s), eq: `${pStr(cs)} = (${dv})(${pStr(S.q)})${S.r ? ` ${S.r < 0 ? '−' : '+'} ${Math.abs(S.r)}` : ''}`, note: `맨 앞 계수는 그대로 내리고, <b>a를 곱해 다음 칸에 더하기</b>를 반복.<br>몫 <b>${pStr(S.q)}</b>, 나머지 <b>${N(S.r)}</b>${S.r === 0 ? '<br><span class="r">나머지 0 → 나누어떨어져!</span>' : ''}` };
});

/* 2. i 의 거듭제곱 */
LABS.ipow = (root, o) => labFrame(root, sl('n', 'n', 0, 20, 1, 6, '#e2483d'), v => {
  const vals = ['1', 'i', '−1', '−i'], k = v.n % 4, O = [270, 160], R = 110; let s = '';
  vals.forEach((t, j) => { const ang = Math.PI / 2 * j, x = O[0] + R * Math.cos(-ang + 0) * 1, y = O[1] - R * Math.sin(ang); s += `<circle cx="${O[0] + R * Math.cos(ang)}" cy="${O[1] - R * Math.sin(ang)}" r="30" fill="${j === k ? '#e2483d' : '#fff'}" stroke="#e2483d" stroke-width="3"/>` + T(O[0] + R * Math.cos(ang), O[1] - R * Math.sin(ang) + 8, t, { fs: 22, w: 800, c: j === k ? '#fff' : '#1d2230' }); });
  s += `<circle cx="${O[0]}" cy="${O[1]}" r="${R}" fill="none" stroke="#d9d5ca" stroke-width="2" stroke-dasharray="6 5"/>` + T(O[0], O[1] + 8, '× i', { fs: 20, w: 800, c: '#646a7a' });
  return { svg: svgWrap(540, 320, s), eq: `i^${v.n} = ${vals[k]}`, note: `i를 곱할 때마다 1 → i → −1 → −i 로 한 바퀴.<br>${v.n} ÷ 4 의 나머지 = <b>${k}</b> → i^${v.n} = <b>${vals[k]}</b>` };
});

/* 3. 근과 계수의 관계 / 판별식(허근) */
LABS.vieta = (root, o) => {
  if (o.mode === 'disc') return labFrame(root, sl('b', 'b', -6, 6, 1, 2, '#2f6fdb') + sl('c', 'c', -4, 8, 1, 5, '#e2483d'), v => {
    const b = v.b, c = v.c, D = b * b - 4 * c, p = Plane(520, 380, [-7, 7], [-5, 10]); let s = p.grid() + p.axes();
    s += `<path d="${p.path(x => x * x + b * x + c)}" stroke="#2f6fdb" stroke-width="4" fill="none"/>`;
    let roots;
    if (D > 0) { const r1 = (-b - Math.sqrt(D)) / 2, r2v = (-b + Math.sqrt(D)) / 2; [r1, r2v].forEach(r => s += `<circle cx="${p.X(r)}" cy="${p.Y(0)}" r="7" fill="#e2483d"/>`); roots = '서로 다른 두 실근'; }
    else if (D === 0) { s += `<circle cx="${p.X(-b / 2)}" cy="${p.Y(0)}" r="7" fill="#e2483d"/>`; roots = '중근(실근)'; }
    else roots = '서로 다른 두 허근';
    const im = D < 0 ? (() => { const [k, r] = sqSimp(-D); const g = gcd(gcd(Math.abs(b), k), 2); const P0 = -b / g, Q = k / g, Dn = 2 / g, rt = `${Q === 1 ? '' : Q}${r === 1 ? '' : '√' + r}i`; return Dn === 1 ? `x = ${P0 ? N(P0) + ' ± ' : '±'}${rt}` : `x = {${P0 ? N(P0) + ' ± ' : '±'}${rt}|${Dn}}`; })() : '';
    return { svg: svgWrap(520, 380, s), eq: `D = b^2 − 4ac = ${D}`, note: `D ${D > 0 ? '&gt;' : D === 0 ? '=' : '&lt;'} 0 → <b>${roots}</b>${D < 0 ? `<br>그래프가 x축과 안 만나지만 복소수 범위에선 근이 있어:<br>${im}` : ''}` };
  });
  return labFrame(root, sl('a', '근 α', -5, 5, 1, o.a ?? 2, '#2f6fdb') + sl('b', '근 β', -5, 5, 1, o.b ?? 3, '#e2483d'), v => {
    const al = v.a, be = v.b, S = al + be, P = al * be, p = Plane(520, 380, [-7, 7], [-8, 10]); let s = p.grid() + p.axes();
    s += `<path d="${p.path(x => x * x - S * x + P)}" stroke="#1d2230" stroke-width="4" fill="none"/><circle cx="${p.X(al)}" cy="${p.Y(0)}" r="8" fill="#2f6fdb"/><circle cx="${p.X(be)}" cy="${p.Y(0)}" r="8" fill="#e2483d"/>` + T(p.X(al), p.Y(0) + 26, 'α', { fs: 16, w: 800, c: '#2f6fdb' }) + T(p.X(be), p.Y(0) + (al === be ? 44 : 26), 'β', { fs: 16, w: 800, c: '#e2483d' });
    return { svg: svgWrap(520, 380, s), eq: `${pStr([1, -S, P])} = 0`, note: `두 근의 합 α + β = <b>${N(S)}</b> = −{b|a}<br>두 근의 곱 αβ = <b>${N(P)}</b> = {c|a}<br>두 근을 알면 이차방정식을 바로 만들 수 있어: x² − (합)x + (곱) = 0` };
  });
};

/* 4. 포물선과 직선 / 최대·최소 / 이차부등식 */
LABS.qline = (root, o) => {
  const mode = o.mode || 'line', f = (a, b, c) => x => a * x * x + b * x + c;
  if (mode === 'max') return labFrame(root, sl('p', '꼭짓점 x좌표 p', -3, 3, 1, 1, '#e2483d') + sl('lo', '구간 시작', -4, 3, 1, -2, '#2f6fdb') + sl('hi', '구간 끝', -3, 4, 1, 3, '#2f6fdb'), v => {
    const lo = Math.min(v.lo, v.hi - 1), hi = Math.max(v.hi, lo + 1), F = x => (x - v.p) ** 2 - 3, pl = Plane(520, 380, [-5, 5], [-4, 14]); let s = pl.grid() + pl.axes();
    s += `<rect x="${pl.X(lo)}" y="0" width="${pl.X(hi) - pl.X(lo)}" height="380" fill="#2f6fdb12"/><path d="${pl.path(F)}" stroke="#9aa0ad" stroke-width="2.5" fill="none" stroke-dasharray="6 5"/><path d="${pl.path(F, lo, hi)}" stroke="#2f6fdb" stroke-width="5" fill="none"/>`;
    const cand = [[lo, F(lo)], [hi, F(hi)]]; if (v.p >= lo && v.p <= hi) cand.push([v.p, F(v.p)]); const mx = cand.reduce((a, b) => b[1] > a[1] ? b : a), mn = cand.reduce((a, b) => b[1] < a[1] ? b : a);
    s += `<circle cx="${pl.X(mx[0])}" cy="${pl.Y(mx[1])}" r="8" fill="#e2483d"/><circle cx="${pl.X(mn[0])}" cy="${pl.Y(mn[1])}" r="8" fill="#3aa655"/>` + T(pl.X(mx[0]), pl.Y(mx[1]) - 14, '최대 ' + N(mx[1]), { fs: 14, w: 800, c: '#e2483d' }) + T(pl.X(mn[0]), pl.Y(mn[1]) + 24, '최소 ' + N(mn[1]), { fs: 14, w: 800, c: '#2a7d3f' });
    return { svg: svgWrap(520, 380, s), eq: `${N(lo)} ≤ x ≤ ${N(hi)}`, note: `y = (x − ${N(v.p)})² − 3<br>꼭짓점이 구간 ${v.p >= lo && v.p <= hi ? '<b>안</b>에 있으면 꼭짓점에서 최소' : '<b>밖</b>에 있으면 양 끝에서 최대·최소'}.<br>최댓값 ${N(mx[1])}, 최솟값 ${N(mn[1])}` };
  });
  if (mode === 'ineq') return labFrame(root, sl('a', '근 α', -5, 4, 1, -1, '#2f6fdb') + sl('b', '근 β', -4, 5, 1, 3, '#2f6fdb') + btns('s', [['>', '> 0'], ['<', '< 0']], '<'), (v, g) => {
    const al = Math.min(v.a, v.b), be = Math.max(v.a, v.b), F = x => (x - al) * (x - be), pl = Plane(520, 380, [-6, 6], [-8, 10]); let s = pl.grid() + pl.axes();
    s += `<path d="${pl.path(F)}" stroke="#1d2230" stroke-width="3" fill="none"/>`;
    const seg = (x1, x2) => `<line x1="${pl.X(x1)}" y1="${pl.Y(0)}" x2="${pl.X(x2)}" y2="${pl.Y(0)}" stroke="#e2483d" stroke-width="8" stroke-linecap="round" opacity=".8"/>`;
    let ans;
    if (al === be) { ans = g.s === '>' ? `x ≠ ${N(al)} 인 모든 실수` : '해가 없어'; if (g.s === '>') s += seg(-6, al - 0.1) + seg(al + 0.1, 6); }
    else if (g.s === '<') { s += seg(al, be); ans = `${N(al)} < x < ${N(be)}`; } else { s += seg(-6, al) + seg(be, 6); ans = `x < ${N(al)} 또는 x > ${N(be)}`; }
    [al, be].forEach(r => s += `<circle cx="${pl.X(r)}" cy="${pl.Y(0)}" r="7" fill="#fff" stroke="#e2483d" stroke-width="3"/>`);
    return { svg: svgWrap(520, 380, s), eq: `(x − ${N(al)})(x − ${N(be)}) ${g.s} 0`.replace(/− −/g, '+ '), note: `그래프가 x축 ${g.s === '<' ? '<b>아래</b>' : '<b>위</b>'}에 있는 x의 범위가 해.<br>해: <b>${ans}</b>` };
  });
  return labFrame(root, sl('m', '직선 기울기 m', -4, 4, 1, 1, '#e2483d') + sl('n', '직선 y절편 n', -6, 6, 1, -1, '#e2483d'), v => {
    const F = x => x * x - 2, L = x => v.m * x + v.n, pl = Plane(520, 380, [-5, 5], [-4, 10]); let s = pl.grid() + pl.axes();
    s += `<path d="${pl.path(F)}" stroke="#2f6fdb" stroke-width="4" fill="none"/><path d="${pl.path(L)}" stroke="#e2483d" stroke-width="3.5" fill="none"/>`;
    const D = v.m * v.m + 4 * (v.n + 2); // x² − mx − (n + 2) = 0
    if (D >= 0) [(v.m - Math.sqrt(D)) / 2, (v.m + Math.sqrt(D)) / 2].forEach(x => s += `<circle cx="${pl.X(x)}" cy="${pl.Y(F(x))}" r="7" fill="#f08a1c"/>`);
    return { svg: svgWrap(520, 380, s), eq: `x^2 − 2 = ${pStr([v.m, v.n])}`, note: `두 식을 같게 놓으면 x² ${v.m ? (v.m > 0 ? '− ' : '+ ') + (Math.abs(v.m) === 1 ? '' : Math.abs(v.m)) + 'x ' : ''}${-(v.n + 2) < 0 ? '−' : '+'} ${Math.abs(v.n + 2)} = 0<br>판별식 D = <b>${D}</b> → ${D > 0 ? '<b>두 점</b>에서 만나' : D === 0 ? '<b>접해</b>(한 점)' : '<b>만나지 않아</b>'}` };
  });
};

/* 5. 연립일차부등식 — 수직선 겹치기 */
LABS.ineq2 = (root, o) => labFrame(root, sl('a', '① x > a 의 a', -6, 6, 1, -2, '#2f6fdb') + sl('b', '② x ≤ b 의 b', -6, 6, 1, 3, '#e2483d'), v => {
  const W = 560, X = t => 30 + (t + 7) * (W - 60) / 14, y = 150; let s = `<line x1="14" y1="${y}" x2="${W - 10}" y2="${y}" stroke="#1d2230" stroke-width="2.5"/>`;
  for (let t = -7; t <= 7; t++) s += `<line x1="${X(t)}" y1="${y - 6}" x2="${X(t)}" y2="${y + 6}" stroke="#1d2230" stroke-width="${t ? 1.3 : 3}"/>` + (t % 2 === 0 ? T(X(t), y + 26, N(t), { fs: 13, c: '#646a7a', w: 500 }) : '');
  s += `<path d="M${X(v.a)} ${y - 40} L${W - 14} ${y - 40}" stroke="#2f6fdb" stroke-width="5"/><circle cx="${X(v.a)}" cy="${y - 40}" r="8" fill="#fff" stroke="#2f6fdb" stroke-width="3"/>`;
  s += `<path d="M${X(v.b)} ${y - 70} L14 ${y - 70}" stroke="#e2483d" stroke-width="5"/><circle cx="${X(v.b)}" cy="${y - 70}" r="8" fill="#e2483d"/>`;
  const ok = v.a < v.b; if (ok) s += `<rect x="${X(v.a)}" y="${y - 8}" width="${X(v.b) - X(v.a)}" height="16" fill="#f08a1c88"/>`;
  return { svg: svgWrap(W, 200, s), eq: ok ? `${N(v.a)} < x ≤ ${N(v.b)}` : '해가 없어', note: `두 부등식의 해가 <b>겹치는 부분</b>이 연립부등식의 해.<br>${ok ? `주황 부분: ${N(v.a)} < x ≤ ${N(v.b)}` : '<span class="r">겹치는 곳이 없으면 해가 없어.</span>'}` };
});

/* 6. 순열·조합 */
LABS.perm = (root, o) => labFrame(root, sl('n', '전체 n', 2, 8, 1, 5, '#2f6fdb') + sl('r', '고르는 r', 1, 5, 1, 3, '#e2483d') + btns('m', [['P', '순서 O (순열)'], ['C', '순서 X (조합)']], o.show || 'P'), (v, g) => {
  const n = v.n, r = Math.min(v.r, n); let s = '';
  for (let i = 0; i < r; i++) { const x = 40 + i * 90; s += `<rect x="${x}" y="40" width="70" height="70" rx="12" fill="#fff" stroke="#2f6fdb" stroke-width="3"/>` + T(x + 35, 86, n - i, { fs: 26, w: 800, c: '#2f6fdb' }) + T(x + 35, 132, `${i + 1}번째 자리`, { fs: 12, c: '#646a7a' }) + (i < r - 1 ? T(x + 80, 84, '×', { fs: 20, w: 800 }) : ''); }
  const P = nPr(n, r), C = nCr(n, r), f = nPr(r, r);
  if (g.m === 'C') s += T(40, 190, `순서만 다른 ${r}! = ${f}가지를 한 묶음으로 → ÷ ${f}`, { a: 'start', fs: 16, w: 700, c: '#e2483d' });
  return { svg: svgWrap(540, 220, s), eq: g.m === 'P' ? `$_{${n}}\\mathrm{P}_{${r}} = ${P}$` : `$_{${n}}\\mathrm{C}_{${r}} = \\dfrac{${P}}{${f}} = ${C}$`, note: g.m === 'P' ? `서로 다른 ${n}개에서 ${r}개를 골라 <b>한 줄로 세우는</b> 경우의 수.<br>자리마다 남은 개수를 곱해: ${Array.from({ length: r }, (_, i) => n - i).join(' × ')} = <b>${P}</b>` : `${n}개에서 ${r}개를 <b>순서 없이 고르는</b> 경우의 수.<br>순열 ${P}가지 ÷ ${r}! = <b>${C}</b>` };
});

/* 7. 행렬 */
LABS.matrix = (root, o) => labFrame(root, sl('a', 'A의 a₁₁', -3, 3, 1, 1, '#2f6fdb') + sl('b', 'A의 a₁₂', -3, 3, 1, 2, '#2f6fdb') + sl('c', 'A의 a₂₁', -3, 3, 1, 0, '#2f6fdb') + sl('d', 'A의 a₂₂', -3, 3, 1, 1, '#2f6fdb') + btns('m', [['add', 'A + B'], ['k', '2A'], ['mul', 'AB']], o.show || 'mul'), (v, g) => {
  const A = [[v.a, v.b], [v.c, v.d]], B = [[2, 1], [1, 3]];
  const R = g.m === 'add' ? A.map((r, i) => r.map((x, j) => x + B[i][j])) : g.m === 'k' ? A.map(r => r.map(x => 2 * x)) : A.map((r, i) => [0, 1].map(j => r[0] * B[0][j] + r[1] * B[1][j]));
  const M = (m, x, y, c, hi) => `<path d="M${x + 8} ${y} h-8 v96 h8 M${x + 112} ${y} h8 v96 h-8" fill="none" stroke="${c}" stroke-width="3"/>` + m.map((r, i) => r.map((e, j) => (hi && hi[0] === i ? `<rect x="${x + 6 + j * 54}" y="${y + 4 + i * 46}" width="48" height="42" rx="6" fill="${c}22"/>` : '') + T(x + 30 + j * 54, y + 34 + i * 46, N(e), { fs: 22, w: 800, c })).join('')).join('');
  let s = M(A, 20, 50, '#2f6fdb', g.m === 'mul' ? [0] : null) + T(160, 106, g.m === 'add' ? '+' : g.m === 'mul' ? '×' : '', { fs: 26, w: 800 });
  if (g.m !== 'k') s += M(B, 180, 50, '#e2483d'); else s = T(6, 106, '2', { fs: 26, w: 800, a: 'start' }) + M(A, 30, 50, '#2f6fdb');
  s += T(330, 106, '=', { fs: 26, w: 800 }) + M(R, 360, 50, '#1d2230', g.m === 'mul' ? [0] : null);
  return { svg: svgWrap(520, 200, s), eq: g.m === 'mul' ? `(1행)·(1열) = ${N(v.a)}×2 + ${N(v.b)}×1 = ${N(R[0][0])}` : g.m === 'add' ? '같은 자리끼리 더하기' : '모든 성분에 2 곱하기', note: g.m === 'mul' ? 'AB 의 (i, j) 성분 = A의 <b>i행</b>과 B의 <b>j열</b>을 차례로 곱해 더한 것.<br>AB 와 BA 는 보통 <b>달라</b>(교환법칙 X).' : g.m === 'add' ? '같은 꼴(행·열 수가 같은) 행렬끼리만 더할 수 있어.<br>대응하는 성분끼리 더해.' : '실수배 kA 는 모든 성분에 k를 곱해.' };
});
