'use strict';

const assert = require('node:assert');
const test = require('node:test');
const {
  isPostalCode,
  isMobile,
  isUsername,
  isIPv4,
  isVersion,
  isTimeWithTwoPatterns,
} = require('./solutions');

test('کد پستی', () => {
  assert.strictEqual(isPostalCode('1234567890'), true);
  assert.strictEqual(isPostalCode('12345-67890'), true);
  assert.strictEqual(isPostalCode('  12345-67890  '), true);
  assert.strictEqual(isPostalCode('123456789'), false);
  assert.strictEqual(isPostalCode('12345 67890'), false);
  assert.strictEqual(isPostalCode(''), false);
});

test('موبایل', () => {
  assert.strictEqual(isMobile('09121234567'), true);
  assert.strictEqual(isMobile('0912123456'), false);
  assert.strictEqual(isMobile('091212345678'), false);
  assert.strictEqual(isMobile(null), false);
});

test('نام کاربری: طول کل ۳ تا ۱۶', () => {
  assert.strictEqual(isUsername('abc'), true);
  assert.strictEqual(isUsername('ab'), false);
  assert.strictEqual(isUsername('a'.repeat(16)), true);
  assert.strictEqual(isUsername('a'.repeat(17)), false);
});

test('IPv4 ساده بازه را نمی‌سنجد', () => {
  assert.strictEqual(isIPv4('192.168.1.1'), true);
  assert.strictEqual(isIPv4('999.999.999.999'), true);
  assert.strictEqual(isIPv4('1.2.3'), false);
});

test('نسخه', () => {
  assert.strictEqual(isVersion('v1.2.3'), true);
  assert.strictEqual(isVersion('1.2.3'), true);
  assert.strictEqual(isVersion('v1.2'), false);
  assert.strictEqual(isVersion('1.2.3.4'), false);
});

test('زمان: دو الگو بازه را دقیق می‌کند', () => {
  assert.strictEqual(isTimeWithTwoPatterns('00:00'), true);
  assert.strictEqual(isTimeWithTwoPatterns('23:59'), true);
  assert.strictEqual(isTimeWithTwoPatterns('24:00'), false);
  assert.strictEqual(isTimeWithTwoPatterns('29:59'), false);
  // الگوی تک‌بخشی، 24:00 را اشتباهاً قبول می‌کند.
  assert.strictEqual(/^[0-2]\d:[0-5]\d$/.test('24:00'), true);
});
