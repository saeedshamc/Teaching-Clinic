'use strict';

const assert = require('node:assert');
const test = require('node:test');
const {
  trimText,
  splitCsv,
  parseKeyValue,
  findQuoted,
  stripComments,
  removeBlankLines,
  countWords,
  firstBoldContent,
} = require('./solutions');

test('trim', () => {
  assert.strictEqual(trimText('  a  '), 'a');
  assert.strictEqual(trimText('\n\t a '), 'a');
  assert.strictEqual(trimText(''), '');
});

test('splitCsv', () => {
  assert.deepStrictEqual(splitCsv('a, b ,c'), ['a', 'b', 'c']);
  assert.deepStrictEqual(splitCsv('a,,b'), ['a', '', 'b']);
});

test('parseKeyValue', () => {
  assert.deepStrictEqual(parseKeyValue('key = value  '), { key: 'key', value: 'value' });
  assert.deepStrictEqual(parseKeyValue('a=1'), { key: 'a', value: '1' });
  assert.strictEqual(parseKeyValue('1a=2'), null);
  assert.strictEqual(parseKeyValue('=1'), null);
});

test('findQuoted', () => {
  assert.deepStrictEqual(findQuoted('say "hi" and "bye"'), ['hi', 'bye']);
  assert.deepStrictEqual(findQuoted('none'), []);
  assert.deepStrictEqual(findQuoted('""'), ['']);
});

test('stripComments', () => {
  assert.deepStrictEqual(stripComments('# top\nkey = value  # note\n\nother = 2'), [
    'key = value',
    'other = 2',
  ]);
  assert.deepStrictEqual(stripComments('a = 1'), ['a = 1']);
});

test('removeBlankLines', () => {
  assert.deepStrictEqual(removeBlankLines('a\n\n  \nb'), ['a', 'b']);
});

test('countWords', () => {
  assert.strictEqual(countWords('one two  three'), 3);
  assert.strictEqual(countWords(''), 0);
});

test('firstBoldContent از تلهٔ حریصی رد می‌شود', () => {
  assert.strictEqual(firstBoldContent('<b>x</b><b>y</b>'), 'x');
  assert.strictEqual(firstBoldContent('<b>a<b>b</b>'), 'b');
  assert.strictEqual(firstBoldContent('none'), null);
});

test('نسخهٔ حریص اشتباه می‌دهد', () => {
  assert.strictEqual(/<b>(.*)<\/b>/.exec('<b>x</b><b>y</b>')[1], 'x</b><b>y');
});
