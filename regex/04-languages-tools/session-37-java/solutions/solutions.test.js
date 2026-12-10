'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { phoneParts, replaceWords, splitLimit, quoteLiteral } = require('./solutions');

test('phoneParts', () => {
  assert.deepStrictEqual(phoneParts('021-1234'), { area: '021', num: '1234' });
  assert.strictEqual(phoneParts('21-1234'), null);
});

test('replaceWords', () => {
  assert.strictEqual(replaceWords('ab 12 cd'), '[ab] 12 [cd]');
  assert.strictEqual(replaceWords('12'), '12');
});

test('splitLimit', () => {
  assert.deepStrictEqual(splitLimit('a,b,c', 2), ['a', 'b,c']);
  assert.deepStrictEqual(splitLimit('a,b,c', 1), ['a,b,c']);
});

test('quoteLiteral', () => {
  assert.strictEqual(new RegExp(`^${quoteLiteral('a.b')}$`).test('a.b'), true);
  assert.strictEqual(new RegExp(`^${quoteLiteral('a.b')}$`).test('axb'), false);
});
