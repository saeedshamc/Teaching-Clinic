'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { CASES, matches, persianBoundaryDemo } = require('./patterns');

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

test('\\b و \\B مکمل هم‌اند', () => {
  assert.strictEqual(/\bcat\b/.test('cat'), true);
  assert.strictEqual(/\Bcat\B/.test('cat'), false);
  assert.strictEqual(/\Bcat\B/.test('concatenate'), true);
});

test('زیرخط و ارقام کاراکتر واژه‌اند', () => {
  assert.strictEqual(/\bfoo_bar\b/.test('foo_bar'), true);
  assert.strictEqual(/\b42\b/.test('x42'), false);
});

test('در JS مرز واژه برای حروف فارسی کار نمی‌کند', () => {
  const demo = persianBoundaryDemo();
  assert.strictEqual(demo.asciiWordBoundary, true);
  assert.strictEqual(demo.persianWordBoundary, false); // حروف فارسی \w نیستند
});

test('تلهٔ \\b داخل کلاس: backspace', () => {
  assert.strictEqual(persianBoundaryDemo().backspaceInClass, true);
  assert.strictEqual(/[\b]/.test('b'), false);
});
