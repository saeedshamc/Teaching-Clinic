'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { rewriteUrl, normalizePath, normalizePercent } = require('./urlrewrite');

test('طرح و هاست کوچک می‌شود', () => {
  assert.strictEqual(rewriteUrl('HTTPS://Example.COM/Path'), 'https://example.com/Path');
});

test('پورت پیش‌فرض حذف می‌شود', () => {
  assert.strictEqual(rewriteUrl('https://example.com:443/a'), 'https://example.com/a');
  assert.strictEqual(rewriteUrl('http://example.com:80/a'), 'http://example.com/a');
});

test('پورت غیرپیش‌فرض می‌ماند', () => {
  assert.strictEqual(rewriteUrl('https://example.com:8443/a'), 'https://example.com:8443/a');
  assert.strictEqual(rewriteUrl('http://example.com:443/a'), 'http://example.com:443/a');
});

test('نقطهٔ آخر هاست حذف می‌شود', () => {
  assert.strictEqual(rewriteUrl('https://example.com./a'), 'https://example.com/a');
});

test('اسلش تکراری و نقطهٔ مسیر', () => {
  assert.strictEqual(normalizePath('/a//b/./c/'), '/a/b/c');
});

test('پرش از مسیر', () => {
  assert.strictEqual(normalizePath('/a/b/../c'), '/a/c');
  assert.strictEqual(normalizePath('/../x'), '/x');
});

test('ریشه اسلش تنها دارد', () => {
  assert.strictEqual(rewriteUrl('https://example.com'), 'https://example.com/');
  assert.strictEqual(rewriteUrl('https://example.com/'), 'https://example.com/');
});

test('اسلش آخر حذف می‌شود', () => {
  assert.strictEqual(rewriteUrl('https://example.com/a/b/'), 'https://example.com/a/b');
});

test('پارامترهای ردیابی حذف می‌شوند', () => {
  assert.strictEqual(
    rewriteUrl('https://example.com/?utm_source=x&b=2&fbclid=9&a=1'),
    'https://example.com/?a=1&b=2'
  );
});

test('پارامترها مرتب می‌شوند', () => {
  assert.strictEqual(rewriteUrl('https://example.com/?z=1&a=2&a=1'), 'https://example.com/?a=1&a=2&z=1');
});

test('اگر پارامتری نماند ? حذف می‌شود', () => {
  assert.strictEqual(rewriteUrl('https://example.com/a?utm_medium=email&gclid=x'), 'https://example.com/a');
});

test('پارامتر بی‌مساوی می‌ماند', () => {
  assert.strictEqual(rewriteUrl('https://example.com/?flag&b=1'), 'https://example.com/?b=1&flag');
});

test('پارامتر و مرتب‌سازی را می‌توان خاموش کرد', () => {
  assert.strictEqual(
    rewriteUrl('https://example.com/?utm_source=x&b=2&a=1', { stripTracking: false, sortQuery: false }),
    'https://example.com/?utm_source=x&b=2&a=1'
  );
});

test('%7E به ~ باز می‌شود', () => {
  assert.strictEqual(normalizePercent('/Path/%7Euser'), '/Path/~user');
});

test('کدگذاری غیرمجاز بزرگ نوشته می‌شود', () => {
  assert.strictEqual(normalizePercent('a%20b%2f'), 'a%20b%2F');
});

test('کدگذاری فارسی دست نمی‌خورد', () => {
  assert.strictEqual(rewriteUrl('https://example.com/?tag=%d8%a7'), 'https://example.com/?tag=%D8%A7');
});

test('%2e%2e پیش از نرمال‌سازی باز می‌شود', () => {
  assert.strictEqual(rewriteUrl('https://example.com/a/%2e%2e/b'), 'https://example.com/b');
});

test('fragment می‌ماند و # تنها حذف می‌شود', () => {
  assert.strictEqual(rewriteUrl('https://example.com/a#top'), 'https://example.com/a#top');
  assert.strictEqual(rewriteUrl('https://example.com/a#'), 'https://example.com/a');
});

test('فاصلهٔ دور نشانی حذف می‌شود', () => {
  assert.strictEqual(rewriteUrl('  https://example.com/a  '), 'https://example.com/a');
});

test('نشانی خراب خطا می‌دهد', () => {
  assert.throws(() => rewriteUrl('not a url'), /bad url/);
  assert.throws(() => rewriteUrl('example.com/a'), /bad url/);
});
