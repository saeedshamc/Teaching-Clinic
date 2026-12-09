'use strict';

const assert = require('node:assert');
const test = require('node:test');
const {
  atomicAlternation,
  plainAlternation,
  atomicQuoted,
  atomicEmail,
  emailGroups,
  supportsAtomic,
} = require('./solutions');

test('اتمیک انتخاب را قفل می‌کند', () => {
  assert.strictEqual(atomicAlternation('abc'), false);
  assert.strictEqual(plainAlternation('abc'), true);
  assert.strictEqual(atomicAlternation('ac'), true);
});

test('نقل‌قول اتمیک', () => {
  assert.strictEqual(atomicQuoted('"abc"'), true);
  assert.strictEqual(atomicQuoted('"a"b"'), false);
});

test('ایمیل اتمیک', () => {
  assert.strictEqual(atomicEmail('a@b.co'), true);
  assert.strictEqual(atomicEmail('a@@b.co'), false);
});

test('گروه‌های ایمیل', () => {
  assert.deepStrictEqual(emailGroups('a@b.co'), ['a', 'b', 'co']);
  assert.strictEqual(emailGroups('a@b'), null);
});

test('JS گروه اتمیک ندارد', () => {
  assert.strictEqual(supportsAtomic(), false);
});
