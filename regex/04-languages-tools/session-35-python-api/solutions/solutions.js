'use strict';

/** معادل‌های JS برای مقایسه. */

function text(value) {
  return String(value ?? '');
}

function numbered(value) {
  const raw = text(value);
  return { text: raw.replace(/\d+/g, '#'), count: (raw.match(/\d+/g) || []).length };
}

function expand(value) {
  return text(value).replace(/(?<word>[A-Za-z]+)/, '[$<word>]');
}

function splitKeep(value) {
  return text(value).split(/(\d+)/);
}

function spans(value) {
  return Array.from(text(value).matchAll(/[A-Za-z]+/g), (m) => [m[0], [m.index, m.index + m[0].length]]);
}

function parseDeadline(value) {
  const m = /^(?<year>\d{4})\s*-\s*(?<month>\d{2})$/.exec(text(value));
  return m ? { ...m.groups } : null;
}

module.exports = { numbered, expand, splitKeep, spans, parseDeadline };
