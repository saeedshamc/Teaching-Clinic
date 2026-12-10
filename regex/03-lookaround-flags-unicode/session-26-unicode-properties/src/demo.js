'use strict';

const {
  CASES,
  firstMatch,
  isLetterString,
  isArabicString,
  countLetters,
  lettersAndDigits,
} = require('./patterns');

console.log('=== جلسهٔ ۲۶: Unicode و propertyها ===');
console.log(`تعداد الگوها: ${CASES.length}`);
console.log('');

CASES.forEach((c, i) => {
  console.log(`[${i + 1}] ${c.name}`);
  console.log(`    الگو: /${c.pattern}/${c.flags}`);
  for (const text of c.positives) {
    console.log(`    ✓ ${JSON.stringify(text)} → ${new RegExp(c.pattern, c.flags).test(text)}`);
  }
  for (const text of c.negatives) {
    console.log(`    ✗ ${JSON.stringify(text)} → ${new RegExp(c.pattern, c.flags).test(text)}`);
  }
  console.log(`    نکته: ${c.note}`);
  console.log('');
});

console.log('=== بدون u، property معنی ندارد ===');
console.log(`/\\p{L}/.test("p{L}") → ${/\p{L}/.test('p{L}')}`);
console.log(`/\\p{L}/.test("سلام") → ${/\p{L}/.test('سلام')}`);
console.log(`/\\p{L}/u.test("سلام") → ${/\p{L}/u.test('سلام')}`);

console.log('');
console.log('=== property در وسط الگو ===');
for (const text of ['12اب34', '123']) {
  console.log(`${JSON.stringify(text)} → ${JSON.stringify(firstMatch('\\p{L}+', 'u', text))}`);
}

console.log('');
console.log('=== شمارش حرف‌ها ===');
for (const text of ['a1ب!😀', '123', '']) {
  console.log(`${JSON.stringify(text)} → ${countLetters(text)}`);
}

console.log('');
console.log('=== نگه داشتن حرف و رقم ===');
for (const text of ['a1 ب!', 'абв', '😀']) {
  console.log(`${JSON.stringify(text)} → ${JSON.stringify(lettersAndDigits(text))}`);
}

console.log('');
console.log('=== رشتهٔ حروف و رشتهٔ عربی ===');
console.log(`isLetterString('Ünïcode') → ${isLetterString('Ünïcode')}`);
console.log(`isLetterString('ab1') → ${isLetterString('ab1')}`);
console.log(`isArabicString('مرحبا') → ${isArabicString('مرحبا')}`);
console.log(`isArabicString('hello') → ${isArabicString('hello')}`);
