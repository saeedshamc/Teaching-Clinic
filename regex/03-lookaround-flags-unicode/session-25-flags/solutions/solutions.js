'use strict';

/** پاسخ تمرین‌های جلسهٔ ۲۵. */

function firstMatch(pattern, flags, text) {
  const m = new RegExp(pattern, flags || '').exec(String(text ?? ''));
  return m ? m[0] : null;
}

function escapeRegExp(value) {
  return String(value ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isHexColor(text) {
  return /^#?[0-9a-f]{6}$/i.test(String(text ?? ''));
}

function lineCount(text) {
  return (String(text ?? '').match(/^\w+$/gm) || []).length;
}

function hasDotAll(text) {
  return /^a.+b$/s.test(String(text ?? ''));
}

function isIsoDate(text) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(text ?? ''));
}

function isOneCodePoint(text) {
  return /^.$/u.test(String(text ?? ''));
}

function sameIgnoreCase(a, b) {
  return new RegExp(`^${escapeRegExp(a)}$`, 'i').test(String(b ?? ''));
}

function firstLineWord(text) {
  const m = /^[^\w\n]*(\w+)/m.exec(String(text ?? ''));
  return m ? m[1] : null;
}

function hasWordIgnoreCase(text, word) {
  const safe = escapeRegExp(word);
  return new RegExp(`(?<!\\w)${safe}(?!\\w)`, 'i').test(String(text ?? ''));
}

module.exports = {
  isHexColor,
  lineCount,
  hasDotAll,
  isIsoDate,
  isOneCodePoint,
  sameIgnoreCase,
  firstLineWord,
  hasWordIgnoreCase,
};
