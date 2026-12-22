/* 실험대 틀 (미적분Ⅱ 보강 · 기하 보강) */
'use strict';
const fillUnder = (p, f, a, b, c, n = 80) => { let d = `M${p.X(a)} ${p.Y(0)}`; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; d += `L${p.X(x)} ${p.Y(f(x))}`; } return `<path d="${d}L${p.X(b)} ${p.Y(0)}z" fill="${c}"/>`; };
const fillBetween = (p, f, g, a, b, c, n = 80) => { let d = ''; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; d += (i ? 'L' : 'M') + p.X(x) + ' ' + p.Y(f(x)); } for (let i = n; i >= 0; i--) { const x = a + (b - a) * i / n; d += `L${p.X(x)} ${p.Y(g(x))}`; } return `<path d="${d}z" fill="${c}"/>`; };
const lineEqStr = (m, b) => { const mm = r2(m), bb = r2(b); const mx = mm === 0 ? '' : mm === 1 ? 'x' : mm === -1 ? '−x' : `${N(mm)}x`; const bs = bb === 0 ? '' : mx ? ` ${bb < 0 ? '−' : '+'} ${Math.abs(bb)}` : N(bb); return `y = ${mx}${bs || (mx ? '' : '0')}`; };

/* 삼각함수의 덧셈정리 */
LABS.addf = (root, o) => labFrame(root, sl('a', '각 α (°)', 0, 90, 5, 30, '#2f6fdb') + sl('b', '각 β (°)', 0, 90, 5, 45, '#e2483d') + btns('k', [['s', 'sin(α + β)'], ['c', 'cos(α + β)']], 's'), (v, g) => {
  const a = v.a * PI / 180, b = v.b * PI / 180, t = a + b, p = Plane(440, 440, [-1.3, 1.3], [-1.3, 1.3]); let s = p.grid(0.5) + p.axes(false);
  const arc = (r, t0, t1, c) => { let d = ''; for (let i = 0; i <= 30; i++) { const u = t0 + (t1 - t0) * i / 30; d += (i ? 'L' : 'M') + p.X(r * Math.cos(u)) + ' ' + p.Y(r * Math.sin(u)); } return `<path d="${d}" fill="none" stroke="${c}" stroke-width="4"/>`; };
  s += `<circle cx="${p.X(0)}" cy="${p.Y(0)}" r="${p.X(1) - p.X(0)}" fill="none" stroke="#c9c3b5" stroke-width="2"/>` + arc(0.25, 0, a, '#2f6fdb') + arc(0.36, a, t, '#e2483d');
  const x = Math.cos(t), y = Math.sin(t), sinM = g.k === 's';
  s += line(p, 0, 0, Math.cos(a), Math.sin(a), '#2f6fdb', 3) + line(p, 0, 0, x, y, '#1d2230', 3) + line(p, x, 0, x, y, sinM ? '#e2483d' : '#c9c3b5', sinM ? 5 : 2, sinM ? '' : '4 4') + line(p, 0, 0, x, 0, sinM ? '#c9c3b5' : '#e2483d', sinM ? 2 : 5) + fdot(p, x, y, '#1d2230');
  const sa = Math.sin(a), ca = Math.cos(a), sb = Math.sin(b), cb = Math.cos(b), rhs = sinM ? sa * cb + ca * sb : ca * cb - sa * sb, sep = sinM ? sa + sb : ca + cb;
  return { svg: svgWrap(440, 440, s), eq: sinM ? `sin(${v.a}° + ${v.b}°) = ${r2(y).toFixed(2)}` : `cos(${v.a}° + ${v.b}°) = ${r2(x).toFixed(2)}`,
    note: sinM ? `sin α cos β + cos α sin β<br>= ${sa.toFixed(2)} × ${cb.toFixed(2)} + ${ca.toFixed(2)} × ${sb.toFixed(2)} = <b>${rhs.toFixed(2)}</b><br>그냥 더한 sin α + sin β = ${sep.toFixed(2)} 와는 달라.` : `cos α cos β − sin α sin β<br>= ${ca.toFixed(2)} × ${cb.toFixed(2)} − ${sa.toFixed(2)} × ${sb.toFixed(2)} = <b>${rhs.toFixed(2)}</b><br>그냥 더한 cos α + cos β = ${sep.toFixed(2)} 와는 달라.` };
});

/* 여러 가지 곡선의 접선 */
LABS.tanc = (root, o) => labFrame(root, sl('t', '접점 움직이기', 0, 1, 0.01, 0.4, '#e2483d') + btns('k', [['e', 'y = eˣ'], ['l', 'y = ln x'], ['s', 'y = sin x']], 'e'), (v, g) => {
  const C = { e: [x => Math.exp(x), x => Math.exp(x), -2, 1.5, 'e^x'], l: [x => Math.log(x), x => 1 / x, 0.25, 3.6, 'ln x'], s: [x => Math.sin(x), x => Math.cos(x), -3, 3, 'sin x'] }[g.k];
  const a = C[2] + (C[3] - C[2]) * v.t, fa = C[0](a), m = C[1](a), p = Plane(520, 400, [-3.4, 4], [-2.8, 4.6]); let s = p.grid() + p.axes();
  s += curve(p, C[0], '#4b5a6e', 4, g.k === 'l' ? 0.03 : -3.4, 4) + line(p, a - 6, fa - 6 * m, a + 6, fa + 6 * m, '#e2483d', 3) + fdot(p, a, fa, '#e2483d');
  return { svg: svgWrap(520, 400, s), eq: `접선: ${lineEqStr(m, fa - m * a)}`, note: `접점 (${N(r2(a))}, ${N(r2(fa))})<br>기울기 = f′(${N(r2(a))}) = <b>${N(r2(m))}</b><br>y − f(a) = f′(a)(x − a) 에 넣으면 끝. ${g.k === 'e' ? 'x = 0 이면 y = x + 1.' : g.k === 'l' ? 'x = 1 이면 y = x − 1.' : 'x = 0 이면 y = x.'}` };
});

/* 방정식·부등식에의 활용 */
LABS.rootk = (root, o) => labFrame(root, sl('k', '수평선 y = k', -0.8, 0.8, 0.01, 0.2, '#e2483d') + btns('f', [['l', 'y = ln x / x'], ['x', 'y = x eˣ'], ['i', 'eˣ ≥ x + 1']], 'l'), (v, g) => {
  const p = Plane(520, 400, [-4, 8], [-1, 1.2]); let s = p.grid(1) + p.axes(false), cnt, txt;
  if (g.f === 'i') { const q = Plane(520, 400, [-3, 2.5], [-1.5, 5]); const a = v.k * 2.5, h = Math.exp(a) - a - 1; let t = q.grid() + q.axes();
    t += curve(q, x => Math.exp(x), '#4b5a6e', 4) + curve(q, x => x + 1, '#2f6fdb', 3) + line(q, a, a + 1, a, Math.exp(a), '#e2483d', 5) + fdot(q, 0, 1, '#f08a1c');
    return { svg: svgWrap(520, 400, t), eq: `h(${N(r2(a))}) = e^(${N(r2(a))}) − (${N(r2(a))} + 1) = ${h.toFixed(3)}`, note: `빨간 길이 = h(x) = e^x − x − 1 (슬라이더로 x 움직이기)<br>h′(x) = e^x − 1 = 0 → x = 0 에서 최솟값 <b>0</b><br>그래서 늘 e^x ≥ x + 1. 직선 y = x + 1 은 x = 0 에서의 접선이야.` }; }
  const k = v.k, E = Math.E;
  if (g.f === 'l') { s += curve(p, x => Math.log(x) / x, '#4b5a6e', 4, 0.35, 8) + fdot(p, E, 1 / E, '#f08a1c'); cnt = k <= 0 ? 1 : k < 1 / E - 1e-9 ? 2 : Math.abs(k - 1 / E) < 0.006 ? 1 : 0; txt = `x = e 에서 최댓값 {1|e} ≈ 0.37 (주황).<br>x → ∞ 이면 0 에 가까워지고, x → 0 이면 −∞.`; }
  else { s += curve(p, x => x * Math.exp(x), '#4b5a6e', 4, -4, 0.6) + fdot(p, -1, -1 / E, '#f08a1c'); cnt = k < -1 / E - 0.006 ? 0 : Math.abs(k + 1 / E) < 0.006 ? 1 : k < 0 ? 2 : 1; txt = `x = −1 에서 최솟값 −{1|e} ≈ −0.37 (주황).<br>x → −∞ 이면 0 에 가까워지지만 닿지 않아.`; }
  s += line(p, -4, k, 8, k, '#e2483d', 3);
  return { svg: svgWrap(520, 400, s), eq: `${g.f === 'l' ? '{ln x|x}' : 'xe^x'} = ${N(r2(k))} 의 실근: ${cnt}개`, note: `${txt}<br>수평선과 만나는 점의 개수가 곧 <b>실근의 개수</b>.` };
});

/* 평면 위의 속도와 가속도 */
LABS.pmove = (root, o) => labFrame(root, sl('t', '시각 t', 0, 4, 0.05, 1, '#4b5a6e') + btns('k', [['c', '원 x = 2cos t, y = 2sin t'], ['p', '던진 공 x = t, y = 3t − t²']], 'c'), (v, g) => {
  const t = v.t, circ = g.k === 'c', P = circ ? [2 * Math.cos(t), 2 * Math.sin(t)] : [t, 3 * t - t * t], V = circ ? [-2 * Math.sin(t), 2 * Math.cos(t)] : [1, 3 - 2 * t], A = circ ? [-2 * Math.cos(t), -2 * Math.sin(t)] : [0, -2];
  const p = circ ? Plane(480, 440, [-3.6, 3.6], [-3.3, 3.3]) : Plane(520, 400, [-0.8, 5.2], [-2.2, 3.4]); let s = `<defs>${arrowDef9('pv', '#e2483d')}${arrowDef9('pa', '#2f6fdb')}</defs>` + p.grid() + p.axes();
  let d = ''; for (let i = 0; i <= 120; i++) { const u = (circ ? 2 * PI : 4) * i / 120, q = circ ? [2 * Math.cos(u), 2 * Math.sin(u)] : [u, 3 * u - u * u]; d += (i ? 'L' : 'M') + p.X(q[0]) + ' ' + p.Y(q[1]); }
  const sc = circ ? 0.6 : 0.5; s += `<path d="${d}" fill="none" stroke="#c9c3b5" stroke-width="3"/>` + arr(p, P[0], P[1], P[0] + V[0] * sc, P[1] + V[1] * sc, '#e2483d', 'pv') + arr(p, P[0], P[1], P[0] + A[0] * sc, P[1] + A[1] * sc, '#2f6fdb', 'pa') + fdot(p, P[0], P[1], '#1d2230');
  const sp = Math.hypot(...V);
  return { svg: svgWrap(circ ? 480 : 520, circ ? 440 : 400, s), eq: `속도 (${N(r2(V[0]))}, ${N(r2(V[1]))}), 속력 ${N(r2(sp))}`, note: `빨강 = 속도 (x′, y′), 파랑 = 가속도 (x″, y″)<br>${circ ? '원 위를 돌면 속력은 늘 <b>2</b>, 가속도는 늘 중심을 향해.' : '가속도는 늘 (0, −2): 중력처럼 아래로만.<br>꼭대기 (t = 1.5) 에서 속도의 y 성분이 0.'}` };
});

/* 여러 가지 함수의 적분 */
LABS.intf = (root, o) => labFrame(root, sl('b', '위끝 b', 0.2, 1, 0.01, 0.6, '#4b5a6e') + btns('k', [['i', '1/x (1 부터)'], ['e', 'eˣ (0 부터)'], ['s', 'sin x (0 부터)']], 'i'), (v, g) => {
  const C = { i: [x => 1 / x, 1, 1 + 5 * v.b, [-0.3, 6.5], [-0.3, 2.2], b => Math.log(b), 'ln b'], e: [x => Math.exp(x), 0, 2 * v.b, [-1, 2.4], [-0.5, 7.6], b => Math.exp(b) - 1, 'e^b − 1'], s: [x => Math.sin(x), 0, 2 * PI * v.b, [-0.4, 6.6], [-1.3, 1.3], b => 1 - Math.cos(b), '1 − cos b'] }[g.k];
  const b = C[2], p = Plane(520, 380, C[3], C[4]); let s = p.grid(1) + p.axes();
  s += fillUnder(p, C[0], C[1], b, '#4b5a6e44') + curve(p, C[0], '#4b5a6e', 4, g.k === 'i' ? 0.15 : C[3][0], C[3][1]) + line(p, b, 0, b, C[0](b), '#e2483d', 2, '4 4');
  const nm = { i: '{1|x}', e: 'e^x', s: 'sin x' }[g.k];
  return { svg: svgWrap(520, 380, s), eq: `∫_${C[1]}^(${N(r2(b))}) ${nm} dx = ${C[6].replace('b', N(r2(b)))} ≈ ${r2(C[5](b))}`, note: `${{ i: '∫ {1|x} dx = ln|x| + C<br>b = e 면 정확히 1.', e: '∫ e^x dx = e^x + C<br>미분해도 적분해도 그대로.', s: '∫ sin x dx = −cos x + C<br>π 를 넘으면 아래쪽 넓이가 빠져.' }[g.k]}<br>칠한 넓이 = F(b) − F(${C[1]})` };
});

/* 넓이 */
LABS.area2 = (root, o) => labFrame(root, sl('b', '끝 b', 0.1, 1, 0.01, 1, '#4b5a6e') + btns('k', [['s', 'y = sin x 와 x 축'], ['t', 'y = √x 와 y = x²'], ['y', 'y = ln x 를 y 로']], 't'), (v, g) => {
  if (g.k === 's') { const b = 2 * PI * v.b, p = Plane(520, 360, [-0.4, 6.7], [-1.4, 1.4]); let s = p.grid(1) + p.axes(); const e1 = Math.min(b, PI);
    s += fillUnder(p, Math.sin, 0, e1, '#4b5a6e55') + (b > PI ? fillUnder(p, Math.sin, PI, b, '#e2483d55') : '') + curve(p, Math.sin, '#4b5a6e', 4);
    const S = (1 - Math.cos(e1)) + (b > PI ? (1 + Math.cos(b)) : 0), I = 1 - Math.cos(b);
    return { svg: svgWrap(520, 360, s), eq: `넓이 = ∫_0^b |sin x| dx = ${r2(S)}`, note: `그냥 정적분 ∫_0^b sin x dx = ${r2(I)}<br>x 축 아래 (빨강) 는 음수라서 빠져. 넓이는 절댓값으로 <b>나눠서</b> 더해.<br>b = 2π 면 정적분 0, 넓이 4.` }; }
  if (g.k === 't') { const b = v.b, p = Plane(440, 400, [-0.15, 1.25], [-0.15, 1.25]); let s = p.grid(0.25) + p.axes(false);
    s += fillBetween(p, Math.sqrt, x => x * x, 0, b, '#4b5a6e55') + curve(p, Math.sqrt, '#2f6fdb', 4, 0, 1.25) + curve(p, x => x * x, '#e2483d', 4, 0, 1.25) + fdot(p, 1, 1, '#1d2230') + T(p.X(1) + 16, p.Y(1) - 10, '(1, 1)', { fs: 13 });
    const S = 2 / 3 * b ** 1.5 - b ** 3 / 3;
    return { svg: svgWrap(440, 400, s), eq: `∫_0^(${N(r2(b))}) (√x − x^2) dx = ${S.toFixed(3)}`, note: `교점 x = 0, 1 사이에서 <b>위 (파랑) − 아래 (빨강)</b>.<br>b = 1 이면 {2|3} − {1|3} = {1|3}` }; }
  const d = 1.5 * v.b, p = Plane(440, 400, [-0.3, 5], [-1.2, 1.8]); let s = p.grid(1) + p.axes();
  let pth = `M${p.X(0)} ${p.Y(0)}`; for (let i = 0; i <= 60; i++) { const y = d * i / 60; pth += `L${p.X(Math.exp(y))} ${p.Y(y)}`; } pth += `L${p.X(0)} ${p.Y(d)}z`;
  s += `<path d="${pth}" fill="#4b5a6e55"/>` + curve(p, Math.log, '#4b5a6e', 4, 0.2, 5) + line(p, 0, d, Math.exp(d), d, '#e2483d', 2, '4 4');
  return { svg: svgWrap(440, 400, s), eq: `∫_0^(${N(r2(d))}) e^y dy = e^(${N(r2(d))}) − 1 ≈ ${r2(Math.exp(d) - 1)}`, note: `y = ln x 를 x = e^y 로 바꿔 <b>y 로 적분</b>.<br>y 축과 곡선 사이를 옆으로 잘라 쌓는 셈이야.` };
});

/* 속도와 거리 */
LABS.pdist = (root, o) => labFrame(root, sl('t', '시각 t', 0.1, 6.28, 0.02, 3.14, '#4b5a6e') + btns('k', [['v', '직선: v = cos t'], ['c', '원: 반지름 2'], ['y', '굴러가는 바퀴 위의 점']], 'v'), (v, g) => {
  const t = v.t;
  if (g.k === 'v') { const p = Plane(520, 360, [-0.4, 6.7], [-1.4, 1.4]); let s = p.grid(1) + p.axes(); const c1 = Math.min(t, PI / 2), c2 = Math.min(t, 3 * PI / 2);
    s += fillUnder(p, Math.cos, 0, c1, '#3aa65555') + (t > PI / 2 ? fillUnder(p, Math.cos, PI / 2, c2, '#e2483d55') : '') + (t > 3 * PI / 2 ? fillUnder(p, Math.cos, 3 * PI / 2, t, '#3aa65555') : '') + curve(p, Math.cos, '#4b5a6e', 4);
    let D = 0; const n = 400; for (let i = 0; i < n; i++) D += Math.abs(Math.cos(t * (i + 0.5) / n)) * t / n;
    return { svg: svgWrap(520, 360, s), eq: `위치 변화 ∫_0^t v dt = ${r2(Math.sin(t))},  거리 ∫_0^t |v| dt = ${r2(D)}`, note: `초록 = 앞으로 간 만큼, 빨강 = 뒤로 간 만큼 (속도 그래프 아래 넓이).<br>위치 변화는 초록 − 빨강, <b>거리는 초록 + 빨강</b>.` }; }
  const circ = g.k === 'c', p = circ ? Plane(440, 440, [-2.8, 2.8], [-2.8, 2.8]) : Plane(520, 300, [-0.5, 6.8], [-0.6, 2.6]); let s = p.grid() + p.axes(false);
  const F = circ ? (u => [2 * Math.cos(u), 2 * Math.sin(u)]) : (u => [u - Math.sin(u), 1 - Math.cos(u)]); let full = '', part = '';
  for (let i = 0; i <= 160; i++) { const u = 2 * PI * i / 160, q = F(u); full += (i ? 'L' : 'M') + p.X(q[0]) + ' ' + p.Y(q[1]); }
  for (let i = 0; i <= 120; i++) { const u = t * i / 120, q = F(u); part += (i ? 'L' : 'M') + p.X(q[0]) + ' ' + p.Y(q[1]); }
  const P = F(t); s += `<path d="${full}" fill="none" stroke="#c9c3b5" stroke-width="2"/><path d="${part}" fill="none" stroke="#e2483d" stroke-width="5"/>` + (circ ? '' : `<circle cx="${p.X(t)}" cy="${p.Y(1)}" r="${p.X(1) - p.X(0)}" fill="none" stroke="#8a8f9c" stroke-width="1.5" stroke-dasharray="4 4"/>`) + fdot(p, P[0], P[1], '#1d2230');
  const L = circ ? 2 * t : 4 - 4 * Math.cos(t / 2);
  return { svg: svgWrap(circ ? 440 : 520, circ ? 440 : 300, s), eq: circ ? `∫_0^t √((−2sin t)^2 + (2cos t)^2) dt = 2t = ${r2(L)}` : `움직인 거리 = 4 − 4cos({t|2}) = ${r2(L)}`, note: circ ? `속력이 늘 2 라서 거리 = 2 × 시간.<br>t = 2π 면 원둘레 4π.` : `x = t − sin t, y = 1 − cos t (바퀴 테두리의 점)<br>속력 √((1 − cos t)^2 + sin^2 t) 를 적분.<br>한 바퀴 (t = 2π) 에 <b>8</b> 만큼 움직여.` };
});

/* 매개변수 미분에 역함수 보기 더하기 */
LABS.param = (root, o) => labFrame(root, sl('t', '접점 움직이기', 0.1, 6.2, 0.05, 0.8, '#4b5a6e') + btns('k', [['c', '원 x = cos t, y = sin t'], ['e', '타원 x = 2cos t, y = sin t'], ['i', '역함수 eˣ ↔ ln x']], 'c'), (v, g) => {
  if (g.k !== 'i') { const A = g.k === 'c' ? 1 : 2, t = v.t, x = A * Math.cos(t), y = Math.sin(t), dx = -A * Math.sin(t), dy = Math.cos(t), p = Plane(520, 400, [-2.6, 2.6], [-2, 2]); let s = p.grid(0.5) + p.axes();
    s += `<ellipse cx="${p.X(0)}" cy="${p.Y(0)}" rx="${p.X(A) - p.X(0)}" ry="${p.Y(0) - p.Y(1)}" fill="none" stroke="#4b5a6e" stroke-width="4"/>`;
    if (Math.abs(dx) > 0.02) { const m = dy / dx; s += line(p, x - 1.5, y - 1.5 * m, x + 1.5, y + 1.5 * m, '#e2483d', 3); } else s += line(p, x, -2, x, 2, '#e2483d', 3);
    s += line(p, 0, 0, x, y, '#8a8f9c', 1.5, '4 4') + fdot(p, x, y, '#e2483d');
    return { svg: svgWrap(520, 400, s), eq: `$\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$ = ${Math.abs(dx) > 0.02 ? N(r2(dy / dx)) : '없음 (세로 접선)'}`, note: `dx/dt = ${N(r2(dx))}, dy/dt = ${N(r2(dy))}<br>y 를 x 의 식으로 안 풀어도 <b>t 로 각각 미분해서 나누면</b> 기울기가 나와.<br>음함수 x^2 + y^2 = 1 로 미분해도 {dy|dx} = −{x|y} 로 같아.` }; }
  const a = -1.6 + v.t * 0.45, b = Math.exp(a), p = Plane(460, 460, [-2.2, 3.4], [-2.2, 3.4]); let s = p.grid() + p.axes();
  s += line(p, -2.2, -2.2, 3.4, 3.4, '#c9c3b5', 2, '6 5') + curve(p, Math.exp, '#2f6fdb', 4) + curve(p, Math.log, '#e2483d', 4, 0.05, 3.4);
  s += line(p, a - 2, b - 2 * b, a + 2, b + 2 * b, '#2f6fdb', 2) + line(p, b - 2, a - 2 / b, b + 2, a + 2 / b, '#e2483d', 2) + fdot(p, a, b, '#2f6fdb') + fdot(p, b, a, '#e2483d');
  return { svg: svgWrap(460, 460, s), eq: `g′(${N(r2(b))}) = {1|f′(${N(r2(a))})} = {1|${N(r2(b))}} = ${N(r2(1 / b))}`, note: `파랑 f(x) = e^x, 빨강 g(x) = ln x 는 y = x 대칭.<br>f 의 점 (a, b) 와 g 의 점 (b, a) 에서 기울기는 <b>서로 역수</b>.<br>그래서 (ln x)′ = {1|e^y} = {1|x}` };
});

/* 위치벡터와 내분점 */
const vecLab0 = LABS.vec;
LABS.vec = (root, o) => {
  if (o.mode !== 'pos') return vecLab0(root, o);
  const defs = `<defs>${arrowDef9('wa', '#2f6fdb')}${arrowDef9('wb', '#e2483d')}${arrowDef9('wp', '#8b55c9')}${arrowDef9('wd', '#3aa655')}</defs>`;
  return labFrame(root, sl('m', 'm (A 쪽)', 1, 5, 1, 1, '#8b55c9') + sl('n', 'n (B 쪽)', 1, 5, 1, 2, '#8b55c9') + sl('bx', 'B 의 x', -2, 6, 1, 5, '#e2483d') + sl('by', 'B 의 y', -2, 6, 1, 4, '#e2483d'), v => {
    const A = [1, 1], B = [v.bx, v.by], m = v.m, n = v.n, P = [(m * B[0] + n * A[0]) / (m + n), (m * B[1] + n * A[1]) / (m + n)], p = Plane(520, 420, [-3, 7], [-3, 7]); let s = p.grid() + p.axes();
    s += line(p, ...A, ...B, '#c9c3b5', 3) + arr(p, 0, 0, ...A, '#2f6fdb', 'wa', 3) + arr(p, 0, 0, ...B, '#e2483d', 'wb', 3) + arr(p, ...A, ...B, '#3aa655', 'wd', 2) + arr(p, 0, 0, ...P, '#8b55c9', 'wp', 4) + fdot(p, ...P, '#8b55c9');
    s += T(p.X(A[0]) - 12, p.Y(A[1]) + 18, 'A', { fs: 15, w: 800, c: '#2f6fdb' }) + T(p.X(B[0]) + 14, p.Y(B[1]) - 8, 'B', { fs: 15, w: 800, c: '#e2483d' }) + T(p.X(P[0]) + 14, p.Y(P[1]) + 18, 'P', { fs: 15, w: 800, c: '#8b55c9' });
    const fr = (x, d) => { const g0 = gcd(Math.round(x), d); return d / g0 === 1 ? N(Math.round(x) / d) : `${Math.round(x) < 0 ? '−' : ''}{${Math.abs(Math.round(x)) / g0}|${d / g0}}`; };
    return { svg: svgWrap(520, 420, defs + s), eq: `$\\vec{p} = \\dfrac{${m}\\vec{b} + ${n}\\vec{a}}{${m + n}}$ → P(${fr(m * B[0] + n * A[0], m + n)}, ${fr(m * B[1] + n * A[1], m + n)})`, note: `A(1, 1) 의 위치벡터 a (파랑), B 의 위치벡터 b (빨강).<br>초록 $\\overrightarrow{AB} = \\vec{b} - \\vec{a}$ = (${B[0] - 1}, ${B[1] - 1})<br>P 는 AB 를 <b>${m} : ${n}</b> 으로 내분. m = n 이면 중점.` };
  });
};

/* 평면과 구의 방정식 */
LABS.plane3 = (root, o) => labFrame(root, sl('a', '법선 n 의 x 성분', -2, 2, 1, 1, '#e2483d') + sl('b', 'n 의 y 성분', -2, 2, 1, 1, '#3aa655') + sl('c', 'n 의 z 성분', -2, 2, 1, 2, '#2f6fdb') + btns('k', [['p', '평면'], ['s', '구 (중심 A, 반지름 2)']], 'p'), (v, g) => {
  const A = [2, 2, 1], n = [v.a, v.b, v.c], ln = Math.hypot(...n); let s = `<defs>${arrowDef9('nv', '#8b55c9')}</defs>` + axes3();
  if (g.k === 's') { const [cx, cy] = P3(...A), R = 2 * 40; s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#2f6fdb18" stroke="#2f6fdb" stroke-width="2"/><ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${R * 0.3}" fill="none" stroke="#2f6fdb" stroke-width="1.5" stroke-dasharray="5 4"/>` + dt3(A, '#1d2230') + tx3(A, 'A(2, 2, 1)', { a: 'start', fs: 14, w: 800 });
    return { svg: svgWrap(520, 420, s), eq: '(x − 2)^2 + (y − 2)^2 + (z − 1)^2 = 4', note: `중심 A 에서 거리가 2 인 점 전체: $|\\vec{p} - \\vec{a}| = 2$<br>성분으로 풀면 각 좌표 차의 제곱의 합 = r^2.<br>전개된 꼴은 <b>완전제곱식</b>으로 묶어 중심·반지름을 찾아.` }; }
  if (!ln) return { svg: svgWrap(520, 420, s), eq: '법선벡터가 영벡터면 평면이 정해지지 않아', note: '성분 하나라도 0 이 아니게 해 봐.' };
  const u0 = Math.abs(n[0]) < 0.9 * ln ? [1, 0, 0] : [0, 1, 0], cr = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], nz = q => { const l = Math.hypot(...q); return q.map(x => x / l); };
  const e1 = nz(cr(n, u0)), e2 = nz(cr(n, e1)), S = 2.2, pt = (a, b) => A.map((x, i) => x + a * e1[i] + b * e2[i]);
  const corners = [pt(-S, -S), pt(S, -S), pt(S, S), pt(-S, S)];
  s += `<polygon points="${corners.map(q => P3(...q).join(',')).join(' ')}" fill="#f08a1c22" stroke="#f08a1c" stroke-width="2"/>`;
  const tip = A.map((x, i) => x + 1.6 * n[i] / ln), [x1, y1] = P3(...A), [x2, y2] = P3(...tip);
  s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8b55c9" stroke-width="4" marker-end="url(#nv)"/>` + dt3(A, '#1d2230') + tx3(A, 'A(2, 2, 1)', { a: 'start', fs: 14, w: 800, dy: 20 }) + tx3(tip, 'n', { fs: 16, w: 800, c: '#8b55c9', it: 1 });
  const d = -(n[0] * A[0] + n[1] * A[1] + n[2] * A[2]), tm = (c, x, first) => !c ? '' : `${first ? (c < 0 ? '−' : '') : (c < 0 ? ' − ' : ' + ')}${Math.abs(c) === 1 ? '' : Math.abs(c)}${x}`;
  let eq = [[n[0], 'x'], [n[1], 'y'], [n[2], 'z']].filter(q => q[0]).map((q, i) => tm(q[0], q[1], i === 0)).join('');
  eq += d ? ` ${d < 0 ? '−' : '+'} ${Math.abs(d)} = 0` : ' = 0';
  return { svg: svgWrap(520, 420, s), eq, note: `점 A(2, 2, 1) 을 지나고 법선벡터 n = (${n.map(N).join(', ')}) 에 수직인 평면 (주황).<br>평면 위의 점 P 는 $(\\vec{p} - \\vec{a})\\cdot\\vec{n} = 0$<br>x, y, z 의 <b>계수가 그대로 법선벡터</b>.` };
});
