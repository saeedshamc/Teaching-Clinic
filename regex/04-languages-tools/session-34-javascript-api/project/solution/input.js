'use strict';

/** تجزیه‌گر ورودی کاربر با API جاوااسکریپت. */

function text(value) {
  return String(value ?? '');
}

function parsePhone(value) {
  const m = /^(?<area>\d{3})-(?<num>\d{4})$/.exec(text(value));
  return m ? { ...m.groups } : null;
}

function allNumbers(value) {
  return text(value).match(/\d+/g) || [];
}

function maskDigits(value) {
  return text(value).replace(/\d/g, '#');
}

function safeMatch(value, candidate) {
  const raw = text(value);
  return new RegExp(`^${RegExp.escape(raw)}$`).test(text(candidate));
}

function splitHead(value, limit) {
  const raw = text(value);
  const parts = raw.split(',');
  const n = Number(limit);
  if (!Number.isInteger(n) || n <= 1 || parts.length <= n) return [raw];
  return [parts.slice(0, n - 1).join(','), parts.slice(n - 1).join(',')];
}

function wordPositions(value) {
  return Array.from(text(value).matchAll(/[A-Za-z]+/g), (m) => ({ text: m[0], index: m.index }));
}

function groupSpans(value) {
  const m = /^(?<word>[A-Za-z]+)-(?<num>\d+)$/d.exec(text(value));
  if (!m) return null;
  return { word: [...m.indices.groups.word], num: [...m.indices.groups.num] };
}

module.exports = { parsePhone, allNumbers, maskDigits, safeMatch, splitHead, wordPositions, groupSpans };
