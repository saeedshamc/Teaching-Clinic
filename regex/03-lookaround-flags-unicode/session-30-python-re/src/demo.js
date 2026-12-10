'use strict';

const {
  CASES,
  fullDigits,
  firstNumber,
  pairsNamed,
  replaceNumbers,
  splitLimited,
  escapedLiteral,
  matchVsSearch,
} = require('./patterns');

console.log('=== جلسهٔ ۳۰: مقایسهٔ API پایتون با جاوااسکریپت ===');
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

console.log('=== match و search ===');
for (const value of ['ab12', '12ab']) {
  console.log(`${JSON.stringify(value)} → ${JSON.stringify(matchVsSearch(value))}`);
}
console.log(`fullDigits('123a') → ${fullDigits('123a')}`);

console.log('');
console.log('=== finditer معادل: matchAll ===');
console.log(`firstNumber('ab12cd') → ${JSON.stringify(firstNumber('ab12cd'))}`);
console.log(`pairsNamed('a=1 x=22') → ${JSON.stringify(pairsNamed('a=1 x=22'))}`);

console.log('');
console.log('=== sub و split ===');
console.log(`replaceNumbers('a1b2') → ${JSON.stringify(replaceNumbers('a1b2'))}`);
console.log(`splitLimited('a,b,c', 1) → ${JSON.stringify(splitLimited('a,b,c', 1))}`);

console.log('');
console.log('=== escape ===');
console.log(`escapedLiteral('a.b') → ${escapedLiteral('a.b')}`);
console.log(`متن بدون escape: /^a.b$/.test('axb') → ${/^a.b$/.test('axb')}`);
