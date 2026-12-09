'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { CASES, matches, named } = require('./patterns');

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

test('گروه‌های نام‌دار با کلید خوانده می‌شوند', () => {
  // شیء groups پروتوتایپ null دارد، پس با spread به شیء معمولی تبدیل می‌شود.
  assert.deepStrictEqual({ ...named(CASES[0], '2024-07-15') }, { year: '2024', month: '07', day: '15' });
  assert.strictEqual(named(CASES[0], '2024-7-15'), null);
});

test('گروه نام‌دار شماره هم دارد', () => {
  const m = /^(?<year>\d{4})-(?<month>\d{2})$/.exec('2024-07');
  assert.deepStrictEqual(m.slice(1), ['2024', '07']);
  assert.strictEqual(m.groups.year, m[1]);
});

test('گروه نام‌دار اختیاری undefined است، ولی کلیدش هست', () => {
  const g = named(CASES[4], '09121234567');
  assert.strictEqual(g.ext, undefined);
  assert.ok('ext' in g);
  assert.strictEqual(named(CASES[4], '09121234567 ext 22').ext, '22');
});

test('شیء groups پروتوتایپ ندارد', () => {
  assert.strictEqual(Object.getPrototypeOf(named(CASES[0], '2024-07-15')), null);
});

test('نام تکراری در JS خطای ساخت است', () => {
  assert.throws(() => new RegExp('(?<x>a)(?<x>b)'), /Duplicate capture group name/);
});

test('نحو Python در JS کار نمی‌کند', () => {
  assert.throws(() => new RegExp('(?P<x>a)'), /Invalid group/);
});

test('نام باید با حرف شروع شود', () => {
  assert.throws(() => new RegExp('(?<1x>a)'), /Invalid capture group name/);
});

test('جایگزینی با $<name>', () => {
  const out = '2024-07-15'.replace(
    /^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})$/,
    '$<day>/$<month>/$<year>',
  );
  assert.strictEqual(out, '15/07/2024');
});
