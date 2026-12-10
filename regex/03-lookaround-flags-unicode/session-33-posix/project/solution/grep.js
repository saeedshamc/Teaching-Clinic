'use strict';

/** فیلتر خطوط مانند grep و sed. */

function text(value) {
  return String(value ?? '');
}

function grep(value, pattern) {
  const re = new RegExp(pattern);
  return text(value)
    .split(/\r?\n/)
    .filter((line) => re.test(line));
}

function count(value, pattern) {
  const re = new RegExp(pattern, 'g');
  return (text(value).match(re) || []).length;
}

function field(value, index) {
  const parts = text(value).split(',');
  const i = Number(index);
  if (!Number.isInteger(i) || i < 1 || i > parts.length) return null;
  return parts[i - 1];
}

function removeDigits(value) {
  return text(value).replace(/[0-9]/g, '');
}

function isPosixDigits(value) {
  return /^[0-9]+$/.test(text(value));
}

function firstWord(value) {
  const m = /^[A-Za-z]+/.exec(text(value));
  return m ? m[0] : null;
}

module.exports = { grep, count, field, removeDigits, isPosixDigits, firstWord };
