'use strict';

/** پاسخ تمرین‌های جلسهٔ ۱۶. */

function matchExtent(text) {
  const shortFirst = /a|ab/.exec(String(text ?? ''));
  const longFirst = /ab|a/.exec(String(text ?? ''));
  return {
    shortFirst: shortFirst ? shortFirst[0] : null,
    longFirst: longFirst ? longFirst[0] : null,
  };
}

function isWordOnly(text) {
  return /^\b(?:cat|dog)\b$/.test(String(text ?? '').trim());
}

function escapeLiteral(text) {
  return String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function replaceLongestFirst(text, mapping) {
  const keys = Object.keys(mapping).sort((a, b) => b.length - a.length);
  if (keys.length === 0) return String(text ?? '');

  const pattern = new RegExp(keys.map(escapeLiteral).join('|'), 'g');
  return String(text ?? '').replace(pattern, (matched) => mapping[matched]);
}

module.exports = { matchExtent, isWordOnly, escapeLiteral, replaceLongestFirst };
