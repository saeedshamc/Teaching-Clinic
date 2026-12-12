'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { parseLine, parseLog, summarize, toCSV, report, countBy } = require('./logtool');

const LOG = [
  '10.0.0.1 - - [10/Oct/2024:13:55:36 +0330] "GET /a HTTP/1.1" 200 100 "-" "curl/8"',
  '10.0.0.1 - - [10/Oct/2024:13:56:00 +0330] "GET /a HTTP/1.1" 200 50 "-" "curl/8"',
  '10.0.0.2 - - [10/Oct/2024:13:57:00 +0330] "POST /b HTTP/1.1" 404 10 "-" "curl/8"',
  '10.0.0.3 - - [10/Oct/2024:13:58:00 +0330] "GET /c HTTP/1.1" 500 20 "-" "curl/8"',
  'Oct 10 13:59:00 web1 nginx[12]: ERROR upstream timeout',
  'garbage',
].join('\n');

test('parseLine وب', () => {
  const entry = parseLine('10.0.0.1 - - [x] "GET /a HTTP/1.1" 200 100');
  assert.strictEqual(entry.kind, 'web');
  assert.strictEqual(entry.validIp, true);
  assert.strictEqual(entry.status, 200);
});

test('parseLine با IP نامعتبر', () => {
  const entry = parseLine('999.0.0.1 - - [x] "GET /a HTTP/1.1" 200 100');
  assert.strictEqual(entry.kind, 'web');
  assert.strictEqual(entry.validIp, false);
});

test('parseLine خطا', () => {
  assert.deepStrictEqual(parseLine(''), { kind: 'error', reason: 'empty' });
  assert.deepStrictEqual(parseLine('garbage'), { kind: 'error', reason: 'unparsed' });
  assert.strictEqual(parseLine('a'.repeat(9000)).reason, 'too-long');
});

test('parseLog', () => {
  const result = parseLog(LOG);
  assert.strictEqual(result.entries.length, 5);
  assert.deepStrictEqual(result.errors, [{ line: 6, reason: 'unparsed', text: 'garbage' }]);
});

test('summarize', () => {
  const stats = summarize(parseLog(LOG).entries);
  assert.strictEqual(stats.web, 4);
  assert.strictEqual(stats.syslog, 1);
  assert.deepStrictEqual(stats.status, { ok: 2, client: 1, server: 1 });
  assert.strictEqual(stats.bytes, 180);
  assert.deepStrictEqual(stats.topPaths[0], { path: '/a', count: 2 });
  assert.deepStrictEqual(stats.topIps[0], { ip: '10.0.0.1', count: 2 });
  assert.deepStrictEqual(stats.levels, [{ level: 'ERROR', count: 1 }]);
});

test('toCSV', () => {
  const csv = toCSV(parseLog(LOG).entries);
  assert.strictEqual(csv.split('\n').length, 6);
  assert.ok(csv.startsWith('kind,time,value,status,bytes'));
});

test('report و countBy', () => {
  const text = report(parseLog(LOG));
  assert.ok(text.includes('خطوط: 5'));
  assert.ok(text.includes('4xx=1'));
  assert.deepStrictEqual(countBy(['a', 'b', 'a']), [['a', 2], ['b', 1]]);
});
