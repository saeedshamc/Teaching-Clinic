'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { parseDate, maskNumbers, wordsWithSpans, splitNumbers, bracketFirstWord } = require('./report');

test('parseDate', () => {
  assert.deepStrictEqual(parseDate('2026-12'), { year: '2026', month: '12' });
  assert.strictEqual(parseDate('2026-1'), null);
});

test('maskNumbers', () => {
  assert.deepStrictEqual(maskNumbers('a1b22'), { text: 'a#b#', count: 2 });
  assert.deepStrictEqual(maskNumbers('abc'), { text: 'abc', count: 0 });
});

test('wordsWithSpans', () => {
  assert.deepStrictEqual(wordsWithSpans('ab 12 cd'), [['ab', [0, 2]], ['cd', [6, 8]]]);
});

test('splitNumbers', () => {
  assert.deepStrictEqual(splitNumbers('a1b22c'), ['a', 'b', 'c']);
  assert.deepStrictEqual(splitNumbers('abc'), ['abc']);
});

test('bracketFirstWord', () => {
  assert.strictEqual(bracketFirstWord('ab 12 cd'), '[ab] 12 cd');
});
