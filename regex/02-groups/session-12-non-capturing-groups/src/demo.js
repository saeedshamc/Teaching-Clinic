'use strict';

const { CASES, matches, groups } = require('./patterns');

console.log('=== جلسهٔ ۱۲: گروه‌های non-capturing ===');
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

console.log('=== تفاوت پرانتز شماره‌دار و (?:...) ===');
const texts = ['ababab'];
for (const [label, re] of [
  ['(ab)+  ', /(ab)+/],
  ['(?:ab)+', /(?:ab)+/],
]) {
  for (const text of texts) {
    const m = re.exec(text);
    console.log(`${label} روی ${JSON.stringify(text)} → گروه‌ها: ${JSON.stringify(m.slice(1))} | تعداد: ${m.length - 1}`);
  }
}

console.log('');
console.log('=== شماره‌گذاری: (?:...) شماره نمی‌گیرد ===');
for (const [label, re] of [
  ['((\\d{2})-(\\d{2}))   ', /^((\d{2})-(\d{2}))$/],
  ['((?:\\d{2})-(\\d{2}))', /^((?:\d{2})-(\d{2}))$/],
]) {
  console.log(`${label} روی "12-34" → ${JSON.stringify('12-34'.match(re).slice(1))}`);
}

console.log('');
console.log('=== مدت زمان: هر واحد یک گروه ===');
const duration = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/;
for (const text of ['1h30m', '45s', '2h15m10s', '']) {
  const m = duration.exec(text);
  console.log(`${JSON.stringify(text)} → ${JSON.stringify(m.slice(1))} | شناخته‌شده: ${m[0] !== undefined}`);
}
console.log('تله: رشتهٔ خالی هم match می‌شود، چون هر سه بخش اختیاری‌اند.');
