'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { RULES, validate, engineSupportsPossessive } = require('./field-validator');

const VALID = { title: '"report"', code: '1024', email: 'a@b.co' };

test('فرم کامل معتبر', () => {
  const report = validate(VALID);
  assert.strictEqual(report.ok, true);
  assert.deepStrictEqual(report.errors, {});
  assert.strictEqual(report.checked, 3);
});

test('خطای چند فیلد', () => {
  const report = validate({ title: 'abc', code: '12a', email: 'a@b.co' });
  assert.strictEqual(report.ok, false);
  assert.deepStrictEqual(Object.keys(report.errors).sort(), ['code', 'title']);
});

test('فیلد خالی جدا شمرده می‌شود', () => {
  const report = validate({ ...VALID, code: '  ' });
  assert.match(report.errors.code, /خالی/);
  assert.strictEqual(report.checked, 2);
});

test('عنوان باید نقل‌قول داشته باشد', () => {
  assert.strictEqual(validate({ ...VALID, title: '"a"b"' }).ok, false);
  assert.strictEqual(validate({ ...VALID, title: '""' }).ok, true);
});

test('فیلد ناشناخته خطا می‌دهد', () => {
  assert.throws(() => validate({ x: '1' }, ['x']), /تعریف نشده/);
});

test('هر قاعده لنگر دارد', () => {
  for (const [name, rule] of Object.entries(RULES)) {
    const source = rule.pattern.source;
    assert.ok(source.startsWith('^') && source.endsWith('$'), name);
  }
});

test('این نسخهٔ JS possessive ندارد', () => {
  assert.strictEqual(engineSupportsPossessive(), false);
});
