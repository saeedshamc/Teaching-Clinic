'use strict';

function text(value) {
  return String(value ?? '');
}

function parseDate(value) {
  const m = /^(?<year>\d{4})\s*-\s*(?<month>\d{2})$/.exec(text(value));
  return m ? { ...m.groups } : null;
}

function maskNumbers(value) {
  const raw = text(value);
  return { text: raw.replace(/\d+/g, '#'), count: (raw.match(/\d+/g) || []).length };
}

function wordsWithSpans(value) {
  return Array.from(text(value).matchAll(/[A-Za-z]+/g), (m) => [m[0], [m.index, m.index + m[0].length]]);
}

function splitNumbers(value) {
  return text(value).split(/\d+/);
}

function bracketFirstWord(value) {
  return text(value).replace(/(?<word>[A-Za-z]+)/, '[$<word>]');
}

module.exports = { parseDate, maskNumbers, wordsWithSpans, splitNumbers, bracketFirstWord };
