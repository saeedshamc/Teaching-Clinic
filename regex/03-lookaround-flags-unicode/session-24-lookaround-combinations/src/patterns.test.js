'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  CASES,
  matches,
  firstMatch,
  overlappingPairs,
  separateUnits,
  splitAtBorder,
} = require('./patterns');

test('شش الگو تعریف شده است', () => {
  assert.strictEqual(CASES.length, 6);
});

CASES.forEach((c, i) => {
  test(`الگوی ${i + 1}: ${c.name}`, () => {
    for (const text of c.positives) {
      assert.strictEqual(matches(c, text), true, `مثبت: ${text}`);
    }
    for (const text of c.negatives) {
      assert.strictEqual(matches(c, text), false, `منفی: ${text}`);
    }
  });
});

test('دلار کامل بدون سنت', () => {
  assert.deepStrictEqual(firstMatch('(?<=\\$)\\d+(?=\\.\\d{2})', '$12.50'), { match: '12', index: 1 });
  assert.strictEqual(firstMatch('(?<=\\$)\\d+(?=\\.\\d{2})', '$12.5'), null);
});

test('سه رقم دقیق', () => {
  assert.deepStrictEqual(firstMatch('(?<!\\d)\\d{3}(?!\\d)', '1234 567'), { match: '567', index: 5 });
  assert.strictEqual(firstMatch('(?<!\\d)\\d{3}(?!\\d)', '1234'), null);
});

test('جفت‌های هم‌پوشان', () => {
  assert.deepStrictEqual(overlappingPairs('abcd'), ['ab', 'bc', 'cd']);
  assert.deepStrictEqual(overlappingPairs('ab'), ['ab']);
  assert.deepStrictEqual(overlappingPairs('a'), []);
});

test('جدا کردن واحد', () => {
  assert.strictEqual(separateUnits('10px 20em'), '10 px 20 em');
  assert.strictEqual(separateUnits('abc'), 'abc');
  assert.strictEqual(separateUnits(''), '');
});

test('بریدن در مرز', () => {
  assert.deepStrictEqual(splitAtBorder('10px'), ['10', 'px']);
  assert.deepStrictEqual(splitAtBorder('10'), ['10']);
  assert.deepStrictEqual(splitAtBorder('px10'), ['px10']);
});

test('تطابق خالی جایگاه می‌دهد', () => {
  assert.deepStrictEqual(firstMatch('(?<=\\w)(?=\\w)', 'ab'), { match: '', index: 1 });
  assert.strictEqual(firstMatch('(?<=\\w)(?=\\w)', 'a b'), null);
});
