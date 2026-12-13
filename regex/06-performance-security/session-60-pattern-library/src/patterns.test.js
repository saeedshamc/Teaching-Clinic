'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { LIBRARY, get, validate, ids, selfTest, describe, validateAll } = require('./patterns');

test('هر الگو نمونهٔ مثبت و منفی دارد', () => {
  for (const entry of LIBRARY) {
    assert.ok(entry.good.length > 0, entry.id);
    assert.ok(entry.bad.length > 0, entry.id);
  }
});

test('selfTest همه پاس می‌شوند', () => {
  const rows = selfTest();
  assert.strictEqual(rows.length, 8);
  for (const row of rows) {
    assert.deepStrictEqual(row.failures, [], row.id);
    assert.strictEqual(row.ok, true, row.id);
  }
});

test('validate', () => {
  assert.strictEqual(validate('email', 'a@b.co').ok, true);
  assert.deepStrictEqual(validate('email', 'nope'), { ok: false, reason: 'format' });
  assert.deepStrictEqual(validate('nope', 'x'), { ok: false, reason: 'unknown-pattern' });
  assert.deepStrictEqual(validate('email', 'a'.repeat(2000)), { ok: false, reason: 'too-long' });
});

test('ids یکتا هستند', () => {
  const list = ids();
  assert.strictEqual(new Set(list).size, list.length);
});

test('get و describe', () => {
  assert.strictEqual(get('ipv4').id, 'ipv4');
  assert.strictEqual(get('x'), null);
  assert.ok(describe('uuid').includes('UUID'));
});

test('validateAll', () => {
  const result = validateAll({ email: 'a@b.co', slug: 'Bad Slug' });
  assert.strictEqual(result.email.ok, true);
  assert.strictEqual(result.slug.ok, false);
});
