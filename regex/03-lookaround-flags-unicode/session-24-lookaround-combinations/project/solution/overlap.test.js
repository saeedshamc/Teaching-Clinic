'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { findOverlaps, countPlain, windows, isValidWord } = require('./overlap');

test('findOverlaps finds every overlapping start', () => {
  assert.deepStrictEqual(findOverlaps('aaaa', 'aa'), [0, 1, 2]);
  assert.deepStrictEqual(findOverlaps('abab', 'ab'), [0, 2]);
  assert.deepStrictEqual(findOverlaps('abc', 'x'), []);
});

test('findOverlaps handles empty input safely', () => {
  assert.deepStrictEqual(findOverlaps('', 'a'), []);
  assert.deepStrictEqual(findOverlaps('abc', ''), []);
});

test('findOverlaps escapes regex characters in the word', () => {
  assert.deepStrictEqual(findOverlaps('a.b a.b', 'a.b'), [0, 4]);
});

test('countPlain counts non-overlapping matches', () => {
  assert.strictEqual(countPlain('aaaa', 'aa'), 2);
  assert.strictEqual(countPlain('abab', 'ab'), 2);
  assert.strictEqual(countPlain('abc', 'x'), 0);
  assert.strictEqual(countPlain('abc', ''), 0);
});

test('windows returns every overlapping window', () => {
  assert.deepStrictEqual(windows('abcd', 2), ['ab', 'bc', 'cd']);
  assert.deepStrictEqual(windows('ab', 5), []);
  assert.deepStrictEqual(windows('abcd', 1), ['a', 'b', 'c', 'd']);
});

test('windows rejects a bad size', () => {
  assert.deepStrictEqual(windows('abcd', 0), []);
  assert.deepStrictEqual(windows('abcd', -1), []);
});

test('isValidWord accepts letters and digits only', () => {
  assert.strictEqual(isValidWord('abc123'), true);
  assert.strictEqual(isValidWord('ab c'), false);
  assert.strictEqual(isValidWord(''), false);
  assert.strictEqual(isValidWord('ab-c'), false);
});
