'use strict';

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { inspect, formatReport } = require('./inspect');

const text = fs.readFileSync(path.join(__dirname, 'sample.txt'), 'utf8');

test('تعداد match هر قاعده درست است', () => {
  const [dates, errors, products] = inspect(text);
  assert.strictEqual(dates.label, 'تاریخ میلادی');
  assert.strictEqual(dates.count, 3);
  assert.strictEqual(errors.count, 1);
  assert.strictEqual(products.count, 3);
});

test('موقعیت اولین match درست است', () => {
  const [dates, errors] = inspect(text);
  assert.strictEqual(text.slice(dates.firstIndex, dates.firstIndex + 10), '2026-12-07');
  assert.strictEqual(errors.firstIndex, text.indexOf('ERROR:'));
});

test('قاعدهٔ بی‌match صفر و نمونهٔ null می‌دهد', () => {
  const [none] = inspect('هیچ تاریخ و کدی اینجا نیست', [
    { label: 'کد محصول', source: 'PRD-\\d\\d\\d', flags: 'g' },
  ]);
  assert.strictEqual(none.count, 0);
  assert.strictEqual(none.firstIndex, -1);
  assert.strictEqual(none.sample, null);
});

test('گزارش قاعدهٔ بی‌match را «بدون match» نشان می‌دهد', () => {
  const rules = [{ label: 'کد محصول', source: 'PRD-\\d\\d\\d', flags: 'g' }];
  const report = formatReport('متن ساده', inspect('متن ساده', rules));
  assert.match(report, /کد محصول \| بدون match/);
});

test('مثال منفی: تاریخ با اسلش گرفته نمی‌شود', () => {
  const [dates] = inspect('2026/12/07', [
    { label: 'تاریخ میلادی', source: '\\d\\d\\d\\d-\\d\\d-\\d\\d', flags: 'g' },
  ]);
  assert.strictEqual(dates.count, 0);
});
