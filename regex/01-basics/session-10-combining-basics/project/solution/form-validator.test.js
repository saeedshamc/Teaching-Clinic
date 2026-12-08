'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { RULES, normalize, validateForm } = require('./form-validator');

const VALID = {
  username: 'user_1',
  mobile: '09121234567',
  postcode: '12345-67890',
  plate: '12A345-67',
  invoice: 'INV-2024-07',
};

test('فرم کامل معتبر', () => {
  const report = validateForm(VALID);
  assert.deepStrictEqual(report.errors, {});
  assert.strictEqual(report.ok, true);
  assert.strictEqual(report.checked, 5);
});

test('فیلد خالی خطای جدا دارد', () => {
  const report = validateForm({ ...VALID, mobile: '   ' });
  assert.strictEqual(report.ok, false);
  assert.match(report.errors.mobile, /خالی/);
  assert.strictEqual(report.checked, 4);
});

test('ورودی trim می‌شود', () => {
  assert.strictEqual(validateForm({ ...VALID, username: '  user_1  ' }).ok, true);
  assert.strictEqual(normalize(undefined), '');
});

test('خطای چند فیلد هم‌زمان', () => {
  const report = validateForm({ ...VALID, username: 'ab', plate: '12a345-67' });
  assert.strictEqual(report.ok, false);
  assert.deepStrictEqual(Object.keys(report.errors).sort(), ['plate', 'username']);
});

test('ترتیب بررسی فیلدها را می‌توان تعیین کرد', () => {
  const report = validateForm({ plate: 'bad', username: 'ab' }, ['username']);
  assert.deepStrictEqual(Object.keys(report.errors), ['username']);
});

test('فیلد ناشناخته خطا می‌دهد', () => {
  assert.throws(() => validateForm({ email: 'a@b.c ' }, ['email']), /تعریف نشده/);
});

test('هر قاعده لنگر‌دار است', () => {
  for (const [name, rule] of Object.entries(RULES)) {
    const source = rule.pattern.source;
    assert.ok(source.startsWith('^') && source.endsWith('$'), `${name} لنگر ندارد`);
  }
});
