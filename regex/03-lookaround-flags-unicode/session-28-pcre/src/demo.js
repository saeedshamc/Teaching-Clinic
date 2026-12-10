'use strict';

const {
  CASES,
  firstMatch,
  scopedIgnoreCase,
  parseDate,
  duplicateWord,
  atomicNumberBeforePx,
} = require('./patterns');

console.log('=== جلسهٔ ۲۸: PCRE ===');
console.log(`تعداد الگوها: ${CASES.length}`);
console.log('');

CASES.forEach((c, i) => {
  console.log(`[${i + 1}] ${c.name}`);
  console.log(`    الگو: ${JSON.stringify(c.pattern)}`);
  for (const value of c.positives) {
    console.log(`    ✓ ${JSON.stringify(value)} → ${new RegExp(c.pattern, c.flags).test(value)}`);
  }
  for (const value of c.negatives) {
    console.log(`    ✗ ${JSON.stringify(value)} → ${new RegExp(c.pattern, c.flags).test(value)}`);
  }
  console.log(`    نکته: ${c.note}`);
  console.log('');
});

console.log('=== flag داخل گروه ===');
console.log(`/(?i:abc)/.test('ABC') → ${scopedIgnoreCase('ABC')}`);
console.log(`/^(?i:abc)DEF$/.test('ABCdef') → ${/^(?i:abc)DEF$/.test('ABCdef')}`);
try {
  new RegExp('(?i)abc');
} catch (err) {
  console.log(`new RegExp('(?i)abc') → ${err.name}: ${err.message}`);
}

console.log('');
console.log('=== possessive و atomic در JavaScript نیست ===');
for (const src of ['^a++$', '^(?>a+)$']) {
  try {
    new RegExp(src);
  } catch (err) {
    console.log(`new RegExp(${JSON.stringify(src)}) → ${err.name}: ${err.message}`);
  }
}

console.log('');
console.log('=== \\K در JavaScript حرف K است ===');
console.log(`/a\\Kb/.test('aKb') → ${/a\Kb/.test('aKb')}`);
console.log(`/a\\Kb/.test('ab') → ${/a\Kb/.test('ab')}`);

console.log('');
console.log('=== اتمیک با lookahead ===');
for (const value of ['12px', '12em']) {
  console.log(`${JSON.stringify(value)} → ${JSON.stringify(atomicNumberBeforePx(value))}`);
}

console.log('');
console.log('=== گروه‌های نام‌دار ===');
console.log(`parseDate('2026-12-10') → ${JSON.stringify(parseDate('2026-12-10'))}`);
console.log(`parseDate('2026-12') → ${JSON.stringify(parseDate('2026-12'))}`);

console.log('');
console.log('=== بک‌رفرنس ===');
for (const value of ['ab ab', 'ab ac']) {
  console.log(`${JSON.stringify(value)} → ${JSON.stringify(duplicateWord(value))}`);
}

console.log('');
console.log('=== firstMatch ===');
console.log(`${JSON.stringify(firstMatch('(?<n>\\d+)', '', 'ab12'))}`);
