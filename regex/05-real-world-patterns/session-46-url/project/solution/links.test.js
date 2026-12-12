'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { isValid, extract, stripTracking, normalize, dedupe, hostOf } = require('../../solutions/solutions');

test('فیلتر معتبر', () => {
  const raw = ['https://a.com', 'ftp://b.com', 'http://c.io/x'];
  assert.deepStrictEqual(raw.filter(isValid), ['https://a.com', 'http://c.io/x']);
});

test('استخراج', () => {
  assert.deepStrictEqual(extract('a https://a.com/x b http://b.io'), ['https://a.com/x', 'http://b.io']);
});

test('حذف ردیاب', () => {
  assert.strictEqual(stripTracking('https://a.com/?fbclid=1&id=2'), 'https://a.com/?id=2');
});

test('نرمال‌سازی', () => {
  assert.strictEqual(normalize('HTTPS://A.com:443'), 'https://a.com/');
});

test('تکراری‌ها', () => {
  assert.deepStrictEqual(dedupe(['https://a.com/?utm_source=1', 'https://a.com/']), ['https://a.com/']);
});

test('میزبان', () => {
  assert.strictEqual(hostOf('https://A.B.com/x'), 'a.b.com');
});
