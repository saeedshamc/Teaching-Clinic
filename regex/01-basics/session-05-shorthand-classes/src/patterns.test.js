'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { CASES, matches, shorthandOf } = require('./patterns');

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

test('\\d فقط ارقام اسکی است', () => {
  assert.strictEqual(/\d/.test('7'), true);
  assert.strictEqual(/\d/.test('۱'), false); // رقم فارسی
  assert.strictEqual(/\d/.test('٣'), false); // رقم عربی
});

test('\\w حروف فارسی را نمی‌گیرد', () => {
  assert.strictEqual(/\w/.test('پ'), false);
  assert.strictEqual(/\w/.test('_'), true);
  assert.strictEqual(/\w/.test('-'), false);
});

test('\\s همهٔ انواع فاصله را می‌گیرد', () => {
  for (const ch of [' ', '\t', '\n', '\r', '\f', '\v']) {
    assert.strictEqual(/\s/.test(ch), true, `\\s باید ${JSON.stringify(ch)} را بگیرد`);
  }
  assert.strictEqual(/\s/.test('\u00a0'), true); // NBSP هم در JS جزو \s است
});

test('shorthandOf برای کاراکترهای نمونه', () => {
  assert.deepStrictEqual(shorthandOf('7'), { d: true, w: true, s: false });
  assert.deepStrictEqual(shorthandOf('a'), { d: false, w: true, s: false });
  assert.deepStrictEqual(shorthandOf('-'), { d: false, w: false, s: false });
  assert.deepStrictEqual(shorthandOf(' '), { d: false, w: false, s: true });
  assert.deepStrictEqual(shorthandOf('پ'), { d: false, w: false, s: false });
});
