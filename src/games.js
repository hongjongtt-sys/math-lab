/* 게임 — 10문제 빠른 퀴즈. 개념 데이터 game:{gen:'이름'} 또는 game:{qs:[[문제, 정답, 오답, 오답, 오답], …]} */
'use strict';
/* 문제 만들기: {q, a, w:[오답…]} */
const uniqW = (a, cands, n = 3) => { const out = []; for (const c of shuffle(cands)) { const s = String(c); if (s !== String(a) && !out.map(String).includes(s)) out.push(c); if (out.length === n) break; } let k = 1; while (out.length < n) { const d = k * (k % 2 ? 1 : -1) * (1 + out.length); const c = typeof a === 'number' ? a + d : /\d/.test(a) ? String(a).replace(/(\d+)(?!.*\d)/, n => Math.max(1, +n + d)) : a + "'".repeat(k); if (String(c) !== String(a) && !out.map(String).includes(String(c))) out.push(c); k++; } return out; };
const near = (a, d = [1, -1, 2, -2, 10, -10]) => d.map(x => a + x);
const GEN = {
  prime() { const n = pick([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 1, 9, 15, 21, 25, 27, 33, 35, 39, 49, 51, 57, 91]); return { q: `${n}은 소수일까?`, a: isPrime(n) ? '소수' : n === 1 ? '둘 다 아님' : '합성수', w: ['소수', '합성수', '둘 다 아님'].filter(x => x !== (isPrime(n) ? '소수' : n === 1 ? '둘 다 아님' : '합성수')), two: n !== 1 && Math.random() < .3 }; },
  power() { const a = rnd(2, 5), n = rnd(2, 4); return pick([{ q: `${a}${sup(n)} 의 값은?`, a: a ** n, w: uniqW(a ** n, [a * n, a ** (n + 1), a ** (n - 1), (a + 1) ** n]) }, { q: `${Array(n).fill(a).join(' × ')} 를 거듭제곱으로?`, a: a + sup(n), w: uniqW(a + sup(n), [n + sup(a), a + sup(n + 1), a * n + '']) }]); },
  pfact() { const n = pick([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 54, 60, 72, 84, 90, 96, 100, 108, 120]); const a = factorStr(n); const f = factorMap(n), ks = Object.keys(f); const w = [ks.map(p => p + (f[p] + 1 > 1 ? sup(f[p] + 1) : '')).join(' × '), ks.map(p => p + sup(Math.max(1, f[p] - 1))).join(' × ').replace(/¹/g, ''), factorStr(n * 2), factorStr(n / ks[0] * 3)]; return { q: `${n} 을 소인수분해하면?`, a, w: uniqW(a, w) }; },
  divcount() { const n = pick([12, 18, 20, 24, 36, 48, 60, 72, 100]); const f = factorMap(n), c = Object.values(f).reduce((s, e) => s * (e + 1), 1); return { q: `${n} = ${factorStr(n)}<br>약수는 몇 개?`, a: c, w: uniqW(c, near(c, [1, -1, 2, -2, 3])) }; },
  gcd() { const g = pick([2, 3, 4, 5, 6, 8, 12]), a = g * pick([2, 3, 5, 7]), b = g * pick([3, 4, 5, 7, 9].filter(x => gcd(x, a / g) === 1)); return { q: `${a} 와 ${b} 의 최대공약수는?`, a: gcd(a, b), w: uniqW(gcd(a, b), [gcd(a, b) * 2, gcd(a, b) / 2, a * b / gcd(a, b), 1, gcd(a, b) + 1].filter(Number.isInteger)) }; },
  lcm() { const a = pick([4, 6, 8, 9, 10, 12, 15]), b = pick([6, 9, 10, 14, 15, 18, 20].filter(x => x !== a)); const l = a * b / gcd(a, b); return { q: `${a} 와 ${b} 의 최소공배수는?`, a: l, w: uniqW(l, [a * b, l / 2, l * 2, gcd(a, b), l + a].filter(x => Number.isInteger(x))) }; },
  intadd() { const a = rnd(-9, 9), b = rnd(-9, 9), sub = Math.random() < .5, r = sub ? a - b : a + b; return { q: `${N(a)} ${sub ? '−' : '+'} ${P(b)} = ?`, a: N(r), w: uniqW(N(r), [N(-r), N(sub ? a + b : a - b), N(r + 1), N(r - 2), N(-a - b)]) }; },
  intmul() { const a = rnd(-6, 6) || 2, b = rnd(-6, 6) || -3, div = Math.random() < .4; if (div) { const p = a * b; return { q: `${N(p)} ÷ ${P(b)} = ?`, a: N(a), w: uniqW(N(a), [N(-a), N(p * b), N(a + 1)]) }; } return { q: `${P(a)} × ${P(b)} = ?`, a: N(a * b), w: uniqW(N(a * b), [N(-a * b), N(a + b), N(a * b + 1)]) }; },
  abs() { const a = rnd(-9, 9), b = rnd(-9, 9); if (Math.random() < .4) return { q: `|${N(a)}| 의 값은?`, a: Math.abs(a), w: uniqW(Math.abs(a), [N(-Math.abs(a)), 0, Math.abs(a) + 1, Math.abs(a) * 2]) }; const r = a < b ? '<' : a > b ? '>' : '='; return { q: `${N(a)} ☐ ${N(b)}`, a: r, w: ['<', '>', '='].filter(x => x !== r), two: true }; },
  expr() { const L = [['a × 3 × b', '3ab', ['a3b', '3a b', 'ab3']], ['x × x × 2', '2x²', ['2x', 'x²2', '4x']], ['a ÷ 4', frac('a', 4), ['4a', frac(4, 'a'), 'a4']], ['(−1) × x', '−x', ['−1x', 'x', '1−x']], ['x × 0.1', '0.1x', ['0.x', 'x0.1', '0.01x']], ['a ÷ b × c', frac('ac', 'b'), [frac('a', 'bc'), 'abc', frac('b', 'ac')]], ['y × y × y', 'y³', ['3y', 'y3', 'y²']], ['x ÷ (−2)', '−' + frac('x', 2), [frac(-2, 'x'), '−2x', frac('x', 2)]]]; const [q, a, w] = pick(L); return { q: `${q} 를 기호를 생략해 쓰면?`, a, w }; },
  subst() { const a = pick([2, 3, -2, -3, 4, -1]), b = rnd(-6, 6), x = rnd(-3, 3) || -2, sq = Math.random() < .3; if (sq) { const v = -x * x + b; return { q: `x = ${N(x)} 일 때 −x² ${b < 0 ? '−' : '+'} ${Math.abs(b)} 의 값은?`, a: N(v), w: uniqW(N(v), [N(x * x + b), N(-x * x - b), N(2 * x + b), N(v + 1)]) }; } const v = a * x + b; const ex = (a === 1 ? '' : a === -1 ? '−' : N(a)) + 'x ' + (b < 0 ? '− ' : '+ ') + Math.abs(b); return { q: `x = ${N(x)} 일 때 ${ex} 의 값은?`, a: N(v), w: uniqW(N(v), [N(-v), N(a * -x + b), N(a + x + b), N(v + 2)]) }; },
  like() { const a = rnd(-5, 5) || 2, b = rnd(-6, 6), c = rnd(-5, 5) || -3, d = rnd(-6, 6), sub = Math.random() < .5; const f = (p, q) => { const t = p === 0 ? '' : (p === 1 ? '' : p === -1 ? '−' : N(p)) + 'x'; return t + (q ? (t ? (q > 0 ? ' + ' : ' − ') + Math.abs(q) : N(q)) : (t ? '' : '0')); }; const r = sub ? f(a - c, b - d) : f(a + c, b + d); return { q: `(${f(a, b)}) ${sub ? '−' : '+'} (${f(c, d)})`, a: r, w: uniqW(r, [sub ? f(a - c, b + d) : f(a + c, b - d), sub ? f(a + c, b + d) : f(a - c, b + d), f(a + c + 1, b + d), sub ? f(a - c, d - b) : f(a + c, b + d + 1)]) }; },
  solve() { const x = rnd(-5, 6), a = pick([2, 3, 4, 5, -2, -3]), b = rnd(-8, 8), c = a * x + b; const ex = N(a) + 'x ' + (b < 0 ? '− ' : '+ ') + Math.abs(b) + ' = ' + N(c); return { q: `${ex} 의 해는?`, a: 'x = ' + N(x), w: uniqW('x = ' + N(x), ['x = ' + N(-x), 'x = ' + N(x + 1), 'x = ' + N(c - b), 'x = ' + N(x - 2), 'x = ' + N(c + b)]) }; },
  eqprop() { return pick([{ q: 'a = b 이면 a + 3 = b + 3 이다', a: 'O', w: ['X'], two: true }, { q: 'a = b 이면 a − 2 = 2 − b 이다', a: 'X', w: ['O'], two: true }, { q: 'a = b 이면 3a = 3b 이다', a: 'O', w: ['X'], two: true }, { q: 'a = b 이면 {a|c} = {b|c} 이다 (c ≠ 0)', a: 'O', w: ['X'], two: true }, { q: 'ac = bc 이면 반드시 a = b 이다', a: 'X', w: ['O'], two: true }, { q: '2x + 1 = 7 은 방정식이다', a: 'O', w: ['X'], two: true }, { q: '2x + 2 = 2(x + 1) 은 항등식이다', a: 'O', w: ['X'], two: true }, { q: '3x − 1 은 등식이다', a: 'X', w: ['O'], two: true }]); },
  quad() { const x = rnd(-5, 5), y = rnd(-5, 5); const a = !x || !y ? '어느 사분면도 아님' : x > 0 ? (y > 0 ? '제1사분면' : '제4사분면') : (y > 0 ? '제2사분면' : '제3사분면'); return { q: `점 (${N(x)}, ${N(y)}) 은 어디에?`, a, w: ['제1사분면', '제2사분면', '제3사분면', '제4사분면', '어느 사분면도 아님'].filter(t => t !== a).slice(0, 3) }; },
  direct() { const a = pick([2, 3, -2, -3, 4, -4, frac(1, 2)]); if (typeof a === 'string') { return { q: `y = ${a}x 에서 x = 6 일 때 y는?`, a: 3, w: [12, 2, '−3'] }; } const x = rnd(1, 4), y = a * x; return { q: `y가 x에 정비례하고 x = ${x} 일 때 y = ${N(y)} 이면 식은?`, a: `y = ${N(a)}x`, w: uniqW(`y = ${N(a)}x`, [`y = ${N(-a)}x`, `y = ${frac(N(y * x), 'x')}`, `y = ${N(a + 1)}x`, `y = x + ${N(y - x)}`]) }; },
  inverse() { const a = pick([6, 12, -6, -12, 8, 24]), x = pick([1, 2, 3, 4, 6].filter(t => a % t === 0)), y = a / x; return { q: `y가 x에 반비례하고 x = ${x} 일 때 y = ${N(y)} 이면 식은?`, a: `y = ${frac(N(a), 'x')}`, w: uniqW(`y = ${frac(N(a), 'x')}`, [`y = ${N(y / x === Math.round(y / x) ? y / x : a)}x`, `y = ${frac(N(-a), 'x')}`, `y = ${frac(N(a * 2), 'x')}`, `y = ${frac('x', N(a))}`]) }; },
  vert() { const t = rnd(25, 155); return pick([{ q: `두 직선이 만나서 생긴 각 하나가 ${t}°. 그 맞꼭지각은?`, a: t + '°', w: uniqW(t + '°', [(180 - t) + '°', (90 - t > 0 ? 90 - t : 360 - t) + '°', 2 * t + '°']) }, { q: `두 직선이 만나서 생긴 각 하나가 ${t}°. 옆에 붙은 각은?`, a: (180 - t) + '°', w: uniqW((180 - t) + '°', [t + '°', (360 - t) + '°', Math.abs(90 - t) + '°']) }]); },
  parallel() { const t = rnd(35, 145); return pick([{ q: `l ∥ m 일 때 동위각 하나가 ${t}°. 다른 하나는?`, a: t + '°', w: uniqW(t + '°', [(180 - t) + '°', (360 - t) + '°', Math.abs(90 - t) + '°']) }, { q: `l ∥ m 일 때 엇각 하나가 ${t}°. 다른 하나는?`, a: t + '°', w: uniqW(t + '°', [(180 - t) + '°', (360 - t) + '°', Math.abs(90 - t) + '°']) }, { q: `동위각이 ${t}°, ${t + pick([2, 5, -4])}° 이면 두 직선은 평행?`, a: '아니다', w: ['평행하다'], two: true }]); },
  tri() { const a = rnd(2, 9), b = rnd(2, 9), c = rnd(2, 12), mx = Math.max(a, b, c), ok = mx < a + b + c - mx; return { q: `세 변의 길이 ${a}, ${b}, ${c}로 삼각형을 만들 수 있을까?`, a: ok ? '있다' : '없다', w: [ok ? '없다' : '있다'], two: true }; },
  polysum() { const n = rnd(4, 12), nm = { 4: '사각형', 5: '오각형', 6: '육각형', 7: '칠각형', 8: '팔각형', 9: '구각형', 10: '십각형', 11: '십일각형', 12: '십이각형' }[n]; return pick([{ q: `${nm}의 내각의 합은?`, a: 180 * (n - 2) + '°', w: uniqW(180 * (n - 2) + '°', [180 * n + '°', 180 * (n - 1) + '°', 180 * (n - 3) + '°', 360 * (n - 2) + '°']) }, { q: `${nm}의 대각선은 모두 몇 개?`, a: n * (n - 3) / 2, w: uniqW(n * (n - 3) / 2, [n * (n - 3), n - 3, n * (n - 2) / 2, n * (n - 1) / 2]) }, { q: `${nm}의 외각의 합은?`, a: '360°', w: uniqW('360°', ['180°', 180 * (n - 2) + '°', 360 * (n - 2) + '°', '540°', '720°']) }, { q: `정${nm}의 한 외각은?`, a: Math.round(360 / n * 10) / 10 + '°', w: uniqW(Math.round(360 / n * 10) / 10 + '°', [Math.round(180 * (n - 2) / n * 10) / 10 + '°', Math.round(180 / n * 10) / 10 + '°', '60°', '45°']) }]); },
  sector() { const r = pick([2, 3, 4, 6, 9, 12]), t = pick([30, 45, 60, 90, 120, 150, 240]); const L = piStr(2 * r * t, 360), S = piStr(r * r * t, 360); return pick([{ q: `반지름 ${r}, 중심각 ${t}°인 부채꼴의 호의 길이는?`, a: L, w: uniqW(L, [S, piStr(r * t, 360), piStr(2 * r * t, 180), piStr(4 * r * t, 360)]) }, { q: `반지름 ${r}, 중심각 ${t}°인 부채꼴의 넓이는?`, a: S, w: uniqW(S, [L, piStr(r * t, 360), piStr(r * r * t, 180), piStr(2 * r * r * t, 360)]) }]); },
  polyhedron() { const n = rnd(3, 8), k = pick(['기둥', '뿔', '뿔대']), nm = ['', '', '', '삼', '사', '오', '육', '칠', '팔'][n] + '각' + k; const V = k === '뿔' ? n + 1 : 2 * n, E = k === '뿔' ? 2 * n : 3 * n, F = k === '뿔' ? n + 1 : n + 2; const what = pick([['꼭짓점', V], ['모서리', E], ['면', F]]); return { q: `${nm}의 ${what[0]}의 개수는?`, a: what[1], w: uniqW(what[1], [V, E, F, what[1] + 1, what[1] - 1, n]) }; },
  solidvol() { const r = rnd(1, 4), h = rnd(2, 9), k = pick(['cyl', 'cone', 'sph']); if (k === 'cyl') { const v = piStr(r * r * h, 1); return { q: `반지름 ${r}, 높이 ${h}인 원기둥의 부피는?`, a: v, w: uniqW(v, [piStr(r * r * h, 3), piStr(2 * r * h, 1), piStr(r * h, 1)]) }; } if (k === 'cone') { const v = piStr(r * r * h, 3); return { q: `반지름 ${r}, 높이 ${h}인 원뿔의 부피는?`, a: v, w: uniqW(v, [piStr(r * r * h, 1), piStr(r * h, 3), piStr(2 * r * r * h, 3)]) }; } const v = piStr(4 * r ** 3, 3); return { q: `반지름 ${r}인 구의 부피는?`, a: v, w: uniqW(v, [piStr(4 * r * r, 1), piStr(r ** 3, 1), piStr(4 * r ** 3, 1)]) }; },
  relfreq() { const n = pick([20, 25, 40, 50]), f = rnd(2, 10), r = f / n; return pick([{ q: `전체 ${n}명 중 도수가 ${f}명인 계급의 상대도수는?`, a: r.toFixed(2).replace(/0$/, '').replace(/\.$/, ''), w: uniqW(r.toFixed(2).replace(/0$/, '').replace(/\.$/, ''), [(f / 100).toFixed(2), (r * 2).toFixed(2), (n / f).toFixed(1), (1 - r).toFixed(2)].map(x => x.replace(/0$/, ''))) }, { q: `상대도수의 총합은?`, a: '1', w: ['100', '0', '전체 도수'] }]); },
};
/* 문제 하나 고르기 */
function makeQ(game) {
  if (game.gen) { const g = GEN[game.gen](); return { q: g.q, a: String(g.a), ch: shuffle([String(g.a), ...g.w.slice(0, g.two ? 1 : 3).map(String)]) }; }
  const it = pick(game.qs); return { q: it[0], a: String(it[1]), ch: shuffle(it.slice(1).map(String)) };
}
function makeSet(game, n = 10) {
  const set = [], seen = new Set();
  if (game.qs && !game.gen) { const pool = shuffle(game.qs); for (let i = 0; i < n; i++) { const it = pool[i % pool.length]; set.push({ q: it[0], a: String(it[1]), ch: shuffle(it.slice(1).map(String)) }); } return set; }
  let guard = 0; while (set.length < n && guard++ < 200) { const q = makeQ(game); if (seen.has(q.q) && guard < 150) continue; seen.add(q.q); set.push(q); }
  return set;
}
/* 게임 화면 */
function runGame(root, k, onLine) {
  const key = 'best_' + k.uid, best = LS.get(key, null);
  const start = () => {
    const set = makeSet(k.game, 10); let i = 0, score = 0, combo = 0, t0 = Date.now(), lock = false;
    const show = () => {
      const q = set[i];
      root.innerHTML = `<div class="game"><div class="ghead"><span>${i + 1} / 10</span><span class="combo">${combo >= 2 ? combo + '연속 정답!' : ''}</span><span>점수 ${score}</span></div><div class="gbar"><i style="width:${i * 10}%"></i></div><div class="gq"><div>${md(q.q)}</div></div><div class="gch">${q.ch.map((c, j) => `<button data-c="${esc(c)}"><kbd>${j + 1}</kbd>${md(c)}</button>`).join('')}</div></div>`;
      $$('.gch button', root).forEach(b => b.onclick = () => answer(b));
    };
    const answer = b => {
      if (lock) return; lock = true; const q = set[i], ok = b.dataset.c === q.a;
      if (ok) { combo++; score += 10 + Math.min(combo - 1, 5) * 2; b.classList.add('ok'); } else { combo = 0; b.classList.add('no'); $$('.gch button', root).forEach(x => { if (x.dataset.c === q.a) x.classList.add('ok'); }); }
      setTimeout(() => { lock = false; i++; if (i < 10) show(); else end(); }, ok ? 550 : 1300);
    };
    const end = () => {
      const sec = Math.round((Date.now() - t0) / 1000), stars = score >= 120 ? 3 : score >= 80 ? 2 : score >= 40 ? 1 : 0, b = LS.get(key, null), nb = !b || score > b.score;
      if (nb) LS.set(key, { score, sec });
      root.innerHTML = `<div class="gend"><div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div><div class="score">${score}점</div><p class="muted">${sec}초 걸렸어. ${nb ? '<b>최고 기록!</b>' : `최고 기록 ${b.score}점`}</p><button class="act main" style="margin:10px auto" data-again>다시 하기</button></div>`;
      $('[data-again]', root).onclick = start;
    };
    show();
  };
  root.onkeydown = null;
  root.innerHTML = `<div class="gstart"><span class="badge b-g" style="width:46px;height:46px;font-size:22px;border-radius:12px">게</span><h3>${esc(k.game.title || k.name + ' 10문제')}</h3><p class="muted">보기를 누르거나 키보드 1~4로 골라. 연속으로 맞히면 점수가 더 붙어.${best ? `<br>최고 기록 ${best.score}점` : ''}</p><button class="act main" data-go>▶ 시작</button></div>`;
  $('[data-go]', root).onclick = start;
}
document.addEventListener('keydown', e => { const g = $('.gch'); if (!g || !g.offsetParent) return; const n = +e.key; if (n >= 1 && n <= 4) { const b = $$('button', g)[n - 1]; if (b) b.click(); } });
