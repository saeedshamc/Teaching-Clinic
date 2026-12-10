'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  firstIndex,
  allWords,
  phoneParts,
  doubleDigits,
  splitHead,
  safePattern,
  groupSpans,
  maskDigits,
} = require('./solutions');

test('firstIndex', () => {
  assert.strictEqual(firstIndex('ab12', '\\d+'), 2);
  assert.strictEqual(firstIndex('ab', '\\d'), null);
});

test('allWords', () => {
  assert.deepStrictEqual(allWords('ab 12 cd'), [
    { text: 'ab', index: 0 },
    { text: 'cd', index: 6 },
  ]);
  assert.deepStrictEqual(allWords('12'), []);
});

test('phoneParts', () => {
  assert.deepStrictEqual(phoneParts('021-1234'), { area: '021', num: '1234' });
  assert.strictEqual(phoneParts('21-1234'), null);
});

test('doubleDigits', () => {
  assert.strictEqual(doubleDigits('a1b2'), 'a2b4');
  assert.strictEqual(doubleDigits('abc'), 'abc');
});

test('splitHead', () => {
  assert.deepStrictEqual(splitHead('a,b,c', 2), ['a', 'b,c']);
  assert.deepStrictEqual(splitHead('a,b,c', 1), ['a,b,c']);
  assert.deepStrictEqual(splitHead('a', 5), ['a']);
});

test('safePattern', () => {
  assert.strictEqual(safePattern('a.b'), true);
  assert.strictEqual(safePattern('a+b(c)'), true);
  assert.strictEqual(new RegExp(`^${RegExp.escape('a.b')}$`).test('axb'), false);
});

test('groupSpans', () => {
  assert.deepStrictEqual(groupSpans('ab-12'), { word: [0, 2], num: [3, 5] });
  assert.strictEqual(groupSpans('ab'), null);
});

test('maskDigits', () => {
  assert.strictEqual(maskDigits('a1b22'), 'a#b##');
  assert.strictEqual(maskDigits('abc'), 'abc');
});
