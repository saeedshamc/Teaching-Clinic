'use strict';

const { CASES, matches, shorthandOf } = require('./patterns');

console.log('=== جلسهٔ ۵: کلاس‌های کوتاه ===');
console.log(`تعداد الگوها: ${CASES.length}`);
console.log('');

CASES.forEach((c, i) => {
  console.log(`[${i + 1}] ${c.name}`);
  console.log(`    الگو: ${c.pattern}`);
  for (const text of c.positives) {
    console.log(`    ✓ ${JSON.stringify(text)} → ${matches(c, text)}`);
  }
  for (const text of c.negatives) {
    console.log(`    ✗ ${JSON.stringify(text)} → ${matches(c, text)}`);
  }
  console.log(`    نکته: ${c.note}`);
  console.log('');
});

console.log('=== عضو کدام کلاس کوتاه؟ ===');
for (const ch of ['7', 'a', '_', '-', ' ', '\t', 'پ', '۱']) {
  const r = shorthandOf(ch);
  console.log(`${JSON.stringify(ch)} → \\d=${r[`d`]} \\w=${r.w} \\s=${r.s}`);
}

console.log('');
console.log('=== معادل‌های صریح ===');
console.log(`\\d === [0-9]        → ${new RegExp('^\\d$').source} و ${new RegExp('^[0-9]$').source}`);
console.log(`\\w === [A-Za-z0-9_] → ${new RegExp('^\\w$').source} و ${new RegExp('^[A-Za-z0-9_]$').source}`);
console.log(`\\. همیشه هر کاراکتر: ${/a.b/.test('a-b')}`);
