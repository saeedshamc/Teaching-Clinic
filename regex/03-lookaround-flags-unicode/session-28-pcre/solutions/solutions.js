'use strict';

/** پاسخ تمرین‌های جلسهٔ ۲۸. */

function text(value) {
  return String(value ?? '');
}

function escapeRegExp(value) {
  return String(value ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isHexColor(value) {
  return /^(?i:#[0-9a-f]{6})$/.test(text(value));
}

function atomicInteger(value) {
  const m = /^(?=(\d+))\1$/.exec(text(value));
  return m ? m[1] : null;
}

function parseVersion(value) {
  const m = /^(?<major>\d+)\.(?<minor>\d+)$/.exec(text(value));
  return m ? { major: m.groups.major, minor: m.groups.minor } : null;
}

function isQuoted(value) {
  return /^(?<q>['"]).*\k<q>$/.test(text(value));
}

function isRepeatedAb(value) {
  return /^(?:ab)+$/.test(text(value));
}

function repeatWord(value) {
  const m = /^(\w+)\s\1$/.exec(text(value));
  return m ? m[1] : null;
}

function startsWithIgnoreCase(value, prefix) {
  return new RegExp(`^(?i:${escapeRegExp(prefix)})`).test(text(value));
}

function numberBefore(value, unit) {
  const m = new RegExp(`^(?=(\\d+))\\1${escapeRegExp(unit)}$`).exec(text(value));
  return m ? m[1] : null;
}

module.exports = {
  isHexColor,
  atomicInteger,
  parseVersion,
  isQuoted,
  isRepeatedAb,
  repeatWord,
  startsWithIgnoreCase,
  numberBefore,
};
