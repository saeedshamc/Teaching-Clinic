'use strict';

const { CASES, matches, groups } = require('./patterns');

console.log('=== جلسهٔ ۱۱: گروه‌های capturing ===');
console.log(`تعداد الگوها: ${CASES.length}`);
console.log('');

CASES.forEach((c, i) => {
  console.log(`[${i + 1}] ${c.name}`);
  console.log(`    الگو: ${c.pattern}`);
  for (const text of c.positives) {
    console.log(`    ✓ ${JSON.stringify(text)} → ${matches(c, text)} | گروه‌ها: ${JSON.stringify(groups(c, text))}`);
  }
  for (const text of c.negatives) {
    console.log(`    ✗ ${JSON.stringify(text)} → ${matches(c, text)}`);
  }
  console.log(`    نکته: ${c.note}`);
  console.log('');
});

console.log('=== شمارهٔ گروه‌ها از بیرون به داخل ===');
const nested = /((\d{4})-(\d{2}))-(\d{2})/;
const m = nested.exec('2024-07-15');
console.log(`کل match: ${JSON.stringify(m[0])}`);
m.slice(1).forEach((g, i) => console.log(`  گروه ${i + 1}: ${JSON.stringify(g)}`));

console.log('');
console.log('=== تلهٔ تکرار: گروه آخرین تکرار را نگه می‌دارد ===');
for (const text of ['123', '123456', '123456789']) {
  console.log(`${text} → ${JSON.stringify(/(\d{3})+/.exec(text)[1])}`);
}

console.log('');
console.log('=== گروه اختیاری ===');
for (const text of ['123', '123-456']) {
  const g = /^(\d{3})-?(\d{3})?$/.exec(text).slice(1);
  console.log(`${text} → ${JSON.stringify(g)} | طول آرایه: ${g.length}`);
}

console.log('');
console.log('=== جایگزینی با $1 ===');
const iso = /^(\d{4})-(\d{2})-(\d{2})$/;
for (const [text, to] of [
  ['2024-07-15', '$3/$2/$1'],
  ['2024-07-15', '$1'],
  ['15/07/2024', '$3/$2/$1'],
]) {
  console.log(`${JSON.stringify(text)} با «${to}» → ${JSON.stringify(text.replace(iso, to))}`);
}

console.log('');
console.log('=== بدون لنگر، گروه از وسط متن هم گرفته می‌شود ===');
const loose = /(\d{4})-(\d{2})-(\d{2})/;
console.log(JSON.stringify('شماره: 2024-07-15 (داخلی ۳)'.match(loose).slice(0, 4)));
console.log('لنگر‌دار:', matches(CASES[0], 'شماره: 2024-07-15 (داخلی ۳)'));
