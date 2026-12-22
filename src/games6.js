/* 게임 문제 만들기 (대수) */
'use strict';
const sup3 = n => '⁰¹²³⁴⁵⁶⁷⁸⁹'[n];
Object.assign(GEN, {
  nroot() { const k = pick(['odd', 'even', 'val', 'val2']);
    if (k === 'odd') { const b = pick([2, 3]), n = 3, sg = pick([1, -1]), v = sg * b, x = v ** 3; return { q: `${N(x)} 의 세제곱근 중 실수인 것은?`, a: N(v), w: uniqW(N(v), [N(-v), `±${b}`, '없다', N(v * 3)]) }; }
    if (k === 'even') { const b = pick([2, 3]), n = pick([2, 4]), x = b ** n, neg = Math.random() < .4; return neg ? { q: `${N(-x)} 의 ${n === 2 ? '' : '네'}제곱근 중 실수인 것은?`, a: '없다', w: [`±${b}`, N(-b), N(b)] } : { q: `${x} 의 ${n === 2 ? '' : '네'}제곱근 중 실수인 것은?`, a: `±${b}`, w: [N(b), N(-b), '없다'] }; }
    if (k === 'val') { const [n, b] = pick([[3, 2], [3, 3], [4, 2], [5, 2], [3, 4], [4, 3]]); const x = b ** n; return { q: `${sup3(n)}√${x} = ?`, a: String(b), w: uniqW(String(b), [String(x / n), N(-b), `±${b}`, String(b + 1)]) }; }
    const [n, a, b] = pick([[3, 2, 4], [3, 4, 16], [4, 2, 8], [3, 3, 9], [4, 3, 27], [3, 5, 25]]); return { q: `${sup3(n)}√${a} × ${sup3(n)}√${b} = ?`, a: String(Math.round((a * b) ** (1 / n))), w: uniqW(String(Math.round((a * b) ** (1 / n))), [`${sup3(n)}√${a + b}`, String(a * b), `${sup3(n * 2)}√${a * b}`, String(a + b)]) }; },
  expo() { const k = pick(['mul', 'neg', 'frac', 'pow', 'zero']);
    if (k === 'mul') { const m = rnd(-3, 5), n = rnd(-3, 3) || 2, e = m + n; const a = e >= 0 ? String(2 ** e) : `{1|${2 ** -e}}`; return { q: `2^(${N(m)}) × 2^(${N(n)}) = ?`, a, w: uniqW(a, [String(2 ** Math.abs(m * n)), e >= 0 ? `{1|${2 ** e}}` : String(2 ** -e), String(2 ** (Math.abs(e) + 1)), String(4 ** Math.abs(e))]) }; }
    if (k === 'neg') { const b = pick([2, 3, 5, 10]), n = rnd(1, 3); const a = `{1|${b ** n}}`; return { q: `${b}^(−${n}) = ?`, a, w: uniqW(a, [N(-(b ** n)), N(-b * n), `{1|${b * n}}`]) }; }
    if (k === 'frac') { const [b, p, q, v] = pick([[8, 2, 3, 4], [27, 2, 3, 9], [16, 3, 4, 8], [4, 3, 2, 8], [9, 3, 2, 27], [32, 2, 5, 4], [25, 3, 2, 125], [64, 5, 6, 32]]); return { q: `${b}^({${p}|${q}}) = ?`, a: String(v), w: uniqW(String(v), [String(b * p / q), String(Math.round(b ** (q / p))), String(v * 2), String(v / 2 | 0 || v + 1)]) }; }
    if (k === 'pow') { const m = rnd(2, 4), n = rnd(2, 4); return { q: `(a^${m})^${n} = a^□ 일 때 □ 는?`, a: String(m * n), w: uniqW(String(m * n), [String(m + n), String(m ** n), String(Math.abs(m - n) || 1)]) }; }
    const b = pick([2, 5, 7, 13]); return pick([{ q: `${b}^0 = ?`, a: '1', w: ['0', String(b), '정의되지 않는다'] }, { q: `(${b}^({1|2}))^2 = ?`, a: String(b), w: [String(b * b), `√${b}`, '1'] }]); },
  logv() { const k = pick(['def', 'def2', 'add', 'sub', 'pow', 'chg']);
    if (k === 'def') { const [a, n] = pick([[2, 3], [2, 5], [3, 2], [3, 4], [5, 2], [10, 3], [2, 0], [4, 3]]); return { q: `log_${a} ${a ** n} = ?`, a: String(n), w: uniqW(String(n), [String(a ** n / a), String(n + 1), String(a * n), String(n - 1)]) }; }
    if (k === 'def2') { const [a, n] = pick([[2, 2], [2, 3], [3, 2], [5, 1], [10, 2]]); return { q: `log_${a} {1|${a ** n}} = ?`, a: N(-n), w: uniqW(N(-n), [String(n), `{1|${n}}`, N(-a * n)]) }; }
    if (k === 'add') { const [a, x, y] = pick([[6, 2, 3], [10, 4, 25], [2, 4, 8], [3, 3, 9], [10, 2, 50], [12, 3, 4]]); const v = Math.round(Math.log(x * y) / Math.log(a)); return { q: `log_${a} ${x} + log_${a} ${y} = ?`, a: String(v), w: uniqW(String(v), [`log_${a} ${x + y}`, String(v + 1), String(x * y), String(v * 2)]) }; }
    if (k === 'sub') { const [a, x, y] = pick([[2, 24, 3], [3, 54, 2], [2, 40, 5], [5, 75, 3], [10, 500, 5]]); const v = Math.round(Math.log(x / y) / Math.log(a)); return { q: `log_${a} ${x} − log_${a} ${y} = ?`, a: String(v), w: uniqW(String(v), [`log_${a} ${x - y}`, String(v + 1), String(x / y), String(v - 1)]) }; }
    if (k === 'pow') { const [a, b, m] = pick([[2, 4, 3], [3, 9, 2], [2, 8, 2], [5, 25, 3]]); const v = Math.round(Math.log(b) / Math.log(a)) * m; return { q: `log_${a} ${b}^${m} = ?`, a: String(v), w: uniqW(String(v), [String(v / m), String(v + m), String(b * m), String(v * m)]) }; }
    const [a, b, v] = pick([[4, 8, '{3|2}'], [8, 4, '{2|3}'], [9, 27, '{3|2}'], [27, 9, '{2|3}'], [4, 2, '{1|2}'], [8, 2, '{1|3}']]); return { q: `log_${a} ${b} = ?`, a: v, w: uniqW(v, ['{3|2}', '{2|3}', '{1|2}', '2', '{1|3}', '3']) }; },
  comlog() { const k = pick(['up', 'dn', 'dig', 'digs']);
    if (k === 'up') { const n = rnd(1, 3), a = (n + 0.301).toFixed(4); return { q: `log 2 = 0.3010 일 때 log ${2 * 10 ** n} = ?`, a, w: uniqW(a, [(0.301 * 10 ** n).toFixed(4), (n * 0.301).toFixed(4), (n - 0.699).toFixed(4), (n + 1.301).toFixed(4)]) }; }
    if (k === 'dn') { const n = rnd(1, 2), a = (0.301 - n).toFixed(4).replace('-', '−'); return { q: `log 2 = 0.3010 일 때 log ${(2 / 10 ** n).toFixed(n)} = ?`, a, w: uniqW(a, [(-0.301).toFixed(4).replace('-', '−'), (0.301 * n).toFixed(4), (n + 0.301).toFixed(4), (-n - 0.301).toFixed(4).replace('-', '−')]) }; }
    if (k === 'dig') { const n = pick([10, 20, 30, 50, 100]), c = Math.floor(n * 0.30103), a = `${c + 1}자리`; return { q: `log 2 = 0.3010 일 때 2^${n} 은 몇 자리 수?`, a, w: uniqW(a, [`${c}자리`, `${c + 2}자리`, `${n}자리`]) }; }
    const n = rnd(1, 5); return { q: `log x = ${n}.xxx 인 x 는 몇 자리 수?`, a: `${n + 1}자리`, w: [`${n}자리`, `${n + 2}자리`, `${n * 10}자리`] }; },
  expfn() { const a = pick([2, 3, '{1|2}', '{1|3}']), p = rnd(-3, 3), q = rnd(-3, 3); const ex = `y = ${String(a).includes('|') ? '(' + a + ')' : a}^(x ${p > 0 ? '−' : '+'} ${Math.abs(p)}) ${q < 0 ? '−' : '+'} ${Math.abs(q)}`.replace(/\^\(x [+−] 0\)/, '^x').replace(/ [+−] 0$/, '');
    const k = pick(['asy', 'pt', 'inc']);
    if (k === 'asy') return { q: `${ex} 의 점근선은?`, a: `y = ${N(q)}`, w: uniqW(`y = ${N(q)}`, [`y = ${N(-q)}`, `x = ${N(p)}`, 'y = 0', `y = ${N(q + 1)}`]) };
    if (k === 'pt') return { q: `${ex} 의 그래프가 지나는 점은?`, a: `(${N(p)}, ${N(q + 1)})`, w: uniqW(`(${N(p)}, ${N(q + 1)})`, [`(${N(-p)}, ${N(q + 1)})`, `(0, ${N(q + 1)})`, `(${N(p)}, ${N(q)})`, `(${N(p + 1)}, ${N(q)})`]) };
    const inc = typeof a === 'number'; return { q: `${ex} 는 x 가 커질 때 y 는?`, a: inc ? '증가한다' : '감소한다', w: [inc ? '감소한다' : '증가한다', '일정하다', '증가하다 감소한다'] }; },
  logfn() { const a = pick([2, 3, 10, '{1|2}']), p = rnd(-3, 3), q = rnd(-3, 3); const ex = `y = log_${String(a).includes('|') ? '(' + a + ')' : a} (x ${p > 0 ? '−' : '+'} ${Math.abs(p)}) ${q < 0 ? '−' : '+'} ${Math.abs(q)}`.replace(/\(x [+−] 0\)/, 'x').replace(/ [+−] 0$/, '');
    const k = pick(['asy', 'pt', 'dom']);
    if (k === 'asy') return { q: `${ex} 의 점근선은?`, a: `x = ${N(p)}`, w: uniqW(`x = ${N(p)}`, [`x = ${N(-p)}`, `y = ${N(q)}`, 'x = 0', `x = ${N(p + 1)}`]) };
    if (k === 'pt') return { q: `${ex} 의 그래프가 지나는 점은?`, a: `(${N(p + 1)}, ${N(q)})`, w: uniqW(`(${N(p + 1)}, ${N(q)})`, [`(${N(p)}, ${N(q)})`, `(${N(p + 1)}, ${N(q + 1)})`, `(${N(1 - p)}, ${N(q)})`, `(1, ${N(q)})`]) };
    return { q: `${ex} 의 정의역은?`, a: `x > ${N(p)}`, w: uniqW(`x > ${N(p)}`, [`x > ${N(-p)}`, `x ≥ ${N(p)}`, `x > 0`, `x < ${N(p)}`]) }; },
  expeq() { const k = pick(['e1', 'e2', 'l1', 'i1', 'i2', 'li']);
    if (k === 'e1') { const n = rnd(1, 4), c = rnd(Math.max(-2, -n), 2); return { q: `2^(x ${c < 0 ? '−' : '+'} ${Math.abs(c)}) = ${2 ** (n + c)} 의 해는?`.replace(/\(x [+−] 0\)/, 'x'), a: `x = ${N(n)}`, w: uniqW(`x = ${N(n)}`, [`x = ${N(n + 2 * c)}`, `x = ${2 ** (n + c)}`, `x = ${N(n + c)}`, `x = ${N(n + 1)}`]) }; }
    if (k === 'e2') { const n = rnd(1, 3); return { q: `3^x = {1|${3 ** n}} 의 해는?`, a: `x = ${N(-n)}`, w: [`x = ${n}`, `x = {1|${n}}`, `x = ${N(-3 * n)}`] }; }
    if (k === 'l1') { const n = rnd(1, 4), c = rnd(-2, 3); const v = 2 ** n - c; return { q: `log_2 (x ${c < 0 ? '+' : '−'} ${Math.abs(c)}) = ${n} 의 해는?`.replace(/\(x [+−] 0\)/, 'x'), a: `x = ${N(2 ** n + c)}`, w: uniqW(`x = ${N(2 ** n + c)}`, [`x = ${N(2 ** n - c)}`, `x = ${N(2 * n + c)}`, `x = ${N(n + c)}`, `x = ${N(2 ** n)}`]) }; }
    if (k === 'i1') { const n = rnd(1, 5); return { q: `2^x > ${2 ** n} 의 해는?`, a: `x > ${n}`, w: [`x < ${n}`, `x > ${2 ** n}`, `x ≥ ${n}`] }; }
    if (k === 'i2') { const n = rnd(1, 4); return { q: `({1|2})^x > ${2 ** n} 의 해는?`, a: `x < ${N(-n)}`, w: [`x > ${N(-n)}`, `x > ${n}`, `x < ${n}`] }; }
    const n = rnd(2, 4); return { q: `log_3 x < ${n} 의 해는?`, a: `0 < x < ${3 ** n}`, w: [`x < ${3 ** n}`, `x > ${3 ** n}`, `0 < x < ${3 * n}`] }; },
  radian() { const k = pick(['d2r', 'r2d', 'quad', 'arc']);
    if (k === 'd2r') { const d = pick([30, 45, 60, 90, 120, 135, 150, 210, 270, 300, 330, 225, -60, -45]); const a = piRad(d); return { q: `${N(d)}° 를 호도법으로 나타내면?`, a, w: uniqW(a, [piRad(180 - d), piRad(d * 2), piRad(-d), piRad(d + 90), piRad(d / 2 | 0 || 15)]) }; }
    if (k === 'r2d') { const d = pick([30, 45, 60, 120, 135, 150, 240, 315, 72, 36]); return { q: `${piRad(d)} 는 몇 도?`, a: d + '°', w: uniqW(d + '°', [(180 - d) + '°', d * 2 + '°', Math.round(d / PI) + '°', (d + 30) + '°']) }; }
    if (k === 'quad') { const d = rnd(1, 11) * 30 + 360 * rnd(-1, 2); const a = ((d % 360) + 360) % 360; if (a % 90 === 0) return { q: `${N(d)}° 의 동경은 어디에?`, a: '좌표축 위', w: ['제1사분면', '제2사분면', '제3사분면'] }; const qn = `제${Math.floor(a / 90) + 1}사분면`; return { q: `${N(d)}° 의 동경은 어디에?`, a: qn, w: ['제1사분면', '제2사분면', '제3사분면', '제4사분면'].filter(x => x !== qn) }; }
    const r = rnd(2, 6), d = pick([30, 45, 60, 90, 120]); const th = piRad(d), ar = piRad(d * r).replace(/^\{(\d*)π\|1\}$/, '$1π'); return pick([{ q: `반지름 ${r}, 중심각 ${th} 인 부채꼴의 호의 길이는?`, a: ar, w: uniqW(ar, [piRad(d * r * r), piRad(d), piRad(d * r * 2), piRad(d * (r + 1))]) }, { q: `반지름 ${r}, 중심각 ${th} 인 부채꼴의 넓이는?`, a: piRad(d * r * r / 2), w: uniqW(piRad(d * r * r / 2), [piRad(d * r), piRad(d * r * r), piRad(d * r / 2), piRad(d * r * r / 2 + 90)]) }]); },
  trigval() { const f = pick(['sin', 'cos', 'tan']); let d; do { d = pick([0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330]); } while (f === 'tan' && d % 180 === 90);
    const a = TRV[f](d), all = ['0', '{1|2}', '−{1|2}', '{√2|2}', '−{√2|2}', '{√3|2}', '−{√3|2}', '1', '−1', '√3', '−√3', '{√3|3}', '−{√3|3}'];
    const useRad = Math.random() < .5, ang = useRad ? piRad(d) : d + '°';
    return { q: `${f} ${ang} = ?`, a, w: uniqW(a, shuffle(all).filter(x => x !== a).slice(0, 6)) }; },
  trigrel() { const k = pick(['pyt', 'sign', 'sum']);
    if (k === 'pyt') { const [s, c] = pick([[3, 4], [4, 3], [5, 12], [12, 5]]), h = Math.hypot(s, c), q = pick([2, 3, 4]); const cs = q === 2 || q === 3 ? '−' : ''; const sv = q === 3 || q === 4 ? '−' : ''; return pick([{ q: `sin θ = ${sv}{${s}|${h}} 이고 θ 가 제${q}사분면의 각일 때 cos θ = ?`, a: `${cs}{${c}|${h}}`, w: uniqW(`${cs}{${c}|${h}}`, [`${cs ? '' : '−'}{${c}|${h}}`, `{${s}|${c}}`, `${cs}{${h}|${c}}`]) }, { q: `cos θ = ${cs}{${c}|${h}} 이고 θ 가 제${q}사분면의 각일 때 tan θ = ?`, a: `${(sv ? 1 : 0) ^ (cs ? 1 : 0) ? '−' : ''}{${s}|${c}}`, w: uniqW(`${(sv ? 1 : 0) ^ (cs ? 1 : 0) ? '−' : ''}{${s}|${c}}`, [`${(sv ? 1 : 0) ^ (cs ? 1 : 0) ? '' : '−'}{${s}|${c}}`, `{${c}|${s}}`, `{${s}|${h}}`]) }]); }
    if (k === 'sign') { const q = rnd(1, 4); const sg = { 1: ['+', '+', '+'], 2: ['+', '−', '−'], 3: ['−', '−', '+'], 4: ['−', '+', '−'] }[q]; const f = rnd(0, 2), nm = ['sin θ', 'cos θ', 'tan θ'][f]; return { q: `θ 가 제${q}사분면의 각일 때 ${nm} 의 부호는?`, a: sg[f] === '+' ? '양수' : '음수', w: [sg[f] === '+' ? '음수' : '양수', '0', '알 수 없다'] }; }
    const [v, ans] = pick([['{1|2}', '−{3|8}'], ['{1|3}', '−{4|9}'], ['{1|5}', '−{12|25}'], ['{√2|2}', '−{1|4}']]); return { q: `sin θ + cos θ = ${v} 일 때 sin θ cos θ = ?`, a: ans, w: uniqW(ans, ['{3|8}', '{1|4}', '−{1|2}', '{4|9}', '−{3|4}']) }; },
  period() { const f = pick(['sin', 'cos', 'tan']), a = pick([1, 2, 3, 4]), b = pick([1, 2, 3, 4, '{1|2}']), d = rnd(-2, 2); const bn = b === '{1|2}' ? 0.5 : b;
    const ex = `y = ${a === 1 ? '' : a}${f} ${b === 1 ? '' : b}x ${d < 0 ? '−' : '+'} ${Math.abs(d)}`.replace(/ \+ 0$/, '');
    const per = piRad(Math.round((f === 'tan' ? 180 : 360) / bn)); const k = f === 'tan' ? 'per' : pick(['per', 'max', 'min']);
    if (k === 'per') return { q: `${ex} 의 주기는?`, a: per, w: uniqW(per, [piRad(Math.round((f === 'tan' ? 360 : 180) / bn)), piRad(Math.round(360 * bn)), piRad(360), piRad(180), piRad(Math.round(720 / bn))]) };
    if (k === 'max') return { q: `${ex} 의 최댓값은?`, a: N(a + d), w: uniqW(N(a + d), [N(a), N(-a + d), N(a * bn + d), N(a + d + 1)]) };
    return { q: `${ex} 의 최솟값은?`, a: N(-a + d), w: uniqW(N(-a + d), [N(-a), N(a + d), N(d), N(-a + d - 1)]) }; },
  trigeq() { const [q, a, w] = pick([
    ['sin x = {1|2} (0 ≤ x < 2π) 의 해는?', 'x = {π|6} 또는 {5π|6}', ['x = {π|6} 또는 {7π|6}', 'x = {π|3} 또는 {2π|3}', 'x = {π|6}']],
    ['cos x = {1|2} (0 ≤ x < 2π) 의 해는?', 'x = {π|3} 또는 {5π|3}', ['x = {π|3} 또는 {2π|3}', 'x = {π|6} 또는 {11π|6}', 'x = {π|3}']],
    ['tan x = 1 (0 ≤ x < 2π) 의 해는?', 'x = {π|4} 또는 {5π|4}', ['x = {π|4} 또는 {3π|4}', 'x = {π|4}', 'x = {π|4} 또는 {7π|4}']],
    ['sin x = −1 (0 ≤ x < 2π) 의 해는?', 'x = {3π|2}', ['x = {π|2}', 'x = π', 'x = 0']],
    ['cos x = 0 (0 ≤ x < 2π) 의 해는?', 'x = {π|2} 또는 {3π|2}', ['x = 0 또는 π', 'x = {π|2}', 'x = π']],
    ['sin x = −{√3|2} (0 ≤ x < 2π) 의 해는?', 'x = {4π|3} 또는 {5π|3}', ['x = {π|3} 또는 {2π|3}', 'x = {7π|6} 또는 {11π|6}', 'x = {4π|3}']],
    ['2cos x + 1 = 0 (0 ≤ x < 2π) 의 해는?', 'x = {2π|3} 또는 {4π|3}', ['x = {π|3} 또는 {5π|3}', 'x = {5π|6} 또는 {7π|6}', 'x = {2π|3}']],
    ['sin x > {1|2} (0 ≤ x < 2π) 의 해는?', '{π|6} < x < {5π|6}', ['x < {π|6}', '{π|3} < x < {2π|3}', '{5π|6} < x < 2π']],
    ['cos x < 0 (0 ≤ x < 2π) 의 해는?', '{π|2} < x < {3π|2}', ['0 < x < π', 'π < x < 2π', '{3π|2} < x < 2π']],
    ['sin x = {1|3} (0 ≤ x < 2π) 의 해는 몇 개?', '2개', ['1개', '3개', '0개']],
    ['tan x = √3 (0 ≤ x < π) 의 해는?', 'x = {π|3}', ['x = {π|6}', 'x = {2π|3}', 'x = {π|4}']]]); return { q, a, w }; },
  sinlaw() { const k = pick(['side', 'R', 'R2']);
    if (k === 'side') { const [A, B, a, b] = pick([[30, 45, '2', '2√2'], [45, 30, '2√2', '2'], [30, 60, '2', '2√3'], [60, 45, '√6', '2'], [30, 90, '3', '6'], [45, 60, '2', '√6']]); return { q: `△ABC 에서 A = ${A}°, B = ${B}°, a = ${a} 일 때 b 는?`, a: b, w: uniqW(b, [a, '2√3', '√6', '3√2', '4', '√3']) }; }
    if (k === 'R') { const [A, a, R] = pick([[30, 6, '6'], [30, 4, '4'], [60, '6', '2√3'], [45, '4', '2√2'], [90, 10, '5'], [150, 3, '3']]); return { q: `△ABC 에서 A = ${A}°, a = ${a} 일 때 외접원의 반지름 R 은?`, a: R, w: uniqW(R, [String(a), '2√3', '3', '2√2', '6', '12']) }; }
    const [R, A, a] = pick([[2, 30, '2'], [3, 30, '3'], [2, 60, '2√3'], [4, 45, '4√2'], [5, 90, '10']]); return { q: `외접원의 반지름이 ${R} 인 △ABC 에서 A = ${A}° 일 때 a 는?`, a, w: uniqW(a, [String(R), String(R * 2), `${R}√3`, `${R}√2`, String(R * 4)]) }; },
  coslaw() { const [b, c, A, a] = pick([[3, 8, 60, '7'], [5, 8, 60, '7'], [8, 15, 60, '13'], [3, 5, 120, '7'], [5, 3, 120, '7'], [2, 3, 60, '√7'], [1, 2, 60, '√3'], [2, 2, 90, '2√2'], [3, 4, 90, '5'], [1, 1, 120, '√3']]);
    if (Math.random() < .3) return { q: `세 변이 3, 5, 7 인 삼각형에서 가장 큰 각의 크기는?`, a: '120°', w: ['90°', '135°', '150°'] };
    return { q: `△ABC 에서 b = ${b}, c = ${c}, A = ${A}° 일 때 a 는?`, a, w: uniqW(a, ['7', '√7', '√13', '5', '√19', '13', '2√3', '√3']) }; },
  trarea() { const [b, c, A, S] = pick([[4, 6, 30, '6'], [4, 5, 30, '5'], [4, 6, 60, '6√3'], [2, 4, 60, '2√3'], [4, 4, 45, '4√2'], [6, 6, 150, '9'], [3, 4, 90, '6'], [6, 2, 120, '3√3'], [8, 3, 150, '6']]); return { q: `b = ${b}, c = ${c}, 끼인각 A = ${A}° 인 △ABC 의 넓이는?`, a: S, w: uniqW(S, [String(b * c), String(b * c / 2), `${b * c / 2}√3`, `${b * c / 4}√2`, '6√2', '12']) }; },
  arith() { const a = rnd(-5, 8), d = pick([-3, -2, 2, 3, 4, 5]), k = pick(['an', 'd', 'sum', 'mid']);
    if (k === 'an') { const n = rnd(5, 15), v = a + (n - 1) * d; return { q: `첫째항 ${N(a)}, 공차 ${N(d)} 인 등차수열의 제${n}항은?`, a: N(v), w: uniqW(N(v), [N(a + n * d), N(a + (n - 2) * d), N(a * d * n), N(n * d)]) }; }
    if (k === 'd') { const p = rnd(2, 4), q = p + rnd(2, 5); return { q: `등차수열에서 a_${p} = ${N(a + (p - 1) * d)}, a_${q} = ${N(a + (q - 1) * d)} 일 때 공차는?`, a: N(d), w: uniqW(N(d), [N(-d), N(d * (q - p)), N(d + 1), N((a + (q - 1) * d) - (a + (p - 1) * d))]) }; }
    if (k === 'mid') { const x = a, z = a + 2 * d; return { q: `세 수 ${N(x)}, y, ${N(z)} 가 이 순서로 등차수열을 이룰 때 y 는?`, a: N(a + d), w: uniqW(N(a + d), [N(x + z), N(a + 2 * d + 1), N(d), N(a)]) }; }
    const n = rnd(5, 12), S = n * (2 * a + (n - 1) * d) / 2; return { q: `첫째항 ${N(a)}, 공차 ${N(d)} 인 등차수열의 첫째항부터 제${n}항까지의 합은?`, a: N(S), w: uniqW(N(S), [N(n * (a + (n - 1) * d)), N(S + n * d / 2 | 0), N((n + 1) * (2 * a + n * d) / 2), N(S - d)]) }; },
  geo() { const a = pick([1, 2, 3, -1, -2]), r = pick([2, 3, -2, -3]), k = pick(['an', 'r', 'sum', 'mid']);
    if (k === 'an') { const n = rnd(3, 7), v = a * r ** (n - 1); return { q: `첫째항 ${N(a)}, 공비 ${N(r)} 인 등비수열의 제${n}항은?`, a: N(v), w: uniqW(N(v), [N(a * r ** n), N(a * r ** (n - 2)), N(a + (n - 1) * r), N(-v)]) }; }
    if (k === 'r') { const r2_ = Math.abs(r); return { q: `등비수열 ${a}, ${a * r2_}, ${a * r2_ ** 2}, … 의 공비는?`, a: String(r2_), w: uniqW(String(r2_), [String(a * r2_ - a), N(-r2_), `{1|${r2_}}`, String(r2_ + 1)]) }; }
    if (k === 'mid') { const x = pick([2, 3, 4]), z = x * pick([4, 9]), m = Math.sqrt(x * z); return { q: `양수 ${x}, y, ${z} 가 이 순서로 등비수열을 이룰 때 y 는?`, a: String(m), w: uniqW(String(m), [String((x + z) / 2), String(x * z), String(m + 1), String(z - x)]) }; }
    const n = rnd(3, 6), rr = Math.abs(r), S = a * (rr ** n - 1) / (rr - 1); return { q: `첫째항 ${N(a)}, 공비 ${rr} 인 등비수열의 첫째항부터 제${n}항까지의 합은?`, a: N(S), w: uniqW(N(S), [N(a * rr ** n), N(a * (rr ** (n + 1) - 1) / (rr - 1)), N(a * (rr ** (n - 1) - 1) / (rr - 1)), N(S + a)]) }; },
  sigma() { const n = pick([5, 6, 8, 10, 12, 20]), k = pick(['k', 'k2', 'lin', 'c', 'k3']);
    if (k === 'k') { const v = n * (n + 1) / 2; return { q: `Σ_(k=1)^${n} k = ?`, a: String(v), w: uniqW(String(v), [String(n * n), String(n * (n - 1) / 2), String(n * (n + 1)), String(v + n)]) }; }
    if (k === 'k2') { const m = pick([3, 4, 5, 6, 10]), v = m * (m + 1) * (2 * m + 1) / 6; return { q: `Σ_(k=1)^${m} k^2 = ?`, a: String(v), w: uniqW(String(v), [String((m * (m + 1) / 2) ** 2), String(m * m), String(m * (m + 1) / 2), String(v + m)]) }; }
    if (k === 'k3') { const m = pick([3, 4, 5]), v = (m * (m + 1) / 2) ** 2; return { q: `Σ_(k=1)^${m} k^3 = ?`, a: String(v), w: uniqW(String(v), [String(m * (m + 1) * (2 * m + 1) / 6), String(m ** 3), String(v - m), String(m * (m + 1) / 2)]) }; }
    if (k === 'c') { const c = rnd(2, 7); return { q: `Σ_(k=1)^${n} ${c} = ?`, a: String(c * n), w: uniqW(String(c * n), [String(c), String(c + n), String(c * n * (n + 1) / 2)]) }; }
    const a = pick([2, 3]), b = pick([-1, 1, 2]), v = a * n * (n + 1) / 2 + b * n; return { q: `Σ_(k=1)^${n} (${a}k ${b < 0 ? '−' : '+'} ${Math.abs(b)}) = ?`, a: String(v), w: uniqW(String(v), [String(a * n * (n + 1) / 2 + b), String(a * n * n + b * n), String(v + a * n), String(v - b * n)]) }; },
  recur() { const a1 = rnd(1, 3), p = pick([1, 2, 3, 2]), q = p === 1 ? pick([1, 2, -1, 3]) : pick([0, 1, 2, -1, 3]); const t = [a1]; for (let i = 1; i < 6; i++) t.push(p * t[i - 1] + q); const n = rnd(3, 5);
    const rule = `a_(n+1) = ${p === 1 ? '' : p}a_n ${q < 0 ? '−' : '+'} ${Math.abs(q)}`.replace(/ \+ 0$/, '');
    return { q: `a_1 = ${a1}, ${rule} 일 때 a_${n} 은?`, a: N(t[n - 1]), w: uniqW(N(t[n - 1]), [N(t[n - 2]), N(t[n]), N(t[n - 1] + 1), N(a1 + (n - 1) * (p + q))]) }; },
});
