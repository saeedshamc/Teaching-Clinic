'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { CASES, matches } = require('./patterns');

test('هر الگو مثال‌های مثبت را پیدا می‌کند', () => {
  for (const c of CASES) {
    for (const text of c.positives) {
      assert.strictEqual(
        matches(c, text),
        true,
        `الگوی «${c.pattern}» باید در «${text}» match شود`,
      );
    }
  }
});

test('هر الگو مثال‌های منفی را پیدا نمی‌کند', () => {
  for (const c of CASES) {
    for (const text of c.negatives) {
      assert.strictEqual(
        matches(c, text),
        false,
        `الگوی «${c.pattern}» نباید در «${text}» match شود`,
      );
    }
  }
});

test('متن ثابت فقط همان رشته را می‌گیرد', () => {
  const re = new RegExp('cat');
  assert.strictEqual(re.test('concatenate'), true);
  assert.strictEqual(re.test('dog'), false);
});

test('نقطه یک کاراکتر مصرف می‌کند', () => {
  const re = new RegExp('c.t');
  assert.strictEqual(re.test('ct'), false);
  assert.strictEqual(re.test('coat'), false);
});

test('جستجوی ساده برای 1+1 نیاز به escape دارد', () => {
  const text = '1+1=2';
  // بدون escape معنای الگو «یک یا چند 1 و بعد یک 1» است:
  assert.strictEqual(new RegExp('1+1').test('111'), true);
  assert.strictEqual(new RegExp('1+1').test(text), false);
  // با escape، الگو دقیقاً همان رشتهٔ متنی «1+1» را می‌گیرد:
  assert.strictEqual(new RegExp('1\\+1').test('111'), false);
  assert.strictEqual(new RegExp('1\\+1').test(text), true);
});
