'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { CASES, matches, textToPattern } = require('./patterns');

test('مثال‌های مثبت', () => {
  for (const c of CASES) {
    for (const text of c.positives) {
      assert.strictEqual(matches(c, text), true, `${c.pattern} باید «${JSON.stringify(text)}» را بگیرد`);
    }
  }
});

test('مثال‌های منفی', () => {
  for (const c of CASES) {
    for (const text of c.negatives) {
      assert.strictEqual(matches(c, text), false, `${c.pattern} نباید «${JSON.stringify(text)}» را بگیرد`);
    }
  }
});

test('نقطه خط جدید را نمی‌گیرد، dotAll می‌گیرد', () => {
  assert.strictEqual(/a.b/.test('a\nb'), false);
  assert.strictEqual(/a.b/s.test('a\nb'), true);
  assert.strictEqual(/a[\s\S]b/.test('a\nb'), true);
});

test('نقطه یک کاراکتر است، نه صفر یا دو', () => {
  assert.strictEqual(/a.b/.test('ab'), false);
  assert.strictEqual(/a.b/.test('axxb'), false);
  assert.strictEqual(/a.b/.test('axb'), true);
});

test('کاراکترهای خط‌جدید در JS بیش از \\n هستند', () => {
  assert.strictEqual(/a.b/.test('a\rb'), false);
  assert.strictEqual(/a.b/.test('a\u2028b'), false);
});

test('textToPattern متن چندخطی را متنی می‌کند', () => {
  const text = 'a.b\nc*d';
  const pattern = textToPattern(text);
  assert.strictEqual(new RegExp(pattern).test(text), true);
  assert.strictEqual(new RegExp(pattern).test('axb\nc*d'), false);
  assert.match(pattern, /\\n/);
});
