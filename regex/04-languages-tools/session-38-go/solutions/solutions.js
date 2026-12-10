'use strict';

function text(value) {
  return String(value ?? '');
}

function findAll(value, pattern) {
  return text(value).match(new RegExp(pattern, 'g')) || [];
}

function doubleDigits(value) {
  return text(value).replace(/\d/g, (d) => d + d);
}

function bracketWords(value) {
  return text(value).replace(/(?<w>[a-z]+)/g, '[$<w>]');
}

function splitLimit(value, limit) {
  const raw = text(value);
  const parts = raw.split(',');
  const n = Number(limit);
  if (!Number.isInteger(n) || n <= 1 || parts.length <= n) return [raw];
  return [parts.slice(0, n - 1).join(','), parts.slice(n - 1).join(',')];
}

module.exports = { findAll, doubleDigits, bracketWords, splitLimit };
