/* 실험대 틀 (미적분Ⅱ · 기하 처음 만든 것) */
'use strict';
const E_ = Math.E;
const dots = (p, pts, c = '#4b5a6e', r = 4) => pts.map(([x, y]) => `<circle cx="${p.X(x)}" cy="${p.Y(y)}" r="${r}" fill="${c}"/>`).join('');
const arrowDef9 = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
const arr = (p, x1, y1, x2, y2, c, id, w = 4) => `<line x1="${p.X(x1)}" y1="${p.Y(y1)}" x2="${p.X(x2)}" y2="${p.Y(y2)}" stroke="${c}" stroke-width="${w}" marker-end="url(#${id})"/>`;

/* 1. 수열의 극한 */
LABS.seqlim = (root, o) => {
  if (o.mode === 'geo') return labFrame(root, sl('r', '공비 r', -1.5, 1.5, 0.05, 0.7, '#4b5a6e'), v => {
    const r = v.r, p = Plane(520, 360, [0, 21], [-3, 3]); let s = p.axes(false); const pts = []; for (let n = 1; n <= 20; n++) pts.push([n, r ** n]);
    s += line(p, 0, 1, 21, 1, '#c9c3b5', 1, '4 4') + line(p, 0, -1, 21, -1, '#c9c3b5', 1, '4 4') + dots(p, pts.filter(q => Math.abs(q[1]) < 3.2), '#4b5a6e', 5) + T(p.X(20), p.Y(0) + 18, 'n = 20', { fs: 12, c: '#8a8f9c' });
    const st = r > 1 ? '∞ 로 발산' : r === 1 ? '1 로 수렴' : Math.abs(r) < 1 ? '0 으로 수렴' : '진동 (발산)';
    return { svg: svgWrap(520, 360, s), eq: `lim_(n→∞) (${N(r2(r))})^n : ${st}`, note: `등비수열 r^n 의 극한은 r 의 크기로 정해져.<br>−1 < r < 1 → 0, r = 1 → 1<br>r > 1 → ∞, r ≤ −1 → 진동<br>수렴 조건: <b>−1 < r ≤ 1</b>` };
  });
  if (o.mode === 'series') return labFrame(root, sl('n', '더한 항 수 n', 1, 30, 1, 5, '#4b5a6e') + btns('k', [['tel', '1/(k(k+1)) 의 합'], ['har', '1/k 의 합']], 'tel'), (v, g) => {
    const tel = g.k === 'tel', n = v.n, p = Plane(520, 360, [0, 31], [-0.3, tel ? 1.4 : 4.4]); let s = p.axes(false), S = 0; const pts = [];
    for (let k = 1; k <= 30; k++) { S += tel ? 1 / (k * (k + 1)) : 1 / k; if (k <= n) pts.push([k, S]); }
    let Sn = pts[pts.length - 1][1]; if (tel) s += line(p, 0, 1, 31, 1, '#e2483d', 2, '6 5') + T(p.X(30.5), p.Y(1) - 8, '1', { a: 'end', fs: 14, c: '#e2483d', w: 800 });
    s += dots(p, pts, '#4b5a6e', 5);
    return { svg: svgWrap(520, 360, s), eq: `S_(${n}) = ${Sn.toFixed(4)}`, note: tel ? `{1|k(k + 1)} = {1|k} − {1|k + 1} 로 쪼개면 사이가 지워져.<br>S_n = 1 − {1|n + 1} → <b>1</b> 로 수렴` : `{1|k} → 0 인데도 합은 <b>∞ 로 발산</b>해 (천천히 커져).<br>그러니까 a_n → 0 이어도 급수가 수렴한다는 보장은 없어.` };
  });
  if (o.mode === 'geoser') return labFrame(root, sl('n', '더한 항 수 n', 1, 10, 1, 3, '#4b5a6e'), v => {
    const n = v.n; let s = `<rect x="20" y="20" width="320" height="320" fill="#fff" stroke="#1d2230" stroke-width="2"/>`, x = 20, y = 20, w = 320, h = 320, S = 0;
    for (let k = 1; k <= n; k++) { S += 1 / 2 ** k; const c = ['#4b5a6e', '#e2483d', '#2f6fdb', '#3aa655', '#f08a1c', '#8b55c9'][(k - 1) % 6];
      if (k % 2) { s += `<rect x="${x}" y="${y}" width="${w / 2}" height="${h}" fill="${c}" opacity=".75"/>`; if (k <= 4) s += T(x + w / 4, y + h / 2, `{1|${2 ** k}}`.replace(/\{(\d+)\|(\d+)\}/, '$1/$2'), { fs: 16 - k * 2, c: '#fff', w: 800 }); x += w / 2; w /= 2; }
      else { s += `<rect x="${x}" y="${y}" width="${w}" height="${h / 2}" fill="${c}" opacity=".75"/>`; if (k <= 4) s += T(x + w / 2, y + h / 4 + 5, `1/${2 ** k}`, { fs: 16 - k * 2, c: '#fff', w: 800 }); y += h / 2; h /= 2; } }
    return { svg: svgWrap(360, 360, s), eq: `{1|2} + {1|4} + … + {1|${2 ** n}} = ${S.toFixed(4)}`, note: `넓이 1 인 정사각형을 반씩 계속 칠해.<br>아무리 더해도 1 을 넘지 않고 <b>1 에 가까워져</b>.<br>등비급수 $\\dfrac{a}{1 - r} = \\dfrac{1/2}{1 - 1/2} = 1$` };
  });
  return labFrame(root, sl('n', '항의 번호 n 까지', 1, 40, 1, 10, '#4b5a6e') + btns('k', [['a', '(2n+1)/(n+1)'], ['b', '(−1)ⁿ/n'], ['c', 'n²/(n+1)']], 'a'), (v, g) => {
    const f = { a: n => (2 * n + 1) / (n + 1), b: n => (-1) ** n / n, c: n => n * n / (n + 1) }[g.k], yr = { a: [-0.2, 2.6], b: [-1.2, 1.2], c: [-1, 40] }[g.k], p = Plane(520, 360, [0, 41], yr); let s = p.axes(false);
    const L = { a: 2, b: 0, c: null }[g.k]; if (L !== null) s += line(p, 0, L, 41, L, '#e2483d', 2, '6 5');
    const pts = []; for (let n = 1; n <= v.n; n++) pts.push([n, f(n)]); s += dots(p, pts, '#4b5a6e', 5);
    return { svg: svgWrap(520, 360, s), eq: `a_(${v.n}) = ${N(r2(f(v.n)))}`, note: L !== null ? `n 이 커질수록 a_n 이 <b>${L}</b> 에 한없이 가까워져 → 수렴, 극한값 ${L}.<br>${g.k === 'a' ? '분모·분자를 n 으로 나누면 $\\dfrac{2 + \\frac{1}{n}}{1 + \\frac{1}{n}} \\to 2$' : '부호가 바뀌어도 크기가 0 으로 가면 0 에 수렴'}` : `한없이 커져 → <b>∞ 로 발산</b>.<br>분자 차수 > 분모 차수면 발산해.` };
  });
};

/* 2. e 와 지수·로그 미분 */
LABS.edef = (root, o) => {
  if (o.mode === 'slope') return labFrame(root, sl('a', '밑 a', 1.5, 4, 0.01, 2, '#4b5a6e'), v => {
    const a = v.a, f = x => a ** x, m = Math.log(a), p = Plane(520, 380, [-3, 2.5], [-1, 7]); let s = p.grid() + p.axes();
    s += curve(p, x => E_ ** x, '#c9c3b5', 2) + curve(p, f, '#4b5a6e', 4) + line(p, -3, 1 - 3 * m, 2.5, 1 + 2.5 * m, '#e2483d', 3) + fdot(p, 0, 1, '#e2483d');
    return { svg: svgWrap(520, 380, s), eq: `(0, 1) 에서 접선 기울기 = ln ${N(r2(a))} ≈ ${r2(m)}`, note: `y = a^x 의 (0, 1) 에서 기울기가 <b>딱 1</b> 이 되는 밑이 e ≈ 2.718.<br>회색 곡선이 y = e^x. 슬라이더를 2.72 근처로 맞춰 봐.<br>그래서 (e^x)′ = e^x, (a^x)′ = a^x ln a` };
  });
  return labFrame(root, sl('n', 'n', 1, 200, 1, 5, '#4b5a6e'), v => {
    const p = Plane(520, 360, [0, 205], [1.9, 2.8]); let s = p.grid(20) + line(p, 0, E_, 205, E_, '#e2483d', 2, '6 5') + T(p.X(203), p.Y(E_) - 8, 'e ≈ 2.718', { a: 'end', fs: 14, c: '#e2483d', w: 800 }); const pts = [];
    for (let n = 1; n <= v.n; n++) pts.push([n, (1 + 1 / n) ** n]); s += dots(p, pts, '#4b5a6e', 3) + T(p.X(4), p.Y(2) + 4, '2', { a: 'start', fs: 12, c: '#8a8f9c' });
    return { svg: svgWrap(520, 360, s), eq: `(1 + {1|${v.n}})^${v.n} = ${((1 + 1 / v.n) ** v.n).toFixed(5)}`, note: `n 을 키우면 2.71828… 에 가까워져. 이 값이 <b>e</b>.<br>e 를 밑으로 하는 로그가 자연로그 ln x.<br>(ln x)′ = {1|x}` };
  });
};

/* 3. 삼각함수의 미분 */
LABS.trigd = (root, o) => {
  if (o.mode === 'lim') return labFrame(root, sl('t', '각 x (라디안)', 0.05, 1.5, 0.01, 0.8, '#4b5a6e'), v => {
    const t = v.t, p = Plane(420, 420, [-0.2, 1.3], [-0.2, 1.3]); let s = p.axes(false);
    s += `<path d="M${p.X(1)} ${p.Y(0)} A ${p.X(1) - p.X(0)} ${p.Y(0) - p.Y(1)} 0 0 0 ${p.X(0)} ${p.Y(1)}" fill="none" stroke="#c9c3b5" stroke-width="2"/>`;
    const c = Math.cos(t), sn = Math.sin(t); let d = `M${p.X(1)} ${p.Y(0)}`; for (let i = 0; i <= 30; i++) d += `L${p.X(Math.cos(t * i / 30))} ${p.Y(Math.sin(t * i / 30))}`;
    s += line(p, 0, 0, c, sn, '#1d2230', 2) + `<path d="${d}" stroke="#2f6fdb" stroke-width="5" fill="none"/>` + line(p, c, 0, c, sn, '#e2483d', 5) + fdot(p, c, sn, '#1d2230');
    return { svg: svgWrap(420, 420, s), eq: `{sin x|x} = {${sn.toFixed(3)}|${t.toFixed(3)}} = ${(sn / t).toFixed(4)}`, note: `빨간 선분 = sin x, 파란 호 = x (반지름 1).<br>x 가 0 에 가까워지면 둘의 길이가 거의 같아져.<br>lim_(x→0) {sin x|x} = <b>1</b> → (sin x)′ = cos x 의 출발점` };
  });
  return labFrame(root, sl('a', '접점 x = a', -3.1, 3.1, 0.05, 0.8, '#e2483d') + btns('k', [['s', 'sin x'], ['c', 'cos x']], 's'), (v, g) => {
    const sinM = g.k === 's', f = sinM ? Math.sin : Math.cos, df = sinM ? Math.cos : (x => -Math.sin(x)), a = v.a, m = df(a), p = Plane(520, 400, [-PI - 0.3, PI + 0.3], [-1.6, 1.6]); let s = p.grid(PI / 2) + p.axes(false) + piAxes(p);
    s += curve(p, df, '#e2483d55', 3) + curve(p, f, '#4b5a6e', 4) + line(p, a - 1.2, f(a) - 1.2 * m, a + 1.2, f(a) + 1.2 * m, '#e2483d', 3) + fdot(p, a, f(a), '#e2483d') + fdot(p, a, m, '#e2483d');
    return { svg: svgWrap(520, 400, s), eq: `(${sinM ? 'sin' : 'cos'} x)′ = ${sinM ? 'cos x' : '−sin x'}`, note: `x = ${N(r2(a))} 에서 접선 기울기 = <b>${N(r2(m))}</b><br>연한 빨간 곡선이 도함수. 기울기 점이 그 위를 따라 움직여.<br>(tan x)′ = sec^2 x` };
  });
};

/* 4. 합성함수 미분 */
LABS.chain = (root, o) => labFrame(root, sl('k', '안쪽 g(x) = kx 의 k', 0.5, 3, 0.25, 2, '#2f6fdb') + sl('a', '접점 x = a', -1.5, 1.5, 0.05, 0.5, '#e2483d'), v => {
  const k = v.k, a = v.a, f = x => Math.sin(k * x), m = k * Math.cos(k * a), p = Plane(520, 400, [-PI / 2 - 0.2, PI / 2 + 0.2], [-1.6, 1.6]); let s = p.grid(0.5) + p.axes();
  s += curve(p, Math.sin, '#c9c3b5', 2) + curve(p, f, '#4b5a6e', 4) + line(p, a - 0.8, f(a) - 0.8 * m, a + 0.8, f(a) + 0.8 * m, '#e2483d', 3) + fdot(p, a, f(a), '#e2483d');
  return { svg: svgWrap(520, 400, s), eq: `{d|dx} sin(${N(k)}x) = ${N(k)} cos(${N(k)}x)`, note: `바깥 미분 cos(${N(k)}x) × 안쪽 미분 <b>${N(k)}</b><br>x = ${N(r2(a))} 에서 기울기 = ${N(r2(m))}<br>k 배 빨리 출렁이니까 기울기도 k 배 (회색은 sin x).` };
});

/* 5. 매개변수 미분 */
LABS.param = (root, o) => labFrame(root, sl('t', '매개변수 t', 0.1, 6.2, 0.05, 0.8, '#4b5a6e') + btns('k', [['c', '원 x = cos t, y = sin t'], ['e', '타원 x = 2cos t, y = sin t']], 'c'), (v, g) => {
  const A = g.k === 'c' ? 1 : 2, t = v.t, x = A * Math.cos(t), y = Math.sin(t), dx = -A * Math.sin(t), dy = Math.cos(t), p = Plane(520, 400, [-2.6, 2.6], [-2, 2]); let s = p.grid(0.5) + p.axes();
  s += `<ellipse cx="${p.X(0)}" cy="${p.Y(0)}" rx="${p.X(A) - p.X(0)}" ry="${p.Y(0) - p.Y(1)}" fill="none" stroke="#4b5a6e" stroke-width="4"/>`;
  if (Math.abs(dx) > 0.02) { const m = dy / dx; s += line(p, x - 1.5, y - 1.5 * m, x + 1.5, y + 1.5 * m, '#e2483d', 3); } else s += line(p, x, -2, x, 2, '#e2483d', 3);
  s += line(p, 0, 0, x, y, '#8a8f9c', 1.5, '4 4') + fdot(p, x, y, '#e2483d');
  return { svg: svgWrap(520, 400, s), eq: `$\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$ = ${Math.abs(dx) > 0.02 ? N(r2(dy / dx)) : '없음 (세로 접선)'}`, note: `dx/dt = ${N(r2(dx))}, dy/dt = ${N(r2(dy))}<br>y 를 x 의 식으로 안 풀어도 <b>t 로 각각 미분해서 나누면</b> 기울기가 나와.<br>음함수 x^2 + y^2 = 1 로 미분해도 {dy|dx} = −{x|y} 로 같아.` };
});

/* 6. 오목·볼록과 변곡점 */
LABS.concav = (root, o) => labFrame(root, sl('a', '점 x = a', -2.4, 2.4, 0.05, -1.5, '#e2483d') + sl('b', 'f(x) = x^3 + bx^2 − 3x 의 b', -2, 2, 0.5, 0, '#4b5a6e'), v => {
  const b = v.b, c = [0, -3, b, 1], f = x => pv(c, x), d1 = x => pv(pd(c), x), d2 = x => pv(pd(pd(c)), x), a = v.a, ip = -b / 3, p = Plane(520, 400, [-3, 3], [-7, 7]); let s = p.grid() + p.axes();
  s += `<rect x="0" y="0" width="${p.X(ip)}" height="400" fill="#2f6fdb10"/><rect x="${p.X(ip)}" y="0" width="${520 - p.X(ip)}" height="400" fill="#e2483d10"/>`;
  s += curve(p, f, '#c9c3b5', 4, -3, 3) + curve(p, f, '#2f6fdb', 4, -3, ip) + curve(p, f, '#e2483d', 4, ip, 3) + line(p, a - 1, f(a) - d1(a), a + 1, f(a) + d1(a), '#1d2230', 2) + fdot(p, a, f(a), '#1d2230') + fdot(p, ip, f(ip), '#f08a1c');
  s += T(p.X(ip) - 60, 24, '위로 볼록', { fs: 14, c: '#2f6fdb', w: 800 }) + T(p.X(ip) + 60, 24, '아래로 볼록', { fs: 14, c: '#e2483d', w: 800 });
  return { svg: svgWrap(520, 400, s), eq: `f″(${N(r2(a))}) = ${N(r2(d2(a)))}`, note: `f″ < 0 → 위로 볼록 (파랑), f″ > 0 → 아래로 볼록 (빨강)<br>바뀌는 점 x = ${N(r2(ip))} 이 <b>변곡점</b> (주황).<br>접선을 움직여 보면 기울기가 줄다가 늘어나.` };
});

/* 7. 적분법 */
LABS.intg = (root, o) => {
  if (o.mode === 'part') return labFrame(root, sl('b', 'x 의 끝 b', 1.2, 3, 0.1, 2.5, '#4b5a6e'), v => {
    const b = v.b, u = x => Math.log(x), p = Plane(460, 400, [-0.3, 3.3], [-0.2, 1.4]); let s = p.grid(0.5) + p.axes(false); const ub = u(b);
    let d1 = `M${p.X(1)} ${p.Y(0)}`; for (let i = 0; i <= 40; i++) { const x = 1 + (b - 1) * i / 40; d1 += `L${p.X(x)} ${p.Y(u(x))}`; } d1 += `L${p.X(b)} ${p.Y(0)}z`;
    let d2 = `M${p.X(0)} ${p.Y(0)}L${p.X(1)} ${p.Y(0)}`; for (let i = 0; i <= 40; i++) { const x = 1 + (b - 1) * i / 40; d2 += `L${p.X(x)} ${p.Y(u(x))}`; } d2 += `L${p.X(0)} ${p.Y(ub)}z`;
    s += `<path d="${d1}" fill="#e2483d55"/><path d="${d2}" fill="#2f6fdb44"/>` + curve(p, u, '#4b5a6e', 4, 0.6, 3.3) + line(p, 0, ub, b, ub, '#1d2230', 1.5, '4 4') + line(p, b, 0, b, ub, '#1d2230', 1.5, '4 4');
    const A = b * ub - b + 1;
    return { svg: svgWrap(460, 400, s), eq: `∫_1^(${N(r2(b))}) ln x dx = ${r2(A)}`, note: `직사각형 b × ln b 에서 파란 부분 (∫ x dy) 을 빼면 빨간 부분.<br>이게 부분적분: ∫ u v′ dx = uv − ∫ u′ v dx<br>∫ ln x dx = x ln x − x + C` };
  });
  if (o.mode === 'riem') return labFrame(root, sl('n', '나눈 개수 n', 2, 50, 1, 6, '#4b5a6e'), v => {
    const n = v.n, f = x => x * x, p = Plane(460, 400, [-0.15, 1.2], [-0.12, 1.15]); let s = p.grid(0.25) + p.axes(false); let S = 0;
    for (let k = 1; k <= n; k++) { const h = f(k / n); S += h / n; s += `<rect x="${p.X((k - 1) / n)}" y="${p.Y(h)}" width="${p.X(1 / n) - p.X(0)}" height="${p.Y(0) - p.Y(h)}" fill="#4b5a6e44" stroke="#4b5a6e" stroke-width="${n > 25 ? 0.4 : 1.2}"/>`; }
    s += curve(p, f, '#e2483d', 4, 0, 1.08) + T(p.X(1), p.Y(0) + 16, '1', { fs: 12, c: '#8a8f9c' });
    return { svg: svgWrap(460, 400, s), eq: `Σ_(k=1)^(${n}) ({k|${n}})^2 {1|${n}} = ${S.toFixed(4)}`, note: `n → ∞ 이면 lim_(n→∞) Σ_(k=1)^n ({k|n})^2 {1|n} = ∫_0^1 x^2 dx = <b>{1|3}</b><br>{k|n} → x, {1|n} → dx 로 바뀌어.` };
  });
  if (o.mode === 'vol') return labFrame(root, sl('n', '자른 조각 수', 2, 40, 1, 6, '#4b5a6e') + btns('k', [['cone', '원뿔 (r = x)'], ['para', 'y = √x 회전']], 'cone'), (v, g) => {
    const n = v.n, cone = g.k === 'cone', R = cone ? (x => x / 2) : (x => Math.sqrt(x)), H = cone ? 4 : 4, p = Plane(520, 380, [-0.5, 4.6], [-2.4, 2.4]); let s = p.grid(1) + p.axes(false), V = 0;
    for (let k = 0; k < n; k++) { const x = (k + 1) * H / n, r = R(x), w = H / n; V += PI * r * r * w; s += `<rect x="${p.X(x - w)}" y="${p.Y(r)}" width="${p.X(w) - p.X(0)}" height="${p.Y(-r) - p.Y(r)}" fill="#4b5a6e33" stroke="#4b5a6e" stroke-width="${n > 20 ? 0.4 : 1}"/><ellipse cx="${p.X(x)}" cy="${p.Y(0)}" rx="${Math.max(2, (p.X(w) - p.X(0)) * 0.3)}" ry="${p.Y(-r) - p.Y(0)}" fill="#2f6fdb22" stroke="#2f6fdb" stroke-width="1"/>`; }
    s += curve(p, R, '#e2483d', 3, 0, 4) + curve(p, x => -R(x), '#e2483d', 3, 0, 4);
    const exact = cone ? PI * 16 / 12 * 4 / 4 * 1 : PI * 8; const ex = cone ? `{16|3}π` : `8π`; const exv = cone ? 16 * PI / 3 : 8 * PI;
    return { svg: svgWrap(520, 380, s), eq: `V = ∫_0^4 π${cone ? '({x|2})^2' : '(√x)^2'} dx = ${ex} ≈ ${r2(exv)}`, note: `단면 넓이 S(x) = π r^2 를 x 방향으로 쌓아.<br>원판 ${n}개 부피 합 ≈ <b>${r2(V)}</b><br>조각을 늘리면 참값 ${ex} 에 가까워져.` };
  });
  return labFrame(root, sl('a', '끝 a', 0.3, 1.7, 0.05, 1.2, '#4b5a6e'), v => {
    const a = v.a, f = x => 2 * x * Math.cos(x * x), g = u => Math.cos(u), ga = a * a, val = Math.sin(ga);
    const p1 = Plane(250, 340, [-0.2, 1.9], [-2.2, 2.2]), p2 = Plane(250, 340, [-0.2, 3.1], [-2.2, 2.2]); const fill = (p, h, b) => { let d = `M${p.X(0)} ${p.Y(0)}`; for (let i = 0; i <= 60; i++) { const x = b * i / 60; d += `L${p.X(x)} ${p.Y(h(x))}`; } return `<path d="${d}L${p.X(b)} ${p.Y(0)}z" fill="#4b5a6e44"/>`; };
    const s1 = p1.axes(false) + fill(p1, f, a) + curve(p1, f, '#e2483d', 3) + T(125, 20, 'y = 2x cos(x^2)'.replace('^2', '²'), { fs: 13, c: '#e2483d', w: 800 });
    const s2 = p2.axes(false) + fill(p2, g, ga) + curve(p2, g, '#2f6fdb', 3) + T(125, 20, 'y = cos u', { fs: 13, c: '#2f6fdb', w: 800 });
    return { svg: svgWrap(520, 340, `<svg x="0" width="250" height="340" viewBox="0 0 250 340">${s1}</svg><svg x="270" width="250" height="340" viewBox="0 0 250 340">${s2}</svg>`), eq: `∫_0^(${N(r2(a))}) 2x cos(x^2) dx = ∫_0^(${N(r2(ga))}) cos u du = ${r2(val)}`, note: `u = x^2 로 치환하면 du = 2x dx.<br>x 가 0 ~ ${N(r2(a))} 이면 u 는 0 ~ ${N(r2(ga))}.<br>두 그림의 <b>칠한 넓이(부호 포함)가 같아</b>. 끝값도 함께 바꿔야 해!` };
  });
};

/* 8. 이차곡선 */
LABS.conic = (root, o) => {
  const m = o.mode || 'parab';
  if (m === 'parab') return labFrame(root, sl('t', '곡선 위의 점 위치', -3, 3, 0.05, 1.5, '#e2483d') + sl('p', '초점 p', 0.5, 2, 0.25, 1, '#4b5a6e'), v => {
    const P = v.p, t = v.t, y = t * 2, x = y * y / (4 * P), pl = Plane(520, 400, [-3, 6], [-4.5, 4.5]); let s = pl.grid() + pl.axes();
    let d = ''; for (let i = 0; i <= 80; i++) { const yy = -4.5 + 9 * i / 80; d += (i ? 'L' : 'M') + pl.X(yy * yy / (4 * P)) + ' ' + pl.Y(yy); } s += `<path d="${d}" stroke="#4b5a6e" stroke-width="4" fill="none"/>`;
    s += line(pl, -P, -4.5, -P, 4.5, '#2f6fdb', 3, '6 5') + line(pl, x, y, P, 0, '#e2483d', 3) + line(pl, x, y, -P, y, '#2f6fdb', 3) + fdot(pl, P, 0, '#e2483d') + fdot(pl, x, y, '#1d2230');
    const PF = Math.hypot(x - P, y), PH = x + P;
    return { svg: svgWrap(520, 400, s), eq: `y^2 = ${N(4 * P)}x`, note: `초점 F(${N(P)}, 0), 준선 x = ${N(-P)}<br>PF = ${r2(PF)}, PH = ${r2(PH)} → <b>늘 같아</b>!<br>포물선 = 초점과 준선에서 거리가 같은 점들. y^2 = 4px` };
  });
  if (m === 'ellipse' || m === 'hyper') { const el = m === 'ellipse'; return labFrame(root, sl('t', '곡선 위의 점 위치', -3, 3, 0.02, 0.9, '#e2483d') + sl('a', 'a', el ? 2 : 1, el ? 4 : 2.5, 0.5, el ? 3 : 1.5, '#4b5a6e') + sl('b', 'b', 1, el ? 2.5 : 2.5, 0.5, 2, '#2f6fdb'), v => {
    let a = v.a, b = v.b; if (el && b >= a) b = a - 0.5; const c = el ? Math.sqrt(a * a - b * b) : Math.sqrt(a * a + b * b), pl = Plane(520, 400, [-6, 6], [-4.5, 4.5]); let s = pl.grid() + pl.axes();
    let x, y; if (el) { x = a * Math.cos(v.t); y = b * Math.sin(v.t); s += `<ellipse cx="${pl.X(0)}" cy="${pl.Y(0)}" rx="${pl.X(a) - pl.X(0)}" ry="${pl.Y(0) - pl.Y(b)}" fill="none" stroke="#4b5a6e" stroke-width="4"/>`; }
    else { x = a * Math.cosh(v.t * 0.7); y = b * Math.sinh(v.t * 0.7); [1, -1].forEach(sg => { let d = ''; for (let i = 0; i <= 80; i++) { const u = -2.2 + 4.4 * i / 80; d += (i ? 'L' : 'M') + pl.X(sg * a * Math.cosh(u)) + ' ' + pl.Y(b * Math.sinh(u)); } s += `<path d="${d}" stroke="#4b5a6e" stroke-width="4" fill="none"/>`; }); s += line(pl, -6, -6 * b / a, 6, 6 * b / a, '#8a8f9c', 1.5, '6 5') + line(pl, -6, 6 * b / a, 6, -6 * b / a, '#8a8f9c', 1.5, '6 5'); }
    s += line(pl, x, y, c, 0, '#e2483d', 3) + line(pl, x, y, -c, 0, '#2f6fdb', 3) + fdot(pl, c, 0, '#e2483d') + fdot(pl, -c, 0, '#2f6fdb') + fdot(pl, x, y, '#1d2230') + T(pl.X(c), pl.Y(0) + 20, 'F', { fs: 14, w: 800, c: '#e2483d' }) + T(pl.X(-c), pl.Y(0) + 20, 'F′', { fs: 14, w: 800, c: '#2f6fdb' });
    const d1 = Math.hypot(x - c, y), d2 = Math.hypot(x + c, y);
    return { svg: svgWrap(520, 400, s), eq: `{x^2|${N(a * a)}} ${el ? '+' : '−'} {y^2|${N(b * b)}} = 1`, note: el ? `PF + PF′ = ${r2(d1)} + ${r2(d2)} = <b>${r2(d1 + d2)}</b> = 2a (늘 일정)<br>초점 (±${r2(c)}, 0), c^2 = a^2 − b^2<br>장축 길이 2a = ${N(2 * a)}, 단축 2b = ${N(2 * b)}` : `|PF − PF′| = <b>${r2(Math.abs(d1 - d2))}</b> = 2a (늘 일정)<br>초점 (±${r2(c)}, 0), c^2 = a^2 + b^2<br>점근선 y = ±{${N(b)}|${N(a)}}x (점선)` };
  }); }
  return labFrame(root, sl('t', '접점 위치', -3, 3, 0.05, 0.8, '#e2483d'), v => {
    const a = 3, b = 2, x1 = a * Math.cos(v.t), y1 = b * Math.sin(v.t), pl = Plane(520, 400, [-5, 5], [-4, 4]); let s = pl.grid() + pl.axes();
    s += `<ellipse cx="${pl.X(0)}" cy="${pl.Y(0)}" rx="${pl.X(a) - pl.X(0)}" ry="${pl.Y(0) - pl.Y(b)}" fill="none" stroke="#4b5a6e" stroke-width="4"/>`;
    if (Math.abs(y1) > 0.02) { const f = x => (1 - x * x1 / 9) * 4 / y1; s += curve(pl, f, '#e2483d', 3); } else s += line(pl, x1, -4, x1, 4, '#e2483d', 3);
    s += fdot(pl, x1, y1, '#1d2230');
    return { svg: svgWrap(520, 400, s), eq: `{${N(r2(x1))}x|9} + {${N(r2(y1))}y|4} = 1`, note: `타원 {x^2|9} + {y^2|4} = 1 위의 점 (x_1, y_1) 에서 접선은<br><b>{x_1 x|9} + {y_1 y|4} = 1</b><br>x^2 → x_1 x, y^2 → y_1 y 로 바꾸면 끝. 포물선 y^2 = 4px 는 y_1 y = 2p(x + x_1)` };
  });
};

/* 9. 공간 (빗각 투영) */
const P3 = (x, y, z, s = 40, ox = 200, oy = 270) => [ox + (y - x * 0.55) * s, oy - (z - x * 0.35) * s];
const ln3 = (a, b, c, w = 2, d = '') => { const [x1, y1] = P3(...a), [x2, y2] = P3(...b); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''}/>`; };
const dt3 = (a, c, r = 6) => { const [x, y] = P3(...a); return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`; };
const tx3 = (a, t, o = {}) => { const [x, y] = P3(...a); return T(x + (o.dx || 8), y + (o.dy || -8), t, o); };
const axes3 = () => ln3([0, 0, 0], [5, 0, 0], '#6b7080', 1.6) + ln3([0, 0, 0], [0, 5, 0], '#6b7080', 1.6) + ln3([0, 0, 0], [0, 0, 5], '#6b7080', 1.6) + tx3([5.2, 0, 0], 'x', { it: 1, c: '#6b7080' }) + tx3([0, 5.2, 0], 'y', { it: 1, c: '#6b7080' }) + tx3([0, 0, 5.2], 'z', { it: 1, c: '#6b7080' }) + tx3([0, 0, 0], 'O', { c: '#8a8f9c', dx: -16, dy: 16, fs: 13 });
LABS.space = (root, o) => {
  if (o.mode === 'proj') return labFrame(root, sl('t', '평면과 이루는 각 θ (°)', 0, 90, 5, 40, '#e2483d') + sl('l', '선분 길이', 2, 5, 0.5, 4, '#4b5a6e'), v => {
    const th = v.t * PI / 180, L = v.l, A = [1, 0.5, 0], B = [1, 0.5 + L * Math.cos(th), L * Math.sin(th)], B2 = [1, 0.5 + L * Math.cos(th), 0];
    let s = `<polygon points="${[[-1, -1, 0], [4, -1, 0], [4, 7, 0], [-1, 7, 0]].map(q => P3(...q, 45, 150, 280).join(',')).join(' ')}" fill="#2f6fdb14" stroke="#2f6fdb" stroke-width="2"/>`;
    const Q = q => P3(...q, 45, 150, 280); const L2 = (a, b, c, w, d) => { const [x1, y1] = Q(a), [x2, y2] = Q(b); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''}/>`; };
    s += L2(A, B, '#e2483d', 5) + L2(A, B2, '#4b5a6e', 5) + L2(B, B2, '#8a8f9c', 2, '5 4');
    return { svg: svgWrap(520, 360, s), eq: `정사영 길이 = ${N(L)} cos ${v.t}° = ${r2(L * Math.cos(th))}`, note: `빨간 선분을 평면에 수직으로 비춘 그림자가 <b>정사영</b> (남색).<br>길이: l′ = l cos θ, 넓이: S′ = S cos θ<br>θ = 90° 면 점 하나로 줄어들어.` };
  });
  if (o.mode === 'pos') return labFrame(root, btns('k', [['par', '평행한 두 직선'], ['skew', '꼬인 위치'], ['perp', '삼수선']], 'skew'), (v, g) => {
    const C = [[0, 0, 0], [3, 0, 0], [3, 3, 0], [0, 3, 0], [0, 0, 3], [3, 0, 3], [3, 3, 3], [0, 3, 3]], E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    const Q = q => P3(...q, 55, 210, 300); const L2 = (a, b, c, w, d) => { const [x1, y1] = Q(a), [x2, y2] = Q(b); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''}/>`; };
    let s = E.map(([i, j]) => L2(C[i], C[j], '#c9c3b5', 2)).join(''), note = '';
    if (g.k === 'par') { s += L2(C[0], C[1], '#e2483d', 5) + L2(C[7], C[6], '#2f6fdb', 5); note = '한 평면 위에 있고 만나지 않으면 <b>평행</b>.<br>공간에서 두 직선: 만난다 / 평행 / 꼬인 위치'; }
    if (g.k === 'skew') { s += L2(C[0], C[1], '#e2483d', 5) + L2(C[2], C[6], '#2f6fdb', 5); note = '만나지도 않고 평행하지도 않으면 <b>꼬인 위치</b>.<br>같은 평면 위에 놓을 수 없어. 공간에서만 생겨.'; }
    if (g.k === 'perp') { const Pp = [0, 0, 3], O = [0, 0, 0], H = [1.5, 1.5, 0]; s += `<polygon points="${[C[0], C[1], C[2], C[3]].map(q => Q(q).join(',')).join(' ')}" fill="#2f6fdb14"/>` + L2(C[1], C[3], '#3aa655', 4) + L2(Pp, O, '#e2483d', 4) + L2(O, H, '#2f6fdb', 4) + L2(Pp, H, '#8b55c9', 4); note = '<b>삼수선 정리</b>: PO ⊥ 평면 (빨강), OH ⊥ l (파랑) 이면 PH ⊥ l (보라)<br>초록 선이 l. 점과 직선 사이 거리를 구할 때 써.'; }
    return { svg: svgWrap(520, 380, s), eq: g.k === 'perp' ? 'PO ⊥ α, OH ⊥ l → PH ⊥ l' : '공간에서 두 직선의 위치 관계', note };
  });
  return labFrame(root, sl('x', 'B 의 x', 0, 4, 1, 3, '#e2483d') + sl('y', 'B 의 y', 0, 4, 1, 4, '#3aa655') + sl('z', 'B 의 z', 0, 4, 1, 2, '#2f6fdb') + btns('k', [['d', '거리'], ['s', '구 (중심 O, 반지름 OB)']], 'd'), (v, g) => {
    const B = [v.x, v.y, v.z], d = Math.hypot(...B); let s = axes3();
    if (g.k === 's') { const [cx, cy] = P3(0, 0, 0), R = d * 40; s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#2f6fdb14" stroke="#2f6fdb" stroke-width="2"/><ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${R * 0.3}" fill="none" stroke="#2f6fdb" stroke-width="1.5" stroke-dasharray="5 4"/>`; }
    s += ln3([v.x, 0, 0], [v.x, v.y, 0], '#8a8f9c', 1.5, '4 4') + ln3([0, v.y, 0], [v.x, v.y, 0], '#8a8f9c', 1.5, '4 4') + ln3([v.x, v.y, 0], B, '#8a8f9c', 1.5, '4 4') + ln3([0, 0, 0], B, '#e2483d', 4) + dt3(B, '#1d2230') + tx3(B, `B(${v.x}, ${v.y}, ${v.z})`, { a: 'start', fs: 14, w: 800 });
    return { svg: svgWrap(520, 420, s), eq: g.k === 'd' ? `OB = √(${v.x}^2 + ${v.y}^2 + ${v.z}^2) = ${Number.isInteger(d) ? d : '√' + (v.x ** 2 + v.y ** 2 + v.z ** 2)}` : `x^2 + y^2 + z^2 = ${v.x ** 2 + v.y ** 2 + v.z ** 2}`, note: g.k === 'd' ? `피타고라스를 두 번: 바닥 대각선 √(x^2 + y^2), 그다음 높이 z.<br>두 점 사이 거리도 좌표 차로 똑같이 구해.` : `중심 (a, b, c), 반지름 r 인 구: (x − a)^2 + (y − b)^2 + (z − c)^2 = r^2<br>지금은 중심 O, 반지름 ${r2(d)}` };
  });
};

/* 10. 벡터 */
LABS.vec = (root, o) => {
  const m = o.mode || 'add', defs = `<defs>${arrowDef9('va', '#e2483d')}${arrowDef9('vb', '#2f6fdb')}${arrowDef9('vc', '#8b55c9')}${arrowDef9('vd', '#3aa655')}</defs>`;
  if (m === 'add') return labFrame(root, sl('ax', 'a 의 x 성분', -3, 4, 1, 3, '#e2483d') + sl('ay', 'a 의 y 성분', -3, 4, 1, 1, '#e2483d') + sl('bx', 'b 의 x 성분', -3, 4, 1, 1, '#2f6fdb') + sl('by', 'b 의 y 성분', -3, 4, 1, 3, '#2f6fdb') + btns('k', [['add', '더하기'], ['sub', '빼기']], 'add'), (v, g) => {
    const p = Plane(520, 400, [-5, 8], [-5, 7]); let s = p.grid() + p.axes(); const add = g.k === 'add', cx = add ? v.ax + v.bx : v.ax - v.bx, cy = add ? v.ay + v.by : v.ay - v.by;
    if (add) s += line(p, v.ax, v.ay, cx, cy, '#2f6fdb', 2, '5 4') + line(p, v.bx, v.by, cx, cy, '#e2483d', 2, '5 4') + arr(p, 0, 0, cx, cy, '#8b55c9', 'vc', 5);
    else s += arr(p, v.bx, v.by, v.ax, v.ay, '#8b55c9', 'vc', 5);
    s += arr(p, 0, 0, v.ax, v.ay, '#e2483d', 'va') + arr(p, 0, 0, v.bx, v.by, '#2f6fdb', 'vb');
    return { svg: svgWrap(520, 400, defs + s), eq: `$\\vec{a} ${add ? '+' : '-'} \\vec{b} = (${cx},\\ ${cy})$`, note: add ? `평행사변형의 대각선이 합 (보라).<br>성분끼리 더해: (${v.ax} + ${v.bx}, ${v.ay} + ${v.by})<br>크기 = √(${cx}^2 + ${cy}^2) ≈ ${r2(Math.hypot(cx, cy))}` : `b 의 끝에서 a 의 끝으로 가는 화살표가 a − b (보라).<br>성분끼리 빼: (${cx}, ${cy})` };
  });
  if (m === 'dot') return labFrame(root, sl('t', '사잇각 θ (°)', 0, 180, 5, 60, '#8b55c9') + sl('la', '|a|', 1, 4, 0.5, 3, '#e2483d') + sl('lb', '|b|', 1, 4, 0.5, 2, '#2f6fdb'), v => {
    const th = v.t * PI / 180, a = [v.la, 0], b = [v.lb * Math.cos(th), v.lb * Math.sin(th)], p = Plane(520, 380, [-4.5, 5], [-1.5, 4.5]); let s = p.grid() + p.axes(false);
    const pr = v.lb * Math.cos(th); s += line(p, b[0], b[1], pr, 0, '#8a8f9c', 1.5, '4 4') + line(p, 0, 0, pr, 0, '#3aa655', 7) + arr(p, 0, 0, ...a, '#e2483d', 'va') + arr(p, 0, 0, ...b, '#2f6fdb', 'vb');
    const D = v.la * v.lb * Math.cos(th);
    return { svg: svgWrap(520, 380, defs + s), eq: `$\\vec{a}\\cdot\\vec{b} = ${N(v.la)} \\times ${N(v.lb)} \\times \\cos ${v.t}^\\circ = ${N(r2(D))}$`, note: `초록 = b 를 a 위에 비춘 길이 |b| cos θ = ${N(r2(pr))}<br>내적 = |a| × (초록 길이). θ = 90° 면 <b>0</b> (수직)<br>둔각이면 음수가 돼.` };
  });
  if (m === 'line') return labFrame(root, sl('t', '매개변수 t', -3, 3, 0.1, 1, '#e2483d') + sl('ux', '방향 u 의 x', -2, 2, 1, 2, '#2f6fdb') + sl('uy', '방향 u 의 y', -2, 2, 1, 1, '#2f6fdb'), v => {
    const A = [1, 2], u = [v.ux, v.uy], P = [A[0] + v.t * u[0], A[1] + v.t * u[1]], p = Plane(520, 400, [-6, 7], [-5, 6]); let s = p.grid() + p.axes();
    if (u[0] || u[1]) s += line(p, A[0] - 10 * u[0], A[1] - 10 * u[1], A[0] + 10 * u[0], A[1] + 10 * u[1], '#c9c3b5', 2);
    s += arr(p, 0, 0, ...A, '#3aa655', 'vd', 3) + (v.t ? arr(p, ...A, ...P, '#e2483d', 'va', 4) : '') + arr(p, A[0], A[1], A[0] + u[0], A[1] + u[1], '#2f6fdb', 'vb', 3) + fdot(p, ...P, '#1d2230') + T(p.X(A[0]) - 10, p.Y(A[1]) - 10, 'A', { fs: 14, w: 800, c: '#3aa655' });
    return { svg: svgWrap(520, 400, defs + s), eq: `$\\vec{p} = \\vec{a} + t\\vec{u} = (${N(r2(P[0]))},\\ ${N(r2(P[1]))})$`, note: `점 A(1, 2) 를 지나고 방향벡터 u = (${u[0]}, ${u[1]}) 인 직선.<br>t 를 바꾸면 점 P 가 직선 위를 움직여.<br>성분으로: {x − 1|${u[0] || '0'}} = {y − 2|${u[1] || '0'}}` };
  });
  return labFrame(root, sl('x', '성분 a_1', -4, 4, 1, 3, '#e2483d') + sl('y', '성분 a_2', -4, 4, 1, 2, '#2f6fdb') + sl('k', '실수배 k', -2, 2, 0.5, 1, '#8b55c9'), v => {
    const p = Plane(520, 400, [-8, 8], [-6, 6]); let s = p.grid() + p.axes(); const kx = v.k * v.x, ky = v.k * v.y;
    s += line(p, v.x, 0, v.x, v.y, '#e2483d', 1.5, '4 4') + line(p, 0, v.y, v.x, v.y, '#2f6fdb', 1.5, '4 4') + (v.k !== 1 ? arr(p, 0, 0, kx, ky, '#8b55c9', 'vc', 3) : '') + arr(p, 0, 0, v.x, v.y, '#1d2230', 'vd', 4);
    return { svg: svgWrap(520, 400, defs.replace('#3aa655', '#1d2230') + s), eq: `$\\vec{a} = (${v.x},\\ ${v.y}),\\ |\\vec{a}| = ${Number.isInteger(Math.hypot(v.x, v.y)) ? Math.hypot(v.x, v.y) : `\\sqrt{${v.x * v.x + v.y * v.y}}`}$`, note: `시작점을 원점에 두면 끝점 좌표가 성분.<br>크기 = √(a_1^2 + a_2^2)<br>${v.k} 배 (보라) = (${N(kx)}, ${N(ky)}): 방향은 ${v.k > 0 ? '같고' : v.k < 0 ? '반대고' : '없고'} 크기는 ${Math.abs(v.k)} 배` };
  });
};
