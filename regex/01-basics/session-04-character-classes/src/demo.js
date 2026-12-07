'use strict';

const { CASES, matches } = require('./patterns');

console.log('=== جلسهٔ ۴: کلاس کاراکتر، بازه و نقیض ===');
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

console.log('=== نقیض در برابر نقطه ===');
console.log(`/[^a]/ روی "\\n" → ${/[^a]/.test('\n')}`);
console.log(`/./    روی "\\n" → ${/./.test('\n')}`);

console.log('');
console.log('=== پیدا کردن چند match در یک متن ===');
const text = 'کدهای رنگی: #a1b2c3 و #FFF و #123456';
console.log(`متن: ${text}`);
console.log(`hex: ${JSON.stringify(text.match(/[0-9a-fA-F][0-9a-fA-F][0-9a-fA-F]/g))}`);
console.log(`حروف بزرگ: ${JSON.stringify(text.match(/[A-Z]/g))}`);
