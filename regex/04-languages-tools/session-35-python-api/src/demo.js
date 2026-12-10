'use strict';

const { CASES, numbered, expand, splitKeep, spans } = require('./patterns');

console.log('=== جلسهٔ ۳۵: معادل جاوااسکریپت ===');
console.log(`تعداد الگوها: ${CASES.length}`);
console.log('');
console.log(`numbered('a1b22') → ${JSON.stringify(numbered('a1b22'))}`);
console.log(`expand('ab 12') → ${JSON.stringify(expand('ab 12'))}`);
console.log(`splitKeep('a1b22c') → ${JSON.stringify(splitKeep('a1b22c'))}`);
console.log(`spans('ab 12 cd') → ${JSON.stringify(spans('ab 12 cd'))}`);
const p = /^\d+$/;
console.log(`/^\\d+$/.test('123') → ${p.test('123')}`);
console.log(`/^\\d+$/.test('12a') → ${p.test('12a')}`);
try {
  new RegExp('(?x) a');
} catch (err) {
  console.log(`new RegExp('(?x) a') → ${err.name}: ${err.message}`);
}
