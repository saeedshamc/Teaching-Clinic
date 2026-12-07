'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { CASES, matches, findAll, escapeRegExp } = require('./patterns');

test('مثال‌های مثبت match می‌شوند', () => {
  for (const c of CASES) {
    for (const text of c.positives) {
      assert.strictEqual(matches(c, text), true, `${c.pattern} باید «${text}» را بگیرد`);
    }
  }
});

test('مثال‌های منفی match نمی‌شوند', () => {
  for (const c of CASES) {
    for (const text of c.negatives) {
      assert.strictEqual(matches(c, text), false, `${c.pattern} نباید «${text}» را بگیرد`);
    }
  }
});

test('نقطهٔ بدون escape هر کاراکتری را می‌گیرد', () => {
  assert.strictEqual(new RegExp('a.b').test('axb'), true);
  assert.strictEqual(new RegExp('a\\.b').test('axb'), false);
  assert.strictEqual(new RegExp('a.b').test('a\nb'), false);
});

test('findAll موقعیت‌ها را درست می‌دهد', () => {
  const found = findAll({ pattern: '\\$\\d\\d', flags: 'g' }, 'a $42 b $99');
  assert.deepStrictEqual(found, [
    { value: '$42', index: 2 },
    { value: '$99', index: 8 },
  ]);
});

test('escapeRegExp ورودی کاربر را بی‌خطر می‌کند', () => {
  const userInput = '1+1=2 (تست) [ok] $5.00';
  const re = new RegExp(escapeRegExp(userInput));
  assert.strictEqual(re.test(userInput), true);
  assert.strictEqual(re.test('1+1=2'), false);
  assert.strictEqual(escapeRegExp('a.b'), 'a\\.b');
  assert.strictEqual(escapeRegExp('C:\\temp'), 'C:\\\\temp');
});

test('الگوی escape‌شده برای همهٔ متاکاراکترها کار می‌کند', () => {
  const meta = '^$.*+?()[]{}|\\';
  const re = new RegExp(escapeRegExp(meta));
  assert.strictEqual(re.test(meta), true);
  assert.strictEqual(re.test('abc'), false);
});
