'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  namedPairs,
  overlappingSpans,
  words,
  splitLimited,
  isCode,
} = require('./search');

test('namedPairs', () => {
  assert.deepStrictEqual(namedPairs('a=1 x=2'), [
    { key: 'a', value: '1' },
    { key: 'x', value: '2' },
  ]);
  assert.deepStrictEqual(namedPairs('a='), []);
});

test('overlappingSpans', () => {
  assert.deepStrictEqual(overlappingSpans('aaaa', 'aa'), [[0, 2], [1, 3], [2, 4]]);
  assert.deepStrictEqual(overlappingSpans('ab', ''), []);
});

test('words uses unicode property', () => {
  assert.deepStrictEqual(words('سلام abc 42'), ['سلام', 'abc']);
  assert.deepStrictEqual(words('123'), []);
});

test('splitLimited', () => {
  assert.deepStrictEqual(splitLimited('a,b;c', 1), ['a', 'b;c']);
  assert.deepStrictEqual(splitLimited('a,b;c', 0), ['a,b;c']);
});

test('isCode', () => {
  assert.strictEqual(isCode('AB-123'), true);
  assert.strictEqual(isCode('AB-12'), false);
});
