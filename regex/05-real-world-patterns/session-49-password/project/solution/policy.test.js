'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { report, rate, mask, hasRepeats } = require('../../solutions/solutions');

test('رمز ضعیف', () => {
  assert.strictEqual(report('abc').valid, false);
  assert.strictEqual(report('abcdefgh').rating, 'weak');
});

test('رمز متوسط', () => {
  assert.strictEqual(rate('Abcdefg1'), 'good');
});

test('پیام فارسی', () => {
  assert.deepStrictEqual(report('abc').messages.length, 4);
});

test('فاصله در رمز', () => {
  assert.strictEqual(report('Abc def1!').spaces, true);
  assert.strictEqual(report('Abc def1!').valid, false);
});

test('تکرار', () => {
  assert.strictEqual(hasRepeats('111aaaa'), true);
});

test('پوشاندن', () => {
  assert.strictEqual(mask('Abcdef1!'), 'A******!');
});
