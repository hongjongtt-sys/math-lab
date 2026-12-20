// courses/m1.js 내용을 선생님 점검용 표(.md)로
global.window = global; const fs = require('fs');
eval(fs.readFileSync(__dirname + '/../src/core.js', 'utf8').replace("'use strict';", '') + ';global.MATH=MATH;');
eval(fs.readFileSync(__dirname + '/../courses/m1.js', 'utf8'));
const strip = s => String(s).replace(/<br>/g, ' / ').replace(/<[^>]+>/g, '').replace(/\*/g, '').replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '$1/$2');
const CID = process.argv[3] || 'm1'; if (CID !== 'm1') eval(fs.readFileSync(__dirname + '/../courses/' + CID + '.js', 'utf8')); const c = MATH.courses[CID]; let o = `# ${c.name} 내용 점검표\n\n고칠 곳이 있으면 개념 이름과 함께 알려 주세요.\n\n`;
c.units.forEach((u, i) => { o += `## ${i + 1}. ${u.name}\n\n`; u.ks.forEach((k, j) => {
  o += `### ${i + 1}-${j + 1}. ${k.name}\n- **카드:** ${k.cards.map((x, n) => `(${n + 1}) ${strip(x.t)}`).join(' ')}\n- **한 줄 뜻:** ${strip(k.easy.one)}\n- **확인 문제:** ${k.easy.chk.map((q, n) => `${n + 1}) ${strip(q[0])} → ${strip(q[1])}`).join(' · ')}\n- **실험:** ${k.labTitle || k.lab.t} · **게임:** ${k.game.gen ? '자동 출제(매번 다른 수)' : `문제 ${k.game.qs.length}개 중 섞어서`}\n\n`; }); });
fs.writeFileSync(process.argv[2], o); console.log('ok');
