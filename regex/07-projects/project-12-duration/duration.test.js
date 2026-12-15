'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { parseDuration, formatDuration } = require('./duration');

test('ساعت و دقیقه با فاصله', () => {
  assert.strictEqual(parseDuration('1h 30m'), 5400);
});

test('ساعت و دقیقه چسبیده', () => {
  assert.strictEqual(parseDuration('1h30m'), 5400);
});

test('واحد کامل', () => {
  assert.strictEqual(parseDuration('2 days 4 hours'), 187200);
});

test('ثانیه و دقیقه', () => {
  assert.strictEqual(parseDuration('90s'), 90);
  assert.strictEqual(parseDuration('2 minutes 5 seconds'), 125);
});

test('عدد اعشاری', () => {
  assert.strictEqual(parseDuration('1.5h'), 5400);
});

test('هفته نه، روز بله', () => {
  assert.strictEqual(parseDuration('1w'), null);
});

test('کلمات بزرگ و کوچک یکی است', () => {
  assert.strictEqual(parseDuration('2 HOURS'), 7200);
});

test('قالب ساعت:دقیقه', () => {
  assert.strictEqual(parseDuration('1:30'), 5400);
  assert.strictEqual(parseDuration('2:15'), 8100);
});

test('قالب ساعت:دقیقه:ثانیه', () => {
  assert.strictEqual(parseDuration('1:02:03'), 3723);
});

test('دقیقه یا ثانیهٔ ۶۰ به بالا رد می‌شود', () => {
  assert.strictEqual(parseDuration('1:99'), null);
  assert.strictEqual(parseDuration('1:30:99'), null);
});

test('ISO 8601', () => {
  assert.strictEqual(parseDuration('PT1H30M'), 5400);
  assert.strictEqual(parseDuration('P1DT2H'), 93600);
  assert.strictEqual(parseDuration('PT45S'), 45);
});

test('ISO بدون عدد رد می‌شود', () => {
  assert.strictEqual(parseDuration('PT'), null);
  assert.strictEqual(parseDuration('P'), null);
});

test('متن خالی و عدد بی‌واحد null', () => {
  assert.strictEqual(parseDuration(''), null);
  assert.strictEqual(parseDuration('5'), null);
});

test('باقی‌ماندهٔ ناشناس null می‌دهد', () => {
  assert.strictEqual(parseDuration('1h banana'), null);
  assert.strictEqual(parseDuration('abc'), null);
});

test('ویرگول جداکننده پذیرفته می‌شود', () => {
  assert.strictEqual(parseDuration('1h, 30m'), 5400);
});

test('قالب‌بندی صفر', () => {
  assert.strictEqual(formatDuration(0), '0s');
});

test('قالب‌بندی ثانیه', () => {
  assert.strictEqual(formatDuration(45), '45s');
  assert.strictEqual(formatDuration(90), '1m 30s');
});

test('قالب‌بندی ساعت و روز', () => {
  assert.strictEqual(formatDuration(3661), '1h 1m 1s');
  assert.strictEqual(formatDuration(90061), '1d 1h 1m 1s');
});

test('قالب‌بندی منفی', () => {
  assert.strictEqual(formatDuration(-90), '-1m 30s');
});

test('گرد کردن ثانیهٔ اعشاری', () => {
  assert.strictEqual(formatDuration(59.6), '1m');
});

test('رفت و برگشت', () => {
  for (const value of [1, 60, 61, 3600, 5400, 86400, 90061]) {
    assert.strictEqual(parseDuration(formatDuration(value)), value);
  }
});
