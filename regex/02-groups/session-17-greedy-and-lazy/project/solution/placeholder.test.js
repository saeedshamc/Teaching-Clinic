'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { findPlaceholders, fill } = require('./placeholder');

test('پیدا کردن کلیدها', () => {
  assert.deepStrictEqual(findPlaceholders('سلام {{name}}، سفارش {{id}} آماده است'), ['name', 'id']);
  assert.deepStrictEqual(findPlaceholders('بدون placeholder'), []);
});

test('فاصلهٔ داخل placeholder trim می‌شود', () => {
  assert.deepStrictEqual(findPlaceholders('{{ name }}'), ['name']);
  assert.strictEqual(fill('{{ name }}', { name: 'علی' }).text, 'علی');
});

test('جایگزینی همه', () => {
  const result = fill('{{a}}-{{b}}', { a: 1, b: 2 });
  assert.strictEqual(result.text, '1-2');
  assert.strictEqual(result.replaced, 2);
  assert.deepStrictEqual(result.missing, []);
});

test('کلید ناموجود دست‌نخورده می‌ماند', () => {
  const result = fill('سلام {{name}}', {});
  assert.strictEqual(result.text, 'سلام {{name}}');
  assert.deepStrictEqual(result.missing, ['name']);
  assert.strictEqual(result.replaced, 0);
});

test('کلید ناموجود تکراری یک بار گزارش می‌شود', () => {
  const result = fill('{{x}} {{x}}', {});
  assert.deepStrictEqual(result.missing, ['x']);
});

test('حریص همه را یک placeholder می‌بیند', () => {
  const greedy = /\{\{(.+)\}\}/.exec('{{a}} و {{b}}');
  assert.strictEqual(greedy[1], 'a}} و {{b');
});

test('تنبل دو placeholder جدا می‌بیند', () => {
  assert.deepStrictEqual(findPlaceholders('{{a}} و {{b}}'), ['a', 'b']);
});
