'use strict';

/** پاسخ تمرین‌های جلسهٔ ۳۱. */

function text(value) {
  return String(value ?? '');
}

function escapeRegExp(value) {
  return String(value ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseDate(value) {
  const m = /^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})$/.exec(text(value));
  return m ? { ...m.groups } : null;
}

function isPoint(value) {
  return /^3\.14$/.test(text(value));
}

function stripComment(value) {
  return text(value).replace(/#.*$/gm, '');
}

function parseProps(value) {
  return Array.from(text(value).matchAll(/^(?<key>\w+)=(?<value>.*)$/gm), (m) => ({
    key: m.groups.key,
    value: m.groups.value.trim(),
  }));
}

function dollarAmounts(value) {
  return text(value).match(/(?<=\$)\d+/g) || [];
}

function isLetters(value) {
  return /^\p{L}+$/u.test(text(value));
}

function sameIgnoreCase(a, b) {
  return new RegExp(`^(?i:${escapeRegExp(a)})$`).test(text(b));
}

function tagName(value) {
  const m = /^<(?<name>[a-zA-Z][\w-]*)/.exec(text(value));
  return m ? m.groups.name : null;
}

module.exports = {
  parseDate,
  isPoint,
  stripComment,
  parseProps,
  dollarAmounts,
  isLetters,
  sameIgnoreCase,
  tagName,
};
