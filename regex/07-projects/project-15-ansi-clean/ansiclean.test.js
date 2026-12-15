'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { stripAnsi, hasAnsi, visibleWidth, padEndVisible } = require('./ansiclean');

test('رنگ ساده حذف می‌شود', () => {
  assert.strictEqual(stripAnsi('\x1b[31mred\x1b[0m'), 'red');
});

test('کد چند بخشی با ;', () => {
  assert.strictEqual(stripAnsi('\x1b[1;32mok\x1b[0m'), 'ok');
});

test('متن بی‌کد دست نمی‌خورد', () => {
  assert.strictEqual(stripAnsi('plain text'), 'plain text');
});

test('کد حرکت نشانگر', () => {
  assert.strictEqual(stripAnsi('\x1b[2K\x1b[1Gdone'), 'done');
});

test('لینک OSC با BEL', () => {
  assert.strictEqual(stripAnsi('\x1b]8;;https://example.com\x07click\x1b]8;;\x07'), 'click');
});

test('عنوان OSC', () => {
  assert.strictEqual(stripAnsi('\x1b]0;my title\x07body'), 'body');
});

test('ESC تک‌حرفی', () => {
  assert.strictEqual(stripAnsi('\x1bMreset'), 'reset');
});

test('hasAnsi برای هر سه نوع', () => {
  assert.strictEqual(hasAnsi('\x1b[31mx'), true);
  assert.strictEqual(hasAnsi('\x1b]0;t\x07x'), true);
  assert.strictEqual(hasAnsi('\x1bMy'), true);
  assert.strictEqual(hasAnsi('plain'), false);
});

test('hasAnsi وضعیت regex را به هم نمی‌زند', () => {
  assert.strictEqual(hasAnsi('\x1b[31mx'), true);
  assert.strictEqual(hasAnsi('\x1b[31mx'), true);
  assert.strictEqual(hasAnsi('plain'), false);
});

test('پهنای دیدنی کد را نمی‌شمارد', () => {
  assert.strictEqual(visibleWidth('\x1b[31mabc\x1b[0m'), 3);
});

test('پهنای متن فارسی', () => {
  assert.strictEqual(visibleWidth('\x1b[32mسلام\x1b[0m'), 4);
});

test('پر کردن تا عرض', () => {
  assert.strictEqual(padEndVisible('\x1b[31mab\x1b[0m', 5), '\x1b[31mab\x1b[0m   ');
});

test('اگر عرض کافی باشد چیزی اضافه نمی‌شود', () => {
  assert.strictEqual(padEndVisible('\x1b[31mabcdef\x1b[0m', 3), '\x1b[31mabcdef\x1b[0m');
});

test('رشتهٔ خالی', () => {
  assert.strictEqual(stripAnsi(''), '');
  assert.strictEqual(visibleWidth(''), 0);
});

test('ورودی غیررشته‌ای', () => {
  assert.strictEqual(stripAnsi(123), '123');
});

test('کد ناقص دست نخورده می‌ماند', () => {
  assert.strictEqual(stripAnsi('a\x1b[31'), 'a\x1b[31');
});
