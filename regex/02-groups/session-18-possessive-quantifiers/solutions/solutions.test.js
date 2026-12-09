'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { supportsPossessive, atomicQuoted, isSimpleEmail, repeatingA } = require('./solutions');

test('JS possessive ندارد', () => {
  assert.strictEqual(supportsPossessive(), false);
});

test('معادل اتمیک', () => {
  assert.strictEqual(atomicQuoted('"abc"'), false);
  assert.strictEqual(atomicQuoted('""'), false);
});

test('ایمیل ساده', () => {
  assert.strictEqual(isSimpleEmail('a@b.co'), true);
  assert.strictEqual(isSimpleEmail('a@@b.co'), false);
  assert.strictEqual(isSimpleEmail('a@b'), false);
});

test('حریص روی aaa کار می‌کند', () => {
  assert.deepStrictEqual(repeatingA('aaa'), { greedy: 'aaa', possessive: null });
});
