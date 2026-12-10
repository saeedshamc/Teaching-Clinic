'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  CASES,
  firstMatch,
  isLetterString,
  isArabicString,
  countLetters,
  lettersAndDigits,
} = require('./patterns');

test('شش الگو تعریف شده است', () => {
  assert.strictEqual(CASES.length, 6);
});

CASES.forEach((c, i) => {
  test(`الگوی ${i + 1}: ${c.name}`, () => {
    for (const text of c.positives) {
      assert.strictEqual(new RegExp(c.pattern, c.flags).test(text), true, `مثبت: ${text}`);
    }
    for (const text of c.negatives) {
      assert.strictEqual(new RegExp(c.pattern, c.flags).test(text), false, `منفی: ${text}`);
    }
  });
});

test('property بدون flag u معنی ندارد', () => {
  assert.strictEqual(/\p{L}/.test('p{L}'), true);
  assert.strictEqual(/\p{L}/u.test('سلام'), true);
  assert.strictEqual(/\p{L}/u.test('123'), false);
});

test('رشتهٔ حروف', () => {
  assert.strictEqual(isLetterString('سلام'), true);
  assert.strictEqual(isLetterString('abc'), true);
  assert.strictEqual(isLetterString('ab1'), false);
  assert.strictEqual(isLetterString(''), false);
});

test('رشتهٔ عربی', () => {
  assert.strictEqual(isArabicString('سلام'), true);
  assert.strictEqual(isArabicString('hello'), false);
});

test('شمارش حرف‌ها', () => {
  assert.strictEqual(countLetters('a1ب!😀'), 2);
  assert.strictEqual(countLetters(''), 0);
  assert.strictEqual(countLetters('123'), 0);
});

test('حذف غیر حرف و رقم', () => {
  assert.strictEqual(lettersAndDigits('a1 ب!'), 'a1ب');
  assert.strictEqual(lettersAndDigits('абв'), 'абв');
  assert.strictEqual(lettersAndDigits('😀'), '');
});

test('firstMatch یک حرف یونیکد را پیدا می‌کند', () => {
  assert.deepStrictEqual(firstMatch('\\p{L}+', 'u', '12اب'), { match: 'اب', index: 2 });
  assert.strictEqual(firstMatch('\\p{L}+', 'u', '123'), null);
});
