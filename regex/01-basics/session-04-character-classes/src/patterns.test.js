'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { CASES, matches } = require('./patterns');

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

test('نقیض کلاس خط جدید را هم می‌گیرد (برخلاف نقطه)', () => {
  assert.strictEqual(/[^aeiou]/.test('\n'), true);
  assert.strictEqual(/./.test('\n'), false);
});

test('کلاس دقیقاً یک کاراکتر مصرف می‌کند', () => {
  assert.strictEqual(/^[a-z]$/.test('abc'), false);
  assert.strictEqual(/^[a-z]$/.test('a'), true);
});

test('بازه‌ها به بزرگی و کوچکی حساس‌اند', () => {
  assert.strictEqual(/[a-z]/.test('A'), false);
  assert.strictEqual(/[A-Za-z]/.test('A'), true);
});

test('خط تیره بسته به جایگاه معنای متفاوت دارد', () => {
  assert.strictEqual(/[-a]/.test('-'), true);
  assert.strictEqual(/[a-c]/.test('b'), true);
  assert.strictEqual(/[a\-c]/.test('b'), false);
  assert.strictEqual(/[a\-c]/.test('-'), true);
});

test('کرکرهٔ بسته با escape عضو کلاس می‌شود', () => {
  assert.strictEqual(/[\]]/.test(']'), true);
  assert.strictEqual(/[\]]/.test('x'), false);
});
