'use strict';

const { CASES, matches, atomicAlternation } = require('./patterns');

console.log('=== جلسهٔ ۱۹: گروه اتمیک ===');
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

console.log('=== JavaScript گروه اتمیک ندارد ===');
try {
  new RegExp('(?>a)');
  console.log('(?>a) → قبول شد');
} catch (error) {
  console.log(`(?>a) → ${error.message}`);
}

console.log('');
console.log('=== معادل اتمیک روی alternation ===');
for (const text of ['abc', 'ac']) {
  console.log(`${JSON.stringify(text)} → اتمیک: ${atomicAlternation(text)} | ساده: ${/^(?:a|ab)c$/.test(text)}`);
}

console.log('');
console.log('=== معادل اتمیک روی کلاس نقیض ===');
const quoted = /^"(?=([^"]*))\1"$/;
for (const text of ['"abc"', '"a"b"']) {
  console.log(`${JSON.stringify(text)} → ${quoted.test(text)}`);
}
console.log(`حریص: ${/^".*"$/.test('"a"b"')}`);

console.log('');
console.log('=== شمارهٔ گروه‌ها با معادل اتمیک ===');
const email = /^(?=(\w+))\1@(?=(\w+))\2\.(?=(\w+))\3$/;
console.log(JSON.stringify(email.exec('a@b.co').slice(1)));
console.log('معادل اتمیک یک گروه اضافه می‌سازد؛ شماره‌های بعدی جابه‌جا می‌شوند.');
