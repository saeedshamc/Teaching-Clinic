'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  CASES,
  fullDigits,
  firstNumber,
  pairsNamed,
  replaceNumbers,
  splitLimited,
  escapedLiteral,
  matchVsSearch,
} = require('./patterns');

test('شش الگو تعریف شده است', () => {
  assert.strictEqual(CASES.length, 6);
});

CASES.forEach((c, i) => {
  test(`الگوی ${i + 1}: ${c.name}`, () => {
    for (const value of c.positives) {
      assert.strictEqual(new RegExp(c.pattern, c.flags).test(value), true, `مثبت: ${value}`);
    }
    for (const value of c.negatives) {
      assert.strictEqual(new RegExp(c.pattern, c.flags).test(value), false, `منفی: ${value}`);
    }
  });
});

test('match در JS هم لنگر دارد', () => {
  assert.deepStrictEqual(matchVsSearch('ab12'), { match: null, search: '12' });
  assert.deepStrictEqual(matchVsSearch('12ab'), { match: '12', search: '12' });
});

test('تطابق کامل', () => {
  assert.strictEqual(fullDigits('123'), true);
  assert.strictEqual(fullDigits('123a'), false);
  assert.strictEqual(fullDigits(''), false);
});

test('اولین عدد', () => {
  assert.deepStrictEqual(firstNumber('ab12cd'), { match: '12', index: 2 });
  assert.strictEqual(firstNumber('abcd'), null);
});

test('جفت نام‌دار با span', () => {
  assert.deepStrictEqual(pairsNamed('a=1 x=22'), [
    { key: 'a', value: '1', span: [0, 3] },
    { key: 'x', value: '22', span: [4, 8] },
  ]);
});

test('replace با تابع', () => {
  assert.strictEqual(replaceNumbers('a1b2'), 'a2b3');
  assert.strictEqual(replaceNumbers('abc'), 'abc');
});

test('split با حد', () => {
  assert.deepStrictEqual(splitLimited('a,b,c', 1), ['a', 'b,c']);
  assert.deepStrictEqual(splitLimited('a,b,c', 2), ['a,b', 'c']);
  assert.deepStrictEqual(splitLimited('a,b,c', 0), ['a,b,c']);
  assert.deepStrictEqual(splitLimited('a,b,c', 2), ['a,b', 'c']);
});

test('escape برای متن خاص', () => {
  assert.strictEqual(escapedLiteral('a.b'), true);
  assert.strictEqual(escapedLiteral('a+b(c)'), true);
  assert.strictEqual(/^a\.b$/.test('axb'), false);
});
