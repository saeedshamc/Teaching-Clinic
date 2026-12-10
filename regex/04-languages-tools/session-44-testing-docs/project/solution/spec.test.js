'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { strictMatrix, failingCases, docFor, legacyPatterns } = require('../../solutions/solutions');
const { CASES } = require('../../src/spec');

test('ماتریس کامل سالم است', () => {
  assert.strictEqual(strictMatrix(CASES).ok, true);
});

test('مورد شکست‌دار پیدا می‌شود', () => {
  const failing = failingCases([{ name: 'bad', pattern: '^a$', positives: ['b'], negatives: ['a'] }]);
  assert.strictEqual(failing.length, 1);
});

test('مستند یک مورد', () => {
  assert.ok(docFor('عدد').includes('`123`'));
});

test('الگوهای قدیمی', () => {
  assert.strictEqual(legacyPatterns().length, 3);
});
