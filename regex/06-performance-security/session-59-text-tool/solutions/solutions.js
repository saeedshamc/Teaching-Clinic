'use strict';

const base = require('../src/texttool');

const { clean, entities, stats, words, summary, EMAIL_RE, URL_RE } = base;

const STEPS = [
  ['tag', (value) => base.stripTags(value)],
  ['diacritic', (value) => base.stripDiacritics(value)],
  ['persian', (value) => base.toPersian(value)],
  ['tidy', (value) => base.tidy(value)],
];

function pipeline(value, steps = STEPS) {
  return steps.reduce((current, [, fn]) => fn(current), String(value ?? ''));
}

function topWords(value, limit = 3) {
  const counts = new Map();
  for (const word of words(value)) {
    const key = word.toLowerCase();
    if (key.length < 2) continue;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([word, count]) => ({ word, count }));
}

function redactEmails(value) {
  return String(value ?? '').replace(EMAIL_RE, '[ایمیل]');
}

function redactUrls(value) {
  return String(value ?? '').replace(URL_RE, '[نشانی]');
}

function excerpt(value, length = 80) {
  const body = clean(value).replace(/\s+/g, ' ');
  if (body.length <= length) return body;
  return `${body.slice(0, length).trimEnd()}…`;
}

function analyze(value) {
  const body = clean(value);
  return {
    clean: body,
    stats: stats(value),
    entities: entities(value),
    topWords: topWords(value),
    summary: summary(value),
    excerpt: excerpt(value),
    safe: redactUrls(redactEmails(body)),
  };
}

module.exports = { ...base, STEPS, pipeline, topWords, redactEmails, redactUrls, excerpt, analyze };
