/* 실험대 틀 (공통수학2) */
'use strict';
const P2 = (x, y) => `(${N(r2(x))}, ${N(r2(y))})`;
const lineEq = (m, n) => `y = ${pStr([m, n]).replace(/^0$/, '0')}`;
const dot = (p, x, y, c, t, dx = 10, dy = -10) => `<circle cx="${p.X(x)}" cy="${p.Y(y)}" r="7" fill="${c}"/>` + (t ? T(p.X(x) + dx, p.Y(y) + dy, t, { a: 'start', fs: 15, w: 800, c }) : '');

/* 1. 두 점 사이 거리 / 내분점 */
LABS.coord2 = (root, o) => labFrame(root, sl('a', 'A의 x', -5, 5, 1, -3, '#2f6fdb') + sl('b', 'A의 y', -5, 5, 1, -2, '#2f6fdb') + sl('c', 'B의 x', -5, 5, 1, 3, '#e2483d') + sl('d', 'B의 y', -5, 5, 1, 4, '#e2483d') + (o.mode === 'div' ? sl('m', 'm', 1, 4, 1, 2, '#f08a1c') + sl('n', 'n', 1, 4, 1, 1, '#f08a1c') : ''), v => {
  const p = Plane(480, 400, [-6, 6], [-6, 6]); let s = p.grid() + p.axes();
  s += `<line x1="${p.X(v.a)}" y1="${p.Y(v.b)}" x2="${p.X(v.c)}" y2="${p.Y(v.d)}" stroke="#1d2230" stroke-width="3"/>`;
  if (o.mode === 'div') { const m = v.m, n = v.n, x = (m * v.c + n * v.a) / (m + n), y = (m * v.d + n * v.b) / (m + n);
    s += dot(p, v.a, v.b, '#2f6fdb', 'A') + dot(p, v.c, v.d, '#e2483d', 'B') + dot(p, x, y, '#f08a1c', 'P');
    return { svg: svgWrap(480, 400, s), eq: `P = ${P2(x, y)}`, note: `선분 AB 를 <b>${m} : ${n}</b> 으로 내분하는 점 P<br>x = {${m} × ${N(v.c)} + ${n} × ${N(v.a)}|${m} + ${n}}, y도 같은 방법<br>m = n 이면 <b>중점</b>.` }; }
  s += `<path d="M${p.X(v.a)} ${p.Y(v.b)} L${p.X(v.c)} ${p.Y(v.b)} L${p.X(v.c)} ${p.Y(v.d)}" fill="none" stroke="#f08a1c" stroke-width="2.5" stroke-dasharray="6 4"/>` + dot(p, v.a, v.b, '#2f6fdb', 'A') + dot(p, v.c, v.d, '#e2483d', 'B');
  const dx = v.c - v.a, dy = v.d - v.b, d2 = dx * dx + dy * dy;
  return { svg: svgWrap(480, 400, s), eq: `AB = √(${dx}^2 + ${dy}^2) = ${sqStr(d2)}`, note: `가로 차 <b>${Math.abs(dx)}</b>, 세로 차 <b>${Math.abs(dy)}</b> 가 직각을 낀 두 변.<br>피타고라스 정리로 AB = ${sqStr(d2)}` };
});

/* 2. 직선 — 기울기와 한 점 / 평행·수직 / 점과 직선 거리 */
LABS.line2 = (root, o) => {
  const mode = o.mode || 'pp';
  if (mode === 'dist') return labFrame(root, sl('x', '점 P 의 x', -5, 5, 1, 3, '#e2483d') + sl('y', '점 P 의 y', -5, 5, 1, 4, '#e2483d'), v => {
    const a = 3, b = -4, c = -2, p = Plane(480, 400, [-6, 6], [-6, 6]); let s = p.grid() + p.axes(); // 3x − 4y − 2 = 0
    s += `<path d="${p.path(x => (a * x + c) / -b)}" stroke="#2f6fdb" stroke-width="4" fill="none"/>`;
    const t = (a * v.x + b * v.y + c) / (a * a + b * b), H = [v.x - a * t, v.y - b * t], d = Math.abs(a * v.x + b * v.y + c) / 5;
    s += `<line x1="${p.X(v.x)}" y1="${p.Y(v.y)}" x2="${p.X(H[0])}" y2="${p.Y(H[1])}" stroke="#f08a1c" stroke-width="3" stroke-dasharray="6 4"/>` + dot(p, v.x, v.y, '#e2483d', 'P') + dot(p, H[0], H[1], '#f08a1c', 'H');
    return { svg: svgWrap(480, 400, s), eq: `d = ${fracN(Math.abs(a * v.x + b * v.y + c), 5)}`, note: `직선 3x − 4y − 2 = 0 과 점 P 사이 거리<br>= P 에서 내린 <b>수선의 길이</b><br>$d = \\dfrac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}$` };
  });
  if (mode === 'pp') return labFrame(root, sl('m', '② 의 기울기', -4, 4, 0.5, -0.5, '#e2483d') + sl('n', '② 의 y절편', -4, 4, 1, 1, '#e2483d'), v => {
    const p = Plane(480, 400, [-6, 6], [-6, 6]); let s = p.grid() + p.axes();
    s += `<path d="${p.path(x => 2 * x - 1)}" stroke="#2f6fdb" stroke-width="4" fill="none"/><path d="${p.path(x => v.m * x + v.n)}" stroke="#e2483d" stroke-width="4" fill="none"/>`;
    const rel = v.m === 2 ? (v.n === -1 ? '일치' : '평행') : v.m * 2 === -1 ? '수직' : '한 점에서 만남';
    if (v.m !== 2) { const x = (v.n + 1) / (2 - v.m); s += dot(p, x, 2 * x - 1, '#f08a1c', rel === '수직' ? '⊥' : ''); }
    return { svg: svgWrap(480, 400, s), eq: `① y = 2x − 1,  ② ${lineEq(v.m, v.n)}`, note: `두 직선은 <b>${rel}</b>.<br>평행: 기울기 같고 y절편 다름<br>수직: 기울기의 곱 = <b>−1</b> (지금 2 × ${N(v.m)} = ${N(2 * v.m)})` };
  });
  return labFrame(root, sl('x', '지나는 점의 x', -4, 4, 1, 1, '#2f6fdb') + sl('y', '지나는 점의 y', -4, 4, 1, 2, '#2f6fdb') + sl('m', '기울기 m', -3, 3, 0.5, 1, '#e2483d'), v => {
    const p = Plane(480, 400, [-6, 6], [-6, 6]); let s = p.grid() + p.axes(), n = v.y - v.m * v.x;
    s += `<path d="${p.path(x => v.m * (x - v.x) + v.y)}" stroke="#1d2230" stroke-width="4" fill="none"/>` + dot(p, v.x, v.y, '#2f6fdb', P2(v.x, v.y));
    return { svg: svgWrap(480, 400, s), eq: lineEq(v.m, r2(n)), note: `점 (x₁, y₁) 을 지나고 기울기 m 인 직선:<br><b>y − y₁ = m(x − x₁)</b><br>y − ${N(v.y)} = ${N(v.m)}(x − ${N(v.x)})` };
  });
};

/* 3. 원 — 방정식 / 직선과의 위치 */
LABS.circ = (root, o) => {
  if (o.mode === 'line') return labFrame(root, sl('n', '직선 y = x + n 의 n', -8, 8, 0.5, 1, '#e2483d'), v => {
    const p = Plane(480, 400, [-6, 6], [-6, 6]), R = 3; let s = p.grid() + p.axes();
    s += `<circle cx="${p.X(0)}" cy="${p.Y(0)}" r="${R * p.sx}" fill="#2f6fdb12" stroke="#2f6fdb" stroke-width="4"/><path d="${p.path(x => x + v.n)}" stroke="#e2483d" stroke-width="3.5" fill="none"/>`;
    const d = Math.abs(v.n) / Math.SQRT2, t = -v.n / 2; s += `<line x1="${p.X(0)}" y1="${p.Y(0)}" x2="${p.X(t)}" y2="${p.Y(-t)}" stroke="#f08a1c" stroke-width="3" stroke-dasharray="6 4"/>`;
    const rel = Math.abs(d - R) < 0.02 ? '접한다' : d < R ? '두 점에서 만난다' : '만나지 않는다';
    return { svg: svgWrap(480, 400, s), eq: `d = ${r2(d)},  r = 3`, note: `중심에서 직선까지 거리 d 와 반지름 r 비교<br>d &lt; r 두 점, d = r 접함, d &gt; r 안 만남<br>지금은 <b>${rel}</b>.` };
  });
  return labFrame(root, sl('a', '중심 x좌표 a', -3, 3, 1, 1, '#2f6fdb') + sl('b', '중심 y좌표 b', -3, 3, 1, -1, '#2f6fdb') + sl('r', '반지름 r', 1, 4, 1, 2, '#e2483d'), v => {
    const p = Plane(480, 400, [-7, 7], [-7, 7]); let s = p.grid() + p.axes();
    s += `<circle cx="${p.X(v.a)}" cy="${p.Y(v.b)}" r="${v.r * p.sx}" fill="#2f6fdb12" stroke="#2f6fdb" stroke-width="4"/><line x1="${p.X(v.a)}" y1="${p.Y(v.b)}" x2="${p.X(v.a + v.r)}" y2="${p.Y(v.b)}" stroke="#e2483d" stroke-width="3"/>` + dot(p, v.a, v.b, '#1d2230', P2(v.a, v.b), 8, 20) + T(p.X(v.a + v.r / 2), p.Y(v.b) - 8, 'r', { fs: 15, w: 800, c: '#e2483d', it: 1 });
    const sq = (c, t) => c ? `(${t} ${c > 0 ? '−' : '+'} ${Math.abs(c)})^2` : `${t}^2`;
    const D = -2 * v.a, E = -2 * v.b, F = v.a * v.a + v.b * v.b - v.r * v.r;
    return { svg: svgWrap(480, 400, s), eq: `${sq(v.a, 'x')} + ${sq(v.b, 'y')} = ${v.r * v.r}`, note: `중심 (a, b), 반지름 r 인 원: (x − a)² + (y − b)² = r²<br>펼치면 x² + y² ${D ? (D > 0 ? '+ ' : '− ') + Math.abs(D) + 'x ' : ''}${E ? (E > 0 ? '+ ' : '− ') + Math.abs(E) + 'y ' : ''}${F ? (F > 0 ? '+ ' : '− ') + Math.abs(F) + ' ' : ''}= 0` };
  });
};

/* 4. 도형의 이동 */
LABS.move = (root, o) => labFrame(root, (o.mode === 'sym' ? btns('k', [['x', 'x축'], ['y', 'y축'], ['o', '원점'], ['yx', 'y = x']], 'x') : sl('a', 'x축 방향 a', -5, 5, 1, 3, '#e2483d') + sl('b', 'y축 방향 b', -5, 5, 1, -2, '#2f6fdb')), (v, g) => {
  const p = Plane(480, 400, [-7, 7], [-7, 7]); let s = p.grid() + p.axes();
  const tri = [[1, 1], [4, 2], [2, 4]], f = o.mode === 'sym' ? ({ x: ([x, y]) => [x, -y], y: ([x, y]) => [-x, y], o: ([x, y]) => [-x, -y], yx: ([x, y]) => [y, x] })[g.k] : ([x, y]) => [x + v.a, y + v.b], t2 = tri.map(f);
  if (o.mode === 'sym' && g.k === 'yx') s += `<path d="${p.path(x => x)}" stroke="#9aa0ad" stroke-width="2" stroke-dasharray="6 5" fill="none"/>`;
  const poly = (pts, c) => `<path d="M${pts.map(q => p.X(q[0]) + ' ' + p.Y(q[1])).join(' L')} Z" fill="${c}33" stroke="${c}" stroke-width="3"/>`;
  s += poly(tri, '#2f6fdb') + poly(t2, '#e2483d') + dot(p, 4, 2, '#2f6fdb', 'P(4, 2)') + dot(p, t2[1][0], t2[1][1], '#e2483d', `P′${P2(...t2[1])}`);
  if (o.mode === 'sym') { const R = { x: ['(x, y) → (x, −y)', 'y 대신 −y'], y: ['(x, y) → (−x, y)', 'x 대신 −x'], o: ['(x, y) → (−x, −y)', 'x 대신 −x, y 대신 −y'], yx: ['(x, y) → (y, x)', 'x 와 y 를 바꾸기'] }[g.k]; return { svg: svgWrap(480, 400, s), eq: R[0], note: `점: ${R[0]}<br>도형의 방정식: <b>${R[1]}</b>` }; }
  return { svg: svgWrap(480, 400, s), eq: `(x, y) → (x ${v.a < 0 ? '−' : '+'} ${Math.abs(v.a)}, y ${v.b < 0 ? '−' : '+'} ${Math.abs(v.b)})`, note: `점은 좌표에 <b>더하기</b>.<br>도형의 방정식 f(x, y) = 0 은 <b>x 대신 x ${v.a < 0 ? '+' : '−'} ${Math.abs(v.a)}, y 대신 y ${v.b < 0 ? '+' : '−'} ${Math.abs(v.b)}</b> (부호 반대!)` };
});

/* 5. 벤 다이어그램 */
LABS.venn = (root, o) => labFrame(root, btns('A', [['even', 'A: 짝수'], ['m3', 'A: 3의 배수'], ['pr', 'A: 소수']], 'even') + btns('B', [['m3', 'B: 3의 배수'], ['d12', 'B: 12의 약수'], ['big', 'B: 7 이상']], 'd12') + btns('op', [['u', 'A ∪ B'], ['n', 'A ∩ B'], ['d', 'A − B'], ['c', 'Aᶜ']], 'n'), (v, g) => {
  const U = Array.from({ length: 12 }, (_, i) => i + 1), F = { even: x => x % 2 === 0, m3: x => x % 3 === 0, pr: x => isPrime(x), d12: x => 12 % x === 0, big: x => x >= 7 }, inA = F[g.A], inB = F[g.B];
  const op = { u: x => inA(x) || inB(x), n: x => inA(x) && inB(x), d: x => inA(x) && !inB(x), c: x => !inA(x) }[g.op], res = U.filter(op);
  let s = `<rect x="20" y="20" width="500" height="300" rx="14" fill="#fff" stroke="#1d2230" stroke-width="2.5"/>` + T(36, 46, 'U', { a: 'start', fs: 18, w: 800, it: 1 });
  s += `<circle cx="210" cy="170" r="110" fill="#2f6fdb22" stroke="#2f6fdb" stroke-width="3"/><circle cx="330" cy="170" r="110" fill="#e2483d22" stroke="#e2483d" stroke-width="3"/>` + T(150, 70, 'A', { fs: 20, w: 800, c: '#2f6fdb' }) + T(390, 70, 'B', { fs: 20, w: 800, c: '#e2483d' });
  const slots = { A: [[150, 130], [130, 170], [150, 210], [175, 250], [180, 100], [120, 220]], B: [[390, 130], [410, 170], [390, 210], [365, 250], [360, 100], [420, 220]], AB: [[270, 120], [270, 160], [270, 200], [270, 240]], O: [[60, 90], [60, 140], [60, 190], [60, 240], [60, 290], [480, 90], [480, 140], [480, 190], [480, 240], [480, 290], [270, 300], [100, 300]] }, used = { A: 0, B: 0, AB: 0, O: 0 };
  U.forEach(x => { const k = inA(x) && inB(x) ? 'AB' : inA(x) ? 'A' : inB(x) ? 'B' : 'O', pt = slots[k][used[k]++] || [270, 30]; s += `<circle cx="${pt[0]}" cy="${pt[1] - 6}" r="16" fill="${op(x) ? '#f08a1c' : 'none'}"/>` + T(pt[0], pt[1], x, { fs: 16, w: 800, c: op(x) ? '#fff' : '#1d2230' }); });
  const nm = { u: 'A ∪ B', n: 'A ∩ B', d: 'A − B', c: 'Aᶜ' }[g.op];
  return { svg: svgWrap(540, 340, s), eq: `$${{ u: 'A \\cup B', n: 'A \\cap B', d: 'A - B', c: 'A^{c}' }[g.op]} = \\{${res.join(', ')}\\}$`, note: `전체집합 $U = \\{1, 2, \\cdots, 12\\}$<br>∪ 합집합(또는), ∩ 교집합(그리고), − 차집합, ᶜ 여집합<br>주황 원 = <b>${nm}</b> 의 원소 ${res.length}개` };
});

/* 6. 필요조건·충분조건 — 진리집합 포함 관계 */
LABS.cond = (root, o) => labFrame(root, sl('a', 'p: a < x < b 의 a', -5, 4, 1, 0, '#2f6fdb') + sl('b', 'p 의 b', -4, 5, 1, 2, '#2f6fdb') + sl('c', 'q: c < x < d 의 c', -5, 4, 1, -1, '#e2483d') + sl('d', 'q 의 d', -4, 5, 1, 4, '#e2483d'), v => {
  const W = 560, X = t => 30 + (t + 6) * (W - 60) / 12, y = 160; let s = `<line x1="14" y1="${y}" x2="${W - 10}" y2="${y}" stroke="#1d2230" stroke-width="2.5"/>`;
  for (let t = -6; t <= 6; t++) s += `<line x1="${X(t)}" y1="${y - 6}" x2="${X(t)}" y2="${y + 6}" stroke="#1d2230" stroke-width="${t ? 1.3 : 3}"/>` + T(X(t), y + 26, N(t), { fs: 13, c: '#646a7a', w: 500 });
  const a = Math.min(v.a, v.b - 1), b = Math.max(v.b, a + 1), c = Math.min(v.c, v.d - 1), d = Math.max(v.d, c + 1);
  s += `<rect x="${X(a)}" y="${y - 50}" width="${X(b) - X(a)}" height="20" rx="10" fill="#2f6fdb88"/>` + T(X(a) - 8, y - 35, 'P', { a: 'end', fs: 16, w: 800, c: '#2f6fdb' });
  s += `<rect x="${X(c)}" y="${y - 90}" width="${X(d) - X(c)}" height="20" rx="10" fill="#e2483d88"/>` + T(X(c) - 8, y - 75, 'Q', { a: 'end', fs: 16, w: 800, c: '#e2483d' });
  const PQ = c <= a && b <= d, QP = a <= c && d <= b; const r = PQ && QP ? 'p 는 q 이기 위한 <b>필요충분조건</b>' : PQ ? 'p ⇒ q 참: p 는 q 이기 위한 <b>충분조건</b>, q 는 p 의 <b>필요조건</b>' : QP ? 'q ⇒ p 참: p 는 q 이기 위한 <b>필요조건</b>' : '포함 관계가 없어서 어느 쪽도 아니야.';
  return { svg: svgWrap(W, 200, s), eq: PQ && QP ? 'P = Q' : PQ ? 'P ⊂ Q' : QP ? 'Q ⊂ P' : 'P ⊄ Q,  Q ⊄ P', note: `p: ${N(a)} < x < ${N(b)},  q: ${N(c)} < x < ${N(d)}<br>${r}<br>작은 집합 → 큰 집합 방향이 참(⇒).` };
});

/* 7. 함수 — 대응 / 역함수 */
LABS.fmap = (root, o) => {
  if (o.mode === 'inv') return labFrame(root, sl('a', '기울기 a', -3, 3, 0.5, 2, '#2f6fdb') + sl('b', 'y절편 b', -3, 3, 1, -1, '#2f6fdb'), v => {
    const a = v.a || 0.5, p = Plane(480, 400, [-6, 6], [-6, 6]); let s = p.grid() + p.axes();
    s += `<path d="${p.path(x => x)}" stroke="#9aa0ad" stroke-width="2" stroke-dasharray="6 5" fill="none"/><path d="${p.path(x => a * x + v.b)}" stroke="#2f6fdb" stroke-width="4" fill="none"/><path d="${p.path(x => (x - v.b) / a)}" stroke="#e2483d" stroke-width="4" fill="none"/>`;
    s += dot(p, 1, a + v.b, '#2f6fdb', '') + dot(p, a + v.b, 1, '#e2483d', '');
    return { svg: svgWrap(480, 400, s), eq: `f(x) = ${pStr([a, v.b])},  f^(−1)(x) = ${a === 1 ? '' : `{1|${a}}`}(x ${v.b > 0 ? '−' : '+'} ${Math.abs(v.b)})`.replace('{1|0.5}', '2').replace('{1|−0.5}', '−2').replace(/\{1\|(−?)1\.5\}/, '$1{2|3}').replace(/\{1\|(−?)2\.5\}/, '$1{2|5}').replace(/\{1\|−1\}/, '−').replace(/ [+−] 0\)/, ')'), note: '역함수의 그래프는 원래 그래프를 <b>직선 y = x 에 대칭</b>한 것.<br>구하는 법: y = f(x) 를 x 에 대해 풀고 x, y 를 바꾸기.<br>(a, b) 가 f 위에 있으면 (b, a) 는 f⁻¹ 위에.' };
  });
  return labFrame(root, btns('k', [['fn', '함수'], ['one', '일대일대응'], ['no', '함수 아님']], 'fn'), (v, g) => {
    const X = [1, 2, 3], Y = ['a', 'b', 'c', 'd'].slice(0, g.k === 'one' ? 3 : 4), map = { fn: [[0, 0], [1, 0], [2, 2]], one: [[0, 1], [1, 2], [2, 0]], no: [[0, 0], [0, 1], [2, 3]] }[g.k];
    let s = `<ellipse cx="140" cy="170" rx="70" ry="130" fill="#2f6fdb12" stroke="#2f6fdb" stroke-width="3"/><ellipse cx="400" cy="170" rx="70" ry="130" fill="#e2483d12" stroke="#e2483d" stroke-width="3"/>` + T(140, 30, 'X', { fs: 18, w: 800, c: '#2f6fdb' }) + T(400, 30, 'Y', { fs: 18, w: 800, c: '#e2483d' }) + `<defs>${arrowDef('fm', '#1d2230')}</defs>`;
    const yx = i => 170 + (i - (X.length - 1) / 2) * 80, yy = i => 170 + (i - (Y.length - 1) / 2) * 62;
    X.forEach((x, i) => s += T(140, yx(i) + 7, x, { fs: 20, w: 800 })); Y.forEach((t, i) => s += T(400, yy(i) + 7, t, { fs: 20, w: 800, it: 1 }));
    map.forEach(([i, j]) => s += `<line x1="160" y1="${yx(i)}" x2="378" y2="${yy(j)}" stroke="#1d2230" stroke-width="2.5" marker-end="url(#fm)"/>`);
    const note = { fn: 'X 의 원소마다 Y 의 원소가 <b>딱 하나씩</b> 대응 → 함수.<br>치역 {a, c} ⊂ 공역 {a, b, c, d}', one: '서로 다른 원소는 서로 다른 값으로, 공역과 치역이 같아 → <b>일대일대응</b>. 역함수가 있어!', no: '<span class="r">1 이 두 곳으로 가고, 2 는 갈 곳이 없어</span> → 함수가 아니야.' }[g.k];
    return { svg: svgWrap(540, 320, s), eq: { fn: 'f: X → Y', one: '일대일대응', no: '함수 아님' }[g.k], note };
  });
};

/* 8. 유리함수 / 무리함수 */
LABS.ratfn = (root, o) => labFrame(root, sl('k', 'k', -4, 4, 1, 2, '#e2483d') + sl('p', 'p (좌우)', -3, 3, 1, 1, '#2f6fdb') + sl('q', 'q (위아래)', -3, 3, 1, 1, '#3aa655'), v => {
  const k = v.k || 1, P = v.p, Q = v.q, pl = Plane(480, 400, [-7, 7], [-7, 7]); let s = pl.grid() + pl.axes();
  s += `<line x1="${pl.X(P)}" y1="0" x2="${pl.X(P)}" y2="400" stroke="#f08a1c" stroke-width="2" stroke-dasharray="6 5"/><line x1="0" y1="${pl.Y(Q)}" x2="480" y2="${pl.Y(Q)}" stroke="#f08a1c" stroke-width="2" stroke-dasharray="6 5"/>`;
  s += `<path d="${pl.path(x => k / (x - P) + Q, -7, P - 0.05)}" stroke="#2f6fdb" stroke-width="4" fill="none"/><path d="${pl.path(x => k / (x - P) + Q, P + 0.05, 7)}" stroke="#2f6fdb" stroke-width="4" fill="none"/>`;
  return { svg: svgWrap(480, 400, s), eq: `y = {${k}|x ${P > 0 ? '−' : '+'} ${Math.abs(P)}} ${Q < 0 ? '−' : '+'} ${Math.abs(Q)}`.replace(/x [+−] 0\}/, 'x}').replace(/ [+−] 0$/, ''), note: `y = {k|x} 를 x축 방향 ${N(P)}, y축 방향 ${N(Q)} 만큼 평행이동.<br>점근선 <b>x = ${N(P)}, y = ${N(Q)}</b> (주황 점선)<br>k ${k > 0 ? '&gt; 0 → 제1·3사분면 쪽' : '&lt; 0 → 제2·4사분면 쪽'}, |k| 가 크면 곡선이 바깥으로.` };
}, { });
LABS.sqrtfn = (root, o) => labFrame(root, sl('a', 'a', -3, 3, 1, 1, '#e2483d') + sl('p', 'p (좌우)', -3, 3, 1, -2, '#2f6fdb') + sl('q', 'q (위아래)', -3, 3, 1, 1, '#3aa655') + btns('sg', [['+', 'y = √'], ['-', 'y = −√']], '+'), (v, g) => {
  const a = v.a || 1, P = v.p, Q = v.q, sg = g.sg === '-' ? -1 : 1, pl = Plane(480, 400, [-7, 7], [-7, 7]); let s = pl.grid() + pl.axes();
  const F = x => { const t = a * (x - P); return t < 0 ? NaN : sg * Math.sqrt(t) + Q; };
  s += `<path d="${pl.path(F, a > 0 ? P : -7, a > 0 ? 7 : P)}" stroke="#2f6fdb" stroke-width="4" fill="none"/>` + dot(pl, P, Q, '#e2483d', P2(P, Q));
  const dom = a > 0 ? `x ≥ ${N(P)}` : `x ≤ ${N(P)}`, rng = sg > 0 ? `y ≥ ${N(Q)}` : `y ≤ ${N(Q)}`;
  return { svg: svgWrap(480, 400, s), eq: `y = ${sg < 0 ? '−' : ''}√(${a === 1 ? '' : a === -1 ? '−' : a}(x ${P > 0 ? '−' : '+'} ${Math.abs(P)})) ${Q < 0 ? '−' : '+'} ${Math.abs(Q)}`.replace(/√\(\((x [+−] \d+)\)\)/, '√($1)').replace(/\(x [+−] 0\)/, 'x').replace(/ [+−] 0$/, ''), note: `시작점 <b>${P2(P, Q)}</b> 에서 출발하는 반쪽 포물선.<br>정의역 <b>${dom}</b> (근호 안 ≥ 0), 치역 <b>${rng}</b><br>a 의 부호 → 왼·오른쪽, 근호 앞 부호 → 위·아래.` };
});
