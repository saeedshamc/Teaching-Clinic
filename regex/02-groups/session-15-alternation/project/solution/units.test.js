'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { parseMeasurement, formatMeters, sumMeasurements } = require('./units');

test('تجزیهٔ عدد و واحد', () => {
  assert.deepStrictEqual(parseMeasurement('10km'), { value: 10, unit: 'km', meters: 10000 });
  assert.deepStrictEqual(parseMeasurement('3.5mi'), {
    value: 3.5,
    unit: 'mi',
    meters: 5632.704,
  });
});

test('فاصلهٔ اختیاری', () => {
  assert.strictEqual(parseMeasurement('10 km').meters, 10000);
  assert.strictEqual(parseMeasurement('  12ft  ').unit, 'ft');
});

test('واحد نامعتبر', () => {
  assert.strictEqual(parseMeasurement('10ly'), null);
  assert.strictEqual(parseMeasurement('km10'), null);
  assert.strictEqual(parseMeasurement(''), null);
  assert.strictEqual(parseMeasurement('10'), null);
});

test('قالب‌بندی با یک رقم اعشار', () => {
  assert.strictEqual(formatMeters(5632.704), '5632.7 m');
  assert.strictEqual(formatMeters(10000), '10000 m');
});

test('جمع', () => {
  const report = sumMeasurements(['1km', '500m']);
  assert.strictEqual(report.totalMeters, 1500);
  assert.strictEqual(report.text, '1500 m');
  assert.strictEqual(report.failed, 0);
});

test('جمع با ورودی نامعتبر', () => {
  const report = sumMeasurements(['1km', 'bad']);
  assert.strictEqual(report.totalMeters, 1000);
  assert.strictEqual(report.failed, 1);
});

test('backtracking شاخهٔ درست را پیدا می‌کند', () => {
  // unit با m شروع می‌شود، ولی $ باعث می‌شود موتور km را امتحان کند.
  assert.strictEqual(parseMeasurement('2km').unit, 'km');
  assert.strictEqual(/^(?<u>m|km)$/.test('km'), true);
});
