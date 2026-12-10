'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { isValid, extract, domain, mask, normalize, rejectReason } = require('./solutions');

test('isValid', () => {
  assert.strictEqual(isValid('a@b.co'), true);
  assert.strictEqual(isValid('a@b'), false);
});

test('extract', () => {
  assert.deepStrictEqual(extract('x a@b.co y c@d.org'), ['a@b.co', 'c@d.org']);
});

test('domain', () => {
  assert.strictEqual(domain('a@B.Co'), 'b.co');
});

test('mask', () => {
  assert.strictEqual(mask('saeed@example.com'), 's***@example.com');
  assert.strictEqual(mask('x@y.z'), '*@y.z');
});

test('normalize', () => {
  assert.strictEqual(normalize(' A@B.Co '), 'A@b.co');
});

test('rejectReason', () => {
  assert.strictEqual(rejectReason('a b@c.com'), 'کاراکتر محلی');
  assert.strictEqual(rejectReason('a@b..com'), 'دامنه');
  assert.strictEqual(rejectReason('a@b.co'), null);
  assert.strictEqual(rejectReason('a@@b.co'), 'تعداد @');
});
