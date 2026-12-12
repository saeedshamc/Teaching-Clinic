'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { parseAny, statusClass, topPaths, errorRate } = require('./solutions');

test('parseAny برای وب', () => {
  const r = parseAny('1.2.3.4 - - [x] "GET /a HTTP/1.1" 200 10');
  assert.strictEqual(r.kind, 'web');
  assert.strictEqual(r.entry.path, '/a');
});

test('parseAny برای syslog', () => {
  const r = parseAny('Oct 10 13:55:36 web1 cron: INFO done');
  assert.strictEqual(r.kind, 'syslog');
  assert.strictEqual(r.entry.program, 'cron');
});

test('parseAny برای خط نامعتبر', () => {
  assert.strictEqual(parseAny('garbage'), null);
});

test('statusClass', () => {
  assert.strictEqual(statusClass(204), '2xx');
  assert.strictEqual(statusClass(404), '4xx');
  assert.strictEqual(statusClass(503), '5xx');
});

test('topPaths', () => {
  const entries = [{ path: '/a' }, { path: '/a' }, { path: '/b' }];
  assert.deepStrictEqual(topPaths(entries, 1), [{ path: '/a', count: 2 }]);
});

test('errorRate', () => {
  const lines = [
    '1.2.3.4 - - [x] "GET /a HTTP/1.1" 200 10',
    '1.2.3.5 - - [x] "GET /a HTTP/1.1" 200 10',
    '1.2.3.6 - - [x] "GET /b HTTP/1.1" 500 10',
  ];
  assert.strictEqual(errorRate(lines), 33.3);
  assert.strictEqual(errorRate(['garbage']), 0);
});
