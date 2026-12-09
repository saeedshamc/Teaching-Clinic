'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { isQuoted, unquote, analyze, GREEDY } = require('./quoted');

test('اعتبارسنجی', () => {
  assert.strictEqual(isQuoted('"abc"'), true);
  assert.strictEqual(isQuoted('""'), true);
  assert.strictEqual(isQuoted('"a"b"'), false);
  assert.strictEqual(isQuoted('abc'), false);
});

test('استخراج محتوا', () => {
  assert.strictEqual(unquote('"abc"'), 'abc');
  assert.strictEqual(unquote('""'), '');
  assert.strictEqual(unquote('"a"b"'), null);
  assert.strictEqual(unquote(null), null);
});

test('trim', () => {
  assert.strictEqual(unquote('  "abc"  '), 'abc');
});

test('حریص نقل‌قول شکسته را قبول می‌کند', () => {
  assert.strictEqual(GREEDY.test('"a"b"'), true);
  assert.strictEqual(isQuoted('"a"b"'), false);
});

test('گزارش', () => {
  assert.deepStrictEqual(analyze('"report"'), { ok: true, inner: 'report', length: 6 });
  assert.deepStrictEqual(analyze('report'), { ok: false, inner: null, length: 0 });
});

test('گروه اتمیک در JS نیست', () => {
  assert.throws(() => new RegExp('(?>a)'), /Invalid group/);
});
