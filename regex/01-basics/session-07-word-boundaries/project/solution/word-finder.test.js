'use strict';

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { findWholeWord, highlight, formatReport } = require('./word-finder');

const text = fs.readFileSync(path.join(__dirname, 'sample.txt'), 'utf8');

test('کلمهٔ مستقل پیدا می‌شود، نه بخشی از کلمهٔ دیگر', () => {
  const { hits } = findWholeWord(text, 'cat');
  assert.strictEqual(hits.length, 3);
  assert.deepStrictEqual(hits.map((h) => h.line), [2, 4, 5]);
});

test('cats و concatenate پیدا نمی‌شوند', () => {
  assert.strictEqual(findWholeWord(text, 'cats').hits.length, 1);
  assert.strictEqual(findWholeWord(text, 'concatenate').hits.length, 1);
  const { hits } = findWholeWord('concatenate only', 'cat');
  assert.strictEqual(hits.length, 0);
});

test('موقعیت مطلق در متن است، نه در خط', () => {
  const { hits } = findWholeWord('xx\nxx cat', 'cat');
  assert.deepStrictEqual(hits, [{ index: 6, line: 2 }]);
});

test('کلمهٔ فارسی در JS پشتیبانی نمی‌شود', () => {
  const result = findWholeWord('سلام دنیا', 'سلام');
  assert.strictEqual(result.supported, false);
  assert.match(result.reason, /کاراکتر واژه/);
  assert.match(formatReport('سلام دنیا', 'سلام'), /هشدار:/);
});

test('نشانه‌گذاری فقط کلمهٔ مستقل را می‌گیرد', () => {
  assert.strictEqual(highlight('a cat concatenate', 'cat'), 'a [cat] concatenate');
});
