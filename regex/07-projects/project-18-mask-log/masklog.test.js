'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { maskLog, countMasked } = require('./masklog');

test('password با = پنهان می‌شود', () => {
  assert.strictEqual(maskLog('user=ali password=s3cr3t ok'), 'user=ali password=*** ok');
});

test('کلید با : و فاصله', () => {
  assert.strictEqual(maskLog('token: abc.def user=bob'), 'token: *** user=bob');
});

test('کلید حساس در JSON', () => {
  assert.strictEqual(maskLog('{"password":"p@ss","user":"ali"}'), '{"password":"***","user":"ali"}');
});

test('api_key با زیرخط', () => {
  assert.strictEqual(maskLog('api_key=K-123&page=2'), 'api_key=***&page=2');
});

test('apikey بدون زیرخط', () => {
  assert.strictEqual(maskLog('apikey: zzz'), 'apikey: ***');
});

test('نقل‌قول تک', () => {
  assert.strictEqual(maskLog("session='xyz789'; user=carol"), "session='***'; user=carol");
});

test('Authorization با Bearer', () => {
  assert.strictEqual(
    maskLog('Authorization: Bearer eyJhbGci.payload.sig'),
    'Authorization: ***'
  );
});

test('Bearer تنها در متن', () => {
  assert.strictEqual(maskLog('call Bearer abc123 now'), 'call Bearer *** now');
});

test('Basic هم پنهان می‌شود', () => {
  assert.strictEqual(maskLog('Basic dXNlcjpwYXNz'), 'Basic ***');
});

test('حساسیت به بزرگی حرف', () => {
  assert.strictEqual(maskLog('PASSWORD=abc'), 'PASSWORD=***');
  assert.strictEqual(maskLog('Token=abc'), 'Token=***');
});

test('کلید غیرحساس دست نمی‌خورد', () => {
  assert.strictEqual(maskLog('user=ali level=info count=3'), 'user=ali level=info count=3');
});

test('مقدار حساس با کاما و سمی‌کالن قطع می‌شود', () => {
  assert.strictEqual(maskLog('password=abc,user=ali;token=xyz'), 'password=***,user=ali;token=***');
});

test('چند کلید در یک خط', () => {
  assert.strictEqual(maskLog('user=ali password=1 token=2'), 'user=ali password=*** token=***');
});

test('countMasked تعداد را می‌شمارد', () => {
  assert.strictEqual(countMasked('user=ali password=1 token=2'), 2);
  assert.strictEqual(countMasked('nothing here'), 0);
});

test('رشتهٔ خالی و غیررشته', () => {
  assert.strictEqual(maskLog(''), '');
  assert.strictEqual(maskLog(12345), '12345');
});

test('کلمهٔ حساس بدون جداکننده کلید نیست', () => {
  assert.strictEqual(maskLog('mytoken=abc passwordless=yes'), 'mytoken=abc passwordless=yes');
});
