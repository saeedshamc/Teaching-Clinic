'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { CASES, matches, atomicAlternation } = require('./patterns');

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

test('گروه اتمیک در JS نیست', () => {
  assert.throws(() => new RegExp('(?>a)'), /Invalid group/);
});

test('معادل اتمیک روی alternation', () => {
  assert.strictEqual(atomicAlternation('abc'), false);
  assert.strictEqual(atomicAlternation('ac'), true);
  assert.strictEqual(/^(?:a|ab)c$/.test('abc'), true);
});

test('معادل اتمیک روی کلاس نقیض', () => {
  assert.strictEqual(/^"(?=([^"]*))\1"$/.test('"abc"'), true);
  assert.strictEqual(/^"(?=([^"]*))\1"$/.test('"a"b"'), false);
});

test('معادل اتمیک شمارهٔ گروه‌ها را جابه‌جا می‌کند', () => {
  const m = /^(?=(\w+))\1@(?=(\w+))\2$/.exec('a@b');
  assert.deepStrictEqual(m.slice(1), ['a', 'b']);
});

test('لنگر با معادل اتمیک هم لازم است', () => {
  assert.strictEqual(/^(?=(a+))\1b$/.test('aaab'), true);
  assert.strictEqual(/(?=(a+))\1b/.test('aaaabx'), true);
});
