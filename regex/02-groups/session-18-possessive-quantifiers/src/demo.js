'use strict';

const { CASES, matches, atomicQuoted } = require('./patterns');

console.log('=== جلسهٔ ۱۸: کمیت‌سنج possessive ===');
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

console.log('=== JavaScript possessive ندارد ===');
for (const pattern of ['a*+', 'a++', 'a?+', 'a{1,2}+', '(?:ab)++']) {
  try {
    new RegExp(pattern);
    console.log(`${pattern} → قبول شد`);
  } catch (error) {
    console.log(`${pattern} → ${error.message}`);
  }
}

console.log('');
console.log('=== معادل اتمیک با lookahead ===');
for (const text of ['"abc"', '""']) {
  console.log(`^"(?=(.*))\\1"$ روی ${JSON.stringify(text)} → ${atomicQuoted(text)}`);
}
console.log(`^"(.*)"$ روی "abc" → ${/^"(.*)"$/.test('"abc"')}`);

console.log('');
console.log('=== معادل اتمیک روی رقم ===');
for (const text of ['123', '12a']) {
  console.log(`^(?=(\\d+))\\1$ روی ${JSON.stringify(text)} → ${/^(?=(\d+))\1$/.test(text)}`);
}

console.log('');
console.log('در Python همین الگوها با *+ و ++ نوشته می‌شوند و backtracking ندارند.');
