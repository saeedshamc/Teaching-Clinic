'use strict';

/** پردازشگر متن قابل حمل: فقط ساخت‌های RE2-safe. */

function text(value) {
  return String(value ?? '');
}

function escapeRegExp(value) {
  return String(value ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function extractYears(value) {
  return text(value).match(/\b\d{4}\b/g) || [];
}

function splitCsv(value) {
  return text(value) === '' ? [] : text(value).split(',');
}

function isCsv(value) {
  return /^\w+(?:,\w+)*$/.test(text(value));
}

function isBounded(value) {
  return /^\d{1,10}$/.test(text(value));
}

function countWhole(value, word) {
  const safe = escapeRegExp(word);
  if (!safe) return 0;
  return (text(value).match(new RegExp(`\\b${safe}\\b`, 'g')) || []).length;
}

function firstWord(value) {
  const m = /\p{L}+/u.exec(text(value));
  return m ? m[0] : null;
}

module.exports = { extractYears, splitCsv, isCsv, isBounded, countWhole, firstWord };
