'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { CASES, parseMonth, dollars, letters, scopedCase, firstTag } = require('./patterns');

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

test('گروه نام‌دار', () => {
  assert.deepStrictEqual(parseMonth('2026-12'), { year: '2026', month: '12' });
  assert.strictEqual(parseMonth('2026-1'), null);
});

test('lookbehind دلار', () => {
  assert.deepStrictEqual(dollars('$12 and $3'), ['12', '3']);
  assert.deepStrictEqual(dollars('12$'), []);
});

test('حرف یونیکد', () => {
  assert.strictEqual(letters('سلام'), true);
  assert.strictEqual(letters('a1'), false);
});

test('flag محدود', () => {
  assert.strictEqual(scopedCase('ABc'), true);
  assert.strictEqual(scopedCase('ABC'), false);
});

test('تگ بدون atomic', () => {
  assert.strictEqual(firstTag('<a><b>'), '<a>');
  assert.strictEqual(firstTag('ab'), null);
});
