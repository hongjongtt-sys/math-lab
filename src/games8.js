/* 게임 문제 만들기 (확률과 통계) */
'use strict';
const S_ = x => String(x);
const WORDS = [['APPLE', 'P 2개'], ['BANANA', 'A 3개, N 2개'], ['LEVEL', 'L 2개, E 2개'], ['TOMATO', 'T 2개, O 2개'], ['SCHOOL', 'O 2개'], ['COFFEE', 'F 2개, E 2개'], ['ABACA', 'A 3개'], ['MAMMA', 'M 3개, A 2개']];
const arrCount = w => { const c = {}; [...w].forEach(ch => c[ch] = (c[ch] || 0) + 1); return fact(w.length) / Object.values(c).reduce((s, k) => s * fact(k), 1); };
Object.assign(GEN, {
  rperm() { const k = pick(['val', 'num', 'fn', 'flag']);
    if (k === 'val') { const n = rnd(2, 5), r = rnd(2, 4), v = n ** r; return { q: `${n}Π${r} 의 값은?`, a: S_(v), w: uniqW(S_(v), [S_(r ** n), S_(n * r), S_(nPr(n, Math.min(r, n))), S_(nCr(n + r - 1, r))]) }; }
    if (k === 'num') { const n = pick([3, 4, 5]), r = pick([2, 3]), v = n ** r; return { q: `숫자 1 부터 ${n} 까지를 써서 만들 수 있는 ${r}자리 자연수의 개수는? (같은 숫자를 여러 번 써도 돼)`, a: S_(v), w: uniqW(S_(v), [S_(nPr(n, r)), S_(r ** n), S_(n * r), S_(nCr(n, r))]) }; }
    if (k === 'fn') { const a = rnd(2, 4), b = rnd(2, 4), v = b ** a; return { q: `원소가 ${a}개인 집합 X 에서 원소가 ${b}개인 집합 Y 로의 함수의 개수는?`, a: S_(v), w: uniqW(S_(v), [S_(a ** b), S_(a * b), S_(a + b), S_(nPr(Math.max(a, b), Math.min(a, b)))]) }; }
    const c = pick([2, 3]), r = pick([3, 4, 5]), v = c ** r; return { q: `깃발 ${c === 2 ? '흰색·검은색 2가지' : '빨강·파랑·노랑 3가지'} 중 하나를 ${r}번 들어 올려 신호를 만들 때 신호의 개수는? (같은 색 반복 가능)`, a: S_(v), w: uniqW(S_(v), [S_(r ** c), S_(c * r), S_(nPr(r, c)), S_(v - 1)]) }; },
  samep() { const k = pick(['word', 'word', 'num']);
    if (k === 'word') { const [w] = pick(WORDS), v = arrCount(w); return { q: `${w.split('').join(' ')} 를 한 줄로 늘어놓는 경우의 수는?`, a: S_(v), w: uniqW(S_(v), [S_(fact(w.length)), S_(v * 2), S_(fact(w.length) / 2), S_(v / 2)]) }; }
    const t = pick([['1, 1, 2, 2, 3', [2, 2, 1]], ['1, 1, 1, 2, 2', [3, 2]], ['2, 2, 3, 3, 3, 4', [2, 3, 1]], ['5, 5, 5, 5, 7, 7', [4, 2]]]), n = t[1].reduce((s, x) => s + x, 0), v = fact(n) / t[1].reduce((s, x) => s * fact(x), 1);
    return { q: `숫자 카드 ${t[0]} 을 모두 한 줄로 늘어놓는 경우의 수는?`, a: S_(v), w: uniqW(S_(v), [S_(fact(n)), S_(v * 2), S_(Math.round(v / 2)), S_(fact(n - 1))]) }; },
  path() { const m = rnd(2, 5), n = rnd(2, 4), v = nCr(m + n, m); const k = pick(['go', 'go', 'via']);
    if (k === 'go') return { q: `가로 ${m}칸, 세로 ${n}칸인 바둑판 길에서 A 에서 B 까지 최단 경로의 수는? (A 왼쪽 아래, B 오른쪽 위)`, a: S_(v), w: uniqW(S_(v), [S_(m * n), S_(2 ** (m + n)), S_(nPr(m + n, m)), S_(m + n), S_(v + m)]) };
    const p = rnd(1, m - 1), q = rnd(1, n - 1), w = nCr(p + q, p) * nCr(m - p + n - q, m - p); return { q: `가로 ${m}칸, 세로 ${n}칸 길에서 A 에서 출발해 가로 ${p}칸·세로 ${q}칸 지점 P 를 거쳐 B 까지 가는 최단 경로의 수는?`, a: S_(w), w: uniqW(S_(w), [S_(nCr(p + q, p) + nCr(m - p + n - q, m - p)), S_(v), S_(v - w), S_(w * 2)]) }; },
  hcomb() { const k = pick(['val', 'eq', 'pos', 'buy']);
    if (k === 'val') { const n = rnd(2, 4), r = rnd(2, 4), v = nCr(n + r - 1, r); return { q: `${n}H${r} 의 값은?`, a: S_(v), w: uniqW(S_(v), [S_(nCr(n, Math.min(n, r))), S_(n ** r), S_(nCr(n + r, r)), S_(nCr(n + r - 2, r))]) }; }
    if (k === 'eq') { const n = pick([2, 3, 4]), r = rnd(3, 6), v = nCr(n + r - 1, r), xs = ['x', 'y', 'z', 'w'].slice(0, n).join(' + '); return { q: `방정식 ${xs} = ${r} 의 음이 아닌 정수해의 개수는?`, a: S_(v), w: uniqW(S_(v), [S_(nCr(r - 1, n - 1)), S_(n ** r), S_(nCr(n + r, r)), S_(v + 1)]) }; }
    if (k === 'pos') { const n = 3, r = rnd(5, 9), v = nCr(r - 1, 2); return { q: `방정식 x + y + z = ${r} 의 양의 정수해의 개수는?`, a: S_(v), w: uniqW(S_(v), [S_(nCr(r + 2, 2)), S_(nCr(r, 2)), S_(nCr(r - 2, 2)), S_(r * 3)]) }; }
    const n = pick([3, 4]), r = pick([4, 5, 6]), v = nCr(n + r - 1, r); return { q: `${n}종류의 빵 중에서 ${r}개를 사는 방법의 수는? (같은 종류 여러 개 가능, 못 고른 종류가 있어도 돼)`, a: S_(v), w: uniqW(S_(v), [S_(nCr(Math.max(n, r), Math.min(n, r))), S_(n ** r), S_(nCr(r - 1, n - 1)), S_(n * r)]) }; },
  binom() { const k = pick(['coef', 'coef', 'sum', 'term']);
    if (k === 'coef') { const n = rnd(3, 6), r = rnd(1, n - 1), a = pick([1, 2, 3, -1, -2]), c = nCr(n, r) * a ** (n - r); return { q: `(x ${a < 0 ? '−' : '+'} ${Math.abs(a)})^${n} 의 전개식에서 x^${r === 1 ? '' : ''}${r} 의 계수는?`.replace('x^1 ', 'x '), a: N(c), w: uniqW(N(c), [N(nCr(n, r)), N(nCr(n, r) * a ** r), N(-c), N(a ** (n - r))]) }; }
    if (k === 'sum') { const n = rnd(4, 9); return pick([{ q: `${n}C0 + ${n}C1 + ${n}C2 + … + ${n}C${n} 의 값은?`, a: S_(2 ** n), w: uniqW(S_(2 ** n), [S_(2 ** (n - 1)), S_(n * n), S_(2 ** n - 1), S_(nCr(n, n >> 1))]) }, { q: `${n}C1 + ${n}C2 + … + ${n}C${n} 의 값은?`, a: S_(2 ** n - 1), w: uniqW(S_(2 ** n - 1), [S_(2 ** n), S_(2 ** (n - 1)), S_(n * n - 1)]) }]); }
    const n = rnd(4, 7), r = rnd(1, n - 2); return { q: `${n}C${r} + ${n}C${r + 1} 과 같은 것은?`, a: `${n + 1}C${r + 1}`, w: uniqW(`${n + 1}C${r + 1}`, [`${n}C${r + 2}`, `${n + 1}C${r}`, `${2 * n}C${2 * r + 1}`, `${n}C${n - r}`]) }; },
  probdef() { const k = pick(['dice', 'card', 'line', 'stat']);
    if (k === 'dice') { const t = pick([['두 눈의 합이 7', 6], ['두 눈이 같은', 6], ['두 눈의 곱이 짝수인', 27], ['두 눈의 합이 4 이하인', 6], ['두 눈의 차가 2 인', 8]]), a = fracN(t[1], 36); return { q: `주사위 두 개를 던질 때 ${t[0]} 경우의 확률은?`, a, w: uniqW(a, [fracN(t[1], 12), fracN(36 - t[1], 36), fracN(t[1] + 1, 36), '{1|2}', '{1|6}']) }; }
    if (k === 'card') { const n = rnd(5, 8), a = fracN(2, n); return { q: `1 부터 ${n} 까지 적힌 카드 ${n}장을 한 줄로 세울 때 1 과 2 가 이웃할 확률은?`, a, w: uniqW(a, [fracN(1, n), fracN(1, n - 1), fracN(2, n - 1), '{1|2}']) }; }
    if (k === 'line') { const b = rnd(2, 4), g = rnd(2, 4), a = fracN(fact(b) * fact(g) * 2, fact(b + g)); return { q: `남학생 ${b}명, 여학생 ${g}명이 한 줄로 설 때 남학생끼리, 여학생끼리 이웃할 확률은?`, a, w: uniqW(a, [fracN(fact(b) * fact(g), fact(b + g)), fracN(1, b + g), fracN(2, b + g), '{1|2}']) }; }
    const n = pick([200, 500, 1000]), h = pick([0.3, 0.35, 0.4, 0.45]) * n; return { q: `압정을 ${n}번 던져 바늘이 위로 향한 횟수가 ${h}번이었다. 바늘이 위로 향할 통계적 확률로 가장 알맞은 것은?`, a: S_(h / n), w: uniqW(S_(h / n), [S_(r2(1 - h / n)), '0.5', S_(r2(h / n / 2)), S_(r2(h / n + 0.1))]) }; },
  addrule() { const k = pick(['union', 'and', 'atleast', 'compl']);
    if (k === 'union') { const a = rnd(3, 6), b = rnd(2, 5), c = rnd(1, Math.min(a, b) - 1), u = a + b - c; return { q: `P(A) = {${a}|10}, P(B) = {${b}|10}, P(A ∩ B) = {${c}|10} 일 때 P(A ∪ B) 는?`, a: fracN(u, 10), w: uniqW(fracN(u, 10), [fracN(a + b, 10), fracN(a * b, 100), fracN(u - c, 10), fracN(10 - u, 10)]) }; }
    if (k === 'and') { const a = rnd(3, 6), b = rnd(3, 6), u = rnd(Math.max(a, b) + 1, Math.min(10, a + b)), c = a + b - u; return { q: `P(A) = {${a}|10}, P(B) = {${b}|10}, P(A ∪ B) = {${u}|10} 일 때 P(A ∩ B) 는?`, a: fracN(c, 10), w: uniqW(fracN(c, 10), [fracN(a + b, 10), fracN(a * b, 100), fracN(u, 10), fracN(10 - c, 10)]) }; }
    if (k === 'atleast') { const n = rnd(2, 4); return { q: `동전 ${n}개를 던질 때 적어도 한 개는 앞면일 확률은?`, a: fracN(2 ** n - 1, 2 ** n), w: uniqW(fracN(2 ** n - 1, 2 ** n), [fracN(1, 2 ** n), fracN(n, 2 ** n), '{1|2}', fracN(n, n + 1)]) }; }
    const r = rnd(3, 5), b = rnd(2, 4), tot = nCr(r + b, 2), a = fracN(tot - nCr(b, 2), tot); return { q: `빨간 공 ${r}개, 파란 공 ${b}개에서 2개를 꺼낼 때 적어도 한 개는 빨간 공일 확률은?`, a, w: uniqW(a, [fracN(nCr(b, 2), tot), fracN(nCr(r, 2), tot), fracN(r, r + b), fracN(r * b, tot)]) }; },
  condp() { const k = pick(['basic', 'tbl', 'bag']);
    if (k === 'basic') { const a = pick([2, 4, 5]), c = rnd(1, a - 1), v = fracN(c, a); return { q: `P(A) = {${a}|10}, P(A ∩ B) = {${c}|10} 일 때 P(B|A) 는?`, a: v, w: uniqW(v, [fracN(c, 10), fracN(a, 10), fracN(c * a, 100), fracN(a - c, a)]) }; }
    if (k === 'tbl') { const bm = rnd(5, 12), bf = rnd(3, 10), gm = rnd(4, 10), gf = rnd(5, 12); const v = fracN(gf, bf + gf); return { q: `안경 쓴 학생은 남 ${bf}명, 여 ${gf}명, 안 쓴 학생은 남 ${bm}명, 여 ${gm}명이다. 한 명을 뽑았더니 안경을 썼을 때 여학생일 확률은?`, a: v, w: uniqW(v, [fracN(gf, gf + gm), fracN(gf, bm + bf + gm + gf), fracN(bf, bf + gf), fracN(gf + gm, bm + bf + gm + gf)]) }; }
    const r = rnd(2, 5), b = rnd(2, 4), v = fracN(r - 1, r + b - 1); return { q: `빨간 공 ${r}개, 파란 공 ${b}개에서 하나씩 두 번 꺼낸다 (넣지 않음). 첫 번째가 빨간 공일 때 두 번째도 빨간 공일 확률은?`, a: v, w: uniqW(v, [fracN(r, r + b), fracN(r * (r - 1), (r + b) * (r + b - 1)), fracN(r - 1, r + b), fracN(b, r + b - 1)]) }; },
  mulrule() { const k = pick(['two', 'total', 'bayes']);
    if (k === 'two') { const r = rnd(2, 5), b = rnd(2, 4), v = fracN(r * (r - 1), (r + b) * (r + b - 1)); return { q: `빨간 공 ${r}개, 파란 공 ${b}개에서 하나씩 두 번 꺼낼 때 (넣지 않음) 두 번 모두 빨간 공일 확률은?`, a: v, w: uniqW(v, [fracN(r * r, (r + b) ** 2), fracN(r - 1, r + b - 1), fracN(r, r + b), fracN(2 * r, (r + b) * (r + b - 1))]) }; }
    const a = pick([3, 4, 6]), p = pick([8, 9, 7]), q = pick([2, 3, 1]); const AB = a * p, B = a * p + (10 - a) * q;
    if (k === 'total') return { q: `A 공장이 전체의 {${a}|10}, B 공장이 나머지를 만들고, 불량률은 A 가 {${10 - p}|10}, B 가 {${10 - q}|10} 이다. 하나를 고를 때 불량품일 확률은?`, a: fracN(a * (10 - p) + (10 - a) * (10 - q), 100), w: uniqW(fracN(a * (10 - p) + (10 - a) * (10 - q), 100), [fracN(20 - p - q, 20), fracN(a * (10 - p), 100), fracN((10 - p) * (10 - q), 100), fracN(10 - p, 10)]) };
    return { q: `비 오는 날이 {${a}|10}, 비 오는 날 우산 쓸 확률 {${p}|10}, 안 오는 날 {${q}|10}. 우산 쓴 사람을 봤을 때 비 오는 날일 확률은?`, a: fracN(AB, B), w: uniqW(fracN(AB, B), [fracN(p, 10), fracN(AB, 100), fracN(a, 10), fracN(B, 100)]) }; },
  indep() { const k = pick(['and', 'judge', 'or']);
    if (k === 'and') { const a = pick([2, 3, 4, 5]), b = pick([2, 4, 5, 6]), v = fracN(a * b, 100); return { q: `두 사건 A, B 가 서로 독립이고 P(A) = {${a}|10}, P(B) = {${b}|10} 일 때 P(A ∩ B) 는?`, a: v, w: uniqW(v, [fracN(a + b, 10), '0', fracN(a + b - a * b / 10, 10), fracN(a, b)]) }; }
    if (k === 'or') { const a = pick([2, 3, 4, 5]), b = pick([2, 4, 5, 6]), v = fracN(10 * (a + b) - a * b, 100); return { q: `A, B 가 서로 독립이고 P(A) = {${a}|10}, P(B) = {${b}|10} 일 때 P(A ∪ B) 는?`, a: v, w: uniqW(v, [fracN(a + b, 10), fracN(a * b, 100), fracN(100 - a * b, 100), fracN(a + b - 1, 10)]) }; }
    const t = pick([['주사위 1개: A = 짝수, B = 3 의 배수', '독립'], ['주사위 1개: A = 짝수, B = 4 이상', '종속'], ['동전 2개: A = 첫째 앞면, B = 둘째 앞면', '독립'], ['주사위 1개: A = 홀수, B = 소수', '종속']]); return { q: `${t[0]} 일 때 A, B 는?`, a: t[1], w: [t[1] === '독립' ? '종속' : '독립', '배반', '알 수 없다'] }; },
  trial() { const k = pick(['coin', 'die', 'hit']);
    if (k === 'coin') { const n = rnd(3, 5), r = rnd(1, n - 1), v = fracN(nCr(n, r), 2 ** n); return { q: `동전 ${n}개를 던질 때 앞면이 정확히 ${r}개 나올 확률은?`, a: v, w: uniqW(v, [fracN(1, 2 ** n), fracN(r, n), fracN(nCr(n, r), 2 ** (n + 1)), fracN(r, 2 ** n)]) }; }
    if (k === 'die') { const n = pick([3, 4]), r = rnd(1, 2), num = nCr(n, r) * 5 ** (n - r), v = fracN(num, 6 ** n); return { q: `주사위를 ${n}번 던질 때 6 의 눈이 정확히 ${r}번 나올 확률은?`, a: v, w: uniqW(v, [fracN(5 ** (n - r), 6 ** n), fracN(r, 6), fracN(nCr(n, r), 6 ** n), fracN(num, 6 ** (n - 1))]) }; }
    const n = 3, p = pick([2, 3, 4]), v = fracN(nCr(3, 2) * p * p * (5 - p), 125); return { q: `자유투 성공률이 {${p}|5} 인 선수가 3번 던질 때 정확히 2번 성공할 확률은?`, a: v, w: uniqW(v, [fracN(p * p * (5 - p), 125), fracN(p * p, 25), fracN(2, 3), fracN(3 * p * p, 125)]) }; },
  distE() { const k = pick(['E', 'a', 'lin', 'V']); const xs = [0, 1, 2], ws = pick([[1, 2, 1], [1, 1, 2], [2, 1, 1], [1, 3, 1], [3, 1, 1]]), t = ws.reduce((s, x) => s + x, 0), E = fracN(ws[1] + 2 * ws[2], t);
    const tbl = `X = 0, 1, 2 일 확률이 각각 ${ws.map(w => fracN(w, t)).join(', ')}`;
    if (k === 'E') return { q: `${tbl} 일 때 E(X) 는?`, a: E, w: uniqW(E, ['1', fracN(ws[2] * 2, t), fracN(ws[1] + ws[2], t), fracN(ws[1] + 4 * ws[2], t)]) };
    if (k === 'a') { const p = pick([1, 2, 3]), q = pick([1, 2]), a = fracN(10 - p - q, 10); return { q: `X = 1, 2, 3 일 확률이 {${p}|10}, a, {${q}|10} 일 때 a 는?`, a, w: uniqW(a, [fracN(p + q, 10), '{1|3}', fracN(10 - p, 10), '1']) }; }
    if (k === 'lin') { const e = rnd(2, 6), a = pick([2, 3, -2]), b = rnd(-3, 4), v = a * e + b; return { q: `E(X) = ${e} 일 때 E(${a}X ${b < 0 ? '−' : '+'} ${Math.abs(b)}) 는?`, a: N(v), w: uniqW(N(v), [N(a * e), N(e + b), N(a * a * e + b), N(a * e - b)]) }; }
    const vv = rnd(2, 5), a = pick([2, 3, -2]), b = rnd(1, 5), v = a * a * vv; return { q: `V(X) = ${vv} 일 때 V(${a}X + ${b}) 는?`, a: S_(v), w: uniqW(S_(v), [S_(a * vv), S_(a * vv + b), S_(v + b), S_(Math.abs(a) * vv)]) }; },
  binEV() { const n = pick([10, 20, 30, 36, 50, 100]), p = pick([[1, 2], [1, 5], [1, 6], [1, 3], [2, 5], [1, 4]]), k = pick(['E', 'V', 'sd']); const E = n * p[0] / p[1], V = E * (p[1] - p[0]) / p[1];
    const bq = `$X \\sim \\mathrm{B}\\left(${n},\\ \\dfrac{${p[0]}}{${p[1]}}\\right)$`;
    if (k === 'E' || !Number.isInteger(E)) return { q: `확률변수 ${bq} 일 때 E(X) 는?`, a: fracN(n * p[0], p[1]), w: uniqW(fracN(n * p[0], p[1]), [fracN(n * p[0] * (p[1] - p[0]), p[1] * p[1]), fracN(n, p[1] - p[0]), S_(n), fracN(p[0], p[1])]) };
    if (k === 'V') return { q: `확률변수 ${bq} 일 때 V(X) 는?`, a: fracN(n * p[0] * (p[1] - p[0]), p[1] * p[1]), w: uniqW(fracN(n * p[0] * (p[1] - p[0]), p[1] * p[1]), [fracN(n * p[0], p[1]), fracN(n * p[0] * p[0], p[1] * p[1]), fracN(n * (p[1] - p[0]), p[1])]) };
    return { q: `주사위를 ${n === 100 ? 180 : 72}번 던질 때 1 의 눈이 나오는 횟수 X 의 평균은?`, a: S_((n === 100 ? 180 : 72) / 6), w: uniqW(S_((n === 100 ? 180 : 72) / 6), [S_((n === 100 ? 180 : 72) * 5 / 36), S_((n === 100 ? 180 : 72) / 2), S_((n === 100 ? 180 : 72) / 3)]) }; },
  pdfq() { const k = pick(['uni', 'tri', 'k']);
    if (k === 'uni') { const L = pick([2, 4, 5, 10]), a = rnd(0, L - 2), b = rnd(a + 1, L), v = fracN(b - a, L); return { q: `확률밀도함수가 f(x) = {1|${L}} (0 ≤ x ≤ ${L}) 일 때 P(${a} ≤ X ≤ ${b}) 는?`, a: v, w: uniqW(v, [fracN(b, L), fracN(1, L), fracN(b - a, L + 1), fracN(a, L)]) }; }
    if (k === 'tri') { const b = pick([1, 1.5, 2]), v = fracN(b * b * 4, 16); return { q: `확률밀도함수가 f(x) = {1|2}x (0 ≤ x ≤ 2) 일 때 P(0 ≤ X ≤ ${b}) 는?`, a: v, w: uniqW(v, [fracN(b * 2, 4), fracN(b * 4, 8), '{1|2}', fracN(b * b * 2, 4)]) }; }
    const L = pick([2, 4, 5]), v = fracN(1, L); return { q: `f(x) = k (0 ≤ x ≤ ${L}) 가 확률밀도함수일 때 k 는?`, a: v, w: uniqW(v, [S_(L), fracN(2, L), '1', fracN(1, 2 * L)]) }; },
  normz() { const m = pick([50, 60, 70, 100, 170]), sg = pick([5, 10, 4, 2]), k = pick(['z', 'p1', 'p2', 'gt']); const Z = { 1: '0.3413', 2: '0.4772', 3: '0.4987' }; const z = rnd(1, 2), x = m + z * sg;
    const pre = `$X \\sim \\mathrm{N}(${m},\\ ${sg}^2)$ 일 때`, tbl = ' (P(0 ≤ Z ≤ 1) = 0.3413, P(0 ≤ Z ≤ 2) = 0.4772)';
    if (k === 'z') return { q: `${pre} X = ${x} 를 표준화한 Z 의 값은?`, a: S_(z), w: uniqW(S_(z), [S_(z * sg), S_(-z), S_(x / sg), S_(r2(z / 2))]) };
    if (k === 'p1') return { q: `${pre} P(${m} ≤ X ≤ ${x}) 는?${tbl}`, a: Z[z], w: uniqW(Z[z], [(0.5 + +Z[z]).toFixed(4), (0.5 - +Z[z]).toFixed(4), Z[3 - z], (+Z[z] * 2).toFixed(4)]) };
    if (k === 'p2') { const v = (+Z[1] + +Z[2]).toFixed(4); return { q: `${pre} P(${m - sg} ≤ X ≤ ${m + 2 * sg}) 는?${tbl}`, a: v, w: uniqW(v, ['0.4772', '0.6826', '0.9544', '0.1359']) }; }
    const v = (0.5 - +Z[z]).toFixed(4); return { q: `${pre} P(X ≥ ${x}) 는?${tbl}`, a: v, w: uniqW(v, [Z[z], (0.5 + +Z[z]).toFixed(4), (1 - +Z[z]).toFixed(4)]) }; },
  sampm() { const m = pick([20, 50, 100]), sg = pick([4, 6, 10, 12]), n = pick([4, 9, 16, 36]), k = pick(['E', 'V', 'sd']);
    const pre = `모평균 ${m}, 모표준편차 ${sg} 인 모집단에서 크기 ${n} 인 표본을 뽑을 때 표본평균 X̄ 의`;
    if (k === 'E') return { q: `${pre} 평균은?`, a: S_(m), w: uniqW(S_(m), [fracN(m, n), fracN(m, Math.sqrt(n)), S_(m * n)]) };
    if (k === 'V') return { q: `${pre} 분산은?`, a: fracN(sg * sg, n), w: uniqW(fracN(sg * sg, n), [S_(sg * sg), fracN(sg, n), fracN(sg * sg, Math.sqrt(n))]) };
    return { q: `${pre} 표준편차는?`, a: fracN(sg, Math.sqrt(n)), w: uniqW(fracN(sg, Math.sqrt(n)), [fracN(sg, n), S_(sg), fracN(sg * sg, n)]) }; },
  ciq() { const k = pick(['len', 'iv', 'n']); const sg = pick([4, 6, 10, 12, 20]), n = pick([16, 25, 36, 64, 100]), r = Math.sqrt(n);
    if (k === 'len') { const v = fracN(Math.round(2 * 1.96 * sg * 100), Math.round(r * 100)); const num = r2(2 * 1.96 * sg / r); return { q: `모표준편차 ${sg}, 표본 크기 ${n} 일 때 모평균의 신뢰도 95% 신뢰구간의 길이는? (1.96 사용)`, a: S_(num), w: uniqW(S_(num), [S_(r2(1.96 * sg / r)), S_(r2(2 * 1.96 * sg / n)), S_(r2(2 * 2.58 * sg / r)), S_(r2(2 * sg / r))]) }; }
    if (k === 'iv') { const xb = pick([50, 60, 100]), sg2 = pick([5, 10]), n2 = pick([25, 100]), h = r2(1.96 * sg2 / Math.sqrt(n2)), a = `${r2(xb - h)} ≤ m ≤ ${r2(xb + h)}`; return { q: `표본평균 ${xb}, 모표준편차 ${sg2}, 표본 크기 ${n2} 일 때 모평균 m 의 신뢰도 95% 신뢰구간은? (1.96 사용)`, a, w: uniqW(a, [`${r2(xb - 2 * h)} ≤ m ≤ ${r2(xb + 2 * h)}`, `${r2(xb - h / 2)} ≤ m ≤ ${r2(xb + h / 2)}`, `${xb - sg2} ≤ m ≤ ${xb + sg2}`]) }; }
    const t = pick([4, 9, 16]); return { q: `다른 조건이 같을 때 신뢰구간의 길이를 {1|${Math.sqrt(t)}} 로 줄이려면 표본 크기를 몇 배로 해야 할까?`, a: `${t}배`, w: uniqW(`${t}배`, [`${Math.sqrt(t)}배`, `${2 * t}배`, `{1|${t}}배`]) }; },
  propq() { const k = pick(['E', 'V', 'iv']); const n = pick([100, 400, 900]), p = pick([[1, 5], [2, 5], [1, 2], [3, 10]]);
    if (k === 'E') return { q: `모비율이 {${p[0]}|${p[1]}} 인 모집단에서 크기 ${n} 인 표본을 뽑을 때 표본비율의 평균은?`, a: fracN(p[0], p[1]), w: uniqW(fracN(p[0], p[1]), [fracN(n * p[0], p[1]), fracN(p[1] - p[0], p[1]), fracN(p[0], p[1] * n)]) };
    if (k === 'V') return { q: `모비율이 {${p[0]}|${p[1]}} 인 모집단에서 크기 ${n} 인 표본을 뽑을 때 표본비율의 분산은?`, a: fracN(p[0] * (p[1] - p[0]), p[1] * p[1] * n), w: uniqW(fracN(p[0] * (p[1] - p[0]), p[1] * p[1] * n), [fracN(p[0] * (p[1] - p[0]), p[1] * p[1]), fracN(n * p[0] * (p[1] - p[0]), p[1] * p[1]), fracN(p[0], p[1] * n)]) };
    const nn = pick([100, 400]), ph = pick([0.2, 0.5, 0.8]), h = r2(1.96 * Math.sqrt(ph * (1 - ph) / nn)), a = `${r2(ph - h)} ≤ p ≤ ${r2(ph + h)}`; return { q: `크기 ${nn} 인 표본의 표본비율이 ${ph} 일 때 모비율 p 의 신뢰도 95% 신뢰구간은? (1.96 사용)`, a, w: uniqW(a, [`${r2(ph - 2 * h)} ≤ p ≤ ${r2(ph + 2 * h)}`, `${r2(ph - h / 2)} ≤ p ≤ ${r2(ph + h / 2)}`, `${r2(Math.max(0, ph - 0.1))} ≤ p ≤ ${r2(ph + 0.1)}`]) }; },
});
