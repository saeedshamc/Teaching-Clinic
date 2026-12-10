'use strict';

/** پاسخ تمرین‌های جلسهٔ ۳۲ (سازگار با RE2). */

function text(value) {
  return String(value ?? '');
}

function escapeRegExp(value) {
  return String(value ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isArabicWord(value) {
  return /^[\u0621-\u06FF]+$/.test(text(value));
}

function parseYear(value) {
  const m = /^(\d{4})$/.exec(text(value));
  return m ? m[1] : null;
}

function isCat(value) {
  return /^cat$/.test(text(value));
}

function isCsv(value) {
  return /^\w+(?:,\w+)*$/.test(text(value));
}

function isBoundedNumber(value) {
  return /^\d{1,10}$/.test(text(value));
}

function catNotS(value) {
  return /^cat(?:[^s]|$)$/.test(text(value));
}

function countWord(value, word) {
  const safe = escapeRegExp(word);
  if (!safe) return 0;
  return (text(value).match(new RegExp(`\\b${safe}\\b`, 'g')) || []).length;
}

function firstUnicodeWord(value) {
  const m = /\p{L}+/u.exec(text(value));
  return m ? m[0] : null;
}

module.exports = {
  isArabicWord,
  parseYear,
  isCat,
  isCsv,
  isBoundedNumber,
  catNotS,
  countWord,
  firstUnicodeWord,
};
