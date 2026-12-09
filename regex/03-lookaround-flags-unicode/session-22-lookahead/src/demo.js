'use strict';

const { CASES, matches, firstMatch, peekGroups, passwordOk } = require('./patterns');

console.log('=== جلسهٔ ۲۲: lookahead ===');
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

console.log('=== lookahead چیزی مصرف نمی‌کند ===');
for (const p of [/\d+(?=px)/, /foo(?=bar)/, /(?=ab)a/]) {
  console.log(`${p} → ${JSON.stringify(firstMatch(p.source, p.source.includes('px') ? '12px 34em' : 'foobar'))}`);
}
console.log(`'abcabc'.replace(/(?=abc)/g, '-') → ${JSON.stringify('abcabc'.replace(/(?=abc)/g, '-'))}`);

console.log('');
console.log('=== تلهٔ lookahead منفی ===');
for (const p of [/\d+(?!px)/, /\d+(?![\dpx])/, /\d+\b(?!px)/]) {
  console.log(`${p} روی '12px 34em' → ${JSON.stringify(firstMatch(p.source, '12px 34em'))}`);
}

console.log('');
console.log('=== گروه داخل lookahead ===');
console.log(JSON.stringify(peekGroups(/(?=(\d+))\d/.source, '123')));
console.log('گروه پر می‌شود، ولی تطابق فقط یک رقم است.');

console.log('');
console.log('=== رمز با دو شرط ===');
for (const text of ['abc12345', 'abcdefgh', '12345678', 'abc123']) {
  console.log(`${JSON.stringify(text)} → ${passwordOk(text)}`);
}

console.log('');
console.log('=== نقطه و خط جدید ===');
console.log(String.raw`/.{8,}$/ روی 'abc12345\n' → ${/^(?=.*[a-z])(?=.*\d).{8,}$/.test('abc12345\n')}`);
console.log(String.raw`/[\s\S]{8,}$/ روی 'abc12345\n' → ${/^(?=.*[a-z])(?=.*\d)[\s\S]{8,}$/.test('abc12345\n')}`);

console.log('');
console.log('=== lookahead در replace ===');
console.log(`'aaa'.replace(/a(?=a)/g, '-') → ${JSON.stringify('aaa'.replace(/a(?=a)/g, '-'))}`);
console.log(`'fooBar'.replace(/(?=[A-Z])/g, '-') → ${JSON.stringify('fooBar'.replace(/(?=[A-Z])/g, '-'))}`);
