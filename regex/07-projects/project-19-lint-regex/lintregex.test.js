'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { lintPattern } = require('./lintregex');

test('الگوی سالم ایرادی ندارد', () => {
  assert.deepStrictEqual(lintPattern('^[a-z]+$'), []);
});

test('خطای ساخت اول برگردانده می‌شود', () => {
  const issues = lintPattern('([a-z');
  assert.strictEqual(issues.length, 1);
  assert.strictEqual(issues[0].rule, 'syntax');
  assert.match(issues[0].message, /invalid regex/);
});

test('کمین backtracking شناسایی می‌شود', () => {
  const issues = lintPattern('^([a-z]+)+$');
  assert.deepStrictEqual(issues.map((issue) => issue.rule), ['nested-quantifier']);
});

test('گروه با * و + تودرتو', () => {
  assert.ok(lintPattern('^(?:a*)*$').some((issue) => issue.rule === 'nested-quantifier'));
});

test('گروه بی‌تکرار ایراد ندارد', () => {
  assert.ok(!lintPattern('^(ab)+$').some((issue) => issue.rule === 'nested-quantifier'));
});

test('کمبود anchor شروع', () => {
  const issues = lintPattern('\\d+\\.\\d+');
  assert.ok(issues.some((issue) => issue.rule === 'unanchored'));
});

test('نقطه بدون escape', () => {
  const issues = lintPattern('^a.b$');
  assert.deepStrictEqual(issues.map((issue) => issue.rule), ['dot-any']);
});

test('نقطه در کلاکس ایراد ندارد', () => {
  assert.deepStrictEqual(lintPattern('^[a.]b$'), []);
});

test('نقطهٔ escape شده ایراد ندارد', () => {
  assert.deepStrictEqual(lintPattern('^a\\.b$'), []);
});

test('کاراکتر تکراری در کلاکس', () => {
  const issues = lintPattern('^[aab]+$');
  assert.deepStrictEqual(issues.map((issue) => issue.rule), ['duplicate-class-char']);
  assert.match(issues[0].message, /"a"/);
});

test('کاراکتر تکراری در بازه حساب نمی‌شود', () => {
  assert.deepStrictEqual(lintPattern('^[a-z]+$'), []);
});

test('کلاکس با ^ ابتدا و ] ابتدایی', () => {
  assert.deepStrictEqual(lintPattern('^[^]a]$'), []);
  assert.deepStrictEqual(lintPattern('^[]a]$'), []);
});

test('آکولاد نامعتبر', () => {
  const issues = lintPattern('^[a-z]{2,4}{x$');
  assert.deepStrictEqual(issues.map((issue) => issue.rule), ['bad-brace']);
});

test('آکولاد معتبر', () => {
  assert.deepStrictEqual(lintPattern('^[a-z]{2,4}$'), []);
  assert.deepStrictEqual(lintPattern('^[a-z]{3}$'), []);
});

test('چند ایراد با هم', () => {
  const issues = lintPattern('(a+)+.b');
  assert.deepStrictEqual(issues.map((issue) => issue.rule), ['nested-quantifier', 'unanchored', 'dot-any']);
});

test('escape نقطه در کلاکس', () => {
  assert.deepStrictEqual(lintPattern('^[a-z0-9\\.]+$'), []);
});

test('پرچم نامعتبر خطای ساخت می‌دهد', () => {
  const issues = lintPattern('abc', 'zz');
  assert.strictEqual(issues[0].rule, 'syntax');
});

test('رشتهٔ خالی', () => {
  const issues = lintPattern('');
  assert.deepStrictEqual(issues.map((issue) => issue.rule), ['unanchored']);
});
