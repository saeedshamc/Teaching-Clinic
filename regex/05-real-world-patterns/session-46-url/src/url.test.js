'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { isValid, extract, parse, stripTracking, normalize, isRelative } = require('./url');

test('URL معتبر', () => {
  for (const value of ['https://example.com', 'http://a.io/x?y=1#z', 'https://sub.example.com:8443/path']) {
    assert.strictEqual(isValid(value), true, value);
  }
});

test('URL نامعتبر', () => {
  for (const value of ['ftp://a.com', 'example.com', 'https://', 'https://a b.com', 'https://a.com:123456']) {
    assert.strictEqual(isValid(value), false, value);
  }
});

test('extract', () => {
  assert.deepStrictEqual(extract('به https://a.com/x و http://b.io مراجعه کن'), [
    'https://a.com/x',
    'http://b.io',
  ]);
});

test('parse', () => {
  assert.deepStrictEqual(parse('https://Ex.COM:8443/p?q=1#f'), {
    scheme: 'https',
    host: 'ex.com',
    port: '8443',
    path: '/p',
    query: 'q=1',
    fragment: 'f',
  });
  assert.strictEqual(parse('nope'), null);
});

test('path پیش‌فرض', () => {
  assert.strictEqual(parse('https://a.com').path, '/');
  assert.strictEqual(parse('https://a.com').port, '');
});

test('stripTracking', () => {
  assert.strictEqual(stripTracking('https://a.com/x?utm_source=t&id=7'), 'https://a.com/x?id=7');
  assert.strictEqual(stripTracking('https://a.com/x?utm_source=t'), 'https://a.com/x');
  assert.strictEqual(stripTracking('https://a.com/x?utm_source=t#f'), 'https://a.com/x#f');
});

test('normalize', () => {
  assert.strictEqual(normalize('HTTPS://A.com:443/x'), 'https://a.com/x');
  assert.strictEqual(normalize('http://a.com:80'), 'http://a.com/');
  assert.strictEqual(normalize('http://a.com:8080'), 'http://a.com:8080/');
});

test('isRelative', () => {
  assert.strictEqual(isRelative('/x/y'), true);
  assert.strictEqual(isRelative('https://a.com'), false);
});
