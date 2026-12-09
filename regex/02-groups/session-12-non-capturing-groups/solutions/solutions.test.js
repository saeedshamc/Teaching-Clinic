'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { shapeOnlyDate, parseDuration, formatDuration } = require('./solutions');

test('(ab)+ گروه می‌سازد، (?:ab)+ نه', () => {
  assert.deepStrictEqual('ababab'.match(/(ab)+/).slice(1), ['ab']);
  assert.deepStrictEqual('ababab'.match(/(?:ab)+/).slice(1), []);
});

test('(?:...) با $1 در جایگزینی کار می‌کند', () => {
  assert.deepStrictEqual('ababab'.match(/^((?:ab)+)$/).slice(1), ['ababab']);
});

test('سنجش تاریخ بدون گروه', () => {
  assert.strictEqual(shapeOnlyDate('2024-07-15'), true);
  assert.strictEqual(shapeOnlyDate('2024-7-15'), false);
  assert.deepStrictEqual('2024-07-15'.match(/^\d{4}(?:-\d{2}){2}$/).slice(1), []);
});

test('کد تکراری بدون گروه', () => {
  assert.strictEqual(/^(?:[A-Z]{2}\d{3})+$/.test('AB123CD456'), true);
  assert.strictEqual(/^([A-Z]{2}\d{3})+$/.test('AB123CD456'), true);
  assert.deepStrictEqual('AB123CD456'.match(/^([A-Z]{2}\d{3})+$/).slice(1), ['CD456']);
});

test('parseDuration هر واحد را جدا می‌دهد', () => {
  assert.deepStrictEqual(parseDuration('2h15m10s'), { hours: 2, minutes: 15, seconds: 10 });
  assert.deepStrictEqual(parseDuration('1h30m'), { hours: 1, minutes: 30, seconds: 0 });
  assert.deepStrictEqual(parseDuration('45s'), { hours: 0, minutes: 0, seconds: 45 });
});

test('parseDuration رشتهٔ خالی را رد می‌کند', () => {
  assert.strictEqual(parseDuration(''), null);
  assert.strictEqual(parseDuration('   '), null);
  assert.strictEqual(parseDuration('abc'), null);
  assert.strictEqual(parseDuration('30m1h'), null);
});

test('formatDuration صفرها را حذف می‌کند', () => {
  assert.strictEqual(formatDuration({ hours: 1, minutes: 30, seconds: 0 }), '1h30m');
  assert.strictEqual(formatDuration({ hours: 0, minutes: 0, seconds: 45 }), '45s');
  assert.strictEqual(formatDuration({}), '0s');
});
