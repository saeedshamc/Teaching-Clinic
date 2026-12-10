'use strict';

/** پاسخ تمرین‌های جلسهٔ ۲۹. */

function text(value) {
  return String(value ?? '');
}

function escapeRegExp(value) {
  return String(value ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function allNumbers(value) {
  return text(value).match(/\d+/g) || [];
}

function countMatches(value, pattern) {
  return (text(value).match(new RegExp(pattern, 'g')) || []).length;
}

function titles(markdown) {
  return Array.from(text(markdown).matchAll(/^[ \t]*#+[ \t]*(.+)$/gm), (m) => m[1]);
}

function replaceAll(value, needle, replacement) {
  if (text(needle).length === 0) return text(value);
  return text(value).replace(new RegExp(escapeRegExp(needle), 'g'), () => replacement);
}

function splitKeep(value, separator) {
  const source = text(value);
  if (text(separator).length === 0) return [source];
  return source.split(new RegExp(`(${separator})`));
}

function collapseSpaces(value) {
  return text(value).replace(/\s+/g, ' ').trim();
}

function lineWords(value) {
  return Array.from(text(value).matchAll(/^\s*(\w+)/gm), (m) => m[1]);
}

function maskDigits(value) {
  return text(value).replace(/\d/g, '#');
}

module.exports = {
  allNumbers,
  countMatches,
  titles,
  replaceAll,
  splitKeep,
  collapseSpaces,
  lineWords,
  maskDigits,
};
