'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { isValid, extract, mask, normalize, rejectReason } = require('../../solutions/solutions');

test('لیست مختلط', () => {
  const list = ['a@b.co', 'bad', 'c@d.org'];
  assert.deepStrictEqual(list.filter(isValid), ['a@b.co', 'c@d.org']);
});

test('استخراج از متن', () => {
  assert.deepStrictEqual(extract('تماس: a@b.co، c@d.org.'), ['a@b.co', 'c@d.org']);
});

test('گزارش پوشیده', () => {
  assert.strictEqual(mask('saeed@example.com'), 's***@example.com');
});

test('نرمال‌سازی', () => {
  assert.strictEqual(normalize('A@Ex.COM'), 'A@ex.com');
});

test('دلیل رد', () => {
  assert.strictEqual(rejectReason('a@b'), 'دامنه');
});
