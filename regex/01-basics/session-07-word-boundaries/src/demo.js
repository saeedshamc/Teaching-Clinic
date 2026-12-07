'use strict';

const { CASES, matches } = require('./patterns');

console.log('=== جلسهٔ ۷: مرز واژه ===');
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

console.log('=== نقشهٔ مرزها در یک رشته ===');
const text = 'cat concatenate 42 _x';
console.log(`متن: ${text}`);
for (const pattern of ['\\b', '\\B']) {
  // نکته: matchAll با matchهای عرض‌صفر هم درست جلو می‌رود؛
  // حلقهٔ exec بدون جابه‌جایی lastIndex بی‌نهایت می‌ماند.
  const positions = [...text.matchAll(new RegExp(pattern, 'g'))].map((m) => m.index);
  console.log(`${pattern}: ${JSON.stringify(positions)}`);
}

console.log('');
console.log('=== فارسی در JavaScript ===');
console.log(`/\\bسلام\\b/.test("سلام دنیا") = ${/\bسلام\b/.test('سلام دنیا')}`);
console.log(`/[\\u0600-\\u06FF]+/.test("سلام") = ${/[\u0600-\u06FF]+/.test('سلام')}`);
