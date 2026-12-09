'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { parseSize, formatSize, isValidSize } = require('./sizeTag');

test('برچسب ساده', () => {
  assert.deepStrictEqual(parseSize('40B'), { amount: 40, unit: 'B' });
  assert.deepStrictEqual(parseSize('512MB'), { amount: 512, unit: 'MB' });
});

test('اعشار یک یا دو رقم', () => {
  assert.deepStrictEqual(parseSize('1.5GB'), { amount: 1.5, unit: 'GB' });
  assert.deepStrictEqual(parseSize('2.25KB'), { amount: 2.25, unit: 'KB' });
});

test('نقطهٔ بدون رقم', () => {
  assert.deepStrictEqual(parseSize('1.GB'), { amount: 1, unit: 'GB' });
});

test('سه رقم اعشار رد می‌شود', () => {
  assert.strictEqual(parseSize('1.234MB'), null);
});

test('بدون واحد رد می‌شود', () => {
  assert.strictEqual(parseSize('12'), null);
  assert.strictEqual(parseSize('12TB'), null);
});

test('فاصله و حروف کوچک', () => {
  assert.deepStrictEqual(parseSize('  2kb '), { amount: 2, unit: 'KB' });
});

test('عدد منفی رد می‌شود', () => {
  assert.strictEqual(parseSize('-1GB'), null);
});

test('نوشتن برچسب', () => {
  assert.strictEqual(formatSize({ amount: 1.5, unit: 'GB' }), '1.5GB');
  assert.strictEqual(formatSize({ amount: 1, unit: 'B' }), '1B');
  assert.strictEqual(formatSize({ amount: 1.234, unit: 'MB' }), '1.23MB');
});

test('نوشتن با ورودی نادرست', () => {
  assert.strictEqual(formatSize({ amount: -1, unit: 'GB' }), null);
  assert.strictEqual(formatSize({ amount: 1, unit: 'TB' }), null);
  assert.strictEqual(formatSize(null), null);
});

test('رفت و برگشت', () => {
  for (const text of ['1.5GB', '512MB', '40B', '2.25KB']) {
    assert.strictEqual(formatSize(parseSize(text)), text);
  }
});

test('اعتبارسنجی', () => {
  assert.strictEqual(isValidSize('1.5GB'), true);
  assert.strictEqual(isValidSize('1.GB'), true);
  assert.strictEqual(isValidSize('1.234MB'), false);
});
