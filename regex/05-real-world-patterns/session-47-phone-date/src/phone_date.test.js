'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  normalizePhone,
  isValidPhone,
  isValidIranMobile,
  iranMobileToE164,
  parseDate,
  isValidDate,
  isRealDate,
  toISO,
  extractDates,
} = require('./phone_date');

test('شمارهٔ بین‌المللی معتبر', () => {
  for (const value of ['+989123456789', '+14155552671', '+44 20 7946 0958', '0014155552671']) {
    assert.strictEqual(isValidPhone(value), true, value);
  }
});

test('شمارهٔ نامعتبر', () => {
  for (const value of ['', '123', '+0123456789', '+1 234', '0912-abc-6789']) {
    assert.strictEqual(isValidPhone(value), false, value);
  }
});

test('normalizePhone', () => {
  assert.strictEqual(normalizePhone(' +1 (415) 555-2671 '), '+14155552671');
  assert.strictEqual(normalizePhone('00 98 912 345 6789'), '+989123456789');
});

test('موبایل ایران', () => {
  assert.strictEqual(isValidIranMobile('09123456789'), true);
  assert.strictEqual(isValidIranMobile('+98 912 345 6789'), true);
  assert.strictEqual(isValidIranMobile('00989123456789'), true);
  assert.strictEqual(isValidIranMobile('0912345678'), false);
  assert.strictEqual(iranMobileToE164('0912 345 6789'), '+989123456789');
  assert.strictEqual(iranMobileToE164('02188776655'), null);
});

test('تاریخ ISO', () => {
  assert.strictEqual(isValidDate('2024-01-31'), true);
  assert.strictEqual(isValidDate('2024-02-31'), true);
  assert.strictEqual(isRealDate('2024-02-31'), false);
  assert.strictEqual(isRealDate('2024-02-29'), true);
  assert.strictEqual(isValidDate('2024-13-01'), false);
  assert.strictEqual(isValidDate('2024-1-1'), false);
});

test('تاریخ محلی', () => {
  assert.deepStrictEqual(parseDate('31/01/2024'), { year: 2024, month: 1, day: 31 });
  assert.strictEqual(isRealDate('31/02/2024'), false);
  assert.strictEqual(parseDate('2024-01-31').day, 31);
});

test('toISO', () => {
  assert.strictEqual(toISO('31/01/2024'), '2024-01-31');
  assert.strictEqual(toISO('05/03/2024'), '2024-03-05');
  assert.strictEqual(toISO('2024-02-31'), null);
});

test('extractDates', () => {
  assert.deepStrictEqual(extractDates('شروع 2024-01-31 و پایان 2024-02-29 است'), [
    '2024-01-31',
    '2024-02-29',
  ]);
});
