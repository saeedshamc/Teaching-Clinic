'use strict';

const { CASES, letters, year, isWholeCat, isCsvList, catNotS } = require('./patterns');

console.log('=== جلسهٔ ۳۲: Go (RE2) و Rust ===');
console.log(`تعداد الگوها: ${CASES.length}`);
console.log('');

CASES.forEach((c, i) => {
  console.log(`[${i + 1}] ${c.name}`);
  console.log(`    الگو: /${c.pattern}/${c.flags}`);
  for (const value of c.positives) {
    console.log(`    ✓ ${JSON.stringify(value)} → ${new RegExp(c.pattern, c.flags).test(value)}`);
  }
  for (const value of c.negatives) {
    console.log(`    ✗ ${JSON.stringify(value)} → ${new RegExp(c.pattern, c.flags).test(value)}`);
  }
  console.log(`    نکته: ${c.note}`);
  console.log('');
});

console.log('=== ابزارها ===');
console.log(`letters('سلام') → ${letters('سلام')}`);
console.log(`letters('a1') → ${letters('a1')}`);
console.log(`year('2026') → ${JSON.stringify(year('2026'))}`);
console.log(`isWholeCat('cats') → ${isWholeCat('cats')}`);
console.log(`isCsvList('a,b,c') → ${isCsvList('a,b,c')}`);
console.log(`catNotS('cat') → ${catNotS('cat')}`);
console.log(`catNotS('cats') → ${catNotS('cats')}`);
console.log(`catNotS('catx') → ${catNotS('catx')}`);

console.log('');
console.log('=== بازنویسی بدون lookaround ===');
console.log(`/^cat(?!s)$/.test('cats') → ${/^cat(?!s)$/.test('cats')}`);
console.log(`/^cat(?:[^s]|$)$/.test('cats') → ${/^cat(?:[^s]|$)$/.test('cats')}`);
console.log(`/^cat(?:[^s]|$)$/.test('cat') → ${/^cat(?:[^s]|$)$/.test('cat')}`);
