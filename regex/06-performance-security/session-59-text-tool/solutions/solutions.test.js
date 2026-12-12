'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { pipeline, topWords, redactEmails, redactUrls, excerpt, analyze } = require('./solutions');

test('pipeline', () => {
  assert.strictEqual(pipeline('<b>يك</b>  متن'), 'یک متن');
});

test('pipeline با مرحلهٔ دلخواه', () => {
  assert.strictEqual(pipeline('a  b', [['squash', (value) => value.replace(/\s+/g, ' ')]]), 'a b');
});

test('topWords', () => {
  assert.deepStrictEqual(topWords('متن متن دیگر', 1), [{ word: 'متن', count: 2 }]);
});

test('redact', () => {
  assert.strictEqual(redactEmails('a@b.co و c@d.org'), '[ایمیل] و [ایمیل]');
  assert.strictEqual(redactUrls('به https://a.com/x برو'), 'به [نشانی] برو');
});

test('excerpt', () => {
  assert.strictEqual(excerpt('  سلام   دنیا ', 20), 'سلام دنیا');
  assert.strictEqual(excerpt('abcdefghij', 5), 'abcde…');
});

test('analyze', () => {
  const result = analyze('<p>سلام a@b.co</p>');
  assert.strictEqual(result.entities.emails[0], 'a@b.co');
  assert.ok(result.safe.includes('[ایمیل]'));
  assert.strictEqual(typeof result.stats.words, 'number');
});
