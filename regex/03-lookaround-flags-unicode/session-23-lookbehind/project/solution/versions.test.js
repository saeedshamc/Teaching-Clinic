'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  extractVersions,
  scopedVersion,
  byPrefix,
  compareVersions,
  latestVersion,
  bumpPatch,
} = require('./versions');

test('extractVersions finds every semver', () => {
  assert.deepStrictEqual(extractVersions('pkg@1.2.3 and v4.5.6'), ['1.2.3', '4.5.6']);
  assert.deepStrictEqual(extractVersions('no version here'), []);
  assert.deepStrictEqual(extractVersions(''), []);
});

test('scopedVersion ignores the scope name', () => {
  assert.strictEqual(scopedVersion('@scope/pkg@1.2.3'), '1.2.3');
  assert.strictEqual(scopedVersion('pkg@1.2.3'), '1.2.3');
});

test('scopedVersion returns null when no @ version exists', () => {
  assert.strictEqual(scopedVersion('@scope/pkg'), null);
  assert.strictEqual(scopedVersion('v1.2.3'), null);
});

test('byPrefix filters by prefix', () => {
  assert.deepStrictEqual(byPrefix('v1.2.3 v4.5.6', 'v'), ['1.2.3', '4.5.6']);
  assert.deepStrictEqual(byPrefix('pkg@2.0.0', 'at'), ['2.0.0']);
});

test('compareVersions compares numbers, not text', () => {
  assert.ok(compareVersions('1.10.0', '1.9.9') > 0);
  assert.ok(compareVersions('2.0.0', '10.0.0') < 0);
  assert.strictEqual(compareVersions('1.2.3', '1.2.3'), 0);
});

test('latestVersion picks the numeric maximum', () => {
  assert.strictEqual(latestVersion(['1.2.3', '1.10.0']), '1.10.0');
  assert.strictEqual(latestVersion(['2.0.0', '10.0.0']), '10.0.0');
  assert.strictEqual(latestVersion([]), null);
});

test('bumpPatch increments the last number', () => {
  assert.strictEqual(bumpPatch('1.2.3'), '1.2.4');
  assert.strictEqual(bumpPatch('1.2.9'), '1.2.10');
  assert.strictEqual(bumpPatch('1.2'), null);
  assert.strictEqual(bumpPatch('abc'), null);
});
