'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { CASES, isDigits, isIdentifier, isPet, isRange, stripDigits } = require('./patterns');

test('شش الگو تعریف شده است', () => {
  assert.strictEqual(CASES.length, 6);
});

CASES.forEach((c, i) => {
  test(`الگوی ${i + 1}: ${c.name}`, () => {
    for (const value of c.positives) {
      assert.strictEqual(new RegExp(c.pattern, c.flags).test(value), true, `مثبت: ${value}`);
    }
    for (const value of c.negatives) {
      assert.strictEqual(new RegExp(c.pattern, c.flags).test(value), false, `منفی: ${value}`);
    }
  });
});

test('رقم', () => {
  assert.strictEqual(isDigits('0123'), true);
  assert.strictEqual(isDigits('12a'), false);
});

test('شناسه', () => {
  assert.strictEqual(isIdentifier('_x1'), true);
  assert.strictEqual(isIdentifier('1ab'), false);
});

test('حيوان', () => {
  assert.strictEqual(isPet('dog'), true);
  assert.strictEqual(isPet('cow'), false);
});

test('بازه', () => {
  assert.strictEqual(isRange('12'), true);
  assert.strictEqual(isRange('1'), false);
});

test('حذف رقم مانند sed', () => {
  assert.strictEqual(stripDigits('a1b22'), 'ab');
  assert.strictEqual(stripDigits('abc'), 'abc');
});
