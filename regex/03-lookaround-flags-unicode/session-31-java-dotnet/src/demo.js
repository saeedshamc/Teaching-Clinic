'use strict';

const { CASES, parseMonth, dollars, letters, scopedCase, firstTag } = require('./patterns');

console.log('=== جلسهٔ ۳۱: مقایسه با Java و .NET ===');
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

console.log('=== گروه نام‌دار ===');
console.log(`parseMonth('2026-12') → ${JSON.stringify(parseMonth('2026-12'))}`);
console.log(`parseMonth('2026-1') → ${JSON.stringify(parseMonth('2026-1'))}`);

console.log('');
console.log('=== lookbehind ثابت ===');
console.log(`dollars('$12 and $3') → ${JSON.stringify(dollars('$12 and $3'))}`);
console.log(`dollars('12$') → ${JSON.stringify(dollars('12$'))}`);

console.log('');
console.log('=== letter و flag محدود ===');
console.log(`letters('سلام') → ${letters('سلام')}`);
console.log(`letters('a1') → ${letters('a1')}`);
console.log(`scopedCase('ABc') → ${scopedCase('ABc')}`);
console.log(`scopedCase('ABC') → ${scopedCase('ABC')}`);

console.log('');
console.log('=== تگ بدون atomic ===');
console.log(`firstTag('<a><b>') → ${JSON.stringify(firstTag('<a><b>'))}`);

console.log('');
console.log('=== تفاوت نام گروه در موتورها ===');
console.log('Java: (?<year>\\d{4}), matcher.group("year")');
console.log('C#:   (?<year>\\d{4}) یا (?\'year\'\\d{4}), m.Groups["year"].Value');
console.log('Python: (?P<year>\\d{4}), m.group("year")');
