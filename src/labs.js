/* 실험대 틀 — 개념 데이터의 lab:{t:'이름', ...} 로 고름 */
'use strict';
const sl = (id, label, min, max, step, val, col) => `<div><label><span style="color:${col || 'inherit'}">${label}</span><span data-v="${id}"></span></label><input type="range" data-k="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></div>`;
const btns = (id, list, on) => `<div class="btns" data-g="${id}">${list.map(([v, t]) => `<button data-b="${v}" class="${v == on ? 'on' : ''}">${t}</button>`).join('')}</div>`;
/* 실험대 화면 틀: 무대(svg) + 오른쪽 조절판 */
function labFrame(root, ctrlHTML, update, opt = {}) {
  root.innerHTML = `<div class="labbody"><div class="stage"></div><div class="ctrl">${ctrlHTML}<div class="note"></div></div></div>`;
  opt.eq = opt.eq || $('.labhead .eq');
  const st = $('.stage', root), note = $('.note', root), val = {}, grp = {};
  $$('[data-k]', root).forEach(i => { val[i.dataset.k] = +i.value; i.oninput = () => { val[i.dataset.k] = +i.value; go(); }; });
  $$('[data-g]', root).forEach(g => { const on = $('.on', g); grp[g.dataset.g] = on ? on.dataset.b : null; $$('button', g).forEach(b => b.onclick = () => { $$('button', g).forEach(x => x.classList.remove('on')); b.classList.add('on'); grp[g.dataset.g] = b.dataset.b; go(); }); });
  $$('[data-act]', root).forEach(b => b.onclick = () => { update.act && update.act(b.dataset.act, val, grp); go(); });
  function go() {
    $$('[data-v]', root).forEach(s => s.textContent = opt.fmt && opt.fmt[s.dataset.v] ? opt.fmt[s.dataset.v](val[s.dataset.v]) : N(val[s.dataset.v]));
    const r = update(val, grp) || {}; st.innerHTML = r.svg || ''; note.innerHTML = md(r.note || ''); note.style.display = r.note ? '' : 'none';
    if (opt.eq) opt.eq.innerHTML = md(r.eq || '');
  }
  go(); return go;
}
const LABS = {};

/* 1. 소인수분해 나무 / 최대공약수·최소공배수 */
LABS.factor = (root, o, eq) => {
  if (o.mode === 'gcd') {
    return labFrame(root, sl('a', '수 A', 2, 120, 1, o.a || 24, '#2f6fdb') + sl('b', '수 B', 2, 120, 1, o.b || 36, '#e2483d') + btns('m', [['g', '최대공약수'], ['l', '최소공배수']], o.show || 'g'), (v, g) => {
      const A = factorMap(v.a), B = factorMap(v.b), ps = [...new Set([...Object.keys(A), ...Object.keys(B)])].map(Number).sort((x, y) => x - y);
      const W = 520, rowH = 44, H = 70 + rowH * (ps.length + 1);
      let s = T(110, 34, '소수', { fs: 15, c: '#646a7a' }) + T(220, 34, 'A = ' + v.a, { fs: 17, c: '#2f6fdb', w: 800 }) + T(330, 34, 'B = ' + v.b, { fs: 17, c: '#e2483d', w: 800 }) + T(445, 34, g.m === 'g' ? '작은 쪽' : '큰 쪽', { fs: 15, c: '#646a7a' });
      let res = 1, parts = [];
      ps.forEach((p, i) => {
        const y = 70 + i * rowH, a = A[p] || 0, b = B[p] || 0, e = g.m === 'g' ? Math.min(a, b) : Math.max(a, b);
        s += `<rect x="20" y="${y - 26}" width="${W - 40}" height="${rowH - 6}" rx="8" fill="${i % 2 ? '#fff' : '#f6f4ee'}"/>`;
        s += T(110, y, p, { fs: 18, w: 800 }) + T(220, y, a ? p + (a > 1 ? sup(a) : '') : '없음', { fs: 18, c: a ? '#2f6fdb' : '#b9bcc6' }) + T(330, y, b ? p + (b > 1 ? sup(b) : '') : '없음', { fs: 18, c: b ? '#e2483d' : '#b9bcc6' });
        s += T(445, y, e ? p + (e > 1 ? sup(e) : '') : '—', { fs: 20, w: 800, c: e ? '#1d2230' : '#b9bcc6' });
        if (e) { res *= p ** e; parts.push(p + (e > 1 ? sup(e) : '')); }
      });
      const yy = 70 + ps.length * rowH; s += `<line x1="380" y1="${yy - 30}" x2="510" y2="${yy - 30}" stroke="#1d2230" stroke-width="2"/>` + T(445, yy, res, { fs: 24, w: 800, c: '#f08a1c' });
      const name = g.m === 'g' ? '최대공약수' : '최소공배수';
      return { svg: svgWrap(W, H + 10, s), eq: `${name} = ${parts.join(' × ') || '1'} = ${res}`,
        note: g.m === 'g' ? `공통인 소수를 <b>지수가 작은 쪽</b>으로 곱해.${res === 1 ? '<br><span class="r">최대공약수가 1 → 서로소!</span>' : ''}` : `모든 소수를 <b>지수가 큰 쪽</b>으로 곱해.<br>A × B = ${v.a * v.b}<br>최대공약수 × 최소공배수 = ${gcd(v.a, v.b) * res}` };
    });
  }
  return labFrame(root, sl('n', '수', 2, 200, 1, o.n || 72), v => {
    const n = v.n, f = factorMap(n), ks = Object.keys(f); const cnt = ks.reduce((s, p) => s * (f[p] + 1), 1);
    return { svg: treeSVG(n, 520, 360, true), eq: n + ' = ' + factorStr(n),
      note: isPrime(n) ? `<span class="r">${n}은 소수!</span><br>1과 ${n} 말고는 나누어떨어지는 수가 없어.` : `빨간 동그라미가 소인수야.<br>약수 개수 = ${ks.map(p => '(' + f[p] + '+1)').join('×')} = <b>${cnt}개</b>` };
  });
};

/* 2. 에라토스테네스의 체 */
LABS.sieve = (root, o, eq) => {
  let k = 1; const n = 100, ps = [2, 3, 5, 7];
  const ctrl = `<div class="btns"><button data-act="next">다음 체 거르기 ▶</button><button data-act="reset">처음부터</button></div>`;
  const up = () => {
    const cur = ps.slice(0, k - 1), out = i => i === 1 || cur.some(p => i !== p && i % p === 0);
    let s = ''; const cw = 50, ox = 10, oy = 10;
    for (let i = 1; i <= n; i++) { const c = (i - 1) % 10, r = Math.floor((i - 1) / 10), o_ = out(i), isP = cur.includes(i), last = k > 1 && i !== ps[k - 2] && i % ps[k - 2] === 0;
      s += `<rect x="${ox + c * cw + 2}" y="${oy + r * cw + 2}" width="${cw - 4}" height="${cw - 4}" rx="8" fill="${isP ? '#fdecea' : o_ ? '#efeee9' : '#fff'}" stroke="${isP ? '#e2483d' : last ? '#f08a1c' : '#d9d5ca'}" stroke-width="${isP || last ? 3 : 1}"/>` + T(ox + c * cw + cw / 2, oy + r * cw + cw / 2 + 6, i, { fs: 17, c: isP ? '#e2483d' : o_ ? '#c4c2bb' : '#1d2230', w: isP ? 800 : 600 });
      if (o_ && i > 1) s += `<line x1="${ox + c * cw + 12}" y1="${oy + r * cw + cw - 12}" x2="${ox + c * cw + cw - 12}" y2="${oy + r * cw + 12}" stroke="#c4c2bb" stroke-width="2"/>`; }
    const left = [...Array(n)].map((_, i) => i + 1).filter(i => !out(i)).length;
    return { svg: svgWrap(520, 520, s), eq: k === 1 ? '1은 소수가 아니야' : `${ps[k - 2]}의 배수 지우기`,
      note: k === 1 ? '버튼을 눌러 2의 배수부터 지워 봐. 자기 자신은 남겨!' : k <= 4 ? `남은 수 ${left}개. 다음은 ${ps[k - 1]}의 배수.` : `<b>끝!</b> 남은 ${left}개가 모두 소수야.<br>7×7=49, 11×11=121 &gt; 100 이라 11의 배수는 이미 다 지워졌어.` };
  };
  up.act = a => { if (a === 'next') k = Math.min(5, k + 1); else k = 1; };
  return labFrame(root, ctrl, up);
};

/* 3. 거듭제곱 */
LABS.power = (root, o) => labFrame(root, sl('a', '밑', 2, 10, 1, 2, '#2f6fdb') + sl('n', '지수', 1, 10, 1, 5, '#e2483d'), v => {
  const W = 520, H = 300, n = v.n; let s = '';
  const bw = Math.min(46, 460 / n);
  for (let i = 0; i < n; i++) s += `<rect x="${30 + i * (bw + 4)}" y="40" width="${bw}" height="46" rx="8" fill="#eef3fc" stroke="#2f6fdb" stroke-width="2"/>` + T(30 + i * (bw + 4) + bw / 2, 70, v.a, { fs: 20, w: 800, c: '#2f6fdb' });
  s += T(30, 120, `${v.a}을 ${n}번 곱했어`, { a: 'start', fs: 16, c: '#646a7a' });
  const vals = []; for (let i = 1; i <= n; i++) vals.push(v.a ** i);
  const mx = Math.log10(vals[n - 1] + 1); vals.forEach((x, i) => { const h = Math.max(4, Math.log10(x + 1) / mx * 130); s += `<rect x="${30 + i * (bw + 4)}" y="${280 - h}" width="${bw}" height="${h}" fill="${i === n - 1 ? '#e2483d' : '#c9d6f2'}" rx="4"/>`; });
  s += T(30, 296, '', {});
  return { svg: svgWrap(W, H, s), eq: `${v.a}${sup(n)} = ${vals[n - 1].toLocaleString()}`, note: `${[...Array(n)].map(() => v.a).join(' × ')} = <b>${vals[n - 1].toLocaleString()}</b><br>막대: 지수가 1씩 늘 때마다 ${v.a}배씩 커져(눈금은 줄여서 그림).` };
});

/* 4. 수직선 — 정수의 덧셈·뺄셈 / 절댓값 / 곱셈 부호 */
LABS.nline = (root, o) => {
  const mode = o.mode || 'add';
  const W = 560, H = 230, a0 = -12, b0 = 12, X = v => 24 + (v - a0) * (W - 48) / (b0 - a0), y = 160;
  const base = () => { let s = `<defs>${arrowDef('la', '#1d2230')}${arrowDef('lb', '#2f6fdb')}${arrowDef('lr', '#e2483d')}${arrowDef('lg', '#9aa0ad')}</defs><line x1="8" y1="${y}" x2="${W - 6}" y2="${y}" stroke="#1d2230" stroke-width="2.5" marker-end="url(#la)" marker-start="url(#la)"/>`; for (let v = a0; v <= b0; v++) { s += `<line x1="${X(v)}" y1="${y - 6}" x2="${X(v)}" y2="${y + 6}" stroke="#1d2230" stroke-width="${v ? 1.4 : 3}"/>`; if (v % 2 === 0) s += T(X(v), y + 26, N(v), { fs: 14, c: v ? '#646a7a' : '#1d2230', w: v ? 500 : 800 }); } return s; };
  const arr = (x1, x2, yy, c, m, lab) => `<path d="M${X(x1)} ${yy} L${X(x2)} ${yy}" stroke="${c}" stroke-width="5" marker-end="url(#${m})"/>` + (lab ? T((X(x1) + X(x2)) / 2, yy - 10, lab, { fs: 15, c, w: 800 }) : '');
  if (mode === 'abs') return labFrame(root, sl('a', 'a', -10, 10, 1, -7, '#2f6fdb') + sl('b', 'b', -10, 10, 1, 4, '#e2483d'), v => {
    let s = base();
    s += `<path d="M${X(0)} ${y + 40} L${X(v.a)} ${y + 40}" stroke="#2f6fdb" stroke-width="4" stroke-dasharray="2 6" stroke-linecap="round"/>` + T((X(0) + X(v.a)) / 2, y + 58, '|' + N(v.a) + '| = ' + Math.abs(v.a), { fs: 14, c: '#2f6fdb' });
    s += `<path d="M${X(0)} ${y - 40} L${X(v.b)} ${y - 40}" stroke="#e2483d" stroke-width="4" stroke-dasharray="2 6" stroke-linecap="round"/>` + T((X(0) + X(v.b)) / 2, y - 50, '|' + N(v.b) + '| = ' + Math.abs(v.b), { fs: 14, c: '#e2483d' });
    s += `<circle cx="${X(v.a)}" cy="${y}" r="9" fill="#2f6fdb"/><circle cx="${X(v.b)}" cy="${y}" r="9" fill="#e2483d"/>`;
    const cmp = v.a < v.b ? '<' : v.a > v.b ? '>' : '=';
    return { svg: svgWrap(W, H, s), eq: `${N(v.a)} ${cmp} ${N(v.b)}`, note: `절댓값 = 0에서 떨어진 거리.<br>수직선에서 <b>오른쪽에 있는 수가 더 커</b>.${v.a < 0 && v.b < 0 ? '<br><span class="r">음수끼리는 절댓값이 큰 쪽이 더 작아!</span>' : ''}` };
  });
  if (mode === 'mul') return labFrame(root, sl('a', '곱하는 수 a', -4, 4, 1, -3, '#2f6fdb') + sl('b', '몇 번 b', -3, 3, 1, 2, '#e2483d'), v => {
    let s = base(); const r = v.a * v.b, n = Math.abs(v.b);
    for (let i = 0; i < n; i++) s += arr(i * v.a, (i + 1) * v.a, y - 34 - i * 22, '#9aa0ad', 'lg');
    if (v.b < 0) s += arr(n * v.a, r, y - 34 - n * 22, '#e2483d', 'lr', '방향 뒤집기');
    s += `<circle cx="${X(r)}" cy="${y}" r="9" fill="#f08a1c"/>` + T(X(r), y + 50, N(r), { fs: 20, w: 800, c: '#f08a1c' });
    const sg = (v.a < 0) !== (v.b < 0) ? '−' : '+';
    return { svg: svgWrap(W, H, s), eq: `${P(v.a)} × ${P(v.b)} = ${N(r)}`, note: r === 0 ? '0을 곱하면 언제나 0.' : `${N(v.a)}만큼 ${n}번 가면 ${N(v.a * n)}.${v.b < 0 ? '<br>곱하는 수가 음수면 <b>방향을 뒤집어</b>.' : ''}<br>부호가 ${(v.a < 0) !== (v.b < 0) ? '다르면' : '같으면'} 결과는 <b>${sg}</b>` };
  });
  return labFrame(root, sl('a', '처음 수 a', -6, 6, 1, 3, '#2f6fdb') + sl('b', '더하거나 빼는 수 b', -6, 6, 1, -5, '#e2483d') + btns('op', [['+', '더하기 +'], ['-', '빼기 −']], '+'), (v, g) => {
    let s = base(); const b2 = g.op === '+' ? v.b : -v.b, r = v.a + b2;
    s += arr(0, v.a, y - 34, '#2f6fdb', 'lb', N(v.a)); if (b2) s += arr(v.a, r, y - 72, '#e2483d', 'lr', (b2 > 0 ? '+' : '') + N(b2));
    s += `<circle cx="${X(r)}" cy="${y}" r="9" fill="#f08a1c"/>` + T(X(r), y + 50, N(r), { fs: 20, w: 800, c: '#f08a1c' });
    const e = `${N(v.a)} ${g.op === '+' ? '+' : '−'} ${P(v.b)} = ${N(r)}`;
    return { svg: svgWrap(W, H, s), eq: e, note: g.op === '-' ? `빼기는 <b>부호를 바꿔 더하기</b>야.<br>${N(v.a)} − ${P(v.b)} = ${N(v.a)} + ${P(-v.b)}` : `더하는 수가 양수면 오른쪽, 음수면 <b>왼쪽</b>으로 가.` };
  });
};

/* 5. 식의 값 */
LABS.subst = (root, o) => labFrame(root, sl('a', 'x의 계수 a', -5, 5, 1, o.a ?? 2, '#e2483d') + sl('b', '상수항 b', -9, 9, 1, o.b ?? 3, '#3aa655') + sl('x', 'x에 넣을 수', -4, 4, 1, -1, '#2f6fdb'), v => {
  const term = v.a === 0 ? '' : (v.a === 1 ? '' : v.a === -1 ? '−' : N(v.a)) + 'x', ex = (term || '') + (v.b ? (term ? (v.b > 0 ? ' + ' : ' − ') + Math.abs(v.b) : N(v.b)) : (term ? '' : '0'));
  const val = x => v.a * x + v.b, W = 540, H = 260; let s = '';
  for (let x = -4; x <= 4; x++) { const cx = 40 + (x + 4) * 58, on = x === v.x, y0 = val(x); s += `<rect x="${cx - 26}" y="20" width="52" height="40" rx="8" fill="${on ? '#2f6fdb' : '#fff'}" stroke="#d9d5ca"/>` + T(cx, 47, N(x), { fs: 17, c: on ? '#fff' : '#1d2230', w: 800 }); s += `<rect x="${cx - 26}" y="66" width="52" height="40" rx="8" fill="${on ? '#f08a1c' : '#f6f4ee'}"/>` + T(cx, 93, N(y0), { fs: 17, c: on ? '#fff' : '#1d2230', w: 800 });
    const h = y0 * 6, top = 190 - Math.max(h, 0); s += `<rect x="${cx - 14}" y="${top}" width="28" height="${Math.max(2, Math.abs(h))}" fill="${on ? '#f08a1c' : '#d4dbec'}" rx="3"/>`; }
  s += T(12, 47, 'x', { a: 'start', fs: 15, c: '#646a7a', it: 1 }) + T(8, 93, '값', { a: 'start', fs: 14, c: '#646a7a' }) + `<line x1="10" y1="190" x2="530" y2="190" stroke="#9aa0ad"/>`;
  const sub = (v.a === 0 ? '' : (v.a === 1 ? '' : v.a === -1 ? '−' : N(v.a) + ' × ') + P(v.x)) + (v.b ? (v.b > 0 ? ' + ' : ' − ') + Math.abs(v.b) : '');
  return { svg: svgWrap(W, H, s), eq: ex, note: `x = ${N(v.x)} 을 넣으면<br>${sub || '0'} = <b>${N(val(v.x))}</b>${v.x < 0 ? '<br>음수를 넣을 땐 <b>괄호</b>를 꼭!' : ''}` };
});

/* 6. 대수 타일 — 동류항 */
LABS.tiles = (root, o) => labFrame(root, sl('a', '앞 식 x의 개수', -4, 4, 1, 3, '#2f6fdb') + sl('b', '앞 식 상수', -4, 4, 1, -2, '#2f6fdb') + sl('c', '뒤 식 x의 개수', -4, 4, 1, -1, '#e2483d') + sl('d', '뒤 식 상수', -4, 4, 1, 4, '#e2483d') + btns('op', [['+', '더하기'], ['-', '빼기']], '+'), (v, g) => {
  const c = g.op === '+' ? v.c : -v.c, d = g.op === '+' ? v.d : -v.d, rx = v.a + c, rc = v.b + d;
  const W = 560, H = 330; let s = '';
  const xt = (x, y, neg) => `<rect x="${x}" y="${y}" width="22" height="64" rx="4" fill="${neg ? '#fdecea' : '#e6eefc'}" stroke="${neg ? '#e2483d' : '#2f6fdb'}" stroke-width="2"/>` + T(x + 11, y + 38, neg ? '−x' : 'x', { fs: 12, c: neg ? '#e2483d' : '#2f6fdb', w: 800 });
  const ut = (x, y, neg) => `<rect x="${x}" y="${y}" width="22" height="22" rx="4" fill="${neg ? '#fdecea' : '#fff4d6'}" stroke="${neg ? '#e2483d' : '#c99a00'}" stroke-width="2"/>` + T(x + 11, y + 16, neg ? '−' : '1', { fs: 12, c: neg ? '#e2483d' : '#8a6a00', w: 800 });
  const row = (y, nx, nu, label, col) => { let t = T(14, y + 40, label, { a: 'start', fs: 14, c: col }), x = 92; for (let i = 0; i < Math.abs(nx); i++) { t += xt(x, y, nx < 0); x += 26; } x += 14; for (let i = 0; i < Math.abs(nu); i++) { t += ut(x, y + 21, nu < 0); x += 26; } return t; };
  s += row(10, v.a, v.b, '앞 식', '#2f6fdb') + row(90, c, d, g.op === '+' ? '뒤 식' : '뒤 식 부호↔', '#e2483d');
  const zx = Math.min(Math.abs(v.a), Math.abs(c)) * (Math.sign(v.a) !== Math.sign(c) ? 1 : 0), zu = Math.min(Math.abs(v.b), Math.abs(d)) * (Math.sign(v.b) !== Math.sign(d) ? 1 : 0);
  s += `<line x1="10" y1="180" x2="550" y2="180" stroke="#1d2230" stroke-width="2"/>` + row(200, rx, rc, '합치면', '#f08a1c');
  if (zx + zu) s += T(14, 310, `x타일 ${zx}쌍, 1타일 ${zu}쌍이 +, −로 만나 0이 됐어`, { a: 'start', fs: 14, c: '#646a7a', w: 500 });
  const f = (p, q) => { const t = p === 0 ? '' : (p === 1 ? '' : p === -1 ? '−' : N(p)) + 'x'; return (t + (q ? (t ? (q > 0 ? ' + ' : ' − ') + Math.abs(q) : N(q)) : (t ? '' : '0'))); };
  return { svg: svgWrap(W, H, s), eq: `(${f(v.a, v.b)}) ${g.op === '+' ? '+' : '−'} (${f(v.c, v.d)}) = ${f(rx, rc)}`, note: `<b>x끼리, 수끼리</b>만 모을 수 있어(동류항).${g.op === '-' ? '<br>빼기는 뒤 식의 <span class="r">부호를 전부 바꿔서</span> 더해.' : ''}` };
});

/* 7. 저울 — 등식의 성질 */
LABS.balance = (root, o) => {
  let st = null;
  const reset = v => { st = { L: { x: v.a, u: v.b }, R: { x: 0, u: v.a * v.sol + v.b }, tilt: 0, msg: '' }; };
  const ctrl = sl('a', 'x 상자 개수', 1, 4, 1, 2, '#2f6fdb') + sl('b', '왼쪽 추', 0, 8, 1, 3, '#f08a1c') + sl('sol', '숨은 답 x', 1, 6, 1, 4, '#9aa0ad') +
    `<div class="btns"><button data-act="sub1">양쪽에서 추 1개 빼기</button><button data-act="div">양쪽을 상자 수로 나누기</button><button data-act="bad">왼쪽에서만 1개 빼기</button><button data-act="reset">처음으로</button></div>`;
  let key = '';
  const up = (v) => {
    const k = v.a + ',' + v.b + ',' + v.sol; if (k !== key) { key = k; reset(v); }
    const W = 560, H = 300, tilt = st.tilt; let s = '';
    const ang = tilt * 7, cx = 280, cy = 90, L = 190, rad = ang * Math.PI / 180;
    const lx = cx - L * Math.cos(rad), ly = cy - L * Math.sin(rad), rx = cx + L * Math.cos(rad), ry = cy + L * Math.sin(rad);
    s += `<path d="M${cx - 40} 280 L${cx} ${cy} L${cx + 40} 280 Z" fill="#d9d5ca"/><line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="#1d2230" stroke-width="7" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="9" fill="#1d2230"/>`;
    const pan = (px, py, side) => { let t = `<line x1="${px}" y1="${py}" x2="${px - 60}" y2="${py + 70}" stroke="#9aa0ad" stroke-width="2"/><line x1="${px}" y1="${py}" x2="${px + 60}" y2="${py + 70}" stroke="#9aa0ad" stroke-width="2"/><path d="M${px - 84} ${py + 70} L${px + 84} ${py + 70} L${px + 66} ${py + 84} L${px - 66} ${py + 84} Z" fill="#9aa0ad"/>`;
      const items = []; for (let i = 0; i < side.x; i++) items.push('x'); for (let i = 0; i < side.u; i++) items.push('u');
      const perRow = 7; items.forEach((it, i) => { const r = Math.floor(i / perRow), c = i % perRow, n = Math.min(perRow, items.length - r * perRow), x0 = px - n * 12 + c * 24, y0 = py + 66 - (r + 1) * 24;
        t += it === 'x' ? `<rect x="${x0}" y="${y0}" width="22" height="22" rx="4" fill="#2f6fdb"/>` + T(x0 + 11, y0 + 16, 'x', { fs: 14, c: '#fff', w: 800, it: 1 }) : `<circle cx="${x0 + 11}" cy="${y0 + 11}" r="10" fill="#f08a1c"/>` + T(x0 + 11, y0 + 16, '1', { fs: 12, c: '#fff', w: 800 }); });
      return t; };
    s += pan(lx, ly, st.L) + pan(rx, ry, st.R);
    const side = S => [S.x ? (S.x === 1 ? 'x' : S.x + 'x') : '', S.u ? String(S.u) : ''].filter(Boolean).join(' + ') || '0';
    const e = `${side(st.L)} ${tilt ? '≠' : '='} ${side(st.R)}`;
    return { svg: svgWrap(W, H, s), eq: e, note: st.msg || '양쪽에 <b>똑같이</b> 하면 저울은 계속 평평해. 그게 등식의 성질!' };
  };
  up.act = (a, v) => {
    if (a === 'reset') { reset(v); return; }
    if (st.tilt) { st.tilt = 0; reset(v); }
    if (a === 'sub1') { if (st.L.u > 0 && st.R.u > 0) { st.L.u--; st.R.u--; st.msg = '양쪽에서 1씩 뺐어. 여전히 평평!'; } else st.msg = '왼쪽에 뺄 추가 없어. 이제 나누기를 해 봐.'; }
    if (a === 'div') { if (st.L.u === 0 && st.L.x > 1 && st.R.u % st.L.x === 0) { st.R.u /= st.L.x; st.L.x = 1; st.msg = `<span class="r">x = ${st.R.u}</span> 찾았다!`; } else if (st.L.x === 1 && st.L.u === 0) st.msg = `이미 x = ${st.R.u} 이야.`; else st.msg = '먼저 왼쪽 추를 다 빼야 깔끔하게 나눠져.'; }
    if (a === 'bad') { if (st.L.u > 0) { st.L.u--; st.tilt = 1; st.msg = '<span class="r">한쪽만 빼면 기울어져!</span> 등식이 깨졌어.'; } else st.msg = '왼쪽에 뺄 추가 없어.'; }
  };
  return labFrame(root, ctrl, up);
};

/* 8. 좌표평면의 점 */
LABS.coord = (root, o) => labFrame(root, sl('x', 'x좌표', -5, 5, 1, 3, '#2f6fdb') + sl('y', 'y좌표', -5, 5, 1, -2, '#e2483d'), v => {
  const p = Plane(520, 400, [-6, 6], [-4.6, 4.6]); let s = p.grid() + p.axes();
  [['제1사분면', 3, 3.6], ['제2사분면', -3, 3.6], ['제3사분면', -3, -3.9], ['제4사분면', 3, -3.9]].forEach(q => s += T(p.X(q[1]), p.Y(q[2]), q[0], { fs: 15, c: '#b9bcc6' }));
  s += `<line x1="${p.X(v.x)}" y1="${p.Y(v.y)}" x2="${p.X(v.x)}" y2="${p.Y(0)}" stroke="#2f6fdb" stroke-width="2.5" stroke-dasharray="5 5"/><line x1="${p.X(v.x)}" y1="${p.Y(v.y)}" x2="${p.X(0)}" y2="${p.Y(v.y)}" stroke="#e2483d" stroke-width="2.5" stroke-dasharray="5 5"/>`;
  s += `<circle cx="${p.X(v.x)}" cy="${p.Y(v.y)}" r="9" fill="#1d2230"/>` + T(p.X(v.x) + 12, p.Y(v.y) - 12, `P(${N(v.x)}, ${N(v.y)})`, { a: 'start', fs: 18, w: 800 });
  const q = v.x && v.y ? (v.x > 0 ? (v.y > 0 ? '제1사분면' : '제4사분면') : (v.y > 0 ? '제2사분면' : '제3사분면')) : (v.x === 0 && v.y === 0 ? '원점' : v.x === 0 ? 'y축 위' : 'x축 위');
  return { svg: svgWrap(520, 400, s), eq: `P(${N(v.x)}, ${N(v.y)})`, note: `순서쌍은 <b>(x좌표, y좌표)</b> 순서.<br>지금 위치: <b>${q}</b>${!v.x || !v.y ? '<br>축 위의 점은 어느 사분면에도 속하지 않아.' : `<br>부호 (${v.x > 0 ? '+' : '−'}, ${v.y > 0 ? '+' : '−'})`}` };
});

/* 9. 정비례·반비례 */
LABS.prop = (root, o) => {
  const inv = o.mode === 'inverse';
  return labFrame(root, sl('a', 'a', -6, 6, 1, inv ? 4 : 2, '#e2483d') + sl('x', '점의 x', inv ? 1 : -4, 4, inv ? 0.5 : 0.5, 2, '#2f6fdb'), v => {
    const a = v.a || 1, p = Plane(520, 400, [-6, 6], [-6, 6]), f = inv ? (x => a / x) : (x => a * x); let s = p.grid() + p.axes();
    if (inv) { s += `<path d="${p.path(f, 0.05, 6)}" stroke="#1d2230" stroke-width="4" fill="none"/><path d="${p.path(f, -6, -0.05)}" stroke="#1d2230" stroke-width="4" fill="none"/>`; }
    else s += `<path d="${p.path(f)}" stroke="#1d2230" stroke-width="4" fill="none"/>`;
    const x = v.x, y = f(x);
    if (inv) s += `<rect x="${Math.min(p.X(0), p.X(x))}" y="${Math.min(p.Y(0), p.Y(y))}" width="${Math.abs(p.X(x) - p.X(0))}" height="${Math.abs(p.Y(y) - p.Y(0))}" fill="#f08a1c" opacity=".18"/>`;
    s += `<circle cx="${p.X(x)}" cy="${p.Y(y)}" r="8" fill="#e2483d"/>` + T(p.X(x) + 10, p.Y(y) - 12, `(${N(x)}, ${N(Math.round(y * 100) / 100)})`, { a: 'start', fs: 16, w: 800, c: '#e2483d' });
    const tbl = [1, 2, 3, 4].map(t => `${t}→${N(Math.round(f(t) * 100) / 100)}`).join(', ');
    return { svg: svgWrap(520, 400, s), eq: inv ? `y = ${frac(N(a), 'x')}` : `y = ${a === 1 ? '' : a === -1 ? '−' : N(a)}x`,
      note: inv ? `x × y = <b>${N(a)}</b> 로 늘 같아(주황 넓이).<br>x가 2배, 3배 → y는 ${frac(1, 2)}배, ${frac(1, 3)}배<br>x: ${tbl}${a < 0 ? '<br>a &lt; 0 → 제2·4사분면' : '<br>a &gt; 0 → 제1·3사분면'}` : `${frac('y', 'x')} = <b>${N(a)}</b> 로 늘 같아.<br>x가 2배, 3배 → y도 2배, 3배<br>원점을 지나는 직선. ${a > 0 ? '오른쪽 위로' : '오른쪽 아래로'}` };
  }, { fmt: { x: x => N(x) } });
};

/* 10. 각 — 맞꼭지각 / 평행선과 동위각·엇각 */
LABS.angle = (root, o) => {
  if (o.mode === 'parallel') return labFrame(root, sl('t', '가로지르는 선의 각', 30, 150, 1, 60, '#1d2230') + sl('d', '아래 직선 기울이기', -20, 20, 1, 0, '#9aa0ad') + btns('m', [['c', '동위각'], ['a', '엇각']], 'c'), (v, g) => {
    const W = 540, H = 360, y1 = 120, y2 = 250, th = v.t * Math.PI / 180, dd = v.d * Math.PI / 180; let s = '';
    const ix1 = 270 - (y1 - 185) / Math.tan(th) * -1, k = 1 / Math.tan(th);
    const X1 = 270 + (185 - y1) * k, X2 = 270 - (y2 - 185) * k;
    s += `<line x1="20" y1="${y1}" x2="520" y2="${y1}" stroke="#1d2230" stroke-width="3.5"/>` + T(30, y1 - 10, 'l', { a: 'start', it: 1, fs: 18 });
    s += `<line x1="${X2 - 250 * Math.cos(dd)}" y1="${y2 + 250 * Math.sin(dd)}" x2="${X2 + 250 * Math.cos(dd)}" y2="${y2 - 250 * Math.sin(dd)}" stroke="#1d2230" stroke-width="3.5"/>` + T(30, y2 - 10 + (X2 - 30) * Math.sin(dd), 'm', { a: 'start', it: 1, fs: 18 });
    const tx = 185 / Math.tan(th); s += `<line x1="${270 + 185 * k}" y1="${0}" x2="${270 - 175 * k}" y2="${360}" stroke="#646a7a" stroke-width="2.5"/>`;
    const arc = (cx, cy, a0, a1, c, lab) => { const r = 30, p0 = [cx + r * Math.cos(a0), cy - r * Math.sin(a0)], p1 = [cx + r * Math.cos(a1), cy - r * Math.sin(a1)]; const mid = (a0 + a1) / 2; return `<path d="M${cx} ${cy} L${p0[0]} ${p0[1]} A${r} ${r} 0 0 0 ${p1[0]} ${p1[1]} Z" fill="${c}" opacity=".35"/>` + T(cx + 52 * Math.cos(mid), cy - 52 * Math.sin(mid) + 6, lab, { fs: 17, w: 800, c }); };
    const A = v.t, top1 = th, bot2 = th + dd;
    const lowerAng = Math.round(v.t + v.d);
    if (g.m === 'c') { s += arc(X1, y1, 0, top1, '#e2483d', A + '°') + arc(X2, y2, dd, th, '#2f6fdb', Math.round(v.t - v.d) + '°'); }
    else { s += arc(X1, y1, Math.PI, Math.PI + th, '#e2483d', A + '°') + arc(X2, y2, dd, th, '#2f6fdb', Math.round(v.t - v.d) + '°'); }
    const par = v.d === 0;
    return { svg: svgWrap(W, H, s), eq: par ? 'l ∥ m' : 'l ∦ m', note: par ? `두 직선이 평행하면 <b>${g.m === 'c' ? '동위각' : '엇각'}의 크기가 같아</b>.<br>${g.m === 'c' ? '동위각: 같은 위치' : '엇각: 엇갈린 위치(안쪽, 반대편)'}` : `<span class="r">평행이 아니면 두 각이 달라져!</span><br>거꾸로, 두 각이 같으면 평행이야.` };
  });
  return labFrame(root, sl('t', '각도', 15, 165, 1, 50, '#e2483d'), v => {
    const W = 520, H = 340, cx = 260, cy = 170, t = v.t * Math.PI / 180, L = 230; let s = '';
    s += `<line x1="${cx - L}" y1="${cy}" x2="${cx + L}" y2="${cy}" stroke="#1d2230" stroke-width="3.5"/><line x1="${cx - L * Math.cos(t)}" y1="${cy + L * Math.sin(t)}" x2="${cx + L * Math.cos(t)}" y2="${cy - L * Math.sin(t)}" stroke="#1d2230" stroke-width="3.5"/>`;
    const arc = (a0, a1, c, lab, r = 46) => { const p0 = [cx + r * Math.cos(a0), cy - r * Math.sin(a0)], p1 = [cx + r * Math.cos(a1), cy - r * Math.sin(a1)], mid = (a0 + a1) / 2, big = a1 - a0 > Math.PI ? 1 : 0; return `<path d="M${cx} ${cy} L${p0[0]} ${p0[1]} A${r} ${r} 0 ${big} 0 ${p1[0]} ${p1[1]} Z" fill="${c}" opacity=".3"/>` + T(cx + (r + 26) * Math.cos(mid), cy - (r + 26) * Math.sin(mid) + 6, lab, { fs: 18, w: 800, c }); };
    s += arc(0, t, '#e2483d', v.t + '°') + arc(Math.PI, Math.PI + t, '#e2483d', v.t + '°') + arc(t, Math.PI, '#2f6fdb', (180 - v.t) + '°', 36) + arc(Math.PI + t, 2 * Math.PI, '#2f6fdb', (180 - v.t) + '°', 36);
    return { svg: svgWrap(W, H, s), eq: `∠a = ∠c = ${v.t}°`, note: `마주 보는 각(맞꼭지각)은 <b>크기가 같아</b>.<br>옆에 붙은 두 각은 합이 180°<br>${v.t}° + ${180 - v.t}° = 180°` };
  });
};

/* 11. 정육면체 — 두 모서리의 위치 관계 */
LABS.cube = (root, o) => {
  const V = { A: [0, 0, 1], B: [1, 0, 1], C: [1, 1, 1], D: [0, 1, 1], E: [0, 0, 0], F: [1, 0, 0], G: [1, 1, 0], H: [0, 1, 0] };
  const E = ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH'];
  const pr = p => [140 + p[0] * 220 + p[1] * 110, 330 - p[2] * 220 - p[1] * 90];
  return labFrame(root, btns('e', [['AB', 'AB'], ['AE', 'AE'], ['BC', 'BC']], 'AB'), (v, g) => {
    const ref = g.e, dir = e => V[e[1]].map((c, i) => c - V[e[0]][i]);
    const rel = e => { if (e === ref) return 'me'; if ([...e].some(c => ref.includes(c))) return 'meet'; const a = dir(e), b = dir(ref); if (a.every((c, i) => Math.abs(c) === Math.abs(b[i]))) return 'par'; return 'skew'; };
    const col = { me: '#1d2230', meet: '#2f6fdb', par: '#3aa655', skew: '#e2483d' }; const cnt = { meet: 0, par: 0, skew: 0 }; let s = '';
    E.forEach(e => { const r = rel(e); if (r !== 'me') cnt[r]++; const p = pr(V[e[0]]), q = pr(V[e[1]]); s += `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${col[r]}" stroke-width="${r === 'me' ? 9 : 5}" stroke-linecap="round" ${r === 'skew' ? 'stroke-dasharray="10 7"' : ''}/>`; });
    Object.keys(V).forEach(k => { const p = pr(V[k]); s += `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#1d2230"/>` + T(p[0] + (V[k][0] ? 16 : -16), p[1] + (V[k][2] ? -8 : 20), k, { fs: 17, w: 800 }); });
    return { svg: svgWrap(520, 360, s), eq: `모서리 ${ref} 기준`, note: `<span style="color:#2f6fdb;font-weight:800">파랑</span> 만난다 ${cnt.meet}개<br><span style="color:#3aa655;font-weight:800">초록</span> 평행 ${cnt.par}개<br><span style="color:#e2483d;font-weight:800">빨강 점선</span> 꼬인 위치 ${cnt.skew}개<br>꼬인 위치 = 만나지도, 평행하지도 않음(공간에서만!)` };
  });
};

/* 12. 세 변으로 삼각형 만들기 */
LABS.tri3 = (root, o) => labFrame(root, sl('a', '변 a', 1, 12, 1, 7, '#e2483d') + sl('b', '변 b', 1, 12, 1, 4, '#2f6fdb') + sl('c', '변 c', 1, 12, 1, 5, '#3aa655'), v => {
  const W = 540, H = 340, sc = 34, a = v.a, b = v.b, c = v.c, mx = Math.max(a, b, c), ok = mx < a + b + c - mx; let s = '';
  const x0 = 270 - a * sc / 2, y0 = 290;
  s += `<line x1="${x0}" y1="${y0}" x2="${x0 + a * sc}" y2="${y0}" stroke="#e2483d" stroke-width="6" stroke-linecap="round"/>` + T(x0 + a * sc / 2, y0 + 30, 'a = ' + a, { fs: 16, c: '#e2483d', w: 800 });
  if (ok) {
    const cosA = (b * b + a * a - c * c) / (2 * a * b), ang = Math.acos(cosA), px = x0 + a * sc - b * sc * Math.cos(ang), py = y0 - b * sc * Math.sin(ang);
    s += `<line x1="${x0 + a * sc}" y1="${y0}" x2="${px}" y2="${py}" stroke="#2f6fdb" stroke-width="6" stroke-linecap="round"/><line x1="${x0}" y1="${y0}" x2="${px}" y2="${py}" stroke="#3aa655" stroke-width="6" stroke-linecap="round"/>`;
    s += T((x0 + a * sc + px) / 2 + 22, (y0 + py) / 2, 'b', { fs: 17, c: '#2f6fdb', w: 800 }) + T((x0 + px) / 2 - 22, (y0 + py) / 2, 'c', { fs: 17, c: '#3aa655', w: 800 });
  } else {
    s += `<circle cx="${x0 + a * sc}" cy="${y0}" r="${b * sc}" fill="none" stroke="#2f6fdb" stroke-dasharray="4 6" opacity=".5"/><circle cx="${x0}" cy="${y0}" r="${c * sc}" fill="none" stroke="#3aa655" stroke-dasharray="4 6" opacity=".5"/>`;
    s += `<line x1="${x0 + a * sc}" y1="${y0}" x2="${x0 + a * sc - b * sc}" y2="${y0 - 6}" stroke="#2f6fdb" stroke-width="6" stroke-linecap="round"/><line x1="${x0}" y1="${y0}" x2="${x0 + c * sc}" y2="${y0 - 12}" stroke="#3aa655" stroke-width="6" stroke-linecap="round"/>`;
  }
  const o2 = [a, b, c].sort((x, y) => x - y);
  return { svg: svgWrap(W, H, s), eq: ok ? '삼각형 완성!' : '안 만들어져', note: `가장 긴 변 ${o2[2]}, 나머지 두 변의 합 ${o2[0]} + ${o2[1]} = ${o2[0] + o2[1]}<br>${ok ? `${o2[2]} &lt; ${o2[0] + o2[1]} 이니까 <b>만들어져</b>.` : `<span class="r">${o2[2]} ≥ ${o2[0] + o2[1]} → 두 변이 만나지 못해!</span>`}<br>점선 원은 컴퍼스로 그린 자취야.` };
});

/* 13. 작도 단계 */
LABS.construct = (root, o) => {
  let k = 0; const seg = o.mode !== 'angle';
  const steps = seg ? ['선분 AB가 있어.', '직선 l을 긋고 그 위에 점 P를 찍어.', '컴퍼스로 AB의 길이를 재.', '컴퍼스를 그대로 P에 꽂고 원을 그려 l과 만나는 점을 Q라 해.', '완성! PQ = AB'] :
    ['∠XOY가 있어. 반직선 PQ를 그어.', 'O를 중심으로 원을 그려 두 변과 만나는 점 A, B.', '같은 반지름으로 P를 중심으로 원을 그려 C.', '컴퍼스로 AB의 길이를 재.', 'C를 중심으로 AB 길이의 원을 그려 D.', 'P와 D를 이으면 완성! ∠DPC = ∠XOY'];
  const up = () => {
    const W = 540, H = 330; let s = `<defs>${arrowDef('ca', '#1d2230')}</defs>`;
    const arc = (cx, cy, r, a0, a1, c = '#f08a1c') => { const p0 = [cx + r * Math.cos(a0), cy - r * Math.sin(a0)], p1 = [cx + r * Math.cos(a1), cy - r * Math.sin(a1)]; return `<path d="M${p0[0]} ${p0[1]} A${r} ${r} 0 0 0 ${p1[0]} ${p1[1]}" fill="none" stroke="${c}" stroke-width="2.5"/>`; };
    const dot = (x, y, l, dx = 0, dy = -14) => `<circle cx="${x}" cy="${y}" r="5" fill="#1d2230"/>` + T(x + dx, y + dy, l, { fs: 17, w: 800 });
    if (seg) {
      s += `<line x1="60" y1="80" x2="250" y2="80" stroke="#1d2230" stroke-width="3.5"/>` + dot(60, 80, 'A') + dot(250, 80, 'B');
      if (k >= 1) s += `<line x1="30" y1="240" x2="510" y2="240" stroke="#1d2230" stroke-width="2.5"/>` + dot(120, 240, 'P', 0, 26) + T(500, 230, 'l', { it: 1 });
      if (k >= 2) s += arc(60, 80, 190, -0.15, 0.15) + `<line x1="60" y1="80" x2="250" y2="80" stroke="#f08a1c" stroke-width="2" stroke-dasharray="4 4"/>`;
      if (k >= 3) s += arc(120, 240, 190, -0.25, 0.25) + `<circle cx="120" cy="240" r="190" fill="none" stroke="#f08a1c" stroke-width="1" stroke-dasharray="3 7" opacity=".5"/>`;
      if (k >= 4) s += `<line x1="120" y1="240" x2="310" y2="240" stroke="#e2483d" stroke-width="6"/>` + dot(120, 240, 'P', 0, 26) + dot(310, 240, 'Q', 0, 26);
    } else {
      const O = [80, 150], a = 0.75, P = [300, 290];
      s += `<line x1="${O[0]}" y1="${O[1]}" x2="${O[0] + 180}" y2="${O[1]}" stroke="#1d2230" stroke-width="3"/><line x1="${O[0]}" y1="${O[1]}" x2="${O[0] + 180 * Math.cos(a)}" y2="${O[1] - 180 * Math.sin(a)}" stroke="#1d2230" stroke-width="3"/>` + dot(O[0], O[1], 'O', -12, 6) + T(O[0] + 190, O[1] + 6, 'X', { a: 'start' }) + T(O[0] + 190 * Math.cos(a), O[1] - 190 * Math.sin(a), 'Y');
      s += `<line x1="${P[0]}" y1="${P[1]}" x2="${P[0] + 210}" y2="${P[1]}" stroke="#1d2230" stroke-width="3"/>` + dot(P[0], P[1], 'P', -12, 6) + T(P[0] + 215, P[1] + 6, 'Q', { a: 'start' });
      const r = 100;
      if (k >= 1) s += arc(O[0], O[1], r, -0.2, a + 0.2) + dot(O[0] + r, O[1], 'A', 8, 20) + dot(O[0] + r * Math.cos(a), O[1] - r * Math.sin(a), 'B', -12, -8);
      if (k >= 2) s += arc(P[0], P[1], r, -0.2, a + 0.3) + dot(P[0] + r, P[1], 'C', 8, 20);
      if (k >= 3) s += `<line x1="${O[0] + r}" y1="${O[1]}" x2="${O[0] + r * Math.cos(a)}" y2="${O[1] - r * Math.sin(a)}" stroke="#f08a1c" stroke-width="2" stroke-dasharray="4 4"/>`;
      const ch = 2 * r * Math.sin(a / 2);
      if (k >= 4) s += arc(P[0] + r, P[1], ch, 1.6, 2.6, '#2f6fdb') + dot(P[0] + r * Math.cos(a), P[1] - r * Math.sin(a), 'D', 12, -6);
      if (k >= 5) s += `<line x1="${P[0]}" y1="${P[1]}" x2="${P[0] + 210 * Math.cos(a)}" y2="${P[1] - 210 * Math.sin(a)}" stroke="#e2483d" stroke-width="5"/>`;
    }
    return { svg: svgWrap(W, H, s), eq: `${k + 1} / ${steps.length} 단계`, note: `<b>${k + 1}.</b> ${steps[k]}<br><span style="color:#646a7a">눈금 없는 자: 선 긋기<br>컴퍼스: 원 그리기, 길이 옮기기</span>` };
  };
  up.act = a => { if (a === 'next') k = Math.min(steps.length - 1, k + 1); else if (a === 'prev') k = Math.max(0, k - 1); else k = 0; };
  return labFrame(root, `<div class="btns"><button data-act="prev">◀ 이전</button><button data-act="next">다음 ▶</button><button data-act="reset">처음</button></div>`, up);
};

/* 14. 다각형 — 내각의 합, 대각선 */
LABS.polygon = (root, o) => labFrame(root, sl('n', '꼭짓점 개수 n', 3, 12, 1, o.n || 6, '#2f6fdb') + btns('m', [['one', '한 꼭짓점에서 대각선'], ['all', '모든 대각선'], ['ext', '외각']], o.show || 'one'), (v, g) => {
  const n = v.n, W = 520, H = 380, cx = 260, cy = 195, R = 160; const P = [...Array(n)].map((_, i) => { const a = -Math.PI / 2 - Math.PI / n + i * 2 * Math.PI / n; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
  let s = ''; const cols = ['#fde7c8', '#dbe7fb', '#e2f3e5', '#fadde9'];
  if (g.m === 'one') for (let i = 1; i < n - 1; i++) s += `<path d="M${P[0]} L${P[i]} L${P[i + 1]} Z" fill="${cols[i % 4]}" stroke="none"/>`;
  s += `<path d="M${P.map(p => p.join(' ')).join(' L')} Z" fill="${g.m === 'one' ? 'none' : '#f6f4ee'}" stroke="#1d2230" stroke-width="3.5"/>`;
  if (g.m === 'one') for (let i = 2; i < n - 1; i++) s += `<line x1="${P[0][0]}" y1="${P[0][1]}" x2="${P[i][0]}" y2="${P[i][1]}" stroke="#2f6fdb" stroke-width="2.5"/>`;
  if (g.m === 'all') for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) s += `<line x1="${P[i][0]}" y1="${P[i][1]}" x2="${P[j][0]}" y2="${P[j][1]}" stroke="#2f6fdb" stroke-width="1.6" opacity=".7"/>`;
  if (g.m === 'ext') P.forEach((p, i) => { const q = P[(i + 1) % n], d = [q[0] - p[0], q[1] - p[1]], L = Math.hypot(...d); s += `<line x1="${q[0]}" y1="${q[1]}" x2="${q[0] + d[0] / L * 60}" y2="${q[1] + d[1] / L * 60}" stroke="#e2483d" stroke-width="2.5" stroke-dasharray="5 4"/>`; });
  P.forEach(p => s += `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#1d2230"/>`);
  const sum = 180 * (n - 2), one = Math.round(sum / n * 100) / 100, diag = n * (n - 3) / 2;
  const name = { 3: '삼각형', 4: '사각형', 5: '오각형', 6: '육각형', 7: '칠각형', 8: '팔각형', 9: '구각형', 10: '십각형', 11: '십일각형', 12: '십이각형' }[n];
  return { svg: svgWrap(W, H, s), eq: g.m === 'all' ? `대각선 ${diag}개` : g.m === 'ext' ? '외각의 합 = 360°' : `내각의 합 = ${sum}°`,
    note: g.m === 'one' ? `${name}: 한 꼭짓점에서 대각선 ${n - 3}개 → 삼각형 <b>${n - 2}개</b><br>180° × ${n - 2} = <b>${sum}°</b><br>정${name}의 한 내각 = ${one}°` : g.m === 'all' ? `한 꼭짓점에서 ${n - 3}개씩 n개 → 두 번씩 셌으니 ÷2<br>${frac(`${n}×${n - 3}`, 2)} = <b>${diag}개</b>` : `외각의 합은 n과 상관없이 <b>360°</b><br>정${name}의 한 외각 = ${Math.round(360 / n * 100) / 100}°` };
});

/* 15. 부채꼴 */
LABS.sector = (root, o) => labFrame(root, sl('r', '반지름 r', 1, 10, 1, 6, '#2f6fdb') + sl('t', '중심각', 10, 360, 10, 120, '#e2483d'), v => {
  const W = 520, H = 360, cx = 260, cy = 180, R = 15 * v.r + 10, t = v.t * Math.PI / 180; let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#d9d5ca" stroke-width="2" stroke-dasharray="4 5"/>`;
  const p1 = [cx + R * Math.cos(-t), cy + R * Math.sin(-t)];
  if (v.t >= 360) s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fde7c8" stroke="#1d2230" stroke-width="3"/>`;
  else s += `<path d="M${cx} ${cy} L${cx + R} ${cy} A${R} ${R} 0 ${v.t > 180 ? 1 : 0} 0 ${p1[0]} ${p1[1]} Z" fill="#fde7c8" stroke="#1d2230" stroke-width="3"/>` + `<path d="M${cx + R} ${cy} A${R} ${R} 0 ${v.t > 180 ? 1 : 0} 0 ${p1[0]} ${p1[1]}" fill="none" stroke="#e2483d" stroke-width="6"/>`;
  s += T(cx + R / 2, cy + 22, 'r = ' + v.r, { fs: 15, c: '#2f6fdb', w: 800 }) + T(cx + 26 * Math.cos(-t / 2), cy + 26 * Math.sin(-t / 2) + 6, v.t + '°', { fs: 14, c: '#e2483d', w: 800 });
  const L = piStr(2 * v.r * v.t, 360), S = piStr(v.r * v.r * v.t, 360);
  return { svg: svgWrap(W, H, s), eq: `호 = ${L}, 넓이 = ${S}`, note: `원 전체의 ${frac(v.t, 360)} 만큼이야.<br>호의 길이 = 2π × ${v.r} × ${frac(v.t, 360)} = <b>${L}</b><br>넓이 = π × ${v.r}² × ${frac(v.t, 360)} = <b>${S}</b><br>중심각이 2배면 호도 넓이도 2배(정비례).` };
});

/* 16. 입체도형 — 다면체 / 회전체 / 겉넓이·부피 */
LABS.solid = (root, o) => {
  const mode = o.mode || 'poly';
  const proj = (p, rot) => { const c = Math.cos(rot), s_ = Math.sin(rot), x = p[0] * c - p[1] * s_, y = p[0] * s_ + p[1] * c; return [260 + x * 120, 220 - p[2] * 150 + y * 40, y]; };
  if (mode === 'poly') return labFrame(root, btns('k', [['prism', '각기둥'], ['pyr', '각뿔'], ['frus', '각뿔대']], 'prism') + sl('n', '밑면 n각형', 3, 8, 1, 5, '#2f6fdb') + sl('r', '돌려 보기', 0, 360, 5, 20), (v, g) => {
    const n = v.n, rot = v.r * Math.PI / 180, k = g.k; let pts = [], edges = [];
    for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n; pts.push([Math.cos(a), Math.sin(a), 0]); }
    if (k === 'prism' || k === 'frus') { const sc = k === 'frus' ? .5 : 1; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n; pts.push([sc * Math.cos(a), sc * Math.sin(a), 1]); } for (let i = 0; i < n; i++) edges.push([i, (i + 1) % n], [n + i, n + (i + 1) % n], [i, n + i]); }
    else { pts.push([0, 0, 1.15]); for (let i = 0; i < n; i++) edges.push([i, (i + 1) % n], [i, n]); }
    const Pp = pts.map(p => proj(p, rot)); let s = '';
    edges.forEach(([a, b]) => { const back = (Pp[a][2] + Pp[b][2]) / 2 < -0.25 && !(k === 'pyr' && false); s += `<line x1="${Pp[a][0]}" y1="${Pp[a][1]}" x2="${Pp[b][0]}" y2="${Pp[b][1]}" stroke="#1d2230" stroke-width="${back ? 2 : 3.5}" ${back ? 'stroke-dasharray="6 6" opacity=".55"' : ''}/>`; });
    Pp.forEach(p => s += `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="#e2483d"/>`);
    const Vn = k === 'pyr' ? n + 1 : 2 * n, En = k === 'pyr' ? 2 * n : 3 * n, Fn = k === 'pyr' ? n + 1 : n + 2;
    const nm = ['', '', '', '삼', '사', '오', '육', '칠', '팔'][n] + '각' + { prism: '기둥', pyr: '뿔', frus: '뿔대' }[k];
    return { svg: svgWrap(520, 340, s), eq: nm, note: `꼭짓점 <b>${Vn}</b>개, 모서리 <b>${En}</b>개, 면 <b>${Fn}</b>개<br>${Fn}면체야.<br>꼭짓점 − 모서리 + 면 = ${Vn} − ${En} + ${Fn} = <b>2</b>` };
  });
  if (mode === 'rev') return labFrame(root, btns('k', [['rect', '직사각형'], ['tri', '직각삼각형'], ['semi', '반원'], ['trap', '사다리꼴']], 'rect') + btns('c', [['none', '자르지 않기'], ['v', '축을 품게 자르기'], ['h', '축에 수직으로 자르기']], 'none'), (v, g) => {
    const W = 540, H = 340, ax = 150; let s = `<line x1="${ax}" y1="20" x2="${ax}" y2="320" stroke="#e2483d" stroke-width="2" stroke-dasharray="8 6"/>` + T(ax, 16, '회전축', { fs: 13, c: '#e2483d' });
    const prof = { rect: [[0, 0], [70, 0], [70, 200], [0, 200]], tri: [[0, 0], [80, 0], [0, 200]], semi: [...Array(21)].map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 20; return [100 * Math.cos(a), 100 + 100 * Math.sin(a)]; }), trap: [[0, 0], [90, 0], [50, 200], [0, 200]] }[g.k];
    const base = 280, toXY = (p, cx) => [cx + p[0], base - p[1]];
    s += `<path d="M${prof.map(p => toXY(p, ax).join(' ')).join(' L')} Z" fill="#e6eefc" stroke="#2f6fdb" stroke-width="3"/>` + T(ax + 40, 310, '이 도형을 돌리면 →', { fs: 13, c: '#646a7a', a: 'start' });
    const cx = 400; const r = y => { let best = 0; for (let i = 0; i < prof.length; i++) { const a = prof[i], b = prof[(i + 1) % prof.length]; if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1]) best = Math.max(best, a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1])); } return best; };
    const ys = [...new Set(prof.map(p => p[1]))].sort((a, b) => a - b), top = Math.max(...ys);
    let L = '', R = ''; for (let y = 0; y <= top; y += 4) { const rr = r(y); L += (y ? 'L' : 'M') + (cx - rr) + ' ' + (base - y); R = 'L' + (cx + rr) + ' ' + (base - y) + R; }
    s += `<path d="${L}${R.replace(/^L/, 'L')}Z" fill="${g.c === 'v' ? '#fde7c8' : '#eef3fc'}" stroke="#1d2230" stroke-width="2.5"/>`;
    [0, top].forEach(y => { const rr = r(y); if (rr > 2) s += `<ellipse cx="${cx}" cy="${base - y}" rx="${rr}" ry="${rr * .25}" fill="${y ? '#fff' : 'none'}" stroke="#1d2230" stroke-width="2.5" ${y ? '' : 'stroke-dasharray="0"'}/>`; });
    if (g.c === 'h') { const y = top * .45, rr = r(y); s += `<ellipse cx="${cx}" cy="${base - y}" rx="${rr}" ry="${rr * .25}" fill="#f08a1c" opacity=".8" stroke="#c05f00" stroke-width="2"/>`; }
    const nm = { rect: '원기둥', tri: '원뿔', semi: '구', trap: '원뿔대' }[g.k];
    return { svg: svgWrap(W, H, s), eq: nm, note: g.c === 'v' ? '회전축을 품은 평면으로 자르면 <b>선대칭도형</b>이 나와(주황).' : g.c === 'h' ? '회전축에 수직으로 자르면 단면은 언제나 <b>원</b>!' : `평면도형을 한 직선(회전축)을 중심으로 한 바퀴 돌린 입체 = 회전체.<br>모선: 옆면을 만드는 선분.` };
  });
  return labFrame(root, btns('k', [['cyl', '원기둥'], ['cone', '원뿔'], ['sph', '구']], 'cyl') + sl('r', '반지름 r', 1, 6, 1, 3, '#2f6fdb') + sl('h', '높이 h', 1, 10, 1, 5, '#e2483d'), (v, g) => {
    const W = 540, H = 340, cx = 270, sc = 22, r = v.r * sc, h = v.h * sc, by = 290; let s = '';
    if (g.k === 'cyl') s += `<path d="M${cx - r} ${by} L${cx - r} ${by - h} M${cx + r} ${by} L${cx + r} ${by - h}" stroke="#1d2230" stroke-width="3"/><ellipse cx="${cx}" cy="${by - h}" rx="${r}" ry="${r * .3}" fill="#e6eefc" stroke="#1d2230" stroke-width="3"/><path d="M${cx - r} ${by} A${r} ${r * .3} 0 0 0 ${cx + r} ${by}" fill="none" stroke="#1d2230" stroke-width="3"/><path d="M${cx - r} ${by} A${r} ${r * .3} 0 0 1 ${cx + r} ${by}" fill="none" stroke="#1d2230" stroke-width="2" stroke-dasharray="6 6" opacity=".5"/>`;
    if (g.k === 'cone') s += `<path d="M${cx - r} ${by} L${cx} ${by - h} L${cx + r} ${by}" fill="#e6eefc" stroke="#1d2230" stroke-width="3"/><path d="M${cx - r} ${by} A${r} ${r * .3} 0 0 0 ${cx + r} ${by}" fill="#e6eefc" stroke="#1d2230" stroke-width="3"/><path d="M${cx - r} ${by} A${r} ${r * .3} 0 0 1 ${cx + r} ${by}" fill="none" stroke="#1d2230" stroke-width="2" stroke-dasharray="6 6" opacity=".5"/><line x1="${cx}" y1="${by}" x2="${cx}" y2="${by - h}" stroke="#e2483d" stroke-dasharray="5 5" stroke-width="2"/>`;
    if (g.k === 'sph') s += `<circle cx="${cx}" cy="${by - r - 20}" r="${r}" fill="#e6eefc" stroke="#1d2230" stroke-width="3"/><ellipse cx="${cx}" cy="${by - r - 20}" rx="${r}" ry="${r * .3}" fill="none" stroke="#1d2230" stroke-width="2" stroke-dasharray="6 6" opacity=".6"/>`;
    const yy = g.k === 'sph' ? by - r - 20 : by; s += `<line x1="${cx}" y1="${yy}" x2="${cx + r}" y2="${yy}" stroke="#2f6fdb" stroke-width="3"/>` + T(cx + r / 2, yy - 8, 'r', { c: '#2f6fdb', it: 1 });
    if (g.k !== 'sph') s += T(cx - r - 18, by - h / 2, 'h', { c: '#e2483d', it: 1 });
    const R = v.r, Hh = v.h; let area, vol, how;
    if (g.k === 'cyl') { area = piStr(2 * R * R + 2 * R * Hh, 1); vol = piStr(R * R * Hh, 1); how = `겉넓이 = 밑넓이×2 + 옆넓이<br>= 2π·${R}² + 2π·${R}·${Hh} = <b>${area}</b><br>부피 = 밑넓이×높이 = <b>${vol}</b>`; }
    else if (g.k === 'cone') { const l = Math.sqrt(R * R + Hh * Hh); const ok = Number.isInteger(Math.round(l * 1000) / 1000) ? l : null; vol = piStr(R * R * Hh, 3); how = `부피 = ${frac(1, 3)} × 밑넓이 × 높이<br>= ${frac(1, 3)} × π·${R}² × ${Hh} = <b>${vol}</b><br>같은 밑면·높이 원기둥의 ${frac(1, 3)}!` + (ok ? `<br>모선 ${ok}, 겉넓이 = ${piStr(R * R + R * ok, 1)}` : ''); }
    else { area = piStr(4 * R * R, 1); vol = piStr(4 * R ** 3, 3); how = `겉넓이 = 4πr² = <b>${area}</b><br>부피 = ${frac(4, 3)}πr³ = <b>${vol}</b>`; }
    return { svg: svgWrap(W, H, s), eq: g.k === 'cone' ? `V = ${vol}` : `S = ${area}, V = ${vol}`, note: how };
  });
};

/* 17. 자료 — 줄기와 잎 / 도수분포표·히스토그램 / 상대도수 */
const SAMPLE = [52, 58, 61, 63, 64, 67, 68, 70, 71, 72, 73, 75, 76, 77, 78, 79, 81, 82, 84, 85, 86, 88, 91, 94, 97];
LABS.hist = (root, o) => {
  let data = SAMPLE.slice();
  const newData = () => { const n = 25, m = rnd(65, 80); data = [...Array(n)].map(() => Math.max(40, Math.min(100, Math.round(m + (Math.random() + Math.random() + Math.random() - 1.5) * 26)))).sort((a, b) => a - b); };
  const mode = o.mode || 'hist';
  if (mode === 'stem') { const up = () => {
    const stems = {}; data.forEach(d => { const s = Math.floor(d / 10); (stems[s] = stems[s] || []).push(d % 10); });
    let s = T(70, 30, '줄기', { fs: 16, c: '#646a7a' }) + T(250, 30, '잎', { fs: 16, c: '#646a7a' }) + `<line x1="110" y1="14" x2="110" y2="${50 + Object.keys(stems).length * 46}" stroke="#1d2230" stroke-width="2.5"/>`;
    Object.keys(stems).sort().forEach((k, i) => { const y = 66 + i * 46; s += T(70, y, k, { fs: 22, w: 800, c: '#2f6fdb' }); stems[k].sort((a, b) => a - b).forEach((l, j) => s += T(135 + j * 30, y, l, { fs: 22, w: 700 })); });
    return { svg: svgWrap(520, 70 + Object.keys(stems).length * 46, s), eq: `자료 ${data.length}개`, note: `줄기 = 십의 자리, 잎 = 일의 자리<br>(${'5|2'}는 52점)<br>잎이 가장 많은 줄기: <b>${Object.keys(stems).reduce((a, b) => stems[a].length >= stems[b].length ? a : b)}0점대</b><br>잎은 작은 수부터 써.` };
  }; up.act = () => newData(); return labFrame(root, `<div class="btns"><button data-act="new">새 자료 만들기</button></div>`, up); }
  if (mode === 'rel') {
    const A = [3, 6, 7, 3, 1], B = [2, 6, 12, 7, 3], labs = ['50~60', '60~70', '70~80', '80~90', '90~100'];
    return labFrame(root, btns('m', [['f', '도수로 보기'], ['r', '상대도수로 보기']], 'f'), (v, g) => {
      const W = 540, H = 340, sa = A.reduce((a, b) => a + b), sb = B.reduce((a, b) => a + b), rel = g.m === 'r';
      const val = (arr, s, i) => rel ? arr[i] / s : arr[i], mx = rel ? 0.45 : 13, X = i => 70 + i * 90, Y = y => 290 - y / mx * 250;
      let s = `<line x1="40" y1="290" x2="520" y2="290" stroke="#1d2230" stroke-width="2"/><line x1="40" y1="290" x2="40" y2="30" stroke="#1d2230" stroke-width="2"/>`;
      for (let t = 0; t <= (rel ? 4 : 12); t += rel ? 1 : 3) { const y = rel ? t / 10 : t; s += `<line x1="36" y1="${Y(y)}" x2="520" y2="${Y(y)}" stroke="#eee"/>` + T(32, Y(y) + 5, rel ? y.toFixed(1) : y, { a: 'end', fs: 12, c: '#646a7a', w: 500 }); }
      labs.forEach((l, i) => s += T(X(i) + 25, 312, l, { fs: 12, c: '#646a7a', w: 500 }));
      [[A, sa, '#2f6fdb', 'A반 ' + sa + '명'], [B, sb, '#e2483d', 'B반 ' + sb + '명']].forEach(([arr, sm, c, nm], k) => { s += `<path d="M${arr.map((_, i) => X(i) + 25 + ' ' + Y(val(arr, sm, i))).join(' L')}" fill="none" stroke="${c}" stroke-width="4"/>`; arr.forEach((_, i) => s += `<circle cx="${X(i) + 25}" cy="${Y(val(arr, sm, i))}" r="6" fill="${c}"/>`); s += T(380, 50 + k * 24, '● ' + nm, { a: 'start', fs: 15, c, w: 800 }); });
      return { svg: svgWrap(W, H, s), eq: rel ? '상대도수 = 도수 ÷ 전체' : '도수(명)', note: rel ? `A반 70~80점: 7 ÷ ${sa} = <b>${(7 / sa).toFixed(2)}</b><br>B반 70~80점: 12 ÷ ${sb} = <b>${(12 / sb).toFixed(2)}</b><br>전체 수가 다를 땐 <b>상대도수</b>로 비교!` : '도수만 보면 B반이 거의 다 많아 보여.<br>그런데 B반은 사람 수 자체가 더 많아.<br>→ 상대도수 버튼을 눌러 봐.' };
    });
  }
  const up = (v, g) => {
    const w = v.w, lo = Math.floor(Math.min(...data) / w) * w, hi = Math.ceil((Math.max(...data) + 1) / w) * w, k = (hi - lo) / w, f = [...Array(k)].map((_, i) => data.filter(d => d >= lo + i * w && d < lo + (i + 1) * w).length), mx = Math.max(...f);
    const W = 540, H = 340, bx = 50, bw = 460 / k, Y = y => 290 - y / (mx + 1) * 250; let s = `<line x1="${bx - 6}" y1="290" x2="520" y2="290" stroke="#1d2230" stroke-width="2"/><line x1="${bx - 6}" y1="290" x2="${bx - 6}" y2="30" stroke="#1d2230" stroke-width="2"/>`;
    for (let t = 0; t <= mx + 1; t += mx > 8 ? 2 : 1) s += T(bx - 12, Y(t) + 5, t, { a: 'end', fs: 12, c: '#646a7a', w: 500 }) + `<line x1="${bx - 6}" y1="${Y(t)}" x2="520" y2="${Y(t)}" stroke="#f0eee8"/>`;
    f.forEach((c, i) => { s += `<rect x="${bx + i * bw}" y="${Y(c)}" width="${bw}" height="${290 - Y(c)}" fill="#dbe7fb" stroke="#2f6fdb" stroke-width="2"/>`; if (c) s += T(bx + i * bw + bw / 2, Y(c) - 6, c, { fs: 14, c: '#2f6fdb', w: 800 }); });
    for (let i = 0; i <= k; i++) if (k <= 8 || i % 2 === 0) s += T(bx + i * bw, 310, lo + i * w, { fs: 12, c: '#646a7a', w: 500 });
    if (g.p === 'on') { const pts = [[bx - bw / 2, 290], ...f.map((c, i) => [bx + i * bw + bw / 2, Y(c)]), [bx + k * bw + bw / 2, 290]]; s += `<path d="M${pts.map(p => p.join(' ')).join(' L')}" fill="none" stroke="#e2483d" stroke-width="3.5"/>` + pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#e2483d"/>`).join(''); }
    const best = f.indexOf(mx);
    return { svg: svgWrap(W, H, s), eq: `계급 ${k}개, 계급의 크기 ${w}`, note: `도수가 가장 큰 계급: <b>${lo + best * w}이상 ${lo + (best + 1) * w}미만</b> (${mx}명)<br>계급의 크기를 바꿔 봐. 너무 크거나 작으면 모양이 안 보여.${g.p === 'on' ? '<br>빨간 선 = 도수분포다각형(양 끝 도수 0인 계급까지).' : ''}` };
  };
  up.act = () => newData();
  return labFrame(root, sl('w', '계급의 크기', 5, 20, 5, 10, '#2f6fdb') + btns('p', [['off', '막대만'], ['on', '도수분포다각형']], 'off') + `<div class="btns"><button data-act="new">새 자료 만들기</button></div>`, up);
};
