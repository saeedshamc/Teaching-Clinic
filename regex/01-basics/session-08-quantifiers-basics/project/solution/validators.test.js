'use strict';

const assert = require('node:assert');
const test = require('node:test');
const {
  isHexColor,
  isIsoDate,
  isPhoneDigits,
  isPin,
  isYear,
  digitRuns,
  formatReport,
} = require('./validators');

test('isYear و isPin دقیقاً چهار رقم', () => {
  assert.strictEqual(isYear('1403'), true);
  assert.strictEqual(isYear('403'), false);
  assert.strictEqual(isYear('14031'), false);
  assert.strictEqual(isPin('0912'), true);
  assert.strictEqual(isPin('09a2'), false);
});

test('isHexColor دقیقاً شش رقم هگز', () => {
  assert.strictEqual(isHexColor('#a1b2c3'), true);
  assert.strictEqual(isHexColor('#ABC123'), true);
  assert.strictEqual(isHexColor('#abc'), false);
  assert.strictEqual(isHexColor('a1b2c3'), false);
});

test('isIsoDate با دو رقم ثابت برای ماه و روز', () => {
  assert.strictEqual(isIsoDate('2026-12-07'), true);
  assert.strictEqual(isIsoDate('2026-1-7'), false);
  assert.strictEqual(isIsoDate('2026-12-07\n'), false);
});

test('isPhoneDigits بین ۷ تا ۱۵ رقم', () => {
  assert.strictEqual(isPhoneDigits('1234567'), true);
  assert.strictEqual(isPhoneDigits('123456789012345'), true);
  assert.strictEqual(isPhoneDigits('123456'), false);
  assert.strictEqual(isPhoneDigits('1234567890123456'), false);
  assert.strictEqual(isPhoneDigits('0912 123 4567'), false);
});

test('digitRuns دنباله‌های رقم را جدا می‌کند', () => {
  assert.deepStrictEqual(digitRuns('a1 bb22 c333'), ['1', '22', '333']);
  assert.deepStrictEqual(digitRuns('هیچ رقمی نیست'), []);
});

test('گزارش خوانا', () => {
  const report = formatReport({
    year: '1403',
    pin: '0912',
    hexColor: '#a1b2c3',
    isoDate: '2026-12-07',
    phoneDigits: '09121234567',
    text: 'a1 bb22 c333',
  });
  assert.match(report, /isYear\("1403"\) = true/);
  assert.match(report, /digitRuns\("a1 bb22 c333"\) = \[1، 22، 333\]/);
});
