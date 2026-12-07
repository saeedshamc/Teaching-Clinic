'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { CASES, matches, showJsAnchors } = require('./patterns');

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

test('در JavaScript، $ فقط انتهای مطلق است', () => {
  // برخلاف Python/PCRE، JavaScript قبل از \n پایانی نمی‌ایستد
  assert.strictEqual(/end$/.test('end'), true);
  assert.strictEqual(/end$/.test('end\n'), false);
  assert.strictEqual(/end$/.test('end\nmore'), false);
  assert.strictEqual(/^end$/.test('end\n'), false);
});

test('بدون m فقط ابتدا و انتهای کل رشته لنگر است', () => {
  assert.strictEqual(/^abc$/m.test('x\nabc'), true);
  assert.strictEqual(/^abc$/.test('x\nabc'), false);
});

test('^$ خط خالی را در خطوط مختلف پیدا می‌کند', () => {
  assert.strictEqual(/^$/m.test('a\n\nb'), true);
  assert.strictEqual(/^$/m.test('ab'), false);
});

test('در JavaScript \\A و \\Z لنگر نیستند', () => {
  const result = showJsAnchors();
  assert.strictEqual(result.backslashAMatchesLetterA, true); // \A همان A است
  assert.strictEqual(result.backslashZMatchesLetterZ, true); // \Z همان Z است
  assert.strictEqual(result.backslashAWithDigitsOnly, false); // «A123» نه «123»
  assert.strictEqual(result.letterAWithDigits, true);
  assert.strictEqual(/^\d+$/.test('123'), true);
});
