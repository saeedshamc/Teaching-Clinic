'use strict';

const { CASES, matches, firstMatch } = require('./patterns');

console.log('=== جلسهٔ ۱۵: alternation ===');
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

console.log('=== لنگر به شاخه می‌چسبد ===');
for (const pattern of [/^abc|def$/, /^(abc|def)$/]) {
  for (const text of ['abcdef', 'xxdef']) {
    console.log(`${pattern.source} روی ${JSON.stringify(text)} → ${pattern.test(text)}`);
  }
}

console.log('');
console.log('=== ترتیب شاخه‌ها ===');
for (const pattern of [/a|ab/, /ab|a/]) {
  console.log(`${pattern.source} روی "ab" → ${JSON.stringify(pattern.exec('ab')[0])}`);
}
console.log(`^(a|ab)$ روی "ab" → ${/^(a|ab)$/.test('ab')} | ^(ab|a)$ روی "ab" → ${/^(ab|a)$/.test('ab')}`);

console.log('');
console.log('=== شاخهٔ خالی ===');
for (const text of ['', 'a', 'b']) {
  console.log(`^(a|)$ روی ${JSON.stringify(text)} → ${/^(a|)$/.test(text)}`);
}

console.log('');
console.log('=== گروه هر شاخه جداست ===');
const mixed = /^(\d{4}-\d{2})|(\d{2}\/\d{2}\/\d{4})$/;
for (const text of ['2024-07', '07/15/2024']) {
  const m = mixed.exec(text);
  console.log(`${JSON.stringify(text)} → گروه‌ها: ${JSON.stringify(m.slice(1))}`);
}

console.log('');
console.log('=== بدون لنگر ===');
console.log(`cat|dog روی "hotdog" → ${/cat|dog/.test('hotdog')} | لنگر‌دار → ${matches(CASES[0], 'hotdog')}`);
console.log(`firstMatch("dog") → ${JSON.stringify(firstMatch(CASES[0], 'dog').slice(1))}`);
