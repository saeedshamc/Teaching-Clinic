'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { ANSWERS, literalPattern, findLiteralOccurrences } = require('./solutions');

test('هر پاسخ مثبت‌ها را می‌گیرد و منفی‌ها را رد می‌کند', () => {
  for (const a of ANSWERS) {
    const re = new RegExp(a.pattern);
    for (const text of a.positives) {
      assert.strictEqual(re.test(text), true, `تمرین ${a.id}: «${text}» باید گرفته شود`);
    }
    for (const text of a.negatives) {
      assert.strictEqual(re.test(text), false, `تمرین ${a.id}: «${text}» نباید گرفته شود`);
    }
  }
});

test('پاسخ ۷: escape کامل متاکاراکترها', () => {
  assert.strictEqual(literalPattern('a.b'), 'a\\.b');
  assert.strictEqual(literalPattern('1+1'), '1\\+1');
  assert.strictEqual(literalPattern('[x]'), '\\[x\\]');
  assert.strictEqual(literalPattern('C:\\temp'), 'C:\\\\temp');
  assert.strictEqual(new RegExp(literalPattern('a.b')).test('axb'), false);
});

test('پاسخ ۸: شمارش رخدادهای متنی', () => {
  const text = 'قیمت 1+1=2 و بعد 1+1=3 و در آخر 11=11';
  assert.deepStrictEqual(findLiteralOccurrences(text, '1+1'), [
    { value: '1+1', index: 5 },
    { value: '1+1', index: 17 },
  ]);
  assert.strictEqual(findLiteralOccurrences(text, 'a.b').length, 0);
  assert.deepStrictEqual(findLiteralOccurrences('a.b و axb', 'a.b'), [
    { value: 'a.b', index: 0 },
  ]);
  assert.deepStrictEqual(findLiteralOccurrences('متن', ''), []);
});
