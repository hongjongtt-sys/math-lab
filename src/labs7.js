/* 실험대 틀 (미적분Ⅰ) */
'use strict';
const hole = (p, x, y, c = '#8b55c9') => `<circle cx="${p.X(x)}" cy="${p.Y(y)}" r="6" fill="#fff" stroke="${c}" stroke-width="3"/>`;
const fdot = (p, x, y, c = '#8b55c9') => `<circle cx="${p.X(x)}" cy="${p.Y(y)}" r="6" fill="${c}"/>`;
const line = (p, x1, y1, x2, y2, c, w = 2, dash = '') => `<line x1="${p.X(x1)}" y1="${p.Y(y1)}" x2="${p.X(x2)}" y2="${p.Y(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const curve = (p, f, c, w = 4, a, b) => `<path d="${p.path(f, a, b)}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
/* 다항식 [a0, a1, a2, a3] (오름차순) */
const pv = (c, x) => c.reduce((s, k, i) => s + k * x ** i, 0);
const pd = c => c.slice(1).map((k, i) => k * (i + 1));
const pi_ = c => [0, ...c.map((k, i) => k / (i + 1))];
const pS = c => { const t = []; for (let i = c.length - 1; i >= 0; i--) { const k = r2(c[i]); if (!k) continue; const a = Math.abs(k), sg = k < 0 ? '−' : '+'; const body = i === 0 ? String(a) : (a === 1 ? '' : a) + (i === 1 ? 'x' : 'x^' + i); t.push(t.length ? ` ${sg} ${body}` : (k < 0 ? '−' : '') + body); } return t.join('') || '0'; };

/* 1. 극한: 다가가기 */
LABS.limit = (root, o) => {
  const mode = o.mode || 'hole';
  return labFrame(root, sl('h', 'x 와 1 사이 거리', 0.01, 1.5, 0.01, 0.8, '#e2483d'), v => {
    const p = Plane(480, 400, [-2, 4], [-2, 5]); let s = p.grid() + p.axes(), eq, note; const h = v.h;
    if (mode === 'hole') { const f = x => x + 1; s += curve(p, f, '#8b55c9') + hole(p, 1, 2); const L = 1 - h, R = 1 + h; s += fdot(p, L, f(L), '#2f6fdb') + fdot(p, R, f(R), '#e2483d') + line(p, L, 0, L, f(L), '#2f6fdb', 1.5, '4 4') + line(p, R, 0, R, f(R), '#e2483d', 1.5, '4 4');
      eq = 'lim_(x→1) {x^2 − 1|x − 1} = 2'; note = `왼쪽 x = ${r2(L)} → f(x) = ${r2(f(L))}<br>오른쪽 x = ${r2(R)} → f(x) = ${r2(f(R))}<br>x = 1 에서는 <b>구멍</b>(정의 안 됨)인데도 양쪽이 <b>2</b> 로 모여. 극한은 그 값 자체가 아니라 <b>다가가는 값</b>!`; }
    else { const f = x => x < 1 ? x + 1 : x - 1; s += curve(p, f, '#8b55c9', 4, -2, 0.999) + curve(p, f, '#8b55c9', 4, 1, 4) + hole(p, 1, 2) + fdot(p, 1, 0); const L = 1 - h, R = 1 + h; s += fdot(p, L, f(L), '#2f6fdb') + fdot(p, R, f(R), '#e2483d');
      eq = 'lim_(x→1^(−)) f(x) = 2,  lim_(x→1^(+)) f(x) = 0'; note = `왼쪽에서 다가가면 <b>2</b>, 오른쪽에서 다가가면 <b>0</b>.<br>좌극한 ≠ 우극한 → lim_(x→1) f(x) 는 <b>존재하지 않아</b>.`; }
    return { svg: svgWrap(480, 400, s), eq, note };
  });
};

/* 2. 연속: k 맞추기 / 사잇값 정리 */
LABS.cont = (root, o) => {
  if (o.mode === 'ivt') return labFrame(root, sl('k', '직선 y = k', -3, 3, 0.25, 0.5, '#e2483d'), v => {
    const c = [-1, -3, 0, 1], f = x => pv(c, x), p = Plane(480, 400, [-2.5, 3.5], [-5, 5]); let s = p.grid() + p.axes();
    s += `<rect x="${p.X(-1.5)}" y="0" width="${p.X(3) - p.X(-1.5)}" height="400" fill="#8b55c912"/>` + curve(p, f, '#8b55c9', 4, -1.5, 3) + fdot(p, -1.5, f(-1.5)) + fdot(p, 3, f(3)) + line(p, -2.5, v.k, 3.5, v.k, '#e2483d', 2.5);
    const roots = []; for (let x = -1.5; x < 3; x += 0.002) if ((f(x) - v.k) * (f(x + 0.002) - v.k) <= 0) { roots.push(x); x += 0.05; }
    roots.forEach(x => s += `<circle cx="${p.X(x)}" cy="${p.Y(v.k)}" r="7" fill="#f08a1c"/>`);
    const fa = r2(f(-1.5)), fb = r2(f(3)), inn = v.k > Math.min(fa, fb) && v.k < Math.max(fa, fb);
    return { svg: svgWrap(480, 400, s), eq: `f(x) = x^3 − 3x − 1`, note: `닫힌구간 [−1.5, 3] 에서 연속, f(−1.5) = ${N(fa)}, f(3) = ${N(fb)}<br>k 가 그 사이${inn ? '에 있어 → <b>f(c) = k 인 c 가 꼭 있어</b>' : '를 벗어났어 → 보장은 없어'} (교점 ${roots.length}개)<br>이게 <b>사잇값 정리</b>.` };
  });
  return labFrame(root, sl('k', 'k', -2, 4, 0.5, 0, '#e2483d'), v => {
    const p = Plane(480, 400, [-2, 4], [-2, 6]); let s = p.grid() + p.axes(), k = v.k;
    s += curve(p, x => x * x, '#8b55c9', 4, -2, 1) + curve(p, x => x + k, '#2f6fdb', 4, 1, 4);
    const ok = 1 + k === 1; s += ok ? fdot(p, 1, 1) : hole(p, 1, 1) + fdot(p, 1, 1 + k, '#2f6fdb');
    return { svg: svgWrap(480, 400, s), eq: `f(x) = x^2 (x < 1),  x + ${N(k)} (x ≥ 1)`.replace('+ −', '− '), note: `좌극한 1, 함숫값 = 우극한 = ${N(1 + k)}<br>${ok ? '<b>셋이 모두 같아 → x = 1 에서 연속!</b> (끊김 없이 이어져)' : '좌극한 ≠ 함숫값 → <b>불연속</b> (그래프가 끊어져)'}<br>연속 조건: 함숫값 존재, 극한 존재, 둘이 같음.` };
  });
};

/* 3. 할선 → 접선 */
LABS.secant = (root, o) => {
  if (o.mode === 'abs') return labFrame(root, btns('f', [['abs', 'y = |x|'], ['sq', 'y = x²']], 'abs') + sl('h', 'h', -1.5, 1.5, 0.05, 1, '#e2483d'), (v, g) => {
    const h = Math.abs(v.h) < 0.05 ? 0.05 : v.h, F = g.f === 'abs' ? Math.abs : x => x * x, p = Plane(480, 400, [-2.5, 2.5], [-1, 3]); let s = p.grid() + p.axes();
    const m = (F(h) - F(0)) / h; s += curve(p, F, '#8b55c9') + line(p, -2.5, m * -2.5, 2.5, m * 2.5, '#e2483d', 2.5) + fdot(p, 0, 0) + fdot(p, h, F(h), '#e2483d');
    return { svg: svgWrap(480, 400, s), eq: `{f(0 + h) − f(0)|h} = ${N(r2(m))}`, note: g.f === 'abs' ? `h > 0 이면 1, h < 0 이면 −1 → 좌우가 달라.<br>그래서 y = |x| 는 x = 0 에서 <b>연속이지만 미분가능하지 않아</b> (뾰족점).` : `h 를 0 으로 보내면 양쪽 모두 0 으로 모여 → 미분가능, f′(0) = 0.<br>미분가능하면 연속이야. (거꾸로는 X)` };
  });
  return labFrame(root, sl('a', '점 a', -1.5, 1.5, 0.5, 0.5, '#8b55c9') + sl('h', 'h (Δx)', 0.05, 2, 0.05, 1.5, '#e2483d'), v => {
    const a = v.a, h = v.h, f = x => x * x, p = Plane(480, 400, [-2.5, 3.5], [-1, 6]); let s = p.grid() + p.axes();
    const m = (f(a + h) - f(a)) / h, t = 2 * a;
    s += curve(p, f, '#8b55c9') + line(p, -2.5, f(a) + t * (-2.5 - a), 3.5, f(a) + t * (3.5 - a), '#3aa655', 2, '6 5') + line(p, -2.5, f(a) + m * (-2.5 - a), 3.5, f(a) + m * (3.5 - a), '#e2483d', 3);
    s += line(p, a, f(a), a + h, f(a), '#2f6fdb', 2) + line(p, a + h, f(a), a + h, f(a + h), '#f08a1c', 2) + fdot(p, a, f(a)) + fdot(p, a + h, f(a + h), '#e2483d');
    return { svg: svgWrap(480, 400, s), eq: `f(x) = x^2`, note: `평균변화율 {Δy|Δx} = {f(${N(a)} + ${N(h)}) − f(${N(a)})|${N(h)}} = <b>${N(r2(m))}</b> (빨강, 할선)<br>h → 0 이면 → 미분계수 f′(${N(a)}) = <b>${N(r2(t))}</b> (초록 점선, 접선)<br>h 를 줄여 보면 빨간 선이 초록 선에 붙어.` };
  });
};

/* 4. 함수와 도함수 위아래 */
LABS.deriv = (root, o) => labFrame(root, sl('a', 'x³ 계수', -1, 1, 0.5, 1, '#8b55c9') + sl('b', 'x² 계수', -3, 3, 1, 0, '#2f6fdb') + sl('c', 'x 계수', -4, 4, 1, -3, '#3aa655') + sl('x', '점 x', -2.5, 2.5, 0.1, -0.5, '#e2483d'), v => {
  const c = [0, v.c, v.b, v.a], d = pd(c), f = x => pv(c, x), g = x => pv(d, x), X = v.x;
  const p = Plane(480, 230, [-3, 3], [-6, 6]), q = Plane(480, 170, [-3, 3], [-8, 8]);
  let s = p.grid() + p.axes(false) + curve(p, f, '#8b55c9') + line(p, X - 1, f(X) - g(X), X + 1, f(X) + g(X), '#e2483d', 3) + fdot(p, X, f(X), '#e2483d') + T(12, 22, 'y = f(x)', { a: 'start', fs: 14, c: '#8b55c9', w: 800 });
  let t = q.grid() + q.axes(false); for (let x = -3; x < 3; x += 0.05) { const y = g(x); if (Math.abs(y) < 0.05) continue; } t += curve(q, g, '#f08a1c') + fdot(q, X, g(X), '#e2483d') + line(q, X, 0, X, g(X), '#e2483d', 2) + T(12, 20, "y = f′(x)", { a: 'start', fs: 14, c: '#f08a1c', w: 800 });
  const sg = g(X) > 0.05 ? '증가 ↗' : g(X) < -0.05 ? '감소 ↘' : '수평 (극값 후보)';
  return { svg: svgWrap(480, 420, `<svg x="0" y="0" width="480" height="230">${s}</svg><svg x="0" y="245" width="480" height="170"><rect width="480" height="170" fill="#fbf7ee"/>${t}</svg>`), eq: `f(x) = ${pS(c)},  f′(x) = ${pS(d)}`, note: `x = ${N(r2(X))} 에서 f′(x) = <b>${N(r2(g(X)))}</b> → 접선 기울기, 지금 <b>${sg}</b><br>f′(x) 가 + 면 f 가 오르고, − 면 내려가.` };
});

/* 5. 접선 */
LABS.tangent = (root, o) => labFrame(root, sl('a', '접점 x = a', -2, 2, 0.5, 1.5, '#e2483d'), v => {
  const c = [0, -3, 0, 1], f = x => pv(c, x), d = x => pv(pd(c), x), a = v.a, m = d(a), n = f(a) - m * a, p = Plane(480, 400, [-3, 3], [-5, 5]); let s = p.grid() + p.axes();
  s += curve(p, f, '#8b55c9') + line(p, -3, m * -3 + n, 3, m * 3 + n, '#e2483d', 3) + fdot(p, a, f(a), '#e2483d');
  return { svg: svgWrap(480, 400, s), eq: `y = ${pS([n, m])}`, note: `곡선 y = x^3 − 3x 위의 점 (${N(a)}, ${N(r2(f(a)))})<br>기울기 f′(${N(a)}) = 3(${N(a)})^2 − 3 = <b>${N(r2(m))}</b><br>접선: y − f(a) = f′(a)(x − a)` };
});

/* 6. 평균값 정리 */
LABS.mvt = (root, o) => labFrame(root, sl('a', '구간 왼쪽 a', -2, 0, 0.5, -1.5, '#2f6fdb') + sl('b', '구간 오른쪽 b', 0.5, 2.5, 0.5, 2, '#2f6fdb'), v => {
  const c = [0, -2, 0, 0.5], f = x => pv(c, x), a = v.a, b = v.b, m = (f(b) - f(a)) / (b - a), p = Plane(480, 400, [-3, 3], [-4, 5]); let s = p.grid() + p.axes();
  s += curve(p, f, '#8b55c9') + line(p, a, f(a), b, f(b), '#2f6fdb', 3) + fdot(p, a, f(a), '#2f6fdb') + fdot(p, b, f(b), '#2f6fdb');
  const cs = []; const D = (m + 2) / 1.5; if (D >= 0) [Math.sqrt(D), -Math.sqrt(D)].forEach(x => { if (x > a && x < b) cs.push(x); });
  cs.forEach(x => s += line(p, x - 1.2, f(x) - 1.2 * m, x + 1.2, f(x) + 1.2 * m, '#e2483d', 3) + fdot(p, x, f(x), '#e2483d'));
  return { svg: svgWrap(480, 400, s), eq: `{f(b) − f(a)|b − a} = f′(c)`, note: `파랑(할선) 기울기 = <b>${N(r2(m))}</b><br>구간 안에서 기울기가 똑같은 접선(빨강) ${cs.length}개: c = ${cs.map(x => N(r2(x))).join(', ')}<br>f(a) = f(b) 인 특별한 경우가 <b>롤의 정리</b> (f′(c) = 0).` };
});

/* 7. 삼차함수 개형·극값 */
LABS.cubic = (root, o) => labFrame(root, sl('b', 'x² 계수 b', -3, 3, 0.5, 0, '#2f6fdb') + sl('c', 'x 계수 c', -4, 4, 0.5, -3, '#3aa655') + sl('d', '상수 d', -3, 3, 0.5, 0, '#f08a1c'), v => {
  const c = [v.d, v.c, v.b, 1], f = x => pv(c, x), p = Plane(480, 400, [-3.5, 3.5], [-7, 7]); let s = p.grid() + p.axes();
  s += curve(p, f, '#8b55c9');
  const A = 3, B = 2 * v.b, C = v.c, D = B * B - 4 * A * C; let note;
  if (D > 0) { const x1 = (-B - Math.sqrt(D)) / (2 * A), x2 = (-B + Math.sqrt(D)) / (2 * A); s += fdot(p, x1, f(x1), '#e2483d') + fdot(p, x2, f(x2), '#2f6fdb') + T(p.X(x1), p.Y(f(x1)) - 14, '극대', { fs: 13, c: '#e2483d', w: 800 }) + T(p.X(x2), p.Y(f(x2)) + 24, '극소', { fs: 13, c: '#2f6fdb', w: 800 });
    note = `f′(x) = 0 의 근이 두 개 (판별식 > 0)<br>극댓값 f(${N(r2(x1))}) = <b>${N(r2(f(x1)))}</b>, 극솟값 f(${N(r2(x2))}) = <b>${N(r2(f(x2)))}</b><br>f′ 가 + → − 로 바뀌면 극대, − → + 면 극소.`; }
  else note = `f′(x) = ${pS([C, B, A])} 의 판별식 ≤ 0 → f′(x) ≥ 0<br><b>극값이 없어</b>. 계속 증가하는 그래프.`;
  return { svg: svgWrap(480, 400, s), eq: `f(x) = ${pS(c)}`, note };
});

/* 8. 속도·가속도 */
LABS.motion = (root, o) => labFrame(root, sl('t', '시각 t', 0, 4.5, 0.1, 0.5, '#e2483d'), v => {
  const c = [0, 9, -6, 1], x = t => pv(c, t), vv = t => pv(pd(c), t), ac = t => pv(pd(pd(c)), t), T0 = v.t;
  const p = Plane(480, 260, [-0.3, 4.7], [-1, 6]); let s = p.grid() + p.axes(false); for (let k = 1; k <= 4; k++) s += T(p.X(k), p.Y(0) + 16, String(k), { fs: 12, c: '#8a8f9c' });
  s += curve(p, x, '#8b55c9', 4, 0, 4.6) + fdot(p, T0, x(T0), '#e2483d') + T(p.X(0) + 10, 20, '위치 x(t)', { a: 'start', fs: 14, c: '#8b55c9', w: 800 });
  const nl = 330, X = u => 40 + u * 70; let r = `<line x1="20" y1="${nl}" x2="460" y2="${nl}" stroke="#6b7080" stroke-width="2"/>`; for (let u = 0; u <= 5; u++) r += `<line x1="${X(u)}" y1="${nl - 6}" x2="${X(u)}" y2="${nl + 6}" stroke="#6b7080"/>` + T(X(u), nl + 24, String(u), { fs: 12, c: '#8a8f9c' });
  const V = vv(T0); r += `<circle cx="${X(x(T0))}" cy="${nl}" r="12" fill="#e2483d"/>` + (Math.abs(V) > 0.1 ? `<line x1="${X(x(T0))}" y1="${nl - 26}" x2="${X(x(T0)) + V * 6}" y2="${nl - 26}" stroke="#e2483d" stroke-width="4" marker-end="url(#ar)"/>` : '');
  r += `<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#e2483d"/></marker></defs>` + T(20, 300, '수직선 위의 점 P', { a: 'start', fs: 13, c: '#646a7a' });
  const dir = V > 0.05 ? '오른쪽으로' : V < -0.05 ? '왼쪽으로' : '멈춤 (방향 바뀜)';
  return { svg: svgWrap(480, 370, s + r), eq: `x(t) = t^3 − 6t^2 + 9t`, note: `속도 v = x′(t) = 3t^2 − 12t + 9 = <b>${N(r2(V))}</b> → ${dir}<br>가속도 a = v′(t) = 6t − 12 = <b>${N(r2(ac(T0)))}</b><br>t = 1, 3 에서 v = 0: 점 P 가 방향을 바꿔.` };
});

/* 9. 부정적분: +C 가족 */
LABS.antider = (root, o) => labFrame(root, sl('C', '적분상수 C', -3, 3, 0.5, 0, '#e2483d') + sl('x', '점 x', -2, 2, 0.5, 1, '#2f6fdb'), v => {
  const p = Plane(480, 400, [-2.5, 2.5], [-4, 6]); let s = p.grid() + p.axes(); const X = v.x;
  for (let k = -3; k <= 3; k++) s += curve(p, x => x * x + k, k === v.C ? '#8b55c9' : '#e2dcef', k === v.C ? 4 : 2);
  for (let k = -3; k <= 3; k++) { const y = X * X + k; s += line(p, X - 0.5, y - X, X + 0.5, y + X, k === v.C ? '#e2483d' : '#f3c5c1', k === v.C ? 3 : 1.5); }
  return { svg: svgWrap(480, 400, s), eq: `∫ 2x dx = x^2 + C`, note: `C 가 달라도 미분하면 모두 2x. 그래서 x = ${N(X)} 에서 <b>기울기 ${N(2 * X)}</b> 로 같아 (빨간 선이 모두 평행).<br>부정적분은 하나가 아니라 <b>위아래로 옮긴 가족</b>. 그래서 + C!` };
});

/* 10. 구분구적법(넓이 근사) */
LABS.riemann = (root, o) => labFrame(root, sl('n', '직사각형 개수 n', 2, 40, 1, 5, '#8b55c9') + btns('k', [['r', '오른쪽 끝'], ['l', '왼쪽 끝']], 'r'), (v, g) => {
  const n = v.n, f = x => x * x, p = Plane(480, 400, [-0.2, 2.3], [-0.4, 4.6]); let s = p.grid(0.5) + p.axes(false); const w = 2 / n; let S = 0;
  for (let i = 0; i < n; i++) { const xl = i * w, xs = g.k === 'r' ? xl + w : xl, h = f(xs); S += h * w; s += `<rect x="${p.X(xl)}" y="${p.Y(h)}" width="${p.X(xl + w) - p.X(xl)}" height="${p.Y(0) - p.Y(h)}" fill="#8b55c944" stroke="#8b55c9" stroke-width="${n > 20 ? 0.5 : 1.5}"/>`; }
  s += curve(p, f, '#e2483d', 4, 0, 2.2) + T(p.X(1), p.Y(0) + 16, '1', { fs: 12, c: '#8a8f9c' }) + T(p.X(2), p.Y(0) + 16, '2', { fs: 12, c: '#8a8f9c' });
  return { svg: svgWrap(480, 400, s), eq: `∫_0^2 x^2 dx = {8|3} ≈ 2.667`, note: `직사각형 ${n}개 넓이 합 ≈ <b>${S.toFixed(3)}</b><br>n 을 키우면 참값 {8|3} 에 가까워져 (${g.k === 'r' ? '위에서' : '아래에서'}).<br>이 극한이 바로 <b>정적분</b>.` };
});

/* 11. 넓이 (곡선과 x축 / 두 곡선) */
LABS.area = (root, o) => {
  if (o.mode === 'two') return labFrame(root, sl('k', '직선 y = kx 의 k', 0.5, 3, 0.5, 2, '#2f6fdb'), v => {
    const k = v.k, f = x => x * x, g = x => k * x, p = Plane(480, 400, [-1, 3.5], [-1, 9]); let s = p.grid() + p.axes();
    let d = `M${p.X(0)} ${p.Y(0)}`; for (let i = 0; i <= 60; i++) { const x = k * i / 60; d += `L${p.X(x)} ${p.Y(g(x))}`; } for (let i = 60; i >= 0; i--) { const x = k * i / 60; d += `L${p.X(x)} ${p.Y(f(x))}`; }
    s += `<path d="${d}z" fill="#8b55c955"/>` + curve(p, f, '#8b55c9') + curve(p, g, '#2f6fdb', 3);
    return { svg: svgWrap(480, 400, s), eq: `S = ∫_0^(${N(k)}) (${k === 1 ? '' : N(k)}x − x^2) dx = ${fracN(Math.round(8 * k ** 3), 48)}`, note: `교점 x = 0, ${N(k)}. 위 함수 − 아래 함수를 적분.<br>넓이 = <b>${N(r2(k ** 3 / 6))}</b><br>포물선과 직선 사이 넓이는 |a|(β − α)^3 ÷ 6 공식도 있어.` };
  });
  return labFrame(root, sl('b', '오른쪽 끝 b', 0.5, 3, 0.5, 3, '#e2483d'), v => {
    const f = x => x * x - 2 * x, b = v.b, p = Plane(480, 400, [-1, 3.5], [-2, 4]); let s = p.grid() + p.axes(); let pos = 0, neg = 0;
    const sh = (a, c, col) => { let d = `M${p.X(a)} ${p.Y(0)}`; for (let i = 0; i <= 40; i++) { const x = a + (c - a) * i / 40; d += `L${p.X(x)} ${p.Y(f(x))}`; } return `<path d="${d}L${p.X(c)} ${p.Y(0)}z" fill="${col}"/>`; };
    const F = x => x ** 3 / 3 - x * x; s += sh(0, Math.min(b, 2), '#2f6fdb55'); neg = F(Math.min(b, 2)); if (b > 2) { s += sh(2, b, '#e2483d55'); pos = F(b) - F(2); }
    s += curve(p, f, '#8b55c9');
    return { svg: svgWrap(480, 400, s), eq: `y = x^2 − 2x`, note: `∫_0^${N(b)} f(x) dx = <b>${N(r2(F(b)))}</b> (아래쪽은 음수로 계산돼)<br>넓이 = |${N(r2(neg))}|${b > 2 ? ` + ${N(r2(pos))}` : ''} = <b>${N(r2(Math.abs(neg) + pos))}</b><br>x축 아래 부분은 <b>절댓값</b>을 씌워서 더해.` };
  });
};

/* 12. 속도 그래프와 거리 */
LABS.vdist = (root, o) => labFrame(root, sl('T', '끝 시각 t', 0.5, 5, 0.5, 4, '#e2483d'), v => {
  const vf = t => 3 - t * 1, Tn = v.T, p = Plane(480, 360, [-0.3, 5.5], [-3, 4]); let s = p.grid() + p.axes();
  const sh = (a, c, col) => { if (c <= a) return ''; return `<path d="M${p.X(a)} ${p.Y(0)}L${p.X(a)} ${p.Y(vf(a))}L${p.X(c)} ${p.Y(vf(c))}L${p.X(c)} ${p.Y(0)}z" fill="${col}"/>`; };
  s += sh(0, Math.min(Tn, 3), '#2f6fdb55') + sh(3, Tn, '#e2483d55') + curve(p, vf, '#8b55c9', 4, 0, 5.5);
  const X = t => 3 * t - t * t / 2, disp = X(Tn), dist = Tn <= 3 ? X(Tn) : X(3) + (X(3) - X(Tn));
  return { svg: svgWrap(480, 360, s), eq: `v(t) = 3 − t`, note: `위치의 변화량 = ∫_0^${N(Tn)} v(t) dt = <b>${N(r2(disp))}</b> (파랑 − 빨강)<br>움직인 거리 = ∫_0^${N(Tn)} |v(t)| dt = <b>${N(r2(dist))}</b> (파랑 + 빨강)<br>t = 3 에서 방향이 바뀌어.` };
});
