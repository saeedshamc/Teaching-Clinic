'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { validateField, validateForm, formOk, blockedCount, audit } = require('../../solutions/solutions');

test('فرم سالم', () => {
  assert.strictEqual(formOk({ email: 'a@b.co', username: 'sara_2', phone: '09123456789' }), true);
});

test('یک فیلد خراب کل فرم را می‌بندد', () => {
  assert.strictEqual(formOk({ email: 'a@b.co', username: 'x' }), false);
});

test('ورودی بلند', () => {
  assert.strictEqual(validateField('username', 'a'.repeat(25)).reason, 'too-long');
});

test('فیلد ناشناس', () => {
  assert.strictEqual(validateForm({ nick: 'ali' }).nick.reason, 'unknown-field');
});

test('شمار مسدود', () => {
  assert.strictEqual(blockedCount([{ blocked: true }, { blocked: false, reason: '' }]), 1);
});

test('بازرسی الگو', () => {
  assert.deepStrictEqual(audit(['^(a+)+$']), [{ source: '^(a+)+$', risky: true, length: 7 }]);
});
