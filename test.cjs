'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
const src=html.slice(html.indexOf('function calculate('),html.indexOf('const box=document.'));
const calc=vm.runInNewContext(src+';calculate',Object.create(null),{timeout:1000});
const defaults=[40, 15, 6, 5];
const cases=[[[], 2, 1], [[], 3, 5], [[0, 0, 6, 5], 2, 6], [[60, 0, 1, 5], 1, 1], [[5, 6, 1, 1], -1, "Занятых"], [[10, 0, 3, 0], -1, "Проверьте"]];
for (const [v,index,expected] of cases){
 const result=calc(v.length?v:defaults);
 if(index<0){assert.equal(typeof result,'string');assert.ok(result.startsWith(expected));continue}
 const actual=result[index][1];
 if(typeof expected==='number')assert.ok(Math.abs(actual-expected)<0.0001,actual+' vs '+expected);
 else assert.equal(actual,expected);
}
assert.equal(typeof calc([]),'string');
assert.equal(typeof calc(defaults.map(()=>NaN)),'string');
console.log(cases.length+2,'OK');
