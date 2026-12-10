'use strict';

/** پاسخ تمرین‌های جلسهٔ ۳۴. */

function text(value) {
  return String(value ?? '');
}

function firstIndex(value, pattern) {
  const index = text(value).search(new RegExp(pattern));
  return index === -1 ? null : index;
}

function allWords(value) {
  return Array.from(text(value).matchAll(/[A-Za-z]+/g), (m) => ({ text: m[0], index: m.index }));
}

function phoneParts(value) {
  const m = /^(?<area>\d{3})-(?<num>\d{4})$/.exec(text(value));
  return m ? { ...m.groups } : null;
}

function doubleDigits(value) {
  return text(value).replace(/\d/g, (d) => String(Number(d) * 2));
}

function splitHead(value, limit) {
  const raw = text(value);
  const parts = raw.split(',');
  const n = Number(limit);
  if (!Number.isInteger(n) || n <= 1 || parts.length <= n) return [raw];
  return [parts.slice(0, n - 1).join(','), parts.slice(n - 1).join(',')];
}

function safePattern(value) {
  const raw = text(value);
  return new RegExp(`^${RegExp.escape(raw)}$`).test(raw);
}

function groupSpans(value) {
  const m = /^(?<word>[A-Za-z]+)-(?<num>\d+)$/d.exec(text(value));
  if (!m) return null;
  return {
    word: m.indices.groups.word.slice(),
    num: m.indices.groups.num.slice(),
  };
}

function maskDigits(value) {
  return text(value).replace(/\d/g, '#');
}

module.exports = {
  firstIndex,
  allWords,
  phoneParts,
  doubleDigits,
  splitHead,
  safePattern,
  groupSpans,
  maskDigits,
};
