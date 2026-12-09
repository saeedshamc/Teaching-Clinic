'use strict';

const { CASES, matches, firstMatch, compileError } = require('./patterns');

console.log('=== جلسهٔ ۲۰: حالت‌های حدی کمیت‌سنج ===');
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

console.log('=== صفر تکرار یعنی تهی ===');
for (const p of ['a{0}', '^a{0}$', '^a{0}b$']) {
  console.log(`${p} روی 'b' → ${new RegExp(p).test('b')}`);
}

console.log('');
console.log('=== الگوهای نادرست در JavaScript ===');
for (const p of ['a{2,1}', 'a**', 'a{1,2}{3}', '*a']) {
  console.log(`${p} → ${compileError(p)}`);
}

console.log('');
console.log('=== آکولاد بدون حد پایین ===');
console.log(`a{,2} خطا می‌دهد؟ ${compileError('a{,2}') === null ? 'نه' : 'بله'}`);
console.log(`/^a{,2}$/ روی 'a{,2}' → ${/^a{,2}$/.test('a{,2}')}`);
console.log(`/^a{,2}$/ روی 'aa' → ${/^a{,2}$/.test('aa')}`);
console.log('در JS این متنِ ثابت است، نه کمیت‌سنج.');

console.log('');
console.log('=== حریص در برابر تنبل بدون لنگر ===');
for (const p of ['a{2,3}', 'a{2,3}?']) {
  console.log(`${p} روی 'aaaa' → ${JSON.stringify(firstMatch(p, 'aaaa'))}`);
}

console.log('');
console.log('=== تکرار چیز تهی‌پذیر ===');
for (const p of ['(?:a{0})+', '^(?:a*)*$']) {
  console.log(`${p} خطا؟ ${compileError(p) === null ? 'نه' : 'بله'}`);
}
console.log(`/^(?:a*)*$/ روی 'b' → ${/^(?:a*)*$/.test('b')}`);
