'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { validateField, validateForm, formOk, audit, blockedCount } = require('./solutions');

test('فیلد معتبر', () => {
  assert.strictEqual(validateField('email', 'a@b.co').valid, true);
  assert.strictEqual(validateField('username', 'ali_1').valid, true);
  assert.strictEqual(validateField('phone', '+989123456789').valid, true);
});

test('فیلد نامعتبر', () => {
  assert.strictEqual(validateField('email', 'nope').valid, false);
  assert.strictEqual(validateField('username', 'ab').valid, false);
});

test('سقف طول', () => {
  assert.deepStrictEqual(validateField('username', 'a'.repeat(30)), { valid: false, reason: 'too-long' });
  assert.strictEqual(validateField('email', `${'a'.repeat(300)}@b.co`).reason, 'too-long');
});

test('فیلد ناشناس', () => {
  assert.deepStrictEqual(validateField('age', '20'), { valid: false, reason: 'unknown-field' });
});

test('فرم', () => {
  assert.strictEqual(formOk({ email: 'a@b.co', username: 'ali' }), true);
  assert.strictEqual(validateForm({ email: 'nope' }).email.reason, 'format');
});

test('audit و شمار مسدود', () => {
  assert.strictEqual(audit(['^(a+)+$'])[0].risky, true);
  assert.strictEqual(blockedCount([{ blocked: true }, { reason: 'too-long' }, {}]), 2);
});
