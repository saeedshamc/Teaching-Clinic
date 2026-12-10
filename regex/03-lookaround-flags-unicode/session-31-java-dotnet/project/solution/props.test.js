'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { parse, getValue, stripComments, isKey, unquote, summary } = require('./props');

const FILE = '# config\ntheme = dark\nport = 8080\nname = "test"\n';

test('parse reads key value pairs with line numbers', () => {
  assert.deepStrictEqual(parse(FILE), [
    { key: 'theme', value: 'dark', line: 2 },
    { key: 'port', value: '8080', line: 3 },
    { key: 'name', value: '"test"', line: 4 },
  ]);
});

test('parse skips comments and blank lines', () => {
  assert.deepStrictEqual(parse('# x\n\n  \n'), []);
});

test('getValue', () => {
  assert.strictEqual(getValue(FILE, 'port'), '8080');
  assert.strictEqual(getValue(FILE, 'missing'), null);
});

test('stripComments', () => {
  assert.strictEqual(stripComments('a=1 # note'), 'a=1 ');
});

test('isKey', () => {
  assert.strictEqual(isKey('a.b-c'), true);
  assert.strictEqual(isKey('a b'), false);
  assert.strictEqual(isKey(''), false);
});

test('unquote', () => {
  assert.strictEqual(unquote('"test"'), 'test');
  assert.strictEqual(unquote("'x'"), 'x');
  assert.strictEqual(unquote('plain'), 'plain');
});

test('summary', () => {
  assert.deepStrictEqual(summary(FILE), {
    count: 3,
    keys: ['theme', 'port', 'name'],
  });
});
