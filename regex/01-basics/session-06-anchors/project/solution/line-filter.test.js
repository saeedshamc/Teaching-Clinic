'use strict';

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { analyze, formatReport } = require('./line-filter');

const text = fs.readFileSync(path.join(__dirname, 'sample.txt'), 'utf8');

test('تحلیل فایل نمونه', () => {
  const result = analyze(text);
  assert.strictEqual(result.total, 6);
  assert.deepStrictEqual(result.getLines, [1, 3]);
  assert.deepStrictEqual(result.okLines, [1, 3]);
  assert.deepStrictEqual(result.blankLines, [4]);
});

test('GET در میانهٔ خط گرفته نمی‌شود', () => {
  const result = analyze('POST /x GET /y 200\nGET /z 200');
  assert.deepStrictEqual(result.getLines, [2]);
});

test('2001 پایان با 200 حساب نمی‌شود', () => {
  const result = analyze('GET /a 2001\nGET /b 200');
  assert.deepStrictEqual(result.okLines, [2]);
});

test('گزارش خطوط خالی', () => {
  const report = formatReport(analyze('a\n\nb'));
  assert.match(report, /خطوط خالی: خط 2/);
});

test('فایل بدون خط جدید پایانی', () => {
  const result = analyze('GET /a 200');
  assert.strictEqual(result.total, 1);
  assert.deepStrictEqual(result.getLines, [1]);
});
