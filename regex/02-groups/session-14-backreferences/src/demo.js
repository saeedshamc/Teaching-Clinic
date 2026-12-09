'use strict';

const { CASES, matches, firstMatch } = require('./patterns');

console.log('=== جلسهٔ ۱۴: backreference ===');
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

console.log('=== backreference متن را مقایسه می‌کند ===');
for (const text of ['hello hello', 'hello world']) {
  console.log(
    `${JSON.stringify(text)} → با \\1: ${/^(\w+) \1$/.test(text)} | بدون \\1: ${/^(\w+) \w+$/.test(text)}`,
  );
}

console.log('');
console.log('=== حساسیت به حرف بزرگ ===');
console.log(`Hello hello با \\1: ${/^(\w+) \1$/.test('Hello hello')} | با پرچم i: ${/^(\w+) \1$/i.test('Hello hello')}`);

console.log('');
console.log('=== $1 در الگو کار نمی‌کند ===');
console.log(`«^(\\w+) $1$» روی "ab ab" → ${/^(\w+) $1$/.test('ab ab')}`);
console.log(`داخل جایگزینی: ${JSON.stringify('hello'.replace(/(\w+)/, '[$1]'))}`);

console.log('');
console.log('=== backreference نام‌دار ===');
const quote = /^(?<q>["']).*\k<q>$/;
for (const text of ['"ab"', "'ab'", '"ab\'']) {
  console.log(`${JSON.stringify(text)} → ${quote.test(text)}`);
}

console.log('');
console.log('=== گروه ناموجود: JS خطا نمی‌دهد ===');
console.log(`(a)\\2 روی "a\\u0002": ${new RegExp('(a)\\2').test('a\u0002')} | روی "ab": ${new RegExp('(a)\\2').test('ab')}`);

console.log('');
console.log('=== جایگزینی با backreference ===');
const repeated = /\b(\w+)\s+\1\b/gi;
for (const text of ['the the cat', 'a a a b']) {
  console.log(`${JSON.stringify(text)} → ${JSON.stringify(text.replace(repeated, '$1'))}`);
}
console.log('یک بار replace برای «a a a b» کافی نیست؛ باید تا پایدار شدن تکرار شود.');

console.log('');
console.log('=== گروه از match خوانده می‌شود ===');
const m = firstMatch(CASES[5], 'abba');
console.log(`پالندروم abba → گروه ۱: ${JSON.stringify(m[1])} | گروه ۲: ${JSON.stringify(m[2])}`);
