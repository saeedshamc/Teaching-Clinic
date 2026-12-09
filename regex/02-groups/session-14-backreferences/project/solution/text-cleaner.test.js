'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { findRepeated, collapseOnce, collapseAll, countWords, report } = require('./text-cleaner');

test('پیدا کردن تکرارها', () => {
  assert.deepStrictEqual(findRepeated('the the cat sat sat down'), ['the', 'sat']);
  assert.deepStrictEqual(findRepeated('no repeats here'), []);
  assert.deepStrictEqual(findRepeated('a a a b'), ['a']);
});

test('حساس به حرف بزرگ نیست', () => {
  assert.deepStrictEqual(findRepeated('The the cat'), ['The']);
  assert.strictEqual(collapseOnce('The the cat'), 'The cat');
});

test('یک پاس', () => {
  assert.strictEqual(collapseOnce('the the cat sat sat down'), 'the cat sat down');
  assert.strictEqual(collapseOnce('a a a b'), 'a a b');
});

test('تا پایدار شدن', () => {
  const result = collapseAll('a a a b');
  assert.strictEqual(result.text, 'a b');
  assert.strictEqual(result.passes, 2);
  assert.strictEqual(result.changed, true);
});

test('متن بدون تکرار یک پاس صفر می‌دهد', () => {
  const result = collapseAll('clean text');
  assert.strictEqual(result.text, 'clean text');
  assert.strictEqual(result.passes, 0);
  assert.strictEqual(result.changed, false);
});

test('گزارش', () => {
  const result = report('the the cat sat sat down');
  assert.strictEqual(result.removed, 2);
  assert.deepStrictEqual(result.words, ['the', 'sat']);
  assert.strictEqual(result.text, 'the cat sat down');
  assert.strictEqual(result.passes, 1);
});

test('شمارش کلمه‌ها', () => {
  assert.strictEqual(countWords('  a  b   c '), 3);
  assert.strictEqual(countWords(''), 0);
});
