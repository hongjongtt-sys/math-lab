/* 실험대 틀 (대수) */
'use strict';
/* 특수각: 도(°) → π 표현, 삼각함수 값 문자열 */
const piRad = deg => { if (!deg) return '0'; const g = gcd(Math.abs(deg), 180), n = deg / g, d = 180 / g, sg = n < 0 ? '−' : '', a = Math.abs(n), top = (a === 1 ? '' : a) + 'π'; return sg + (d === 1 ? top : `{${top}|${d}}`); };
const TRV = (() => { const s = { 0: '0', 30: '{1|2}', 45: '{√2|2}', 60: '{√3|2}', 90: '1' }; const t = { 0: '0', 30: '{√3|3}', 45: '1', 60: '√3' };
  const neg = x => x === '0' ? '0' : x[0] === '−' ? x.slice(1) : '−' + x;
  const ref = deg => { deg = ((deg % 360) + 360) % 360; const q = Math.floor(deg / 90); const r = deg % 180; const base = r <= 90 ? r : 180 - r; return { deg, base, q }; };
  return {
    sin(d) { const { deg, base } = ref(d); const v = s[base]; if (v === undefined) return null; return deg > 180 ? neg(v) : v; },
    cos(d) { const { deg, base } = ref(d); const v = s[90 - base]; if (v === undefined) return null; return deg > 90 && deg < 270 ? neg(v) : v; },
    tan(d) { const { deg, base } = ref(d); if (base === 90) return '없음'; const v = t[base]; if (v === undefined) return null; return (deg > 90 && deg < 180) || deg > 270 ? neg(v) : v; },
  }; })();
const PI = Math.PI;
const piAxes = (p, step = 0.5) => { let s = ''; for (let k = Math.ceil(p.xr[0] / PI / step) * step; k * PI <= p.xr[1]; k += step) { if (!k) continue; const lab = piRad(Math.round(k * 180)); s += `<line x1="${p.X(k * PI)}" y1="${p.Y(0) - 4}" x2="${p.X(k * PI)}" y2="${p.Y(0) + 4}" stroke="#6b7080"/>` + T(p.X(k * PI), p.Y(0) + 20, lab.replace(/\{(.+)\|(.+)\}/, '$1/$2'), { fs: 12, c: '#8a8f9c', w: 600 }); } return s; };

/* 1. 거듭제곱근: y = x^n 과 y = b 의 교점 */
LABS.nroot = (root, o) => labFrame(root, sl('n', 'n (몇 제곱)', 2, 5, 1, 3, '#8b55c9') + sl('b', 'b', -8, 8, 1, 8, '#e2483d'), v => {
  const n = v.n, b = v.b, p = Plane(480, 400, [-3, 3], [-9, 9]); let s = p.grid(1) + p.axes(false);
  for (let x = -3; x <= 3; x++) if (x) s += T(p.X(x), p.Y(0) + 16, N(x), { fs: 12, c: '#8a8f9c' });
  s += `<path d="${p.path(x => x ** n)}" stroke="#8b55c9" stroke-width="4" fill="none"/><line x1="0" y1="${p.Y(b)}" x2="480" y2="${p.Y(b)}" stroke="#e2483d" stroke-width="3"/>` + T(470, p.Y(b) - 8, `y = ${N(b)}`, { a: 'end', fs: 14, c: '#e2483d', w: 800 });
  const r = Math.abs(b) ** (1 / n), roots = n % 2 ? [Math.sign(b) * r] : b > 0 ? [r, -r] : b === 0 ? [0] : [];
  roots.forEach(x => s += `<circle cx="${p.X(x)}" cy="${p.Y(b)}" r="7" fill="#f08a1c"/>`);
  const nm = n === 2 ? '제곱근' : n + '제곱근', rs = roots.map(x => Number.isInteger(r2(x)) ? N(r2(x)) : '≈' + N(r2(x))).join(', ');
  const sym = n === 2 ? '√' : '⁰¹²³⁴⁵'[n] + '√';
  return { svg: svgWrap(480, 400, s), eq: `x^${n} = ${N(b)}`, note: `실수인 ${nm}: <b>${roots.length ? rs : '없음'}</b> (교점 ${roots.length}개)<br>${n % 2 ? `n 이 홀수 → 실수인 ${nm}은 <b>항상 1개</b>: ${sym}(${N(b)})` : `n 이 짝수 → b > 0 이면 ±${sym}b 두 개, b < 0 이면 없음`}` };
});

/* 2. 지수법칙: 2^x 막대 */
LABS.expo = (root, o) => {
  if (o.mode === 'logbar') return labFrame(root, btns('b', [['2', '밑 2'], ['3', '밑 3']], '2') + sl('e', '지수 x', -3, 5, 1, 3, '#8b55c9'), (v, g) => {
    const b = +g.b, e = v.e, top = b ** 5; let s = '';
    for (let x = -3; x <= 5; x++) { const h = Math.max(2, Math.sqrt(b ** x / top) * 290), X = 30 + (x + 3) * 54, on = x === e; s += `<rect x="${X}" y="${340 - h}" width="38" height="${h}" rx="4" fill="${on ? '#8b55c9' : '#e7e2f2'}"/>` + T(X + 19, 362, 'x=' + N(x), { fs: 12, c: on ? '#8b55c9' : '#646a7a', w: on ? 800 : 600 }) + T(X + 19, 334 - h, x < 0 ? '1/' + b ** -x : String(b ** x), { fs: 12, c: on ? '#8b55c9' : '#8a8f9c', w: 800 }); }
    const Nv = e < 0 ? `{1|${b ** -e}}` : String(b ** e);
    return { svg: svgWrap(520, 380, s), eq: `log_${b} ${Nv} = ${N(e)}`, note: `${b} 를 <b>${N(e)}</b> 번 곱하면 ${Nv} (${b}^(${N(e)}) = ${Nv})<br>그래서 log_${b} ${Nv} = <b>${N(e)}</b>. 로그는 <b>지수를 묻는 말</b>이야.<br>log_${b} 1 = 0, log_${b} ${b} = 1 은 항상 성립.` };
  });
  if (o.mode === 'law') return labFrame(root, sl('m', 'm', -3, 3, 1, 2, '#2f6fdb') + sl('n', 'n', -3, 3, 1, 1, '#e2483d') + btns('op', [['mul', 'aᵐ × aⁿ'], ['div', 'aᵐ ÷ aⁿ'], ['pow', '(aᵐ)ⁿ']], 'mul'), (v, g) => {
    const e = g.op === 'mul' ? v.m + v.n : g.op === 'div' ? v.m - v.n : v.m * v.n; let s = '';
    for (let x = -3; x <= 6; x++) { const h = Math.min(2 ** x * 4, 300), X = 30 + (x + 3) * 48, on = x === e; s += `<rect x="${X}" y="${340 - h}" width="34" height="${h}" rx="4" fill="${on ? '#8b55c9' : '#e7e2f2'}"/>` + T(X + 17, 362, 'x=' + N(x), { fs: 12, c: '#646a7a' }) + T(X + 17, 334 - h, x < 0 ? `{1|${2 ** -x}}`.replace(/\{1\|(\d+)\}/, '1/$1') : String(2 ** x), { fs: 12, c: on ? '#8b55c9' : '#8a8f9c', w: 800 }); }
    const ex = { mul: `2^(${N(v.m)}) × 2^(${N(v.n)}) = 2^(${N(e)})`, div: `2^(${N(v.m)}) ÷ 2^(${N(v.n)}) = 2^(${N(e)})`, pow: `(2^(${N(v.m)}))^(${N(v.n)}) = 2^(${N(e)})` }[g.op];
    return { svg: svgWrap(520, 380, s), eq: e >= -3 && e <= 6 ? ex : ex + ' (막대 밖)', note: `${{ mul: '곱하면 지수끼리 <b>더하기</b>', div: '나누면 지수끼리 <b>빼기</b>', pow: '거듭제곱의 거듭제곱은 지수끼리 <b>곱하기</b>' }[g.op]}<br>2^0 = 1, 2^(−n) = {1|2^n}: 왼쪽으로 한 칸마다 반으로.` };
  });
  return labFrame(root, sl('a', '밑 a', 0.2, 4, 0.1, 2, '#8b55c9') + (o.mode === 'log' ? '' : btns('sh', [['no', '그대로'], ['mv', 'x축 −1, y축 +1 이동']], 'no')), (v, g) => {
    const a = Math.abs(v.a - 1) < 0.05 ? 1.1 : v.a, p = Plane(480, 400, [-5, 5], [-4, 6]); let s = p.grid() + p.axes();
    if (o.mode === 'log') {
      s += `<path d="${p.path(x => x)}" stroke="#9aa0ad" stroke-width="2" stroke-dasharray="6 5" fill="none"/><path d="${p.path(x => a ** x)}" stroke="#c9b8e6" stroke-width="3" fill="none"/><path d="${p.path(x => Math.log(x) / Math.log(a), 0.005, 5)}" stroke="#e2483d" stroke-width="4" fill="none"/>`;
      s += dot(p, 1, 0, '#e2483d', '(1, 0)', 8, 20) + dot(p, a, 1, '#e2483d', '') + `<line x1="${p.X(0)}" y1="0" x2="${p.X(0)}" y2="400" stroke="#f08a1c" stroke-width="2" stroke-dasharray="4 4"/>`;
      return { svg: svgWrap(480, 400, s), eq: `y = log_(${N(r2(a))}) x`, note: `연한 보라: y = ${N(r2(a))}^x. 빨강: 그 <b>역함수</b> y = log_(${N(r2(a))}) x (y = x 대칭)<br>항상 (1, 0) 을 지나고 점근선은 <b>y축 (x = 0)</b>.<br>a ${a > 1 ? '&gt; 1 → 증가' : '&lt; 1 → 감소'}. 정의역 x &gt; 0.` };
    }
    const mv = g.sh === 'mv', dx = mv ? -1 : 0, dy = mv ? 1 : 0;
    s += `<line x1="0" y1="${p.Y(dy)}" x2="480" y2="${p.Y(dy)}" stroke="#f08a1c" stroke-width="2" stroke-dasharray="6 5"/><path d="${p.path(x => a ** (x - dx) + dy)}" stroke="#8b55c9" stroke-width="4" fill="none"/>` + dot(p, dx, 1 + dy, '#8b55c9', P2(dx, 1 + dy)) + dot(p, 1 + dx, a + dy, '#8b55c9', '');
    const A = N(r2(a));
    return { svg: svgWrap(480, 400, s), eq: mv ? `y = ${A}^(x + 1) + 1` : `y = ${A}^x`, note: `${mv ? '점근선 <b>y = 1</b>, 지나는 점 (−1, 2)' : '항상 <b>(0, 1)</b> 을 지나고 점근선은 <b>x축 (y = 0)</b>'}.<br>a ${a > 1 ? '&gt; 1 → x 가 커지면 y 도 커져 (증가)' : '&lt; 1 → x 가 커지면 y 는 작아져 (감소)'}.<br>치역은 y &gt; ${mv ? 1 : 0}: 절대 그 아래로 안 내려가.` };
  });
};

/* 3. 로그 자 (상용로그) */
LABS.logruler = (root, o) => labFrame(root, sl('k', 'log x', -2, 4, 0.01, 2.48, '#8b55c9'), v => {
  const k = v.k, x = 10 ** k, W = 540; let s = ''; const X = t => 58 + (t + 2) * 76;
  s += `<line x1="${X(-2)}" y1="120" x2="${X(4)}" y2="120" stroke="#1d2230" stroke-width="3"/>`;
  for (let e = -2; e <= 4; e++) { s += `<line x1="${X(e)}" y1="104" x2="${X(e)}" y2="136" stroke="#1d2230" stroke-width="3"/>` + T(X(e), 96, String(10 ** e), { fs: 14, w: 800 }) + T(X(e), 158, N(e), { fs: 13, c: '#8b55c9', w: 800 }); if (e < 4) for (let m = 2; m <= 9; m++) s += `<line x1="${X(e + Math.log10(m))}" y1="112" x2="${X(e + Math.log10(m))}" y2="128" stroke="#9aa0ad" stroke-width="1.5"/>`; }
  s += T(16, 96, 'x', { fs: 14, c: '#646a7a', it: 1 }) + T(16, 158, 'log', { fs: 12, c: '#8b55c9' });
  const c = Math.floor(k), mt = k - c;
  s += `<rect x="${X(c)}" y="180" width="${X(k) - X(c)}" height="16" rx="4" fill="#e2483d55"/><rect x="${X(-2)}" y="180" width="${X(c) - X(-2)}" height="16" rx="4" fill="#2f6fdb33"/><circle cx="${X(k)}" cy="120" r="9" fill="#e2483d"/>`;
  s += T(X(k), 222, 'x ≈ ' + (x >= 100 ? Math.round(x) : r2(x)), { fs: 16, c: '#e2483d', w: 800 });
  return { svg: svgWrap(W, 240, s), eq: `log ${x >= 100 ? Math.round(x) : r2(x)} ≈ ${r2(k).toFixed(2)}`, note: `정수 부분 <b>${N(c)}</b> = 자릿수를 알려 줘${c >= 0 ? ` (${c + 1}자리 수)` : ''}.<br>소수 부분 <b>${mt.toFixed(2)}</b> = 숫자의 배열을 알려 줘.<br>10 배 할 때마다 log 값이 1 씩 커져.` };
});

/* 4. 일반각과 호도법 */
LABS.radian = (root, o) => labFrame(root, sl('d', '각 θ (도)', -360, 720, 15, 120, '#8b55c9') + sl('r', '반지름 r', 1, 3, 1, 2, '#2f6fdb'), v => {
  const d = v.d, r = v.r, C = 200, R = 50 * r + 40; let s = `<circle cx="${C}" cy="${C}" r="${R}" fill="none" stroke="#d9d4c7" stroke-width="2"/><line x1="${C - R - 20}" y1="${C}" x2="${C + R + 20}" y2="${C}" stroke="#9aa0ad"/><line x1="${C}" y1="${C - R - 20}" x2="${C}" y2="${C + R + 20}" stroke="#9aa0ad"/>`;
  const pts = []; const st = Math.sign(d) || 1; for (let t = 0; Math.abs(t) <= Math.abs(d); t += st * 3) pts.push(t); pts.push(d);
  const sp = pts.map((t, i) => { const rr = 28 + Math.abs(t) / 360 * 14; return (i ? 'L' : 'M') + (C + rr * Math.cos(t * PI / 180)).toFixed(1) + ' ' + (C - rr * Math.sin(t * PI / 180)).toFixed(1); }).join('');
  s += `<path d="${sp}" fill="none" stroke="#f08a1c" stroke-width="3"/>`;
  const a = ((d % 360) + 360) % 360, ex = (C + R * Math.cos(d * PI / 180)), ey = (C - R * Math.sin(d * PI / 180));
  const arc = `M${C + R} ${C} A${R} ${R} 0 ${a > 180 ? 1 : 0} 0 ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  s += (a ? `<path d="${arc}" fill="none" stroke="#e2483d" stroke-width="5"/>` : '') + `<line x1="${C}" y1="${C}" x2="${C + R}" y2="${C}" stroke="#1d2230" stroke-width="3"/><line x1="${C}" y1="${C}" x2="${ex}" y2="${ey}" stroke="#8b55c9" stroke-width="4"/><circle cx="${ex}" cy="${ey}" r="6" fill="#8b55c9"/>`;
  s += T(C + R / 2, C + 20, 'r = ' + r, { fs: 14, c: '#1d2230', w: 800 }) + T(380, 30, '시초선 →', { fs: 13, c: '#646a7a', a: 'end' });
  const n = Math.floor(d / 360), q = a % 90 === 0 ? '축 위' : `제${Math.floor(a / 90) + 1}사분면`;
  return { svg: svgWrap(420, 400, s), eq: `${N(d)}° = ${piRad(d)}`, note: `일반각: <b>360° × ${N(n)} + ${a}°</b> → 동경은 ${q}<br>호도법: 180° = π, 그래서 ${N(d)}° = <b>${piRad(d)}</b><br>빨간 호(한 바퀴 안) 길이 = rθ = ${r} × ${piRad(a)}` };
});

/* 5. 단위원 위의 삼각함수 */
LABS.unitc = (root, o) => labFrame(root, sl('d', '각 θ (도)', 0, 360, 15, 150, '#8b55c9'), v => {
  const d = v.d, p = Plane(400, 400, [-1.6, 1.6], [-1.6, 1.6]); let s = p.grid(0.5) + p.axes(false);
  const c = Math.cos(d * PI / 180), sn = Math.sin(d * PI / 180);
  s += `<circle cx="${p.X(0)}" cy="${p.Y(0)}" r="${p.sx}" fill="none" stroke="#8b55c9" stroke-width="3"/>`;
  s += `<line x1="${p.X(0)}" y1="${p.Y(0)}" x2="${p.X(c)}" y2="${p.Y(sn)}" stroke="#1d2230" stroke-width="3"/><line x1="${p.X(c)}" y1="${p.Y(0)}" x2="${p.X(c)}" y2="${p.Y(sn)}" stroke="#e2483d" stroke-width="5"/><line x1="${p.X(0)}" y1="${p.Y(0)}" x2="${p.X(c)}" y2="${p.Y(0)}" stroke="#2f6fdb" stroke-width="5"/>`;
  s += dot(p, c, sn, '#8b55c9', 'P', c >= 0 ? 10 : -26, sn >= 0 ? -10 : 24) + T(p.X(1) + 8, p.Y(0) + 18, '1', { fs: 13, c: '#8a8f9c' });
  const Q = ['', 'Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ']; [[1.2, 1.3, 1, 'all +'], [-1.2, 1.3, 2, 'sin +'], [-1.2, -1.3, 3, 'tan +'], [1.2, -1.3, 4, 'cos +']].forEach(([x, y, q, t]) => s += T(p.X(x), p.Y(y), Q[q] + ' ' + t, { fs: 13, c: '#9aa0ad', w: 800 }));
  const sv = TRV.sin(d), cv = TRV.cos(d), tv = TRV.tan(d), f = (exact, num) => exact !== null ? exact : N(r2(num));
  return { svg: svgWrap(400, 400, s), eq: `θ = ${piRad(d)}`, note: `P(cos θ, sin θ) — 단위원 위의 점<br><span style="color:#2f6fdb">cos θ = ${f(cv, c)}</span> (x 좌표), <span style="color:#e2483d">sin θ = ${f(sv, sn)}</span> (y 좌표)<br>tan θ = {y|x} = ${f(tv, sn / c)}<br>sin^2 θ + cos^2 θ = 1 (피타고라스!)` };
});

/* 6. 삼각함수의 그래프 */
LABS.wave = (root, o) => labFrame(root, btns('f', [['sin', 'sin'], ['cos', 'cos'], ['tan', 'tan']], o.f || 'sin') + sl('a', '진폭 a', 1, 3, 0.5, 2, '#e2483d') + sl('b', '주기 b', 0.5, 3, 0.5, 1, '#2f6fdb') + sl('d', '위아래 d', -2, 2, 0.5, 0, '#3aa655'), (v, g) => {
  const fn = g.f, F = { sin: Math.sin, cos: Math.cos, tan: Math.tan }[fn], a = v.a, b = v.b, d = v.d, p = Plane(540, 360, [-2 * PI, 2 * PI], [-4.5, 4.5]); let s = p.grid(10) + p.axes(false) + piAxes(p);
  for (let y = -4; y <= 4; y++) if (y) s += T(p.X(0) - 8, p.Y(y) + 4, N(y), { fs: 11, c: '#8a8f9c', a: 'end' });
  s += `<path d="${p.path(x => F(x))}" stroke="#c9b8e6" stroke-width="2.5" fill="none" stroke-dasharray="5 4"/>`;
  if (fn === 'tan') { for (let k = -3; k <= 3; k++) { const x = (PI / 2 + k * PI) / b; if (Math.abs(x) < 2 * PI) s += `<line x1="${p.X(x)}" y1="0" x2="${p.X(x)}" y2="360" stroke="#f08a1c" stroke-width="1.5" stroke-dasharray="5 4"/>`; } }
  const G = x => { const y = a * F(b * x) + d; return fn === 'tan' && Math.abs(Math.cos(b * x)) < 0.02 ? NaN : y; };
  s += `<path d="${p.path(G, -2 * PI, 2 * PI, 1200)}" stroke="#8b55c9" stroke-width="4" fill="none"/>`;
  if (fn !== 'tan') s += `<line x1="0" y1="${p.Y(a + d)}" x2="540" y2="${p.Y(a + d)}" stroke="#e2483d" stroke-width="1.5" stroke-dasharray="3 4"/><line x1="0" y1="${p.Y(-a + d)}" x2="540" y2="${p.Y(-a + d)}" stroke="#e2483d" stroke-width="1.5" stroke-dasharray="3 4"/>`;
  const per = fn === 'tan' ? PI / b : 2 * PI / b, perS = piRad(Math.round(per / PI * 180));
  const A = a === 1 ? '' : N(a), B = b === 1 ? '' : b === 0.5 ? '{1|2}' : b === 1.5 ? '{3|2}' : b === 2.5 ? '{5|2}' : N(b);
  return { svg: svgWrap(540, 360, s), eq: `y = ${A}${fn} ${B}x ${d < 0 ? '−' : '+'} ${Math.abs(d)}`.replace(/ \+ 0$/, ''), note: `주기 <b>${perS}</b> (${fn === 'tan' ? 'π' : '2π'} ÷ |b|)${fn === 'tan' ? '<br>점근선(주황)이 주기마다 나와. 최대·최소 없음.' : `<br>최댓값 <b>${N(a + d)}</b>, 최솟값 <b>${N(-a + d)}</b> (빨간 점선)`}<br>연한 점선: 기본 y = ${fn} x` };
});

/* 7. 사인법칙·코사인법칙·넓이 */
LABS.tri2 = (root, o) => {
  const mode = o.mode || 'sine';
  const draw = (A, B, C, extra = '') => { const xs = [A, B, C].map(q => q[0]), ys = [A, B, C].map(q => q[1]); let s = `<polygon points="${[A, B, C].map(q => q.join(',')).join(' ')}" fill="#8b55c922" stroke="#8b55c9" stroke-width="3"/>` + extra; return s; };
  if (mode === 'sine') return labFrame(root, sl('A', '각 A', 20, 140, 5, 60, '#e2483d') + sl('B', '각 B', 20, 120, 5, 70, '#2f6fdb'), v => {
    let A = v.A, B = v.B; if (A + B > 170) B = 170 - A; const C = 180 - A - B, R = 110, cx = 230, cy = 190, rad = t => t * PI / 180;
    // 외접원 위 세 점: 중심각 = 2 × 원주각
    const pa = 90 + 2 * C, pb = pa + 2 * A, pc = pb + 2 * B; const P = t => [cx + R * Math.cos(rad(t)), cy - R * Math.sin(rad(t))];
    const vB = P(pa), vC = P(pb), vA = P(pc);
    let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#d9d4c7" stroke-width="2.5"/><line x1="${cx}" y1="${cy}" x2="${vA[0]}" y2="${vA[1]}" stroke="#f08a1c" stroke-width="2" stroke-dasharray="5 4"/>` + draw(vA, vB, vC);
    const lab = (q, t, c) => { const dx = q[0] - cx, dy = q[1] - cy, L = Math.hypot(dx, dy) || 1; return T(q[0] + dx / L * 20, q[1] + dy / L * 20 + 6, t, { fs: 17, w: 800, c }); };
    s += lab(vA, 'A', '#e2483d') + lab(vB, 'B', '#2f6fdb') + lab(vC, 'C', '#3aa655') + T(cx + 12, cy - 4, 'R', { fs: 14, c: '#f08a1c', w: 800 });
    const sa = 2 * Math.sin(rad(A)), sb = 2 * Math.sin(rad(B)), sc = 2 * Math.sin(rad(C));
    return { svg: svgWrap(460, 380, s), eq: `{a|sin A} = {b|sin B} = {c|sin C} = 2R`, note: `R = 1 로 두면 a = ${r2(sa)}, b = ${r2(sb)}, c = ${r2(sc)}<br>{a|sin A} = ${r2(sa / Math.sin(rad(A)))}, {b|sin B} = ${r2(sb / Math.sin(rad(B)))}, {c|sin C} = ${r2(sc / Math.sin(rad(C)))} → 모두 <b>2R = 2</b><br>각 C = ${C}° (세 각의 합 180°)` };
  });
  return labFrame(root, sl('b', '변 b', 2, 8, 1, 5, '#2f6fdb') + sl('c', '변 c', 2, 8, 1, 6, '#3aa655') + sl('A', '끼인각 A', 15, 165, 15, 60, '#e2483d'), v => {
    const b = v.b, c = v.c, A = v.A, rad = A * PI / 180, k = 32, ax = 60, ay = 300;
    const vB = [ax + c * k, ay], vC = [ax + b * k * Math.cos(rad), ay - b * k * Math.sin(rad)];
    const a2 = b * b + c * c - 2 * b * c * Math.cos(rad), S = 0.5 * b * c * Math.sin(rad);
    let s = draw([ax, ay], vB, vC) + T(ax - 14, ay + 6, 'A', { fs: 17, w: 800, c: '#e2483d' }) + T(vB[0] + 14, vB[1] + 6, 'B', { fs: 17, w: 800 }) + T(vC[0], vC[1] - 12, 'C', { fs: 17, w: 800 });
    s += T((ax + vB[0]) / 2, ay + 24, 'c = ' + c, { fs: 15, c: '#3aa655', w: 800 }) + T((ax + vC[0]) / 2 - 22, (ay + vC[1]) / 2, 'b = ' + b, { fs: 15, c: '#2f6fdb', w: 800 });
    s += `<path d="M${ax + 30} ${ay} A30 30 0 0 0 ${ax + 30 * Math.cos(rad)} ${ay - 30 * Math.sin(rad)}" fill="none" stroke="#e2483d" stroke-width="3"/>`;
    if (mode === 'area') { s += `<line x1="${vC[0]}" y1="${vC[1]}" x2="${vC[0]}" y2="${ay}" stroke="#f08a1c" stroke-width="2.5" stroke-dasharray="5 4"/>` + T(vC[0] + 8, (vC[1] + ay) / 2, 'h', { fs: 15, c: '#f08a1c', w: 800, a: 'start' }); return { svg: svgWrap(560, 340, s), eq: `S = {1|2}bc sin A`, note: `높이 h = b sin A = ${r2(b * Math.sin(rad))}<br>넓이 = {1|2} × c × h = {1|2} × ${b} × ${c} × sin ${A}° ≈ <b>${r2(S)}</b><br>A = 90° 일 때 넓이가 가장 커.` }; }
    return { svg: svgWrap(560, 340, s), eq: `a^2 = b^2 + c^2 − 2bc cos A`, note: `a^2 = ${b * b} + ${c * c} − 2 × ${b} × ${c} × cos ${A}° ≈ ${r2(a2)}<br>a ≈ <b>${r2(Math.sqrt(a2))}</b><br>A = 90° 면 cos A = 0 → 피타고라스 정리가 돼.` };
  });
};

/* 8. 등차·등비수열 막대 */
LABS.seq = (root, o) => {
  const geo = o.mode === 'geo';
  return labFrame(root, sl('a', '첫째항 a', geo ? 1 : -5, geo ? 4 : 8, 1, geo ? 1 : 2, '#8b55c9') + (geo ? sl('r', '공비 r', -3, 3, 0.5, 2, '#e2483d') : sl('d', '공차 d', -3, 4, 1, 3, '#e2483d')) + sl('n', '몇째 항까지 n', 1, 8, 1, 5, '#2f6fdb'), v => {
    const a = v.a, d = v.d, r = v.r || 0.5, n = v.n, terms = [...Array(8)].map((_, i) => geo ? a * r ** i : a + i * d);
    const neg = terms.some(t => t < 0), mx = Math.max(1, ...terms.map(Math.abs)), sc = (neg ? 130 : 260) / mx, base = neg ? 170 : 300; let s = `<line x1="20" y1="${base}" x2="540" y2="${base}" stroke="#6b7080" stroke-width="1.5"/>`;
    terms.forEach((t, i) => { const h = t * sc, x = 36 + i * 62, on = i < n; s += `<rect x="${x}" y="${h >= 0 ? base - h : base}" width="40" height="${Math.max(1, Math.abs(h))}" rx="4" fill="${on ? (geo ? '#e2483d' : '#8b55c9') : '#e7e2f2'}"/>` + T(x + 20, h >= 0 ? base - h - 6 : base - h + 16, N(r2(t)), { fs: 12, w: 800, c: on ? '#1d2230' : '#9aa0ad' }) + T(x + 20, 326, `a_${i + 1}`.replace('_', ''), { fs: 12, c: '#646a7a' }); });
    const S = terms.slice(0, n).reduce((x, y) => x + y, 0), an = terms[n - 1];
    const eq = geo ? `a_n = ${N(a)} × ${r < 0 ? '(' + N(r) + ')' : N(r)}^(n − 1)` : `a_n = ${N(a)} + (n − 1) × ${d < 0 ? '(' + N(d) + ')' : d}`;
    const note = geo ? `이웃한 항의 비가 일정: <b>× ${N(r)}</b><br>a_${n} = ${N(r2(an))}, S_${n} = ${N(r2(S))}<br>${r === 1 ? 'r = 1 이면 S_n = na' : `S_n = {a(r^n − 1)|r − 1}`}` : `이웃한 항의 차가 일정: <b>${d >= 0 ? '+' : ''}${N(d)}</b><br>a_${n} = ${N(an)}, S_${n} = ${N(S)}<br>S_n = {n(a_1 + a_n)|2} = {${n} × (${N(a)} + ${N(an)})|2}`;
    return { svg: svgWrap(560, 340, s), eq, note };
  });
};

/* 9. 시그마: 계단 두 개로 직사각형 */
LABS.sigma = (root, o) => labFrame(root, sl('n', 'n', 1, 10, 1, 5, '#8b55c9') + btns('k', [['k', 'Σ k'], ['odd', 'Σ (2k − 1)']], 'k'), (v, g) => {
  const n = v.n, u = Math.min(30, 300 / (n + 1)), x0 = 40, y0 = 330; let s = '';
  if (g.k === 'odd') { for (let k = 1; k <= n; k++) for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) if (Math.max(i, j) === k - 1) s += `<rect x="${x0 + i * u}" y="${y0 - (j + 1) * u}" width="${u - 2}" height="${u - 2}" rx="3" fill="${k % 2 ? '#8b55c9' : '#e2483d'}"/>`;
    return { svg: svgWrap(520, 350, s), eq: `Σ_(k=1)^${n} (2k − 1) = ${n * n}`, note: `1 + 3 + 5 + … 홀수를 ㄱ자로 쌓으면 <b>정사각형</b>.<br>그래서 처음 n 개 홀수의 합 = n^2 = ${n * n}` }; }
  for (let k = 1; k <= n; k++) for (let j = 0; j < n + 1; j++) { const mine = j < k; s += `<rect x="${x0 + (k - 1) * u}" y="${y0 - (j + 1) * u}" width="${u - 2}" height="${u - 2}" rx="3" fill="${mine ? '#8b55c9' : '#e2483d55'}"/>`; }
  return { svg: svgWrap(520, 350, s), eq: `Σ_(k=1)^${n} k = {${n}(${n} + 1)|2} = ${n * (n + 1) / 2}`, note: `보라 계단 1 + 2 + … + ${n} 과 거꾸로 놓은 계단(연분홍)을 합치면 ${n} × ${n + 1} 직사각형.<br>그 절반이니까 <b>{n(n + 1)|2}</b>.` };
});

/* 10. 귀납적 정의: a_(n+1) = p·a_n + q */
LABS.recur = (root, o) => labFrame(root, sl('a', '첫째항 a₁', -3, 5, 1, 1, '#8b55c9') + sl('p', 'p', -2, 3, 0.5, 2, '#e2483d') + sl('q', 'q', -3, 3, 1, 1, '#2f6fdb'), v => {
  const t = [v.a]; for (let i = 1; i < 7; i++) t.push(v.p * t[i - 1] + v.q);
  let s = ''; t.forEach((x, i) => { const X = 20 + i * 76; s += `<rect x="${X}" y="60" width="60" height="56" rx="10" fill="#fff" stroke="#8b55c9" stroke-width="3"/>` + T(X + 30, 96, N(r2(x)).length > 6 ? '…' : N(r2(x)), { fs: 17, w: 800 }) + T(X + 30, 140, 'a' + (i + 1), { fs: 13, c: '#646a7a' }); if (i) s += T(X - 8, 40, `×${N(v.p)} ${v.q < 0 ? '−' : '+'}${Math.abs(v.q)}`, { fs: 12, c: '#e2483d', w: 800 }) + `<path d="M${X - 40} 50 Q${X - 8} 20 ${X + 24} 56" fill="none" stroke="#e2483d" stroke-width="2"/>`; });
  const kind = v.p === 1 ? '등차수열 (공차 ' + N(v.q) + ')' : v.q === 0 ? '등비수열 (공비 ' + N(v.p) + ')' : '등차도 등비도 아닌 수열';
  return { svg: svgWrap(560, 170, s), eq: `a_(n+1) = ${v.p === 1 ? '' : N(v.p)}a_n ${v.q < 0 ? '−' : '+'} ${Math.abs(v.q)}`.replace(/ \+ 0$/, ''), note: `첫째항 + <b>앞 항으로 다음 항 만드는 규칙</b> = 귀납적 정의.<br>p = 1 → 등차, q = 0 → 등비. 지금은 <b>${kind}</b>.` };
});

/* 11. 수학적 귀납법: 도미노 */
LABS.domino = (root, o) => labFrame(root, btns('b', [['y', '① n = 1 성립'], ['n', '① 안 됨']], 'y') + btns('s', [['y', '② k → k + 1 성립'], ['n', '② 안 됨']], 'y'), (v, g) => {
  const b = g.b === 'y', st = g.s === 'y'; let s = `<line x1="10" y1="200" x2="550" y2="200" stroke="#6b7080" stroke-width="2"/>`;
  for (let i = 0; i < 9; i++) { const fall = b && (i === 0 || st), x = 40 + i * 58; s += fall ? `<rect x="${x}" y="182" width="64" height="16" rx="3" fill="#8b55c9" transform="rotate(-18 ${x} 198)"/>` : `<rect x="${x}" y="110" width="16" height="88" rx="3" fill="${i === 0 && !b ? '#e2483d' : '#c9b8e6'}"/>`; s += T(x + 8, 226, i < 8 ? String(i + 1) : '…', { fs: 13, c: '#646a7a' }); }
  const res = b && st ? '모든 자연수 n 에서 성립! (도미노가 끝까지 넘어가)' : !b ? '첫 도미노가 안 넘어가면 아무것도 시작 안 돼.' : '첫 번째만 넘어지고 다음으로 안 이어져.';
  return { svg: svgWrap(560, 240, s), eq: b && st ? '모든 n 에서 참' : '증명 실패', note: `① n = 1 일 때 성립 (첫 도미노)<br>② n = k 일 때 성립하면 n = k + 1 일 때도 성립 (이어서 넘어감)<br><b>${res}</b>` };
});
