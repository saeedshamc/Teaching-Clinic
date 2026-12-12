'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  parseLog,
  filterByKind,
  errorRate,
  slowestByBytes,
  groupByProgram,
  invalidIpEntries,
  analyze,
  toJSON,
} = require('./solutions');

const LOG = [
  '10.0.0.1 - - [x] "GET /a HTTP/1.1" 200 500',
  '999.0.0.2 - - [x] "GET /b HTTP/1.1" 404 10',
  '10.0.0.3 - - [x] "GET /c HTTP/1.1" 500 900',
  'Oct 10 13:59:00 web1 nginx[1]: ERROR boom',
  'Oct 10 14:00:00 web1 cron: INFO done',
].join('\n');

test('filterByKind', () => {
  const { entries } = parseLog(LOG);
  assert.strictEqual(filterByKind(entries, 'web').length, 3);
  assert.strictEqual(filterByKind(entries, 'syslog').length, 2);
});

test('errorRate', () => {
  const { entries } = parseLog(LOG);
  assert.strictEqual(errorRate(entries), 66.7);
});

test('slowestByBytes', () => {
  const { entries } = parseLog(LOG);
  assert.deepStrictEqual(slowestByBytes(entries, 2), [
    { path: '/c', bytes: 900 },
    { path: '/a', bytes: 500 },
  ]);
});

test('groupByProgram', () => {
  const { entries } = parseLog(LOG);
  assert.deepStrictEqual(groupByProgram(entries), [
    { program: 'cron', count: 1 },
    { program: 'nginx', count: 1 },
  ]);
});

test('invalidIpEntries', () => {
  const { entries } = parseLog(LOG);
  assert.deepStrictEqual(invalidIpEntries(entries).map((entry) => entry.ip), ['999.0.0.2']);
});

test('analyze و toJSON', () => {
  const result = analyze(LOG);
  assert.strictEqual(result.summary.web, 3);
  assert.deepStrictEqual(result.invalidIps, ['999.0.0.2']);
  assert.ok(result.report.includes('خطوط: 5'));
  const parsed = JSON.parse(toJSON(LOG));
  assert.strictEqual(parsed.entries.length, 5);
});
