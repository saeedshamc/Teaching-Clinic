'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { isValid, extract, localPart, domain, mask, isUpperCaseDomain, normalize } = require('./email');

test('ایمیل‌های معتبر', () => {
  for (const value of ['a@b.co', 'first.last+tag@sub.example.com', 'user_name@mail-server.io']) {
    assert.strictEqual(isValid(value), true, value);
  }
});

test('ایمیل‌های نامعتبر', () => {
  for (const value of ['a@b', 'a@.com', '@b.com', 'a b@c.com', 'a@b..com', 'a@b.c']) {
    assert.strictEqual(isValid(value), false, value);
  }
});

test('استخراج از متن', () => {
  assert.deepStrictEqual(extract('mail a@b.co و c@d.org.'), ['a@b.co', 'c@d.org']);
  assert.deepStrictEqual(extract('هیچ'), []);
});

test('localPart و domain', () => {
  assert.strictEqual(localPart('A.B@Ex.com'), 'A.B');
  assert.strictEqual(domain('A.B@Ex.Com'), 'ex.com');
  assert.strictEqual(localPart('bad'), null);
});

test('mask', () => {
  assert.strictEqual(mask('saeed@example.com'), 's***@example.com');
  assert.strictEqual(mask('ab@example.com'), '**@example.com');
  assert.strictEqual(mask('bad'), 'bad');
});

test('isUpperCaseDomain', () => {
  assert.strictEqual(isUpperCaseDomain('a@B.com'), true);
  assert.strictEqual(isUpperCaseDomain('A@b.com'), false);
});

test('normalize', () => {
  assert.strictEqual(normalize('  A@Ex.COM '), 'A@ex.com');
  assert.strictEqual(normalize('bad'), 'bad');
});

test('نقطه در دامنه', () => {
  assert.strictEqual(isValid('a@b.c.d.e.com'), true);
  assert.strictEqual(isValid('a@-b.com'), false);
});
