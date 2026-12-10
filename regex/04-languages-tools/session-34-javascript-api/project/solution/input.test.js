'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  parsePhone,
  allNumbers,
  maskDigits,
  safeMatch,
  splitHead,
  wordPositions,
  groupSpans,
} = require('./input');

test('parsePhone', () => {
  assert.deepStrictEqual(parsePhone('021-1234'), { area: '021', num: '1234' });
  assert.strictEqual(parsePhone('21-1234'), null);
});

test('allNumbers', () => {
  assert.deepStrictEqual(allNumbers('a1b22'), ['1', '22']);
  assert.deepStrictEqual(allNumbers('abc'), []);
});

test('maskDigits', () => {
  assert.strictEqual(maskDigits('a1b22'), 'a#b##');
  assert.strictEqual(maskDigits('abc'), 'abc');
});

test('safeMatch escapes user text', () => {
  assert.strictEqual(safeMatch('a.b', 'a.b'), true);
  assert.strictEqual(safeMatch('a.b', 'axb'), false);
  assert.strictEqual(safeMatch('a+b', 'a+b'), true);
});

test('splitHead', () => {
  assert.deepStrictEqual(splitHead('a,b,c', 2), ['a', 'b,c']);
  assert.deepStrictEqual(splitHead('a', 3), ['a']);
});

test('wordPositions', () => {
  assert.deepStrictEqual(wordPositions('ab 12 cd'), [
    { text: 'ab', index: 0 },
    { text: 'cd', index: 6 },
  ]);
});

test('groupSpans', () => {
  assert.deepStrictEqual(groupSpans('ab-12'), { word: [0, 2], num: [3, 5] });
  assert.strictEqual(groupSpans('nope'), null);
});
