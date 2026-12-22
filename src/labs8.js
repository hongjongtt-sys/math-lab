/* 실험대 틀 (확률과 통계) */
'use strict';
const fact = n => { let x = 1; for (let i = 2; i <= n; i++) x *= i; return x; };
const rng = seed => () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const erf = x => { const t = 1 / (1 + 0.3275911 * Math.abs(x)), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; };
const Phi = z => 0.5 * (1 + erf(z / Math.SQRT2));
const COLS = ['#e2483d', '#2f6fdb', '#3aa655', '#f08a1c', '#8b55c9', '#00a3a3'];
const bars = (vals, labels, opt = {}) => { const W = opt.W || 540, H = opt.H || 300, n = vals.length, mx = opt.max || Math.max(...vals, 1e-9), bw = Math.min(56, (W - 40) / n - 6); let s = `<line x1="20" y1="${H - 34}" x2="${W - 10}" y2="${H - 34}" stroke="#6b7080" stroke-width="1.5"/>`;
  vals.forEach((v, i) => { const h = v / mx * (H - 80), x = 24 + i * (bw + 6); s += `<rect x="${x}" y="${H - 34 - h}" width="${bw}" height="${h}" rx="3" fill="${opt.hi && opt.hi(i) ? '#e2483d' : (opt.col || '#e04d93')}"/>` + T(x + bw / 2, H - 16, labels[i], { fs: Math.min(13, bw / 2.2), c: '#646a7a' }) + (opt.top ? T(x + bw / 2, H - 40 - h, opt.top(v, i), { fs: Math.min(12, bw / 3), c: '#1d2230', w: 800 }) : ''); });
  return s; };

/* 1. 중복순열: 자리마다 n 가지 */
LABS.rperm = (root, o) => { if (o.mode === 'fn') { const up = v => { const a = v.r, b = v.n, R = rng((up.k || 1) * 131 + a * 7 + b), f = [...Array(a)].map(() => Math.floor(R() * b)); let s = '';
    s += `<ellipse cx="120" cy="150" rx="70" ry="120" fill="#fff" stroke="#e2483d" stroke-width="3"/><ellipse cx="400" cy="150" rx="70" ry="120" fill="#fff" stroke="#2f6fdb" stroke-width="3"/>` + T(120, 20, 'X', { fs: 18, w: 800, c: '#e2483d', it: 1 }) + T(400, 20, 'Y', { fs: 18, w: 800, c: '#2f6fdb', it: 1 });
    const yx = i => 150 + (i - (a - 1) / 2) * 46, yy = j => 150 + (j - (b - 1) / 2) * 46;
    f.forEach((j, i) => s += `<line x1="134" y1="${yx(i)}" x2="382" y2="${yy(j)}" stroke="#e04d93" stroke-width="3" marker-end="url(#ar8)"/>`);
    for (let i = 0; i < a; i++) s += `<circle cx="120" cy="${yx(i)}" r="13" fill="#e2483d"/>` + T(120, yx(i) + 5, String(i + 1), { fs: 13, c: '#fff', w: 800 });
    for (let j = 0; j < b; j++) s += `<circle cx="400" cy="${yy(j)}" r="13" fill="#2f6fdb"/>` + T(400, yy(j) + 5, 'abcde'[j], { fs: 13, c: '#fff', w: 800 });
    return { svg: svgWrap(530, 300, `<defs><marker id="ar8" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e04d93"/></marker></defs>` + s), eq: `${b}Π${a} = ${b}^${a} = ${b ** a}`, note: `X 의 원소 ${a}개가 <b>각각</b> Y 의 원소 ${b}개 중 하나를 골라.<br>같은 걸 골라도 되니까 ${Array(a).fill(b).join(' × ')} = <b>${b ** a}</b><br>'다른 함수' 를 눌러 봐.` }; };
    up.act = () => { up.k = (up.k || 1) + 1; };
    return labFrame(root, sl('r', 'X 의 원소 수', 1, 5, 1, 3, '#e2483d') + sl('n', 'Y 의 원소 수', 1, 5, 1, 2, '#2f6fdb') + `<div class="btns"><button data-act="next">다른 함수 ▶</button></div>`, up); }
  return labFrame(root, sl('n', '고를 수 있는 것 n', 2, 5, 1, 3, '#e04d93') + sl('r', '자리 r', 1, 5, 1, 3, '#2f6fdb'), v => {
  const n = v.n, r = v.r; let s = '';
  for (let j = 0; j < r; j++) { const x = 30 + j * 100; s += `<rect x="${x}" y="40" width="84" height="60" rx="10" fill="#fff" stroke="#2f6fdb" stroke-width="3"/>` + T(x + 42, 78, `${j + 1}번째`, { fs: 14, c: '#2f6fdb', w: 800 });
    for (let i = 0; i < n; i++) s += `<circle cx="${x + 14 + i * (56 / Math.max(1, n - 1))}" cy="130" r="11" fill="${COLS[i]}"/>` + T(x + 14 + i * (56 / Math.max(1, n - 1)), 135, String(i + 1), { fs: 11, c: '#fff', w: 800 });
    s += T(x + 42, 168, `${n}가지`, { fs: 14, w: 800 }); if (j < r - 1) s += T(x + 92, 168, '×', { fs: 16, c: '#646a7a' }); }
  return { svg: svgWrap(530, 200, s), eq: `${n}Π${r} = ${n}^${r} = ${n ** r}`, note: `같은 것을 <b>여러 번 써도 되니까</b> 자리마다 ${n}가지 그대로.<br>${Array(r).fill(n).join(' × ')} = <b>${n ** r}</b><br>(순열 ${n}P${r}${r <= n ? ' = ' + nPr(n, r) : ' 은 불가능'} 과 비교해 봐)` };
}); };

/* 2. 같은 것이 있는 순열 */
LABS.samep = (root, o) => labFrame(root, sl('a', 'A 의 개수', 1, 4, 1, 2, '#e2483d') + sl('b', 'B 의 개수', 1, 4, 1, 2, '#2f6fdb') + sl('c', 'C 의 개수', 0, 3, 1, 1, '#3aa655'), v => {
  const a = v.a, b = v.b, c = v.c, n = a + b + c, tot = fact(n) / (fact(a) * fact(b) * fact(c)); let s = '';
  const word = 'A'.repeat(a) + 'B'.repeat(b) + 'C'.repeat(c); const seen = new Set(), out = []; const R = rng(n * 31 + a * 7 + b);
  for (let t = 0; t < 400 && out.length < 6; t++) { const w = [...word].sort(() => R() - 0.5).join(''); if (!seen.has(w)) { seen.add(w); out.push(w); } }
  out.forEach((w, k) => [...w].forEach((ch, i) => { const x = 20 + i * 48, y = 20 + k * 46; s += `<rect x="${x}" y="${y}" width="40" height="38" rx="7" fill="${{ A: '#e2483d', B: '#2f6fdb', C: '#3aa655' }[ch]}"/>` + T(x + 20, y + 26, ch, { fs: 18, c: '#fff', w: 800 }); }));
  return { svg: svgWrap(520, 300, s), eq: `{${n}!|${a}! ${b}!${c ? ' ' + c + '!' : ''}} = ${tot}`, note: `${n}개를 모두 다르다고 보면 ${n}! = ${fact(n)}가지.<br>그런데 A 끼리 바꿔도 같은 줄이라 ${a}! 로, B 끼리 ${b}! 로${c ? `, C 끼리 ${c}! 로` : ''} 나눠야 해.<br>서로 다른 줄은 <b>${tot}</b>가지 (위는 그중 몇 개).` };
});

/* 3. 최단 경로 */
LABS.path = (root, o) => { const up = (v, g) => {
  const m = v.m, n = v.n, u = Math.min(56, 300 / Math.max(m, n)), x0 = 40, y0 = 40 + n * u; let s = '';
  for (let i = 0; i <= m; i++) s += `<line x1="${x0 + i * u}" y1="${y0}" x2="${x0 + i * u}" y2="${y0 - n * u}" stroke="#c9c3b5" stroke-width="2"/>`;
  for (let j = 0; j <= n; j++) s += `<line x1="${x0}" y1="${y0 - j * u}" x2="${x0 + m * u}" y2="${y0 - j * u}" stroke="#c9c3b5" stroke-width="2"/>`;
  const R = rng((up.k || 1) * 977 + m * 13 + n); const steps = [...'→'.repeat(m) + '↑'.repeat(n)].sort(() => R() - 0.5); let x = x0, y = y0, d = `M${x} ${y}`; steps.forEach(st => { if (st === '→') x += u; else y -= u; d += `L${x} ${y}`; });
  s += `<path d="${d}" stroke="#e04d93" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x0}" cy="${y0}" r="9" fill="#2f6fdb"/><circle cx="${x0 + m * u}" cy="${y0 - n * u}" r="9" fill="#e2483d"/>` + T(x0 - 14, y0 + 22, 'A', { fs: 16, w: 800, c: '#2f6fdb' }) + T(x0 + m * u + 14, y0 - n * u - 10, 'B', { fs: 16, w: 800, c: '#e2483d' });
  s += T(x0 + m * u + 20, y0 - 4, steps.join(''), { a: 'start', fs: 16, c: '#e04d93', w: 800 });
  return { svg: svgWrap(560, Math.max(260, y0 + 40), s), eq: `{${m + n}!|${m}! ${n}!} = ${nCr(m + n, m)}`, note: `어떤 최단 경로든 <b>→ ${m}번, ↑ ${n}번</b>.<br>그러니까 →${m}개, ↑${n}개를 한 줄로 늘어놓는 방법 수 = ${nCr(m + n, m)}<br>'다른 길' 을 눌러 봐. 순서만 바뀌어.` }; };
  up.act = () => { up.k = (up.k || 1) + 1; };
  return labFrame(root, sl('m', '가로 칸 m', 1, 6, 1, 4, '#e2483d') + sl('n', '세로 칸 n', 1, 5, 1, 3, '#2f6fdb') + `<div class="btns"><button data-act="next">다른 길 ▶</button></div>`, up); };

/* 4. 중복조합: 별과 막대 */
LABS.hcomb = (root, o) => labFrame(root, sl('n', '종류 n', 2, 5, 1, 3, '#e04d93') + sl('r', '고르는 개수 r', 1, 7, 1, 5, '#2f6fdb'), v => {
  const n = v.n, r = v.r, R = rng(n * 17 + r); const cuts = []; let left = r; for (let i = 0; i < n - 1; i++) { const k = Math.floor(R() * (left + 1)); cuts.push(k); left -= k; } cuts.push(left);
  let s = '', x = 24; cuts.forEach((k, i) => { for (let j = 0; j < k; j++) { s += `<circle cx="${x + 16}" cy="70" r="15" fill="${COLS[i]}"/>`; x += 38; } if (i < n - 1) { s += `<rect x="${x + 6}" y="40" width="8" height="60" rx="3" fill="#1d2230"/>`; x += 26; } });
  s += cuts.map((k, i) => T(30 + i * 90, 150, `${i + 1}번: ${k}개`, { a: 'start', fs: 14, c: COLS[i], w: 800 })).join('');
  return { svg: svgWrap(Math.max(420, x + 30), 180, s), eq: `${n}H${r} = ${n + r - 1}C${r} = ${nCr(n + r - 1, r)}`, note: `공 ${r}개와 칸막이 ${n - 1}개를 한 줄로 → 칸막이 위치만 정하면 끝.<br>${n + r - 1}자리 중 공 자리 ${r}개 고르기 = <b>${nCr(n + r - 1, r)}</b><br>x_1 + … + x_${n} = ${r} 의 음이 아닌 정수해 개수와 같아.` };
});

/* 5. 파스칼의 삼각형 */
LABS.pascal = (root, o) => labFrame(root, sl('n', 'n', 1, 8, 1, 4, '#e04d93') + btns('k', [['tri', '삼각형'], ['ex', '(a + b)^n 전개']], o.mode === 'ex' ? 'ex' : 'tri'), (v, g) => {
  const n = v.n; let s = '';
  if (g.k === 'ex') { const terms = []; for (let r = 0; r <= n; r++) { const c = nCr(n, r), pa = n - r, pb = r; terms.push(`${c === 1 ? '' : c}${pa ? 'a' + (pa > 1 ? '^' + pa : '') : ''}${pb ? 'b' + (pb > 1 ? '^' + pb : '') : ''}`); }
    for (let r = 0; r <= n; r++) s += `<rect x="${20 + r * 56}" y="${200 - nCr(n, r) / nCr(n, n >> 1) * 150}" width="44" height="${nCr(n, r) / nCr(n, n >> 1) * 150}" rx="4" fill="#e04d93"/>` + T(42 + r * 56, 222, `${n}C${r}`, { fs: 12, c: '#646a7a' }) + T(42 + r * 56, 192 - nCr(n, r) / nCr(n, n >> 1) * 150, String(nCr(n, r)), { fs: 13, w: 800 });
    return { svg: svgWrap(Math.max(300, 40 + (n + 1) * 56), 240, s), eq: `(a + b)^${n} = ${terms.join(' + ')}`, note: `일반항 <b>${n}C${'r'} a^(${n} − r) b^r</b><br>계수의 합 = 2^${n} = ${2 ** n} (a = b = 1 대입)` }; }
  for (let i = 0; i <= 8; i++) for (let j = 0; j <= i; j++) { const x = 270 + (j - i / 2) * 52, y = 26 + i * 34, on = i === n; s += `<rect x="${x - 23}" y="${y - 15}" width="46" height="28" rx="8" fill="${on ? '#e04d93' : '#f3e7ee'}"/>` + T(x, y + 5, String(nCr(i, j)), { fs: 13, c: on ? '#fff' : '#646a7a', w: 800 }); }
  return { svg: svgWrap(540, 320, s), eq: `${n}C${'r'} = ${n - 1}C${'(r − 1)'} + ${n - 1}C${'r'}`, note: `위의 두 수를 더하면 아래 수. 양 끝은 늘 1.<br>${n}번째 줄 합 = 2^${n} = <b>${2 ** n}</b>, 좌우 대칭: nCr = nC(n − r)` };
});

/* 6. 통계적 확률: 던질수록 1/6 */
LABS.probsim = (root, o) => labFrame(root, sl('n', '던진 횟수', 10, 3000, 10, 600, '#e04d93') + btns('k', [['die', '주사위 1 의 눈'], ['coin', '동전 앞면']], 'die'), (v, g) => {
  const n = v.n, die = g.k === 'die', p = die ? 1 / 6 : 1 / 2, R = rng(4242 + (die ? 1 : 2)); let hit = 0, pts = []; for (let i = 1; i <= n; i++) { if (R() < p) hit++; if (i % Math.max(1, Math.floor(n / 200)) === 0) pts.push([i, hit / i]); }
  const W = 520, H = 300, X = i => 40 + (i / n) * (W - 60), Y = q => H - 40 - q * (H - 70) / (die ? 0.5 : 1); let s = `<line x1="40" y1="${H - 40}" x2="${W - 10}" y2="${H - 40}" stroke="#6b7080"/><line x1="40" y1="20" x2="40" y2="${H - 40}" stroke="#6b7080"/>`;
  s += `<line x1="40" y1="${Y(p)}" x2="${W - 10}" y2="${Y(p)}" stroke="#2f6fdb" stroke-width="2" stroke-dasharray="6 5"/>` + T(W - 14, Y(p) - 8, die ? '1/6' : '1/2', { a: 'end', fs: 14, c: '#2f6fdb', w: 800 });
  s += `<path d="${pts.map((q, i) => (i ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1)).join('')}" stroke="#e04d93" stroke-width="3" fill="none"/>` + T(W - 10, H - 18, n + '번', { a: 'end', fs: 13, c: '#646a7a' }) + T(46, 30, '상대도수', { a: 'start', fs: 13, c: '#646a7a' });
  return { svg: svgWrap(W, H, s), eq: `{${hit}|${n}} ≈ ${(hit / n).toFixed(3)}`, note: `수학적 확률 ${die ? '{1|6} ≈ 0.167' : '{1|2} = 0.5'}<br>던진 횟수를 늘리면 상대도수(빨강)가 그 값(파랑)에 가까워져.<br>이렇게 실험으로 얻은 값이 <b>통계적 확률</b>.` };
});

/* 7. 확률의 덧셈정리 */
LABS.venn2p = (root, o) => labFrame(root, sl('a', 'P(A)', 0.1, 0.7, 0.05, 0.5, '#e2483d') + sl('b', 'P(B)', 0.1, 0.7, 0.05, 0.4, '#2f6fdb') + sl('c', 'P(A ∩ B)', 0, 0.4, 0.05, 0.2, '#8b55c9'), v => {
  const a = v.a, b = v.b, c = Math.min(v.c, a, b), u = a + b - c, bad = u > 1; let s = `<rect x="20" y="20" width="480" height="260" rx="10" fill="#fff" stroke="#1d2230" stroke-width="2"/>` + T(36, 44, 'S', { fs: 16, w: 800, it: 1 });
  const ra = 60 + a * 120, rb = 60 + b * 120, ov = c / Math.min(a, b) * Math.min(ra, rb) * 1.6, ca = 200, cb = ca + ra + rb - ov;
  s += `<circle cx="${ca}" cy="150" r="${ra}" fill="#e2483d33" stroke="#e2483d" stroke-width="3"/><circle cx="${Math.min(cb, 480 - rb)}" cy="150" r="${rb}" fill="#2f6fdb33" stroke="#2f6fdb" stroke-width="3"/>` + T(ca - ra / 2, 150, 'A', { fs: 18, w: 800, c: '#e2483d' }) + T(Math.min(cb, 480 - rb) + rb / 2, 150, 'B', { fs: 18, w: 800, c: '#2f6fdb' });
  return { svg: svgWrap(520, 300, s), eq: `P(A ∪ B) = ${r2(a)} + ${r2(b)} − ${r2(c)} = ${r2(u)}`, note: bad ? '<b>1 을 넘으면 안 돼!</b> 겹친 부분을 키워 봐.' : `겹친 부분을 두 번 셌으니 한 번 빼.<br>P(A ∩ B) = 0 이면 <b>배반사건</b>: P(A ∪ B) = P(A) + P(B)<br>여사건: P(Aᶜ) = 1 − P(A) = ${r2(1 - a)}` };
});

/* 8. 조건부확률: 넓이 모형 */
LABS.condp = (root, o) => labFrame(root, sl('a', 'P(A)', 0.1, 0.9, 0.05, 0.3, '#e2483d') + sl('p', 'P(B | A)', 0, 1, 0.05, o.mode === 'ind' ? 0.6 : 0.8, '#8b55c9') + sl('q', 'P(B | Aᶜ)', 0, 1, 0.05, o.mode === 'ind' ? 0.4 : 0.2, '#2f6fdb'), v => {
  const a = v.a, p = v.p, q = v.q, W = 460, H = 260, x0 = 30, y0 = 20, wa = W * a; let s = '';
  s += `<rect x="${x0}" y="${y0}" width="${wa}" height="${H}" fill="#e2483d22" stroke="#e2483d" stroke-width="2"/><rect x="${x0 + wa}" y="${y0}" width="${W - wa}" height="${H}" fill="#2f6fdb12" stroke="#2f6fdb" stroke-width="2"/>`;
  s += `<rect x="${x0}" y="${y0 + H * (1 - p)}" width="${wa}" height="${H * p}" fill="#8b55c9aa"/><rect x="${x0 + wa}" y="${y0 + H * (1 - q)}" width="${W - wa}" height="${H * q}" fill="#8b55c955"/>`;
  s += T(x0 + wa / 2, y0 + 20, 'A', { fs: 16, w: 800, c: '#e2483d' }) + T(x0 + wa + (W - wa) / 2, y0 + 20, 'Aᶜ', { fs: 16, w: 800, c: '#2f6fdb' }) + T(x0 + W + 8, y0 + H - 8, 'B', { a: 'start', fs: 16, w: 800, c: '#8b55c9' });
  const AB = a * p, B = AB + (1 - a) * q;
  if (o.mode === 'mul') return { svg: svgWrap(530, 300, s), eq: `P(B) = ${r2(a)} × ${r2(p)} + ${r2(1 - a)} × ${r2(q)} = ${r2(B)}`, note: `A 갈래: P(A)P(B|A) = ${r2(AB)} (진보라)<br>Aᶜ 갈래: P(Aᶜ)P(B|Aᶜ) = ${r2((1 - a) * q)} (연보라)<br>두 갈래를 더하면 P(B).<br>거꾸로 B 를 봤을 때 A 였을 확률 = ${r2(AB)} ÷ ${r2(B)} ≈ <b>${B ? r2(AB / B) : '—'}</b>` };
  if (o.mode === 'ind') { const ind = Math.abs(p - q) < 0.001; return { svg: svgWrap(530, 300, s), eq: `P(A ∩ B) = ${r2(AB)},  P(A)P(B) = ${r2(a * B)}`, note: ind ? `두 보라 높이가 같아! A 가 일어나든 말든 B 의 확률이 ${r2(p)} 로 같아.<br>그래서 P(A ∩ B) = P(A)P(B) → <b>독립</b>` : `두 보라 높이가 달라. A 가 B 에 영향을 줘 → <b>종속</b><br>P(B|A) 와 P(B|Aᶜ) 를 같게 맞춰 봐.` }; }
  return { svg: svgWrap(530, 300, s), eq: `P(A | B) = {P(A ∩ B)|P(B)} = ${B ? r2(AB / B) : '—'}`, note: `P(A ∩ B) = P(A)P(B | A) = ${r2(AB)} (진보라)<br>P(B) = ${r2(AB)} + ${r2((1 - a) * q)} = ${r2(B)} (보라 전체)<br>B 가 일어났다는 걸 알면 <b>B 안에서 A 의 비율</b>을 봐.${Math.abs(p - q) < 0.001 ? '<br>P(B | A) = P(B | Aᶜ) → A, B 는 <b>독립</b>!' : ''}` };
});

/* 9. 독립시행·이항분포 막대 */
LABS.bern = (root, o) => labFrame(root, sl('n', '시행 횟수 n', 1, 20, 1, o.mode === 'bin' ? 10 : 4, '#e04d93') + sl('p', '성공 확률 p', 0.05, 0.95, 0.05, o.mode === 'bin' ? 0.3 : 0.5, '#2f6fdb') + (o.mode === 'bin' ? '' : sl('k', '성공 횟수 k', 0, 20, 1, 2, '#e2483d')), v => {
  const n = v.n, p = v.p, k = o.mode === 'bin' ? -1 : Math.min(v.k, n), P = [...Array(n + 1)].map((_, r) => nCr(n, r) * p ** r * (1 - p) ** (n - r));
  const s = bars(P, P.map((_, r) => String(r)), { hi: i => i === k, top: n <= 12 ? (x => x.toFixed(2)) : null });
  const E = n * p, V = n * p * (1 - p);
  if (o.mode === 'bin') return { svg: svgWrap(540, 300, s), eq: `$X \\sim \\mathrm{B}(${n},\\ ${r2(p)})$`, note: `E(X) = np = <b>${r2(E)}</b><br>V(X) = npq = ${r2(V)}, σ(X) = ${r2(Math.sqrt(V))}<br>n 이 크면 모양이 종(정규분포)처럼 돼.` };
  return { svg: svgWrap(540, 300, s), eq: `${n}C${k} (${r2(p)})^${k} (${r2(1 - p)})^${n - k} = ${P[k].toFixed(4)}`, note: `${n}번 중 ${k}번 성공하는 자리를 고르는 방법 ${n}C${k} = ${nCr(n, k)}<br>각 경우의 확률 p^${k} q^${n - k} 를 곱해.<br>빨간 막대가 지금 구한 확률.` };
});

/* 10. 이산확률분포: 평균·분산 */
LABS.dist = (root, o) => labFrame(root, btns('k', [['die', '주사위 눈'], ['coin', '동전 3개 앞면 수'], ['sum', '주사위 2개 합']], 'coin'), (v, g) => {
  const D = { die: [[1, 2, 3, 4, 5, 6], [1, 1, 1, 1, 1, 1], 6], coin: [[0, 1, 2, 3], [1, 3, 3, 1], 8], sum: [[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1], 36] }[g.k];
  const [xs, ws, tot] = D, ps = ws.map(w => w / tot), E = xs.reduce((s, x, i) => s + x * ps[i], 0), V = xs.reduce((s, x, i) => s + x * x * ps[i], 0) - E * E;
  const s = bars(ps, xs.map(String), { top: (x, i) => `${ws[i]}/${tot}` });
  return { svg: svgWrap(540, 300, s), eq: `E(X) = ${r2(E)},  V(X) = ${r2(V)}`, note: `확률의 합 = 1 (막대 높이 합)<br>E(X) = Σ x p = ${r2(E)} (무게중심)<br>$V(X) = E(X^2) - \\{E(X)\\}^2$ = ${r2(V)}, σ = ${r2(Math.sqrt(V))}` };
});

/* 11. 정규분포 */
LABS.normal = (root, o) => labFrame(root, (o.mode === 'z' ? sl('lo', '왼쪽 끝', -3, 3, 0.1, 0, '#2f6fdb') : sl('m', '평균 m', -2, 2, 0.5, 0, '#e04d93') + sl('s', '표준편차 σ', 0.5, 2, 0.25, 1, '#2f6fdb')) + sl('a', o.mode === 'z' ? '오른쪽 끝 z' : '경계 a', -3, 3, 0.1, 1, '#e2483d'), v => {
  if (o.mode === 'z') { const lo = Math.min(v.lo, v.a), hi = Math.max(v.lo, v.a), f = x => Math.exp(-x * x / 2) / Math.sqrt(2 * PI), p = Plane(520, 300, [-4, 4], [-0.06, 0.48]); let s = p.axes(false);
    for (let x = -3; x <= 3; x++) s += T(p.X(x), p.Y(0) + 16, N(x), { fs: 12, c: '#8a8f9c' });
    let d = `M${p.X(lo)} ${p.Y(0)}`; for (let i = 0; i <= 80; i++) { const x = lo + (hi - lo) * i / 80; d += `L${p.X(x)} ${p.Y(f(x))}`; } d += `L${p.X(hi)} ${p.Y(0)}z`;
    s += `<path d="${d}" fill="#e2483d44"/>` + curve(p, f, '#e04d93', 4);
    const P = Phi(hi) - Phi(lo); return { svg: svgWrap(520, 300, s), eq: `P(${N(r2(lo))} ≤ Z ≤ ${N(r2(hi))}) ≈ ${P.toFixed(4)}`, note: `Z 는 N(0, 1) 을 따라: 평균 0, 표준편차 1.<br>표준정규분포표에는 P(0 ≤ Z ≤ z) 가 있어.<br>P(0 ≤ Z ≤ 1) ≈ 0.3413, P(0 ≤ Z ≤ 2) ≈ 0.4772<br>0 을 기준으로 <b>좌우 대칭</b>을 써서 나눠 계산해.` }; }
  const m = v.m, sg = v.s, a = v.a, f = x => Math.exp(-((x - m) ** 2) / (2 * sg * sg)) / (sg * Math.sqrt(2 * PI)), p = Plane(520, 300, [-5, 5], [-0.05, 0.85]); let s = p.axes(false);
  for (let x = -4; x <= 4; x++) s += T(p.X(x), p.Y(0) + 16, N(x), { fs: 12, c: '#8a8f9c' });
  let d = `M${p.X(-5)} ${p.Y(0)}`; for (let i = 0; i <= 120; i++) { const x = -5 + (Math.min(a, 5) + 5) * i / 120; d += `L${p.X(x)} ${p.Y(f(x))}`; } d += `L${p.X(Math.min(a, 5))} ${p.Y(0)}z`;
  s += `<path d="${d}" fill="#e2483d44"/>` + curve(p, f, '#e04d93', 4) + line(p, m, 0, m, f(m), '#2f6fdb', 2, '5 4');
  const z = (a - m) / sg, P = Phi(z);
  return { svg: svgWrap(520, 300, s), eq: `P(X ≤ ${N(a)}) = P(Z ≤ ${N(r2(z))}) ≈ ${P.toFixed(4)}`, note: `평균 m 에서 좌우 대칭인 종 모양. σ 가 크면 납작해져.<br>표준화 Z = {X − m|σ} = ${N(r2(z))}<br>칠한 넓이가 확률 (전체 넓이 = 1).` };
});

/* 12. 표본평균의 분포 */
LABS.sampm = (root, o) => labFrame(root, sl('n', '표본 크기 n', 1, 36, 1, 4, '#e04d93'), v => {
  const n = v.n, m = 3.5, sg = Math.sqrt(35 / 12), se = sg / Math.sqrt(n), R = rng(777 + n), cnt = Array(26).fill(0), K = 600;
  for (let t = 0; t < K; t++) { let sm = 0; for (let i = 0; i < n; i++) sm += 1 + Math.floor(R() * 6); const xb = sm / n, b = Math.round((xb - 1) / 0.2); cnt[Math.max(0, Math.min(25, b))]++; }
  const p = Plane(520, 300, [0.8, 6.2], [-0.02, 2.4]); let s = p.axes(false); for (let x = 1; x <= 6; x++) s += T(p.X(x), p.Y(0) + 16, String(x), { fs: 12, c: '#8a8f9c' });
  cnt.forEach((c, i) => { const x = 1 + i * 0.2, h = c / K / 0.2; s += `<rect x="${p.X(x - 0.1)}" y="${p.Y(h)}" width="${p.X(0.2) - p.X(0) - 1}" height="${p.Y(0) - p.Y(h)}" fill="#e04d9366"/>`; });
  s += curve(p, x => Math.exp(-((x - m) ** 2) / (2 * se * se)) / (se * Math.sqrt(2 * PI)), '#2f6fdb', 3, 0.8, 6.2);
  return { svg: svgWrap(520, 300, s), eq: `E(X̄) = 3.5,  σ(X̄) = {σ|√n} ≈ ${r2(se)}`, note: `주사위 ${n}개 평균을 600번 구한 모양 (분홍)<br>모평균 m = 3.5, 모표준편차 σ ≈ 1.71<br>n 을 키우면 표본평균이 m 근처로 <b>모이고</b> 정규분포(파랑)에 가까워져.` };
});

/* 13. 모평균의 신뢰구간 */
LABS.ci = (root, o) => labFrame(root, sl('n', '표본 크기 n', o.mode === 'prop' ? 25 : 4, o.mode === 'prop' ? 900 : 100, 1, o.mode === 'prop' ? 100 : 25, '#e04d93') + btns('k', [['95', '신뢰도 95%'], ['99', '신뢰도 99%']], '95'), (v, g) => {
  if (o.mode === 'prop') { const n = v.n, z = g.k === '95' ? 1.96 : 2.58, p0 = 0.4, R = rng(17 * n + (g.k === '95' ? 1 : 2)), X = x => 40 + x * 440; let s = `<line x1="${X(p0)}" y1="10" x2="${X(p0)}" y2="300" stroke="#2f6fdb" stroke-width="2" stroke-dasharray="6 5"/>` + T(X(p0), 316, 'p = 0.4', { fs: 13, c: '#2f6fdb', w: 800 }), hit = 0, hl = 0;
    for (let x = 0; x <= 1.001; x += 0.2) s += T(X(x), 300, x.toFixed(1), { fs: 11, c: '#8a8f9c' });
    for (let i = 0; i < 20; i++) { let k = 0; for (let j = 0; j < n; j++) if (R() < p0) k++; const ph = k / n, half = z * Math.sqrt(ph * (1 - ph) / n), ok = Math.abs(ph - p0) <= half; hl = half; if (ok) hit++; const y = 18 + i * 13; s += `<line x1="${X(ph - half)}" y1="${y}" x2="${X(ph + half)}" y2="${y}" stroke="${ok ? '#e04d93' : '#e2483d'}" stroke-width="${ok ? 3 : 4}"/><circle cx="${X(ph)}" cy="${y}" r="3.5" fill="#1d2230"/>`; }
    return { svg: svgWrap(520, 330, s), eq: `$\\hat{p} - ${z}\\sqrt{\\dfrac{\\hat{p}\\hat{q}}{n}} \\le p \\le \\hat{p} + ${z}\\sqrt{\\dfrac{\\hat{p}\\hat{q}}{n}}$`, note: `모비율 p = 0.4 인 모집단에서 크기 ${n} 인 표본 20개<br>구간 반쪽 길이 ≈ ${r2(hl)} (표본마다 조금씩 달라)<br>p 를 품은 구간: <b>${hit}개</b> / 20개<br>n 을 4배로 하면 길이가 절반!` }; }
  const n = v.n, z = g.k === '95' ? 1.96 : 2.58, m = 50, sg = 10, half = z * sg / Math.sqrt(n), R = rng(31 * n + (g.k === '95' ? 1 : 2)); let s = '', hit = 0;
  const X = x => 260 + (x - m) * 9; s += `<line x1="${X(m)}" y1="10" x2="${X(m)}" y2="300" stroke="#2f6fdb" stroke-width="2" stroke-dasharray="6 5"/>` + T(X(m), 316, 'm = 50', { fs: 13, c: '#2f6fdb', w: 800 });
  for (let i = 0; i < 20; i++) { let u = 0; for (let j = 0; j < 12; j++) u += R(); const xb = m + (u - 6) * sg / Math.sqrt(n), ok = Math.abs(xb - m) <= half; if (ok) hit++; const y = 18 + i * 14; s += `<line x1="${X(xb - half)}" y1="${y}" x2="${X(xb + half)}" y2="${y}" stroke="${ok ? '#e04d93' : '#e2483d'}" stroke-width="${ok ? 3 : 4}"/><circle cx="${X(xb)}" cy="${y}" r="3.5" fill="#1d2230"/>`; }
  return { svg: svgWrap(520, 330, s), eq: `x̄ − ${z}{σ|√n} ≤ m ≤ x̄ + ${z}{σ|√n}`, note: `σ = 10, n = ${n} → 구간 길이 2 × ${z} × {10|√${n}} ≈ <b>${r2(2 * half)}</b><br>표본 20개로 만든 구간 중 m 을 품은 것: <b>${hit}개</b><br>n 이 커지면 구간이 좁아지고, 신뢰도를 높이면 넓어져.` };
});

/* 14. 연속확률변수: 확률밀도함수 넓이 */
LABS.pdf = (root, o) => labFrame(root, sl('a', '구간 시작 a', 0, 2, 0.1, 0.5, '#e2483d') + sl('b', '구간 끝 b', 0, 2, 0.1, 1.5, '#2f6fdb') + btns('k', [['tri', 'f(x) = x/2'], ['uni', 'f(x) = 1/2 (균등)']], 'tri'), (v, g) => {
  const a = Math.min(v.a, v.b), b = Math.max(v.a, v.b), tri = g.k === 'tri', f = x => (x < 0 || x > 2) ? 0 : (tri ? x / 2 : 0.5), F = x => tri ? x * x / 4 : x / 2, P = F(b) - F(a), p = Plane(520, 300, [-0.5, 2.6], [-0.15, 1.2]); let s = p.grid(0.5) + p.axes(false);
  [0, 1, 2].forEach(x => s += T(p.X(x), p.Y(0) + 18, String(x), { fs: 13, c: '#8a8f9c' })); s += T(p.X(0) - 10, p.Y(1) + 4, '1', { a: 'end', fs: 13, c: '#8a8f9c' });
  let d = `M${p.X(a)} ${p.Y(0)}`; for (let i = 0; i <= 40; i++) { const x = a + (b - a) * i / 40; d += `L${p.X(x)} ${p.Y(f(x))}`; } d += `L${p.X(b)} ${p.Y(0)}z`;
  s += `<path d="${d}" fill="#e04d9355"/>` + curve(p, f, '#e04d93', 4, 0, 2) + line(p, 2, 0, 2, f(2), '#e04d93', 3);
  return { svg: svgWrap(520, 300, s), eq: `P(${N(r2(a))} ≤ X ≤ ${N(r2(b))}) = ${r2(P)}`, note: `연속확률변수는 <b>넓이가 확률</b>.<br>전체 넓이 (0 ≤ x ≤ 2) = 1 인지 확인해 봐.<br>한 점의 확률 P(X = a) = 0 이라서 ≤ 와 < 가 같아.` };
});
