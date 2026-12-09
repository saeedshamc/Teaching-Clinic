'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  dollarsOnly,
  exactThree,
  separateUnits,
  splitAtBorder,
  allPairs,
  lastWord,
  wholeWord,
  camelToKebab,
} = require('./solutions');

test('dollarsOnly', () => {
  assert.strictEqual(dollarsOnly('$12.50'), '12');
  assert.strictEqual(dollarsOnly('$12.5'), null);
  assert.strictEqual(dollarsOnly('12.50$'), null);
});

test('exactThree', () => {
  assert.strictEqual(exactThree('1234 567'), '567');
  assert.strictEqual(exactThree('1234'), null);
  assert.strictEqual(exactThree('12'), null);
});

test('separateUnits', () => {
  assert.strictEqual(separateUnits('10px 20em'), '10 px 20 em');
  assert.strictEqual(separateUnits('abc'), 'abc');
});

test('splitAtBorder', () => {
  assert.deepStrictEqual(splitAtBorder('10px'), ['10', 'px']);
  assert.deepStrictEqual(splitAtBorder('px10'), ['px10']);
});

test('allPairs', () => {
  assert.deepStrictEqual(allPairs('abcd'), ['ab', 'bc', 'cd']);
  assert.deepStrictEqual(allPairs('a'), []);
});

test('lastWord', () => {
  assert.strictEqual(lastWord('ab cd'), 'cd');
  assert.strictEqual(lastWord('ab cd '), null);
  assert.strictEqual(lastWord('ab'), null);
});

test('wholeWord', () => {
  assert.strictEqual(wholeWord('cat scatter', 'cat'), true);
  assert.strictEqual(wholeWord('scatter', 'cat'), false);
  assert.strictEqual(wholeWord('a.b a.b', 'a.b'), true);
});

test('camelToKebab', () => {
  assert.strictEqual(camelToKebab('fooBar'), 'foo-Bar');
  assert.strictEqual(camelToKebab('FooBar'), 'Foo-Bar');
  assert.strictEqual(camelToKebab('foobar'), 'foobar');
});
