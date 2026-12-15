'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { normalizeDigits, normalizeDate } = require('./datenorm');

test('رقم فارسی به انگلیسی', () => {
  assert.strictEqual(normalizeDigits('۱۴۰۳'), '1403');
});

test('رقم عربی به انگلیسی', () => {
  assert.strictEqual(normalizeDigits('٢٠٢٤'), '2024');
});

test('رقم مخلوط', () => {
  assert.strictEqual(normalizeDigits('a۱2b٣'), 'a12b3');
});

test('تاریخ با اسلش', () => {
  assert.strictEqual(normalizeDate('2024/05/03'), '2024-05-03');
});

test('تاریخ با نقطه و ماه تک‌رقم', () => {
  assert.strictEqual(normalizeDate('2024.7.9'), '2024-07-09');
});

test('تاریخ با خط تیره', () => {
  assert.strictEqual(normalizeDate('2024-5-3'), '2024-05-03');
});

test('تاریخ فارسی', () => {
  assert.strictEqual(normalizeDate('۱۴۰۳/۰۲/۱۵'), '1403-02-15');
});

test('تاریخ عربی', () => {
  assert.strictEqual(normalizeDate('٢٠٢٤-٥-٣'), '2024-05-03');
});

test('روز ماه نام کامل', () => {
  assert.strictEqual(normalizeDate('5 May 2024'), '2024-05-05');
  assert.strictEqual(normalizeDate('15 September 2024'), '2024-09-15');
});

test('روز ماه کوتاه با نقطه', () => {
  assert.strictEqual(normalizeDate('Sept 1, 2024'), '2024-09-01');
  assert.strictEqual(normalizeDate('Jan. 3 2024'), '2024-01-03');
});

test('ماه اول با کاما', () => {
  assert.strictEqual(normalizeDate('May 5, 2024'), '2024-05-05');
  assert.strictEqual(normalizeDate('December 25 2024'), '2024-12-25');
});

test('قالب فشرده', () => {
  assert.strictEqual(normalizeDate('20240229'), '2024-02-29');
});

test('سال کبیسه', () => {
  assert.strictEqual(normalizeDate('2024-02-29'), '2024-02-29');
  assert.strictEqual(normalizeDate('2023-02-29'), null);
});

test('روز نامعتبر ماه', () => {
  assert.strictEqual(normalizeDate('2024-04-31'), null);
  assert.strictEqual(normalizeDate('31 Apr 2024'), null);
});

test('ماه نامعتبر', () => {
  assert.strictEqual(normalizeDate('2024-13-01'), null);
  assert.strictEqual(normalizeDate('2024-00-10'), null);
  assert.strictEqual(normalizeDate('Foo 5, 2024'), null);
});

test('متن نامعتبر null می‌دهد', () => {
  assert.strictEqual(normalizeDate('hello'), null);
  assert.strictEqual(normalizeDate(''), null);
  assert.strictEqual(normalizeDate('2024/05'), null);
});

test('فاصلهٔ دور متن حذف می‌شود', () => {
  assert.strictEqual(normalizeDate('  2024/05/03  '), '2024-05-03');
});

test('سال دور رقمی رد می‌شود', () => {
  assert.strictEqual(normalizeDate('999/05/03'), null);
  assert.strictEqual(normalizeDate('2024-05-03-01'), null);
});
