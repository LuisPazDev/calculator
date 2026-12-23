const assert=require('node:assert/strict');
const calc=require('./calc.js');
for (const [input,expected] of Object.entries({'0.1+0.2':'0.3','1/3':'0.333333333333','1/3*3':'1','2+3*4':'14','20/5/2':'2','-2*4+5':'-3','10-5-2':'3','9.99+0.01':'10','0/3':'0','10000000000000000+1':'10000000000000001'})) assert.equal(calc(input),expected);
for (const input of ['1/0','1+','1..2','a','']) assert.throws(()=>calc(input));
console.log('15 arithmetic checks passed');
