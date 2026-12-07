'use strict';

const { CASES, matches, findAll, escapeRegExp } = require('./patterns');

console.log('=== جلسهٔ ۳: متن ثابت و متاکاراکتر ===');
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

console.log('=== همهٔ متاکاراکترها در یک نگاه ===');
const metaPattern = CASES[4].pattern;
console.log(`الگو: ${metaPattern}`);
console.log(`متن آزمایش: ${CASES[4].positives[0]}`);
console.log(`match: ${JSON.stringify(findAll(CASES[4], CASES[4].positives[0]))}`);
console.log('');

console.log('=== escape کردن جستجوی کاربر ===');
for (const input of ['1+1=2', 'a.b', 'C:\\temp', '(test)']) {
  console.log(`ورودی کاربر: ${JSON.stringify(input)}`);
  console.log(`  الگوی امن:   ${JSON.stringify(escapeRegExp(input))}`);
  console.log(`  فقط خودش:    ${new RegExp(escapeRegExp(input)).test(input)}`);
  console.log(`  متن بی‌ربط:   ${new RegExp(escapeRegExp(input)).test('چیز دیگری')}`);
}
