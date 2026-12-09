'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { DURATION, parseDuration, toSeconds, formatSeconds, sumDurations } = require('./duration');

test('تجزیهٔ هر سه واحد', () => {
  assert.deepStrictEqual(parseDuration('2h15m10s'), { hours: 2, minutes: 15, seconds: 10 });
  assert.deepStrictEqual(parseDuration('1h30m'), { hours: 1, minutes: 30, seconds: 0 });
  assert.deepStrictEqual(parseDuration('45s'), { hours: 0, minutes: 0, seconds: 45 });
  assert.deepStrictEqual(parseDuration(' 1h '), { hours: 1, minutes: 0, seconds: 0 });
});

test('رشتهٔ خالی و نامعتبر null می‌دهند', () => {
  assert.strictEqual(parseDuration(''), null);
  assert.strictEqual(parseDuration('   '), null);
  assert.strictEqual(parseDuration('1x'), null);
  assert.strictEqual(parseDuration('30m1h'), null);
  assert.strictEqual(parseDuration('1h 30m'), null);
});

test('الگو رشتهٔ خالی را match می‌کند', () => {
  assert.strictEqual(DURATION.test(''), true);
});

test('تبدیل به ثانیه', () => {
  assert.strictEqual(toSeconds({ hours: 1, minutes: 30, seconds: 0 }), 5400);
  assert.strictEqual(toSeconds({ seconds: 45 }), 45);
});

test('قالب‌بندی', () => {
  assert.strictEqual(formatSeconds(5400), '1h30m');
  assert.strictEqual(formatSeconds(3661), '1h1m1s');
  assert.strictEqual(formatSeconds(45), '45s');
  assert.strictEqual(formatSeconds(0), '0s');
});

test('جمع مدت‌ها', () => {
  const report = sumDurations(['1h30m', '45s', '1h']);
  assert.strictEqual(report.totalSeconds, 9045);
  assert.strictEqual(report.text, '2h30m45s');
  assert.strictEqual(report.failed, 0);
});

test('جمع با ورودی نامعتبر', () => {
  const report = sumDurations(['1h', 'bad']);
  assert.strictEqual(report.totalSeconds, 3600);
  assert.strictEqual(report.failed, 1);
});
