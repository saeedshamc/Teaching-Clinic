'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { rate, report, dedupePasswords, MESSAGES } = require('./solutions');

test('rate', () => {
  assert.strictEqual(rate('short'), 'invalid');
  assert.strictEqual(rate('Abcdef1!'), 'strong');
});

test('report معتبر', () => {
  const r = report('Str0ng!Pass');
  assert.strictEqual(r.valid, true);
  assert.deepStrictEqual(r.missing, []);
  assert.strictEqual(r.rating, 'strong');
});

test('report نامعتبر', () => {
  const r = report('abc');
  assert.strictEqual(r.valid, false);
  assert.deepStrictEqual(r.missing, ['length', 'upper', 'digit', 'symbol']);
  assert.deepStrictEqual(r.messages, [
    MESSAGES.length,
    MESSAGES.upper,
    MESSAGES.digit,
    MESSAGES.symbol,
  ]);
});

test('report فاصله و تکرار', () => {
  const r = report('aaa bbb1!');
  assert.strictEqual(r.spaces, true);
  assert.strictEqual(r.repeats, true);
});

test('mask در report', () => {
  assert.strictEqual(report('Abcdef1!').masked, 'A******!');
});

test('dedupePasswords', () => {
  assert.deepStrictEqual(dedupePasswords(['a1', 'a1', 'b2']), ['a1', 'b2']);
});
