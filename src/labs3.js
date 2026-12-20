/* 실험대 틀 (중3) */
'use strict';
/* √n = a√b 로 간단히 */
const sqSimp = n => { let a = 1, b = n; for (let k = Math.floor(Math.sqrt(n)); k > 1; k--) if (n % (k * k) === 0) { a = k; b = n / (k * k); break; } return [a, b]; };
const sqStr = n => { if (n === 0) return '0'; const [a, b] = sqSimp(n); return b === 1 ? String(a) : (a === 1 ? '' : a) + '√' + b; };
const r2 = x => Math.round(x * 100) / 100;

/* 1. 제곱근 — 넓이가 n인 정사각형 / 수직선 / 간단히 */
LABS.sqrt = (root, o) => labFrame(root, sl('n', '넓이 n', 1, 50, 1, o.n || 2, '#2f6fdb') + btns('m', [['sq', '정사각형'], ['nl', '수직선 위'], ['simp', '간단히']], o.show || 'sq'), (v, g) => {
  const n = v.n, s = Math.sqrt(n), lo = Math.floor(s), whole = lo * lo === n; let out = '';
  if (g.m === 'sq') {
    const gN = Math.max(3, Math.ceil(s) + 1), u = 240 / gN, side = s * u, x0 = 60, y0 = 290 - side;
    for (let i = 0; i <= gN; i++) out += `<line x1="${x0}" y1="${290 - i * u}" x2="${x0 + gN * u}" y2="${290 - i * u}" stroke="#e2ded3"/><line x1="${x0 + i * u}" y1="${290 - gN * u}" x2="${x0 + i * u}" y2="290" stroke="#e2ded3"/>`;
    out += `<rect x="${x0}" y="${y0}" width="${side}" height="${side}" fill="#dbe7fb" stroke="#2f6fdb" stroke-width="3"/>` + T(x0 + side / 2, y0 + side / 2 + 7, '넓이 ' + n, { fs: 18, w: 800, c: '#2f6fdb' });
    out += T(x0 + side / 2, 314, '한 변 = ' + (whole ? s : '√' + n), { fs: 16, w: 800, c: '#e2483d' });
    return { svg: svgWrap(540, 330, out), eq: whole ? `√${n} = ${s}` : `√${n} ≈ ${r2(s)}`, note: `넓이가 ${n}인 정사각형의 한 변이 √${n}.<br>${whole ? `${n}은 제곱수라서 근호가 벗겨져.` : `${lo}² = ${lo * lo} < ${n} < ${(lo + 1) ** 2} = ${lo + 1}² 이니까<br><b>${lo} < √${n} < ${lo + 1}</b>`}` };
  }
  if (g.m === 'nl') {
    const W = 560, X = t => 30 + t * (W - 60) / 8, y = 150; out += `<line x1="14" y1="${y}" x2="${W - 10}" y2="${y}" stroke="#1d2230" stroke-width="2.5"/>`;
    for (let t = 0; t <= 8; t++) out += `<line x1="${X(t)}" y1="${y - 6}" x2="${X(t)}" y2="${y + 6}" stroke="#1d2230" stroke-width="1.5"/>` + T(X(t), y + 26, t, { fs: 14, c: '#646a7a' });
    if (n <= 64) { const k = Math.min(lo, 7); // 한 변 1, 높이 h 인 직각삼각형으로 작도 (n = k² + m)
      out += `<circle cx="${X(s)}" cy="${y}" r="8" fill="#e2483d"/>` + T(X(s), y - 18, '√' + n, { fs: 17, w: 800, c: '#e2483d' }); }
    out += `<rect x="${X(lo)}" y="${y - 4}" width="${X(lo + 1) - X(lo)}" height="8" fill="#f08a1c55"/>`;
    return { svg: svgWrap(W, 200, out), eq: whole ? `√${n} = ${s}` : `${lo} < √${n} < ${lo + 1}`, note: `√${n} ≈ ${r2(s)}<br>${whole ? '유리수(자연수)야.' : '소수점 아래가 순환하지 않고 끝없이 이어지는 <b>무리수</b>.<br>그래도 수직선 위에 딱 한 점으로 있어.'}` };
  }
  const [a, b] = sqSimp(n);
  out += T(270, 80, `√${n}`, { fs: 34, w: 800 }) + T(270, 140, b === 1 ? `= √(${a}²) = ${a}` : a === 1 ? '더 간단히 안 돼' : `= √(${a}² × ${b})`, { fs: 24, w: 700, c: '#646a7a' }) + (a > 1 && b > 1 ? T(270, 200, `= ${a}√${b}`, { fs: 34, w: 800, c: '#e2483d' }) : '');
  return { svg: svgWrap(540, 240, out), eq: `√${n} = ${sqStr(n)}`, note: `근호 안을 <b>제곱인 수 × 나머지</b>로 쪼개.<br>제곱인 부분은 근호 밖으로 나와. √(a²b) = a√b` };
});

/* 2. 곱셈공식 — 넓이 모형 (x + a)(x + b) */
LABS.square = (root, o) => labFrame(root, sl('a', 'a', 1, 5, 1, o.a || 2, '#2f6fdb') + sl('b', 'b', 1, 5, 1, o.b || 3, '#e2483d') + btns('m', [['ab', '(x + a)(x + b)'], ['sq', '(x + a)²']], o.show || 'ab'), (v, g) => {
  const a = v.a, b = g.m === 'sq' ? v.a : v.b, X = 150, u = 26, ox = 70, oy = 40; let s = '';
  const R = (x, y, w, h, f, c, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${c}" stroke-width="2"/>` + T(x + w / 2, y + h / 2 + 6, t, { fs: w < 40 || h < 40 ? 13 : 18, w: 800, c });
  s += R(ox, oy, X, X, '#e6eefc', '#2f6fdb', 'x²') + R(ox + X, oy, b * u, X, '#fdecea', '#e2483d', b + 'x') + R(ox, oy + X, X, a * u, '#e2f3e5', '#3aa655', a + 'x') + R(ox + X, oy + X, b * u, a * u, '#fff2e0', '#f08a1c', a * b);
  s += T(ox + X / 2, oy - 10, 'x', { fs: 17, it: 1, w: 800 }) + T(ox + X + b * u / 2, oy - 10, b, { fs: 17, w: 800, c: '#e2483d' }) + T(ox - 12, oy + X / 2 + 6, 'x', { fs: 17, it: 1, w: 800, a: 'end' }) + T(ox - 12, oy + X + a * u / 2 + 6, a, { fs: 17, w: 800, c: '#3aa655', a: 'end' });
  const eq = g.m === 'sq' ? `(x + ${a})^2 = x^2 + ${2 * a}x + ${a * a}` : `(x + ${a})(x + ${b}) = x^2 + ${a + b}x + ${a * b}`;
  return { svg: svgWrap(540, 360, s), eq, note: g.m === 'sq' ? `가운데 두 조각이 똑같아 → <b>2ab</b><br>(a + b)² = a² + 2ab + b²` : `x항 = 두 직사각형 ${a}x + ${b}x = <b>${a + b}x</b> (합)<br>상수항 = 작은 칸 ${a} × ${b} = <b>${a * b}</b> (곱)<br>거꾸로 읽으면 <b>인수분해</b>야.` };
});

/* 3. 포물선 — y = a(x − p)² + q / 근 / 일반형 */
LABS.parab = (root, o) => {
  const mode = o.mode || 'vertex';
  if (mode === 'roots') return labFrame(root, sl('b', 'b', -6, 6, 1, o.b ?? -2, '#2f6fdb') + sl('c', 'c', -6, 6, 1, o.c ?? -3, '#e2483d'), v => {
    const b = v.b, c = v.c, D = b * b - 4 * c, p = Plane(520, 400, [-7, 7], [-8, 8]); let s = p.grid() + p.axes();
    s += `<path d="${p.path(x => x * x + b * x + c)}" stroke="#2f6fdb" stroke-width="4" fill="none"/>`;
    let roots = []; if (D > 0) roots = [(-b - Math.sqrt(D)) / 2, (-b + Math.sqrt(D)) / 2]; else if (D === 0) roots = [-b / 2];
    roots.forEach(r => s += `<circle cx="${p.X(r)}" cy="${p.Y(0)}" r="8" fill="#e2483d"/>`);
    const rootStr = () => { const sq = Math.sqrt(D); if (Number.isInteger(sq)) return `x = ${fracN(-b - sq, 2)}, ${fracN(-b + sq, 2)}`; const [k, r] = sqSimp(D), g = gcd(gcd(Math.abs(b), k), 2), P0 = -b / g, Q = k / g, Dn = 2 / g, rt = `${Q === 1 ? '' : Q}√${r}`; return Dn === 1 ? `x = ${P0 ? N(P0) + ' ± ' : '±'}${rt}` : `x = {${P0 ? N(P0) + ' ± ' : '±'}${rt}|${Dn}}`; };
    const ex = `x^2 ${b < 0 ? '−' : '+'} ${Math.abs(b)}x ${c < 0 ? '−' : '+'} ${Math.abs(c)} = 0`.replace(/ [+−] 0x/, '').replace(/ \+ 0 =/, ' =').replace(/1x/, 'x');
    return { svg: svgWrap(520, 400, s), eq: ex, note: `판별식 b² − 4ac = <b>${D}</b><br>${D > 0 ? `> 0 → 그래프가 x축과 두 점에서 만나 → <b>근 2개</b><br>${rootStr()}` : D === 0 ? `= 0 → x축에 딱 닿아 → <b>중근</b> x = ${fracN(-b, 2)}` : '< 0 → x축과 안 만나 → <b>실근 없음</b>'}` };
  });
  if (mode === 'std') return labFrame(root, sl('a', 'a', -2, 2, 0.5, o.a ?? 1, '#e2483d') + sl('b', 'b', -6, 6, 1, o.b ?? -4, '#2f6fdb') + sl('c', 'c', -5, 5, 1, o.c ?? 1, '#3aa655'), v => {
    const a = v.a || 0.5, b = v.b, c = v.c, P = -b / (2 * a), Q = c - b * b / (4 * a), p = Plane(520, 400, [-7, 7], [-8, 8]); let s = p.grid() + p.axes();
    s += `<line x1="${p.X(P)}" y1="0" x2="${p.X(P)}" y2="400" stroke="#f08a1c" stroke-width="2" stroke-dasharray="6 5"/><path d="${p.path(x => a * x * x + b * x + c)}" stroke="#2f6fdb" stroke-width="4" fill="none"/><circle cx="${p.X(P)}" cy="${p.Y(Q)}" r="7" fill="#e2483d"/><circle cx="${p.X(0)}" cy="${p.Y(c)}" r="6" fill="#3aa655"/>`;
    s += T(p.X(P) + 10, p.Y(Q) + (a > 0 ? 22 : -12), `(${N(r2(P))}, ${N(r2(Q))})`, { a: 'start', fs: 15, w: 800, c: '#e2483d' });
    const A = a === 1 ? '' : a === -1 ? '−' : N(a), pp = r2(P), qq = r2(Q);
    return { svg: svgWrap(520, 400, s), eq: `y = ${A}x^2 ${b < 0 ? '−' : '+'} ${Math.abs(b)}x ${c < 0 ? '−' : '+'} ${Math.abs(c)}`.replace(/ [+−] 0x/, '').replace(/ [+−] 0$/, ''), note: `완전제곱식으로 → y = ${A}(x ${pp < 0 ? '+' : '−'} ${Math.abs(pp)})² ${qq < 0 ? '−' : '+'} ${Math.abs(qq)}<br>꼭짓점 <b>(${N(pp)}, ${N(qq)})</b>, 축 x = ${N(pp)}<br>y절편은 c = <b>${N(c)}</b>` };
  });
  return labFrame(root, sl('a', 'a (폭·방향)', -3, 3, 0.5, o.a ?? 1, '#e2483d') + sl('p', 'p (좌우)', -4, 4, 1, o.p ?? 0, '#2f6fdb') + sl('q', 'q (위아래)', -4, 4, 1, o.q ?? 0, '#3aa655'), v => {
    const a = v.a || 0.5, P = v.p, Q = v.q, p = Plane(520, 400, [-7, 7], [-8, 8]); let s = p.grid() + p.axes();
    s += `<path d="${p.path(x => a * x * x)}" stroke="#9aa0ad" stroke-width="3" stroke-dasharray="7 7" fill="none"/><path d="${p.path(x => a * (x - P) ** 2 + Q)}" stroke="#2f6fdb" stroke-width="4" fill="none"/><circle cx="${p.X(P)}" cy="${p.Y(Q)}" r="7" fill="#e2483d"/>` + T(p.X(P) + 10, p.Y(Q) + (a > 0 ? 22 : -12), `(${N(P)}, ${N(Q)})`, { a: 'start', fs: 15, w: 800, c: '#e2483d' });
    const A = a === 1 ? '' : a === -1 ? '−' : N(a), ex = `y = ${A}${P ? `(x ${P > 0 ? '−' : '+'} ${Math.abs(P)})^2` : 'x^2'}${Q ? ` ${Q > 0 ? '+' : '−'} ${Math.abs(Q)}` : ''}`;
    return { svg: svgWrap(520, 400, s), eq: ex, note: `회색 점선 y = ${A}x² 를 x축 방향 <b>${N(P)}</b>, y축 방향 <b>${N(Q)}</b>만큼 평행이동.<br>꼭짓점 (${N(P)}, ${N(Q)}), 축 x = ${N(P)}<br>${a > 0 ? '아래로 볼록' : '위로 볼록'}, |a|가 클수록 폭이 좁아져.` };
  });
};

/* 4. 삼각비 — 직각삼각형 */
LABS.trig = (root, o) => labFrame(root, sl('t', '각 A', 5, 85, 1, o.t0 || 30, '#e2483d') + btns('m', [['tri', '직각삼각형'], ['unit', '반지름 1인 원']], o.show || 'tri'), (v, g) => {
  const t = v.t * Math.PI / 180, sn = Math.sin(t), cs = Math.cos(t), tn = Math.tan(t); let s = '';
  const spec = { 30: ['{1|2}', '{√3|2}', '{√3|3}'], 45: ['{√2|2}', '{√2|2}', '1'], 60: ['{√3|2}', '{1|2}', '√3'] }[v.t];
  if (g.m === 'unit') {
    const R = 260, O = [60, 300], P = [O[0] + R * cs, O[1] - R * sn];
    s += `<path d="M${O[0] + R} ${O[1]} A${R} ${R} 0 0 0 ${O[0]} ${O[1] - R}" fill="none" stroke="#9aa0ad" stroke-width="2" stroke-dasharray="6 5"/><line x1="${O[0]}" y1="${O[1]}" x2="${O[0] + R + 20}" y2="${O[1]}" stroke="#6b7080" stroke-width="2"/><line x1="${O[0]}" y1="${O[1]}" x2="${O[0]}" y2="${O[1] - R - 10}" stroke="#6b7080" stroke-width="2"/>`;
    s += `<line x1="${O[0]}" y1="${O[1]}" x2="${P[0]}" y2="${P[1]}" stroke="#1d2230" stroke-width="3.5"/><line x1="${P[0]}" y1="${P[1]}" x2="${P[0]}" y2="${O[1]}" stroke="#e2483d" stroke-width="5"/><line x1="${O[0]}" y1="${O[1]}" x2="${P[0]}" y2="${O[1]}" stroke="#2f6fdb" stroke-width="5"/>`;
    s += T(P[0] + 8, (P[1] + O[1]) / 2, 'sin A', { a: 'start', fs: 15, w: 800, c: '#e2483d' }) + T((O[0] + P[0]) / 2, O[1] + 22, 'cos A', { fs: 15, w: 800, c: '#2f6fdb' }) + T((O[0] + P[0]) / 2 - 14, (O[1] + P[1]) / 2 - 8, '1', { fs: 16, w: 800 });
    return { svg: svgWrap(400, 330, s), eq: `sin ${v.t}° ≈ ${sn.toFixed(4)}`, note: `빗변을 1로 두면<br>높이 = <b>sin A</b> ≈ ${sn.toFixed(4)}<br>밑변 = <b>cos A</b> ≈ ${cs.toFixed(4)}<br>각이 커지면 sin은 커지고 cos는 작아져.` };
  }
  const C = [100, 300], L = 300, B = [C[0] + L, C[1]], H = Math.min(260, L * tn), A = B, top = [B[0], B[1] - H], ax = H / tn; // 각 A 는 왼쪽 꼭짓점
  const P0 = [B[0] - ax, B[1]];
  s += `<path d="M${P0} L${B} L${top} Z" fill="#fde7c8" stroke="#1d2230" stroke-width="3.5"/><path d="M${B[0] - 14} ${B[1]} v-14 h14" fill="none" stroke="#1d2230" stroke-width="2"/>`;
  s += `<path d="M${P0[0] + 36} ${P0[1]} A36 36 0 0 0 ${P0[0] + 36 * cs} ${P0[1] - 36 * sn}" fill="none" stroke="#e2483d" stroke-width="2.5"/>` + T(P0[0] + 50, P0[1] - 8, v.t + '°', { a: 'start', fs: 14, w: 800, c: '#e2483d' });
  s += T(P0[0] - 12, P0[1] + 6, 'A', { fs: 17, w: 800 }) + T(B[0] + 14, B[1] + 6, 'C', { fs: 17, w: 800 }) + T(top[0] + 14, top[1] + 4, 'B', { fs: 17, w: 800 });
  s += T((P0[0] + B[0]) / 2, B[1] + 24, '밑변', { fs: 14, c: '#2f6fdb', w: 800 }) + T(B[0] + 10, B[1] - H / 2, '높이', { a: 'start', fs: 14, c: '#e2483d', w: 800 }) + T((P0[0] + top[0]) / 2 - 18, (P0[1] + top[1]) / 2 - 6, '빗변', { fs: 14, w: 800 });
  return { svg: svgWrap(520, 330, s), eq: spec ? `sin ${v.t}° = ${spec[0]},  cos ${v.t}° = ${spec[1]},  tan ${v.t}° = ${spec[2]}` : `∠A = ${v.t}°`, note: `sin A = {높이|빗변} ≈ <b>${sn.toFixed(4)}</b><br>cos A = {밑변|빗변} ≈ <b>${cs.toFixed(4)}</b><br>tan A = {높이|밑변} ≈ <b>${tn.toFixed(4)}</b><br>삼각형 크기를 바꿔도 각이 같으면 값은 그대로(닮음!).` };
});

/* 5. 원의 성질 — 현 / 접선 / 원주각 */
LABS.circle = (root, o) => {
  const mode = o.mode || 'ins', O = [260, 175], R = 140, P = d => [O[0] + R * Math.cos(d * Math.PI / 180), O[1] - R * Math.sin(d * Math.PI / 180)];
  const base = `<circle cx="${O[0]}" cy="${O[1]}" r="${R}" fill="#f6f9ff" stroke="#1d2230" stroke-width="3"/><circle cx="${O[0]}" cy="${O[1]}" r="5" fill="#1d2230"/>` + T(O[0] + 8, O[1] + 18, 'O', { a: 'start', fs: 15, w: 800 });
  if (mode === 'chord') return labFrame(root, sl('d', '중심에서 현까지 거리', 0, 120, 5, 60, '#e2483d'), v => {
    const h = Math.sqrt(R * R - v.d * v.d), y = O[1] + v.d; let s = base + `<line x1="${O[0] - h}" y1="${y}" x2="${O[0] + h}" y2="${y}" stroke="#2f6fdb" stroke-width="4"/><line x1="${O[0]}" y1="${O[1]}" x2="${O[0]}" y2="${y}" stroke="#e2483d" stroke-width="3"/><path d="M${O[0]} ${y - 12} h12 v12" fill="none" stroke="#1d2230" stroke-width="2"/><line x1="${O[0]}" y1="${O[1]}" x2="${O[0] + h}" y2="${y}" stroke="#9aa0ad" stroke-width="2" stroke-dasharray="5 4"/>`;
    s += T(O[0] - h - 12, y + 6, 'A', { fs: 16, w: 800, a: 'end' }) + T(O[0] + h + 12, y + 6, 'B', { fs: 16, w: 800, a: 'start' }) + T(O[0] - 6, y + 22, 'M', { fs: 16, w: 800, a: 'end' });
    const k = 5 / R, half = r2(h * k), dd = r2(v.d * k);
    return { svg: svgWrap(520, 350, s), eq: `AM = BM = ${half}`, note: `반지름 5 라고 하면<br>중심에서 현에 내린 수선은 <b>현을 이등분</b>해.<br>AM = √(5² − ${dd}²) ≈ ${half}<br>중심에서 거리가 같은 현은 길이도 같아.` };
  });
  if (mode === 'tan') return labFrame(root, sl('d', '원 밖의 점 P 거리', 160, 240, 5, 210, '#e2483d'), v => {
    const Pp = [O[0] - v.d, O[1]], th = Math.acos(R / v.d), T1 = [O[0] + R * Math.cos(Math.PI - th), O[1] - R * Math.sin(Math.PI - th)], T2 = [T1[0], 2 * O[1] - T1[1]], L = Math.sqrt(v.d * v.d - R * R);
    let s = base + `<line x1="${Pp[0]}" y1="${Pp[1]}" x2="${T1[0]}" y2="${T1[1]}" stroke="#2f6fdb" stroke-width="4"/><line x1="${Pp[0]}" y1="${Pp[1]}" x2="${T2[0]}" y2="${T2[1]}" stroke="#2f6fdb" stroke-width="4"/><line x1="${O[0]}" y1="${O[1]}" x2="${T1[0]}" y2="${T1[1]}" stroke="#e2483d" stroke-width="2.5"/><line x1="${O[0]}" y1="${O[1]}" x2="${T2[0]}" y2="${T2[1]}" stroke="#e2483d" stroke-width="2.5"/><circle cx="${Pp[0]}" cy="${Pp[1]}" r="6" fill="#1d2230"/>`;
    s += T(Pp[0] - 10, Pp[1] + 6, 'P', { fs: 16, w: 800, a: 'end' }) + T(T1[0] - 6, T1[1] - 10, 'A', { fs: 16, w: 800 }) + T(T2[0] - 6, T2[1] + 22, 'B', { fs: 16, w: 800 });
    return { svg: `<svg viewBox="0 0 520 350" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">${s}</svg>`, eq: `PA = PB = ${r2(L * 5 / R)}`, note: '접선은 접점에서 반지름과 <b>수직</b>이야(∠OAP = 90°).<br>원 밖의 한 점에서 그은 두 접선의 길이는 <b>같아</b>.<br>(반지름 5로 계산)' };
  });
  return labFrame(root, sl('p', '점 P 위치', 0, 180, 2, 120, '#e2483d') + sl('c', '호 AB 크기(중심각)', 40, 180, 2, 100, '#2f6fdb'), v => {
    const a1 = -90 - v.c / 2, a2 = -90 + v.c / 2, A = P(a1), B = P(a2), Pp = P(Math.max(-90 + v.c / 2 + 8, Math.min(270 - v.c / 2 - 8, v.p)));
    let s = base + `<path d="M${A[0]} ${A[1]} A${R} ${R} 0 ${v.c > 180 ? 1 : 0} 0 ${B[0]} ${B[1]}" fill="none" stroke="#2f6fdb" stroke-width="6"/>`;
    s += `<path d="M${A} L${O} L${B}" fill="none" stroke="#2f6fdb" stroke-width="2.5"/><path d="M${A} L${Pp} L${B}" fill="none" stroke="#e2483d" stroke-width="3"/><circle cx="${Pp[0]}" cy="${Pp[1]}" r="6" fill="#e2483d"/>`;
    s += T(A[0] - 10, A[1] + 16, 'A', { fs: 16, w: 800, a: 'end' }) + T(B[0] + 10, B[1] + 16, 'B', { fs: 16, w: 800, a: 'start' }) + T(Pp[0], Pp[1] - 12, 'P', { fs: 16, w: 800, c: '#e2483d' });
    return { svg: svgWrap(520, 350, s), eq: `∠APB = {1|2} × ${v.c}° = ${v.c / 2}°`, note: `원주각 ∠APB 는 중심각 ∠AOB 의 <b>절반</b>.<br>P를 움직여도 같은 호 위에 있으면 원주각은 <b>그대로</b>.${v.c === 180 ? '<br><span class="r">AB가 지름이면 원주각은 90°!</span>' : ''}` };
  });
};

/* 6. 통계 — 대푯값·산포도 / 상자그림 / 산점도 */
LABS.stats = (root, o) => {
  const mode = o.mode || 'center';
  if (mode === 'scatter') return labFrame(root, sl('r', '관계의 세기', -10, 10, 1, 7, '#e2483d'), v => {
    const p = Plane(460, 360, [0, 100], [0, 100], 30), k = v.r / 10; let s = `<rect x="30" y="30" width="400" height="300" fill="#fff" stroke="#d9d5ca"/>`;
    let seed = 7; const rn = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (let i = 0; i < 40; i++) { const x = 10 + rn() * 80, noise = (rn() + rn() + rn() - 1.5) * 40 * (1 - Math.abs(k) * 0.85), y = Math.max(4, Math.min(96, 50 + k * (x - 50) + noise)); s += `<circle cx="${p.X(x)}" cy="${p.Y(y)}" r="5.5" fill="#2f6fdb" opacity=".8"/>`; }
    s += T(230, 356, '키', { fs: 14, c: '#646a7a' }) + T(14, 180, '몸무게', { fs: 14, c: '#646a7a', a: 'start' });
    const kind = k > 0.25 ? '양의 상관관계' : k < -0.25 ? '음의 상관관계' : '상관관계가 거의 없음';
    return { svg: svgWrap(460, 370, s), eq: kind, note: `${k > 0 ? 'x가 커질 때 y도 커지는 경향 → <b>양의 상관관계</b>' : k < 0 ? 'x가 커질 때 y는 작아지는 경향 → <b>음의 상관관계</b>' : ''}${Math.abs(k) > 0.25 ? '<br>점들이 한 직선 가까이 모일수록 <b>강한</b> 상관관계.' : '<br>점들이 흩어져 있으면 상관관계가 없어.'}` };
  });
  const ks = ['a', 'b', 'c', 'd', 'e', 'f', 'g'], init = o.data || [3, 5, 5, 6, 7, 8, 10];
  return labFrame(root, ks.map((k, i) => sl(k, `${i + 1}번 학생 점수`, 0, 10, 1, init[i], '#2f6fdb')).join('') + btns('m', [['center', '대푯값'], ['spread', '분산·표준편차'], ['box', '상자그림']], mode), (v, g) => {
    const d = ks.map(k => v[k]), n = d.length, m = d.reduce((a, b) => a + b, 0) / n, sd = [...d].sort((a, b) => a - b), med = sd[3];
    const cnt = {}; d.forEach(x => cnt[x] = (cnt[x] || 0) + 1); const mx = Math.max(...Object.values(cnt)), modes = Object.keys(cnt).filter(x => cnt[x] === mx).map(Number);
    const vr = d.reduce((a, x) => a + (x - m) ** 2, 0) / n, W = 540, X = t => 40 + t * 46, y = 200; let s = `<line x1="30" y1="${y}" x2="${W - 20}" y2="${y}" stroke="#1d2230" stroke-width="2"/>`;
    for (let t = 0; t <= 10; t++) s += `<line x1="${X(t)}" y1="${y - 5}" x2="${X(t)}" y2="${y + 5}" stroke="#1d2230"/>` + T(X(t), y + 22, t, { fs: 13, c: '#646a7a' });
    if (g.m === 'box') {
      const q1 = (sd[1]), q3 = (sd[5]), by = 110;
      s += `<line x1="${X(sd[0])}" y1="${by}" x2="${X(q1)}" y2="${by}" stroke="#1d2230" stroke-width="2.5"/><line x1="${X(q3)}" y1="${by}" x2="${X(sd[6])}" y2="${by}" stroke="#1d2230" stroke-width="2.5"/><rect x="${X(q1)}" y="${by - 30}" width="${X(q3) - X(q1)}" height="60" fill="#dbe7fb" stroke="#2f6fdb" stroke-width="3"/><line x1="${X(med)}" y1="${by - 30}" x2="${X(med)}" y2="${by + 30}" stroke="#e2483d" stroke-width="4"/>`;
      [[sd[0], '최솟값'], [q1, 'Q1'], [med, '중앙값'], [q3, 'Q3'], [sd[6], '최댓값']].forEach(([x, t], i) => s += T(X(x), i % 2 ? by + 50 : by - 40, t, { fs: 12, w: 700, c: t === '중앙값' ? '#e2483d' : '#646a7a' }));
      return { svg: svgWrap(W, 240, s), eq: `IQR = Q3 − Q1 = ${q3 - q1}`, note: `다섯 수 요약: ${sd[0]}, ${q1}, ${med}, ${q3}, ${sd[6]}<br>상자 안에 가운데 자료의 <b>절반</b>이 들어 있어.<br>상자가 길수록 가운데 자료가 넓게 퍼져 있어.` };
    }
    const st = {}; d.forEach(x => { st[x] = (st[x] || 0) + 1; s += `<circle cx="${X(x)}" cy="${y - 14 - (st[x] - 1) * 22}" r="9" fill="#2f6fdb"/>`; });
    s += `<line x1="${X(m)}" y1="30" x2="${X(m)}" y2="${y}" stroke="#e2483d" stroke-width="3"/>` + T(X(m), 24, '평균 ' + r2(m), { fs: 14, w: 800, c: '#e2483d' });
    if (g.m === 'spread') { d.forEach((x, i) => { const yy = 40 + i * 9; s += `<line x1="${X(m)}" y1="${yy}" x2="${X(x)}" y2="${yy}" stroke="#f08a1c" stroke-width="3" opacity=".7"/>`; });
      return { svg: svgWrap(W, 240, s), eq: `분산 ${r2(vr)},  표준편차 ${r2(Math.sqrt(vr))}`, note: `편차 = 자료 − 평균 (주황 막대). 편차의 합은 늘 0.<br>분산 = 편차 제곱의 평균 = <b>${r2(vr)}</b><br>표준편차 = √분산 ≈ <b>${r2(Math.sqrt(vr))}</b><br>막대들이 길수록 많이 흩어진 자료.` }; }
    s += `<line x1="${X(med)}" y1="40" x2="${X(med)}" y2="${y}" stroke="#3aa655" stroke-width="3" stroke-dasharray="6 4"/>` + T(X(med), 238, '', {});
    return { svg: svgWrap(W, 240, s), eq: `평균 ${r2(m)}, 중앙값 ${med}, 최빈값 ${mx > 1 ? modes.join(', ') : '없음'}`, note: `평균 = 합 ÷ 개수 = ${d.reduce((a, b) => a + b, 0)} ÷ 7 ≈ <b>${r2(m)}</b> (빨강)<br>중앙값 = 크기순 가운데 <b>${med}</b> (초록 점선)<br>최빈값 = 가장 많이 나온 값 <b>${mx > 1 ? modes.join(', ') : '없음'}</b><br>점 하나를 0으로 끌어 보면 평균만 크게 흔들려.` };
  });
};
