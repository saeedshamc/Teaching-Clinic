'use strict';

const { CASES, matches, named } = require('./patterns');

console.log('=== جلسهٔ ۱۳: گروه‌های نام‌دار ===');
console.log(`تعداد الگوها: ${CASES.length}`);
console.log('');

CASES.forEach((c, i) => {
  console.log(`[${i + 1}] ${c.name}`);
  console.log(`    الگو: ${c.pattern}`);
  for (const text of c.positives) {
    const g = named(c, text);
    const shown = g === null ? 'null' : JSON.stringify(g);
    console.log(`    ✓ ${JSON.stringify(text)} → ${matches(c, text)} | نام‌ها: ${shown}`);
  }
  for (const text of c.negatives) {
    console.log(`    ✗ ${JSON.stringify(text)} → ${matches(c, text)}`);
  }
  console.log(`    نکته: ${c.note}`);
  console.log('');
});

console.log('=== نام و شماره با هم ===');
const date = /^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})$/;
const m = date.exec('2024-07-15');
console.log(`m[1] = ${JSON.stringify(m[1])} | m.groups.year = ${JSON.stringify(m.groups.year)}`);
console.log(`کلیدها: ${Object.keys(m.groups).join(', ')}`);
console.log(`پروتوتایپ: ${Object.getPrototypeOf(m.groups) === null ? 'null' : 'دارد'}`);

console.log('');
console.log('=== گروه نام‌دار اختیاری ===');
const phone = /^(?<phone>\d{11})(?: ext (?<ext>\d{1,4}))?$/;
for (const text of ['09121234567', '09121234567 ext 22']) {
  const g = phone.exec(text).groups;
  console.log(`${JSON.stringify(text)} → ${JSON.stringify(g)} | 'ext' in g: ${'ext' in g} | مقدار: ${String(g.ext)}`);
}
console.log('JSON.stringify کلیدهای undefined را حذف می‌کند؛ شیء واقعی کلید را دارد.');

console.log('');
console.log('=== جایگزینی با $<name> ===');
console.log(
  JSON.stringify(
    '2024-07-15'.replace(date, '$<day>/$<month>/$<year>'),
  ),
);

console.log('');
console.log('=== چند خطای واقعی ===');
for (const bad of ['(?<x>a)(?<x>b)', '(?P<x>a)', '(?<1x>a)']) {
  try {
    new RegExp(bad);
    console.log(`${bad} → قبول شد`);
  } catch (error) {
    console.log(`${bad} → ${error.message}`);
  }
}
