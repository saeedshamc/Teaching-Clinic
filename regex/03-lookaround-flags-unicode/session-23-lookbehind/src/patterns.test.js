'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { CASES, matches, firstMatch, behindGroups, thousands, fixDates } = require('./patterns');

test('شش الگو تعریف شده است', () => {
  assert.strictEqual(CASES.length, 6);
});

CASES.forEach((c, i) => {
  test(`الگوی ${i + 1}: ${c.name}`, () => {
    for (const text of c.positives) {
      assert.strictEqual(matches(c, text), true, `مثبت: ${text}`);
    }
    for (const text of c.negatives) {
      assert.strictEqual(matches(c, text), false, `منفی: ${text}`);
    }
  });
});

test('lookbehind چیزی از قبل مصرف نمی‌کند', () => {
  assert.strictEqual(firstMatch('(?<=px)\\d+', '12px34'), '34');
  assert.strictEqual(firstMatch('(?<!px)\\d+', '12px34'), '12');
  assert.strictEqual(firstMatch('(?<=ab)d', 'abd'), 'd');
});

test('مبلغ با علامت دلار', () => {
  assert.strictEqual(firstMatch('(?<=\\$)\\d+(?:\\.\\d+)?', '$12.50'), '12.50');
  assert.strictEqual(firstMatch('(?<=\\$)\\d+(?:\\.\\d+)?', '$7'), '7');
  assert.strictEqual(firstMatch('(?<=\\$)\\d+(?:\\.\\d+)?', '12.50$'), null);
});

test('گروه در lookbehind با طول متغیر در JS مجاز است', () => {
  assert.deepStrictEqual(behindGroups('(?<=(\\d+))\\d', '123'), {
    match: '2',
    groups: ['1'],
  });
});

test('JS lookbehind با alternation با طول متفاوت کار می‌کند', () => {
  assert.strictEqual(firstMatch('(?<=a|bc)d', 'bcd'), 'd');
  assert.strictEqual(firstMatch('(?<=a|bc)d', 'ad'), 'd');
});

test('درج جداکنندهٔ هزار', () => {
  assert.strictEqual(thousands('1234567'), '1,234,567');
  assert.strictEqual(thousands('123'), '123');
  assert.strictEqual(thousands('12'), '12');
  assert.strictEqual(thousands(''), '');
});

test('اصلاح تاریخ فقط بین دو رقم', () => {
  assert.strictEqual(fixDates('2024-01-02'), '2024/01/02');
  assert.strictEqual(fixDates('a-1'), 'a-1');
  assert.strictEqual(fixDates('1-2-3'), '1/2/3');
});

test('کمیت روی lookbehind خطا می‌دهد', () => {
  assert.throws(() => new RegExp('(?<=x)?y'), /Invalid quantifier/);
});

test('\\K در JS پشتیبانی نمی‌شود', () => {
  assert.strictEqual(firstMatch('^\\K\\w+', 'ab'), null);
});
