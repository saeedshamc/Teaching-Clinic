'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { isValid, parse, stripTracking, normalize, hostOf, dedupe } = require('./solutions');

test('isValid', () => {
  assert.strictEqual(isValid('https://a.com'), true);
  assert.strictEqual(isValid('ftp://a.com'), false);
});

test('parse', () => {
  assert.strictEqual(parse('https://a.com:8443/x').port, '8443');
  assert.strictEqual(parse('https://a.com').path, '/');
});

test('stripTracking', () => {
  assert.strictEqual(stripTracking('https://a.com/?utm_medium=x&ref=1'), 'https://a.com/?ref=1');
});

test('normalize', () => {
  assert.strictEqual(normalize('HTTP://A.com:80/x'), 'http://a.com/x');
});

test('hostOf', () => {
  assert.strictEqual(hostOf('https://Sub.A.com/x'), 'sub.a.com');
  assert.strictEqual(hostOf('nope'), null);
});

test('dedupe', () => {
  assert.deepStrictEqual(dedupe(['https://A.com/x?utm_source=a', 'https://a.com/x', 'https://b.com']), [
    'https://a.com/x',
    'https://b.com/',
  ]);
});
