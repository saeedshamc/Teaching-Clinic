'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { cleanPhones, cleanDates, iranMobileToE164, isRealDate, toISO } = require('../../solutions/solutions');

test('شماره‌های تکراری', () => {
  assert.deepStrictEqual(cleanPhones(['+1 (415) 555-2671', '00 1 415 555 2671']), ['+14155552671']);
});

test('شمارهٔ نامعتبر حذف شود', () => {
  assert.deepStrictEqual(cleanPhones(['123', '+0123456789']), []);
});

test('تاریخ ناموجود حذف شود', () => {
  assert.deepStrictEqual(cleanDates(['2024-02-31', '2023-02-29', '2024-02-29']), ['2024-02-29']);
});

test('تبدیل موبایل ایران', () => {
  assert.strictEqual(iranMobileToE164('00989 12 345 6789'), '+989123456789');
});

test('تاریخ محلی به ISO', () => {
  assert.strictEqual(toISO('29/02/2024'), '2024-02-29');
});

test('تقویم واقعی', () => {
  assert.strictEqual(isRealDate('2000-02-29'), true);
  assert.strictEqual(isRealDate('1900-02-29'), false);
});
