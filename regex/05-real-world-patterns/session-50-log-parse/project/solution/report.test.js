'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { parseAny, topPaths, errorRate, statusClass } = require('../../solutions/solutions');

const LINES = [
  '1.2.3.4 - - [x] "GET /a HTTP/1.1" 200 10',
  '1.2.3.5 - - [x] "GET /a HTTP/1.1" 200 20',
  '1.2.3.6 - - [x] "GET /b HTTP/1.1" 404 0',
  '1.2.3.7 - - [x] "GET /c HTTP/1.1" 500 5',
  'garbage',
];

test('شمار خطوط پارس‌شده', () => {
  assert.strictEqual(LINES.map(parseAny).filter(Boolean).length, 4);
});

test('پرتکرارترین مسیر', () => {
  const entries = LINES.map(parseAny)
    .filter((item) => item && item.kind === 'web')
    .map((item) => item.entry);
  assert.deepStrictEqual(topPaths(entries, 1), [{ path: '/a', count: 2 }]);
});

test('درصد خطا', () => {
  assert.strictEqual(errorRate(LINES), 50);
});

test('کلاس وضعیت', () => {
  assert.strictEqual(statusClass(404), '4xx');
});

test('syslog در فهرست', () => {
  const mix = [...LINES, 'Oct 10 13:55:36 web1 cron: WARN slow job'];
  const kinds = mix.map(parseAny).filter(Boolean).map((item) => item.kind);
  assert.strictEqual(kinds.filter((kind) => kind === 'syslog').length, 1);
});

test('سطح در syslog', () => {
  assert.strictEqual(parseAny('Oct 10 13:55:36 web1 cron: WARN slow job').entry.level, 'WARN');
});
