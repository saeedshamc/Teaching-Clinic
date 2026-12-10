'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { grep, count, field, removeDigits, isPosixDigits, firstWord } = require('./grep');

test('grep filters lines like grep -E', () => {
  assert.deepStrictEqual(grep('cat\ndog\ncow', '^(cat|dog)$'), ['cat', 'dog']);
  assert.deepStrictEqual(grep('a1\nb2', '[0-9]'), ['a1', 'b2']);
});

test('count counts matches, not lines', () => {
  assert.strictEqual(count('a1b2', '[0-9]'), 2);
  assert.strictEqual(count('abc', '[0-9]'), 0);
});

test('field is one based', () => {
  assert.strictEqual(field('a,b,c', 2), 'b');
  assert.strictEqual(field('a', 2), null);
  assert.strictEqual(field('a,b', 0), null);
});

test('removeDigits', () => {
  assert.strictEqual(removeDigits('a1b22'), 'ab');
  assert.strictEqual(removeDigits('abc'), 'abc');
});

test('isPosixDigits', () => {
  assert.strictEqual(isPosixDigits('0123'), true);
  assert.strictEqual(isPosixDigits('12a'), false);
});

test('firstWord is anchored like grep without -o', () => {
  assert.strictEqual(firstWord('abc123'), 'abc');
  assert.strictEqual(firstWord('123abc'), null);
});
