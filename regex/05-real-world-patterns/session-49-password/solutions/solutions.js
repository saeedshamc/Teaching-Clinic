'use strict';

const base = require('../src/password');

const { missingRules, isValid, score, hasRepeats, hasSpace, mask } = base;

const MESSAGES = {
  length: 'طول باید ۸ تا ۶۴ نویسه باشد',
  lower: 'حداقل یک حرف کوچک لازم است',
  upper: 'حداقل یک حرف بزرگ لازم است',
  digit: 'حداقل یک رقم لازم است',
  symbol: 'حداقل یک نویسهٔ غیرحرفی لازم است',
  noSpace: 'فاصله مجاز نیست',
};

function rate(value) {
  if (String(value).length < 8) return 'invalid';
  const points = score(value);
  if (points <= 2) return 'weak';
  if (points === 3) return 'fair';
  if (points === 4) return 'good';
  return 'strong';
}

function report(value) {
  const missing = missingRules(value);
  return {
    valid: missing.length === 0,
    score: score(value),
    rating: rate(value),
    missing,
    messages: missing.map((name) => MESSAGES[name]),
    repeats: hasRepeats(value),
    spaces: hasSpace(value),
    masked: mask(value),
  };
}

function dedupePasswords(values) {
  return [...new Set(values.map((value) => String(value)))];
}

module.exports = { ...base, MESSAGES, rate, report, dedupePasswords };
