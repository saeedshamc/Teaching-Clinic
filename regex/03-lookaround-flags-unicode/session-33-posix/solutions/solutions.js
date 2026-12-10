'use strict';

/** پاسخ تمرین‌های جلسهٔ ۳۳. */

function text(value) {
  return String(value ?? '');
}

function escapeRegExp(value) {
  return String(value ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isDigits(value) {
  return /^[0-9]+$/.test(text(value));
}

function isIdentifier(value) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(text(value));
}

function isPet(value) {
  return /^(cat|dog)$/.test(text(value));
}

function isRepeatedAb(value) {
  return /^(ab)+$/.test(text(value));
}

function isColor(value) {
  return /^colou?r$/.test(text(value));
}

function isYear(value) {
  return /^[0-9]{2,4}$/.test(text(value));
}

function removeDigits(value) {
  return text(value).replace(/[0-9]/g, '');
}

function secondField(value) {
  const parts = text(value).split(',');
  return parts.length > 1 ? parts[1] : null;
}

function filterLines(value, pattern) {
  const re = new RegExp(pattern);
  return text(value)
    .split(/\r?\n/)
    .filter((line) => re.test(line));
}

module.exports = {
  isDigits,
  isIdentifier,
  isPet,
  isRepeatedAb,
  isColor,
  isYear,
  removeDigits,
  secondField,
  filterLines,
  escapeRegExp,
};
