'use strict';

const assert = require('node:assert');
const test = require('node:test');
const {
  parseDate,
  toDmy,
  parseHostPort,
  parsePrice,
  optionalPart,
} = require('./solutions');

test('parseDate سه گروه را به شیء تبدیل می‌کند', () => {
  assert.deepStrictEqual(parseDate('2024-07-15'), { year: '2024', month: '07', day: '15' });
  assert.deepStrictEqual(parseDate(' 1999-01-01 '), { year: '1999', month: '01', day: '01' });
  assert.strictEqual(parseDate('2024-7-15'), null);
  assert.strictEqual(parseDate('2024/07/15'), null);
  assert.strictEqual(parseDate(null), null);
});

test('parseDate بازهٔ ماه را نمی‌سنجد', () => {
  assert.deepStrictEqual(parseDate('2024-13-45'), { year: '2024', month: '13', day: '45' });
});

test('toDmy ترتیب فیلدها را عوض می‌کند', () => {
  assert.strictEqual(toDmy('2024-07-15'), '15/07/2024');
  assert.strictEqual(toDmy('2024-7-15'), '2024-7-15');
});

test('parseHostPort پورت را عدد می‌کند', () => {
  assert.deepStrictEqual(parseHostPort('localhost:3000'), { host: 'localhost', port: 3000 });
  assert.strictEqual(parseHostPort('localhost'), null);
  assert.strictEqual(parseHostPort('localhost:8'), null);
});

test('parsePrice فقط دو رقم اعشار را قبول می‌کند', () => {
  assert.strictEqual(parsePrice('1200.50'), 1200.5);
  assert.strictEqual(parsePrice('0.99'), 0.99);
  assert.strictEqual(parsePrice('1200.5'), null);
  assert.strictEqual(parsePrice('1200.500'), null);
});

test('گروه اختیاری undefined است نه رشتهٔ خالی', () => {
  assert.deepStrictEqual(optionalPart('123'), { first: '123', second: null });
  assert.deepStrictEqual(optionalPart('123-456'), { first: '123', second: '456' });
  assert.strictEqual(optionalPart('12'), null);
});
