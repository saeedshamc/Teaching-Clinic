'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { CASES, matches, firstMatch } = require('./patterns');

test('مثال‌های مثبت', () => {
  for (const c of CASES) {
    for (const text of c.positives) {
      assert.strictEqual(matches(c, text), true, `${c.pattern} باید «${text}» را بگیرد`);
    }
  }
});

test('مثال‌های منفی', () => {
  for (const c of CASES) {
    for (const text of c.negatives) {
      assert.strictEqual(matches(c, text), false, `${c.pattern} نباید «${text}» را بگیرد`);
    }
  }
});

test('backreference متن را مقایسه می‌کند، نه الگو را', () => {
  assert.strictEqual(/^(\w+) \1$/.test('hello hello'), true);
  assert.strictEqual(/^(\w+) \1$/.test('hello world'), false);
  // بدون backreference، هر دو کلمه قبول می‌شوند.
  assert.strictEqual(/^(\w+) \w+$/.test('hello world'), true);
});

test('مقایسه حساس به حرف بزرگ است', () => {
  assert.strictEqual(/^(\w+) \1$/.test('Hello hello'), false);
  assert.strictEqual(/^(\w+) \1$/i.test('Hello hello'), true);
});

test('$1 در الگو کار نمی‌کند، فقط در جایگزینی', () => {
  assert.strictEqual(/^(\w+) $1$/.test('ab ab'), false);
  assert.strictEqual('hello'.replace(/(\w+)/, '[$1]'), '[hello]');
});

test('backreference نام‌دار در JS', () => {
  assert.strictEqual(/^(?<q>["']).*\k<q>$/.test('"ab"'), true);
  assert.strictEqual(/^(?<q>["']).*\k<q>$/.test('"ab\''), false);
});

test('کمیت‌سنج روی backreference', () => {
  assert.strictEqual(/^(\w)\1{2}$/.test('aaa'), true);
  assert.strictEqual(/^(\w)\1{2}$/.test('aaaa'), false);
});

test('گروه ناموجود در JS خطا نمی‌دهد؛ octal می‌شود', () => {
  assert.strictEqual(new RegExp('(a)\\2').test('a\u0002'), true);
  assert.strictEqual(new RegExp('(a)\\2').test('ab'), false);
});

test('گروه از match قبلی قابل خواندن است', () => {
  const m = firstMatch(CASES[5], 'abba');
  assert.strictEqual(m[1], 'a');
  assert.strictEqual(m[2], 'b');
});
