'use strict';

function text(value) {
  return String(value ?? '');
}

function phoneParts(value) {
  const m = /^(?<area>\d{3})-(?<num>\d{4})$/.exec(text(value));
  return m ? { ...m.groups } : null;
}

function replaceWords(value) {
  return text(value).replace(/(?<w>[a-z]+)/g, '[$<w>]');
}

function splitLimit(value, limit) {
  const raw = text(value);
  const parts = raw.split(',');
  const n = Number(limit);
  if (!Number.isInteger(n) || n <= 1 || parts.length <= n) return [raw];
  return [parts.slice(0, n - 1).join(','), parts.slice(n - 1).join(',')];
}

function quoteLiteral(value) {
  return RegExp.escape(text(value));
}

module.exports = { phoneParts, replaceWords, splitLimit, quoteLiteral };
