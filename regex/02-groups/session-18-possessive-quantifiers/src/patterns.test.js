'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { CASES, matches, atomicQuoted } = require('./patterns');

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

test('JavaScript کمیت‌سنج possessive ندارد', () => {
  for (const pattern of ['a*+', 'a++', 'a?+', 'a{1,2}+', '(?:ab)++']) {
    assert.throws(() => new RegExp(pattern), /Nothing to repeat/, pattern);
  }
});

test('معادل اتمیک با lookahead', () => {
  assert.strictEqual(atomicQuoted('"abc"'), false);
  assert.strictEqual(atomicQuoted('""'), false);
  assert.strictEqual(/^"(.*)"$/.test('"abc"'), true);
});

test('معادل اتمیک روی رقم کار می‌کند', () => {
  assert.strictEqual(/^(?=(\d+))\1$/.test('123'), true);
  assert.strictEqual(/^(?=(\d+))\1$/.test('12a'), false);
});

test('possessive در JS فقط خطا می‌دهد، نه معنی دیگر', () => {
  // الگوی possessive را نمی‌شود به‌صورت literal نوشت؛ فایل در زمان بارگذاری می‌شکند.
  assert.throws(() => new RegExp('^".*+"$'), /Nothing to repeat/);
});
