'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  parseAssignment,
  isQuoted,
  isRepeatedUnits,
  duplicatedWord,
  parseVersion,
  sameKey,
} = require('./config');

test('parseAssignment reads key and value', () => {
  assert.deepStrictEqual(parseAssignment('theme = dark'), { key: 'theme', value: 'dark' });
  assert.deepStrictEqual(parseAssignment('a=1'), { key: 'a', value: '1' });
  assert.strictEqual(parseAssignment('theme'), null);
});

test('isQuoted needs the same quote on both sides', () => {
  assert.strictEqual(isQuoted('"hi"'), true);
  assert.strictEqual(isQuoted("'hi'"), true);
  assert.strictEqual(isQuoted('"hi\''), false);
});

test('isRepeatedUnits escapes the unit', () => {
  assert.strictEqual(isRepeatedUnits('abab', 'ab'), true);
  assert.strictEqual(isRepeatedUnits('aba', 'ab'), false);
  assert.strictEqual(isRepeatedUnits('a.a.', 'a.'), true);
  assert.strictEqual(isRepeatedUnits('', 'ab'), false);
});

test('duplicatedWord', () => {
  assert.strictEqual(duplicatedWord('go go'), 'go');
  assert.strictEqual(duplicatedWord('go stop'), null);
});

test('parseVersion', () => {
  assert.deepStrictEqual(parseVersion('2.14'), { major: '2', minor: '14' });
  assert.strictEqual(parseVersion('2'), null);
});

test('sameKey ignores case only inside the group', () => {
  assert.strictEqual(sameKey('Theme', 'theme'), true);
  assert.strictEqual(sameKey('Theme', 'themex'), false);
  assert.strictEqual(sameKey('a.b', 'A.B'), true);
  assert.strictEqual(sameKey('a.b', 'axb'), false);
});
