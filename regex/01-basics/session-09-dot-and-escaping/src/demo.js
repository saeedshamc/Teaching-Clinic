'use strict';

const { CASES, matches, textToPattern } = require('./patterns');

console.log('=== جلسهٔ ۹: نقطه و escape ===');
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

console.log('=== چه چیزی «خط جدید» است؟ ===');
for (const ch of ['\n', '\r', '\u2028', '\u2029']) {
  console.log(`${JSON.stringify(ch)}: . → ${/./.test(ch)} | . با s → ${/./s.test(ch)}`);
}

console.log('');
console.log('=== ساخت الگو از متن خام ===');
const raw = 'قیمت 3.14 (تخفیف) [x]\nخط دوم *';
console.log(`متن: ${JSON.stringify(raw)}`);
const pattern = textToPattern(raw);
console.log(`الگو: ${pattern}`);
console.log(`match خود متن: ${new RegExp(pattern).test(raw)}`);
console.log(`match متن تغییریافته: ${new RegExp(pattern).test(raw.replace('3.14', '3X14'))}`);
