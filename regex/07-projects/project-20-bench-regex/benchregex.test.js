'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { benchmark, compare, scaling } = require('./benchregex');

test('benchmark شکل نتیجه را دارد', () => {
  const result = benchmark('\\d+', 'a1 b22 c333', { iterations: 10 });
  assert.strictEqual(result.pattern, '\\d+');
  assert.strictEqual(result.iterations, 10);
  assert.strictEqual(result.matchCount, 3);
  assert.ok(result.totalMs >= 0);
  assert.ok(result.usPerCall >= 0);
});

test('benchmark تعداد پیش‌فرض اجرا', () => {
  const result = benchmark('a', 'aaa');
  assert.strictEqual(result.iterations, 1000);
});

test('matchCount با الگوی بی‌تطابق صفر است', () => {
  assert.strictEqual(benchmark('zzz', 'abc', { iterations: 5 }).matchCount, 0);
});

test('پرچم i روی تطابق اثر دارد', () => {
  const text = 'ERROR error';
  const sensitive = benchmark('ERROR', text, { iterations: 5 });
  const insensitive = benchmark('ERROR', text, { iterations: 5, flags: 'i' });
  assert.strictEqual(sensitive.matchCount, 1);
  assert.strictEqual(insensitive.matchCount, 2);
  assert.strictEqual(insensitive.flags, 'i');
});

test('پرچم g در شمارش مشکل نمی‌سازد', () => {
  const result = benchmark('a', 'aaa', { iterations: 5, flags: 'g' });
  assert.strictEqual(result.matchCount, 3);
});

test('iterations باید عدد مثبت باشد', () => {
  assert.throws(() => benchmark('a', 'a', { iterations: 0 }), /positive integer/);
  assert.throws(() => benchmark('a', 'a', { iterations: 1.5 }), /positive integer/);
});

test('الگوی خراب خطا می‌دهد', () => {
  assert.throws(() => benchmark('([', 'a'), /bad pattern/);
});

test('ورودی غیررشته‌ای تبدیل می‌شود', () => {
  const result = benchmark('12', 12345, { iterations: 5 });
  assert.strictEqual(result.matchCount, 1);
});

test('compare همهٔ الگوها را برمی‌گرداند و مرتب است', () => {
  const results = compare(['zzz', 'a', '[0-9]+'], 'a1 a2 a3', { iterations: 50 });
  assert.strictEqual(results.length, 3);
  for (let i = 1; i < results.length; i += 1) {
    assert.ok(results[i - 1].usPerCall <= results[i].usPerCall);
  }
});

test('compare با فهرست خالی', () => {
  assert.deepStrictEqual(compare([], 'abc'), []);
});

test('scaling برای هر اندازه یک ردیف می‌دهد', () => {
  const rows = scaling('a+b', (size) => 'a'.repeat(size) + 'b', [5, 50, 500], { iterations: 5 });
  assert.deepStrictEqual(rows.map((row) => row.size), [5, 50, 500]);
  for (const row of rows) {
    assert.strictEqual(row.matchCount, 1);
    assert.ok(row.usPerCall >= 0);
  }
});

test('scaling با اندازه‌های خالی', () => {
  assert.deepStrictEqual(scaling('a', () => 'a', []), []);
});

test('scaling ورودی بی‌تطابق می‌دهد', () => {
  const rows = scaling('^z+$', (size) => 'a'.repeat(size), [10], { iterations: 5 });
  assert.strictEqual(rows[0].matchCount, 0);
});

test('الگوی RegExp هم پذیرفته می‌شود', () => {
  const result = benchmark(/a+/g, 'aaa', { iterations: 5 });
  assert.strictEqual(result.matchCount, 1);
  assert.strictEqual(result.pattern, 'a+');
});
