'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { dateParts, toDmy, phoneParts, toPlainObject } = require('./solutions');

test('dateParts با نام می‌خواند، نه شماره', () => {
  assert.deepStrictEqual({ ...dateParts('2024-07-15') }, { year: '2024', month: '07', day: '15' });
  assert.strictEqual(dateParts('2024-7-15'), null);
});

test('toDmy', () => {
  assert.strictEqual(toDmy('2024-07-15'), '15/07/2024');
  assert.strictEqual(toDmy('2024-7-15'), null);
  assert.strictEqual(toDmy(null), null);
});

test('phoneParts داخلی اختیاری را null می‌کند', () => {
  assert.deepStrictEqual(phoneParts('09121234567'), { phone: '09121234567', ext: null });
  assert.deepStrictEqual(phoneParts('09121234567 ext 22'), { phone: '09121234567', ext: '22' });
  assert.strictEqual(phoneParts('0912123456'), null);
});

test('toPlainObject کلیدهای undefined را حذف می‌کند', () => {
  const m = /^(?<a>\d+)(?:-(?<b>\d+))?$/.exec('12');
  assert.deepStrictEqual(toPlainObject(m.groups), { a: '12' });
  assert.deepStrictEqual(Object.keys(m.groups), ['a', 'b']);
});

test('نام‌ها با شماره‌ها یکی هستند', () => {
  const m = /^(?<year>\d{4})-(?<month>\d{2})$/.exec('2024-07');
  assert.strictEqual(m.groups.year, m[1]);
  assert.strictEqual(m.groups.month, m[2]);
});
