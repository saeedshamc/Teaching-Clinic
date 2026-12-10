'use strict';

function text(value) {
  return String(value ?? '');
}

function matchAll(pattern, value) {
  return text(value).match(new RegExp(pattern, 'g')) || [];
}

function doubleDigits(value) {
  return text(value).replace(/\d/g, (d) => String(Number(d) * 2));
}

function bracketWord(value) {
  return text(value).replace(/(?<w>[a-z]+)/, '[$<w>]');
}

function splitLimit(value, limit) {
  const raw = text(value);
  const parts = raw.split(',');
  const n = Number(limit);
  if (!Number.isInteger(n) || n <= 1 || parts.length <= n) return [raw];
  return [parts.slice(0, n - 1).join(','), parts.slice(n - 1).join(',')];
}

function escapeLiteral(value) {
  return RegExp.escape(text(value));
}

module.exports = { matchAll, doubleDigits, bracketWord, splitLimit, escapeLiteral };
