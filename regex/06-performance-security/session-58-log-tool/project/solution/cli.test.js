'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { analyze, parseLog, toJSON, summarize } = require('../../solutions/solutions');

const LOG = [
  '10.0.0.1 - - [10/Oct/2024:13:55:36 +0330] "GET /a HTTP/1.1" 200 100',
  '10.0.0.2 - - [10/Oct/2024:13:56:00 +0330] "GET /a HTTP/1.1" 404 10',
  '10.0.0.3 - - [10/Oct/2024:13:57:00 +0330] "GET /b HTTP/1.1" 500 20',
  'Oct 10 13:58:00 web1 nginx[1]: WARN slow',
  'bad line',
].join('\n');

test('گزارش کامل', () => {
  const result = analyze(LOG);
  assert.strictEqual(result.summary.total, 4);
  assert.strictEqual(result.errors.length, 1);
  assert.strictEqual(result.errorRate, 66.7);
});

test('مسیر پرتکرار', () => {
  assert.deepStrictEqual(analyze(LOG).summary.topPaths[0], { path: '/a', count: 2 });
});

test('بدون خطا', () => {
  const result = analyze(LOG.split('\n')[0]);
  assert.deepStrictEqual(result.errors, []);
});

test('CSV خروجی', () => {
  const csv = analyze(LOG).csv;
  assert.ok(csv.startsWith('kind,time'));
  assert.strictEqual(csv.split('\n').length, 5);
});

test('JSON معتبر', () => {
  const parsed = JSON.parse(toJSON(LOG));
  assert.strictEqual(parsed.entries.length, 4);
  assert.strictEqual(parsed.errors[0].reason, 'unparsed');
});

test('برنامه‌ها', () => {
  assert.deepStrictEqual(analyze(LOG).programs, [{ program: 'nginx', count: 1 }]);
});

test('خلاصهٔ متنی', () => {
  assert.ok(analyze(LOG).report.includes('خطای پارس: 1'));
});
