// S[i] 가 null 이면 그 개념은 그대로 둠
// node apply.js courses/m1.js sheetsrc/m1.js  → 각 개념 easy: 앞에 sheet: 넣기(이미 있으면 바꿈)
const fs=require('fs');const [,,cf,sf]=process.argv;let t=fs.readFileSync(cf,'utf8');const S=require(require('path').resolve(sf));
const ser=o=>JSON.stringify(o).replace(/"(\w+)":/g,'$1: ');
const parts=t.split(/\n   easy: /);if(parts.length-1!==S.length)throw new Error('개념 수 '+(parts.length-1)+' ≠ '+S.length);
let out=parts[0];for(let i=0;i<S.length;i++){if(S[i]===null){out+='\n   easy: '+parts[i+1];continue;}out=out.replace(/\n   sheet: [^\n]*(\n    [^\n]*)*?\},\s*$/,'');out+='\n   sheet: '+ser(S[i])+',\n   easy: '+parts[i+1];}
fs.writeFileSync(cf,out);console.log('ok',S.length);
