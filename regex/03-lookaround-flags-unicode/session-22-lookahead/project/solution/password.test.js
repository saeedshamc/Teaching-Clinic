'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  RULES,
  checkPassword,
  validatePassword,
  validatePasswordStrict,
  explain,
} = require('./password');

test('RULES has five named rules', () => {
  assert.deepStrictEqual(
    RULES.map(([name]) => name),
    ['lower', 'upper', 'digit', 'symbol', 'length']
  );
});

test('strong password passes all rules', () => {
  assert.deepStrictEqual(checkPassword('Abc123!x'), { ok: true, missing: [] });
});

test('weak password lists each missing rule', () => {
  assert.deepStrictEqual(checkPassword('abc123'), {
    ok: false,
    missing: ['upper', 'symbol', 'length'],
  });
});

test('missing lower only', () => {
  assert.deepStrictEqual(checkPassword('ABCDEFG1!'), { ok: false, missing: ['lower'] });
});

test('empty input fails every rule', () => {
  const result = checkPassword('');
  assert.strictEqual(result.ok, false);
  assert.deepStrictEqual(result.missing, ['lower', 'upper', 'digit', 'symbol', 'length']);
});

test('null input does not throw', () => {
  assert.strictEqual(checkPassword(null).ok, false);
  assert.strictEqual(checkPassword(undefined).ok, false);
});

test('validatePassword accepts newline with [\\s\\S]', () => {
  assert.strictEqual(validatePassword('Abc123!x\n'), true);
});

test('validatePasswordStrict rejects newline because of .', () => {
  assert.strictEqual(validatePasswordStrict('Abc123!x\n'), false);
});

test('both validators agree on a plain strong password', () => {
  assert.strictEqual(validatePassword('Abc123!x'), true);
  assert.strictEqual(validatePasswordStrict('Abc123!x'), true);
});

test('validators reject a password with a missing class', () => {
  assert.strictEqual(validatePassword('abcdefg1!'), false);
  assert.strictEqual(validatePasswordStrict('abcdefg1!'), false);
});

test('explain returns ok or a comma list', () => {
  assert.strictEqual(explain('Abc123!x'), 'ok');
  assert.strictEqual(explain('abc'), 'upper,digit,symbol,length');
});
