'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { addPattern, removePattern, checkHealth, toMarkdown, validateWith, isValidEntry } = require('./solutions');

const base = [
  {
    id: 'slug',
    pattern: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    description: 'نامک',
    good: ['a-b'],
    bad: ['A-b'],
  },
];

const pin = {
  id: 'pin',
  pattern: /^\d{4}$/,
  description: 'چهار رقم',
  good: ['1234'],
  bad: ['123', 'abcd'],
};

test('addPattern خوب', () => {
  const result = addPattern(base, pin);
  assert.strictEqual(result.ok, true);
  assert.strictEqual(result.library.length, 2);
  assert.strictEqual(base.length, 1);
});

test('addPattern ورودی بد و شناسهٔ تکراری', () => {
  assert.strictEqual(addPattern(base, { id: 'x' }).reason, 'invalid-entry');
  assert.strictEqual(addPattern(base, { ...pin, bad: [] }).reason, 'invalid-entry');
  assert.strictEqual(addPattern(base, { ...pin, id: 'slug' }).reason, 'duplicate-id');
});

test('addPattern نمونهٔ نادرست را رد می‌کند', () => {
  const result = addPattern(base, { ...pin, pattern: /^\d{3}$/ });
  assert.strictEqual(result.reason, 'examples-fail');
  assert.deepStrictEqual(result.failures, ['good:1234', 'bad:123']);
});

test('removePattern', () => {
  const result = removePattern([...base, pin], 'slug');
  assert.deepStrictEqual(result.map((entry) => entry.id), ['pin']);
});

test('checkHealth', () => {
  assert.deepStrictEqual(checkHealth(base), { total: 1, ok: true, failing: [] });
  const broken = [...base, { ...pin, pattern: /^\d{3}$/ }];
  assert.deepStrictEqual(checkHealth(broken).failing, ['pin']);
  assert.strictEqual(checkHealth(broken).ok, false);
});

test('toMarkdown', () => {
  const md = toMarkdown(base);
  assert.strictEqual(md.split('\n')[0], '| id | description | pattern |');
  assert.ok(md.includes('| `slug` | نامک | `^[a-z0-9]+(?:-[a-z0-9]+)*$` |'));
});

test('validateWith', () => {
  assert.strictEqual(validateWith(base, 'slug', 'a-b').ok, true);
  assert.strictEqual(validateWith(base, 'slug', 'A-b').reason, 'format');
  assert.strictEqual(validateWith(base, 'nope', 'x').reason, 'unknown-pattern');
  assert.strictEqual(validateWith(base, 'slug', 'a'.repeat(2000)).reason, 'too-long');
});

test('isValidEntry', () => {
  assert.strictEqual(isValidEntry(base[0]), true);
  assert.strictEqual(isValidEntry(null), false);
  assert.strictEqual(isValidEntry({ ...pin, pattern: 'not-regex' }), false);
});
