'use strict';

const { CASES, matches } = require('./patterns');

console.log('=== جلسهٔ ۶: لنگرها ===');
console.log(`تعداد الگوها: ${CASES.length}`);
console.log('');

CASES.forEach((c, i) => {
  const flags = c.flags ? ` (flags: ${c.flags})` : '';
  console.log(`[${i + 1}] ${c.name}`);
  console.log(`    الگو: ${c.pattern}${flags}`);
  for (const text of c.positives) {
    console.log(`    ✓ ${JSON.stringify(text)} → ${matches(c, text)}`);
  }
  for (const text of c.negatives) {
    console.log(`    ✗ ${JSON.stringify(text)} → ${matches(c, text)}`);
  }
  console.log(`    نکته: ${c.note}`);
  console.log('');
});

console.log('=== دام خط جدید پایانی (رفتار JavaScript) ===');
const samples = ['end', 'end\n', 'end\nmore'];
for (const s of samples) {
  console.log(`${JSON.stringify(s)}: /end$/ → ${/end$/.test(s)} | /^end$/ → ${/^end$/.test(s)}`);
}
console.log('در Python همان /end$/ روی "end\\n" → true است؛ این تفاوت موتورهاست.');

console.log('');
console.log('=== لنگرهای خاص JavaScript ===');
console.log(`/^\\A$/.test("A") = ${/^\A$/.test('A')}  ← \\A در JS لنگر نیست، حرف A است`);
console.log(`/^\\A\\d+$/.test("123") = ${/^\A\d+$/.test('123')}  ← پس با \\A نمی‌توان «ابتدای رشته» را گرفت`);
console.log(`/^\\d+$/.test("123") = ${/^\d+$/.test('123')}  ← راه درست`);
console.log(`/\\d+$/m.test("a1\\nb2") = ${/\d+$/m.test('a1\nb2')}`);
