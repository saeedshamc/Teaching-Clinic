'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { analyze, isLinearSafe, engineHint, toGoSyntax, validateSubset, unsafeCount } = require('./safe_re2');

test('الگوی خطی', () => {
  assert.strictEqual(isLinearSafe('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$'), true);
  assert.strictEqual(engineHint('^\\d+$'), 're2');
});

test('lookaround پشتیبانی نمی‌شود', () => {
  assert.strictEqual(isLinearSafe('(?=a)b'), false);
  assert.strictEqual(isLinearSafe('a(?<=b)'), false);
  assert.deepStrictEqual(analyze('(?=a)b').unsupported, ['lookahead']);
});

test('backreference و atomic', () => {
  assert.strictEqual(isLinearSafe('(a)\\1'), false);
  assert.strictEqual(isLinearSafe('(?>a+)b'), false);
  assert.strictEqual(isLinearSafe('a++'), false);
});

test('گروه نام‌دار و property در هر دو موتور', () => {
  assert.strictEqual(isLinearSafe('(?<word>\\p{L}+)'), true);
  assert.deepStrictEqual(analyze('(?<word>\\p{L}+)').unsupported, []);
});

test('toGoSyntax', () => {
  assert.strictEqual(toGoSyntax('(?<year>\\d{4})'), '(?P<year>\\d{4})');
  assert.strictEqual(toGoSyntax('(?P<year>\\d{4})'), '(?P<year>\\d{4})');
});

test('validateSubset و unsafeCount', () => {
  const rows = validateSubset(['^a+$', '(a)\\1']);
  assert.deepStrictEqual(rows.map((row) => row.linear), [true, false]);
  assert.strictEqual(unsafeCount(['^a+$', '(a)\\1', '(?=x)']), 2);
});
