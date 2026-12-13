'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { createBook } = require('./book');

const pin = {
  id: 'hex',
  pattern: /^#[0-9a-f]{6}$/i,
  description: 'رنگ هگز شش رقمی',
  good: ['#a1b2c3'],
  bad: ['#abc', 'a1b2c3'],
};

test('کتابخانهٔ پیش‌فرض سالم است', () => {
  const book = createBook();
  assert.deepStrictEqual(book.health(), { total: 4, ok: true, failing: [] });
  assert.deepStrictEqual(book.ids(), ['email', 'slug', 'ipv4', 'pin']);
});

test('add یک الگوی درست', () => {
  const book = createBook();
  assert.deepStrictEqual(book.add(pin), { ok: true });
  assert.strictEqual(book.has('hex'), true);
  assert.strictEqual(book.health().ok, true);
});

test('add ورودی بد را رد می‌کند', () => {
  const book = createBook();
  assert.strictEqual(book.add(null).reason, 'invalid-entry');
  assert.strictEqual(book.add({ ...pin, good: [] }).reason, 'invalid-entry');
  assert.strictEqual(book.add({ ...pin, pattern: '#abc' }).reason, 'invalid-entry');
});

test('add identificator تکراری را رد می‌کند', () => {
  const book = createBook();
  assert.strictEqual(book.add({ ...pin, id: 'email' }).reason, 'duplicate-id');
});

test('add الگویی را که نمونهٔ خودش را رد می‌کند نمی‌پذیرد', () => {
  const book = createBook();
  assert.strictEqual(book.add({ ...pin, pattern: /^#[0-9a-f]{3}$/i }).reason, 'examples-fail');
  assert.strictEqual(book.has('hex'), false);
});

test('validate', () => {
  const book = createBook();
  assert.deepStrictEqual(book.validate('pin', '1234'), { ok: true, reason: '' });
  assert.deepStrictEqual(book.validate('pin', '12'), { ok: false, reason: 'format' });
  assert.deepStrictEqual(book.validate('nope', 'x'), { ok: false, reason: 'unknown-pattern' });
  assert.deepStrictEqual(book.validate('pin', '1'.repeat(2000)), { ok: false, reason: 'too-long' });
});

test('validateMany', () => {
  const book = createBook();
  const result = book.validateMany({ pin: '1234', slug: 'Bad Slug' });
  assert.strictEqual(result.pin.ok, true);
  assert.strictEqual(result.slug.ok, false);
});

test('remove و has', () => {
  const book = createBook();
  assert.strictEqual(book.remove('pin'), true);
  assert.strictEqual(book.remove('pin'), false);
  assert.strictEqual(book.has('pin'), false);
});

test('health الگوی شکسته را پیدا می‌کند', () => {
  const book = createBook();
  book.add(pin);
  const broken = book.find('hex');
  broken.bad.push('#a1b2c3');
  const report = book.health();
  assert.deepStrictEqual(report.failing, ['hex']);
  assert.strictEqual(report.ok, false);
});

test('docs جدول با ستون نمونه', () => {
  const book = createBook();
  const md = book.docs();
  const lines = md.split('\n');
  assert.strictEqual(lines[0], '| id | description | pattern | sample |');
  assert.strictEqual(lines.length, 6);
  assert.ok(md.includes('| `email` | ایمیل |'));
  assert.ok(md.includes('`a@b.co`'));
});

test('الگوی ایمیل a@b..com را رد می‌کند', () => {
  const book = createBook();
  assert.strictEqual(book.validate('email', 'a@b.co').ok, true);
  assert.strictEqual(book.validate('email', 'a@b..com').ok, false);
  assert.strictEqual(book.validate('email', 'first.last+tag@sub.example.com').ok, true);
  assert.strictEqual(book.validate('email', 'a@-b.co').ok, false);
});

test('کتابخانه‌ها مستقل هستند', () => {
  const first = createBook();
  const second = createBook();
  first.remove('pin');
  assert.strictEqual(second.has('pin'), true);
});
