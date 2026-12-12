'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { missingRules, isValid, isStrong, score, hasRepeats, hasSpace, mask } = require('./password');

test('رمز قوی معتبر', () => {
  assert.strictEqual(isValid('Str0ng!Pass'), true);
  assert.strictEqual(isStrong('Str0ng!Pass'), true);
});

test('قاعده‌های جامانده', () => {
  assert.deepStrictEqual(missingRules('short'), ['length', 'upper', 'digit', 'symbol']);
  assert.deepStrictEqual(missingRules('alllowercase'), ['upper', 'digit', 'symbol']);
  assert.deepStrictEqual(missingRules('NOLOWER1!'), ['lower']);
});

test('طول مرزی', () => {
  assert.strictEqual(isValid('Abcdef1!'), true);
  assert.strictEqual(isValid('Abcdef1'), false);
  const long = `Aa1!${'x'.repeat(61)}`;
  assert.strictEqual(long.length, 65);
  assert.strictEqual(isValid(long), false);
});

test('فاصله مجاز نیست', () => {
  assert.strictEqual(isValid('Abc def1!'), false);
  assert.strictEqual(hasSpace('Abc def1!'), true);
});

test('نویسهٔ تکرارشده', () => {
  assert.strictEqual(hasRepeats('aaa1!xyz'), true);
  assert.strictEqual(hasRepeats('Aaa1!xyz'), false);
  assert.strictEqual(hasRepeats('Aa1!xyza'), false);
});

test('isStrong', () => {
  assert.strictEqual(isStrong('alllower1!'), false);
  assert.strictEqual(isStrong('Abcdef1!'), true);
});

test('score', () => {
  assert.strictEqual(score('short'), 0);
  assert.strictEqual(score('alllower'), 2);
  assert.strictEqual(score('Alllower'), 3);
  assert.strictEqual(score('Alllower1'), 4);
  assert.strictEqual(score('Alllower1!'), 5);
});

test('mask', () => {
  assert.strictEqual(mask('Str0ng!Pass'), 'S*********s');
  assert.strictEqual(mask('ab'), 'ab');
  assert.strictEqual(mask(''), '');
});
