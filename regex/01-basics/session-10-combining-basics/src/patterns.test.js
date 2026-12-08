'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { CASES, matches } = require('./patterns');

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

test('هر الگو با ^ شروع و با $ تمام می‌شود', () => {
  for (const c of CASES) {
    assert.ok(c.pattern.startsWith('^'), `${c.pattern} باید با ^ شروع شود`);
    assert.ok(c.pattern.endsWith('$'), `${c.pattern} باید با $ تمام شود`);
  }
});

test('بدون لنگر، الگوی موبایل متن اضافه را قبول می‌کند', () => {
  const loose = /\d{11}/;
  assert.strictEqual(loose.test('شماره: 09121234567'), true);
  assert.strictEqual(matches(CASES[1], 'شماره: 09121234567'), false);
});

test('الگوهای ساده بازه را نمی‌سنجند', () => {
  assert.strictEqual(matches(CASES[3], '999.999.999.999'), true);
  assert.strictEqual(matches(CASES[5], '99Z999-99'), true);
  assert.strictEqual(matches(CASES[5], '12Z3456-99'), false);
});

test('\\d در JS فقط ارقام لاتین است', () => {
  assert.strictEqual(/\d{11}/.test('۰۹۱۲۱۲۳۴۵۶۷'), false);
  assert.strictEqual(/\d{11}/.test('09121234567'), true);
});

test('کد پستی خط تیرهٔ اختیاری دارد ولی فاصله نه', () => {
  assert.strictEqual(matches(CASES[0], '12345-67890'), true);
  assert.strictEqual(matches(CASES[0], '1234567890'), true);
  assert.strictEqual(matches(CASES[0], '12345 67890'), false);
});
