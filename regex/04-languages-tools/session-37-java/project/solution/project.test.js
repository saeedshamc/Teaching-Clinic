'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { phoneParts, replaceWords, splitLimit, quoteLiteral } = require('../../solutions/solutions');

test('phoneParts', () => {
  assert.deepStrictEqual(phoneParts('021-1234'), { area: '021', num: '1234' });
  assert.strictEqual(phoneParts('x'), null);
});

test('replaceWords', () => {
  assert.strictEqual(replaceWords('a1b'), '[a]1[b]');
});

test('splitLimit', () => {
  assert.deepStrictEqual(splitLimit('x,y,z', 2), ['x', 'y,z']);
});

test('quoteLiteral', () => {
  assert.strictEqual(new RegExp(`^${quoteLiteral('a.b')}$`).test('a.b'), true);
});
