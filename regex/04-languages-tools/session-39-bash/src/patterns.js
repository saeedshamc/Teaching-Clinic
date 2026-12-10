'use strict';

/** معادل‌های JS برای ابزارهای خط فرمان. */

const CASES = [
  { name: 'خط کامل', pattern: '^(cat|dog)$', flags: '', positives: ['cat'], negatives: ['concat'] },
  { name: 'عدد', pattern: '[0-9]+', flags: 'g', positives: ['a1b22'], negatives: ['abc'] },
  { name: 'واژه', pattern: '\\bcat\\b', flags: '', positives: ['a cat'], negatives: ['concat'] },
  { name: 'کاما', pattern: ',', flags: 'g', positives: ['a,b'], negatives: ['ab'] },
  { name: 'حرف بزرگ', pattern: '^[A-Z]', flags: '', positives: ['Cat'], negatives: ['cat'] },
  { name: 'رنگ هگزا', pattern: '#[0-9a-f]{6}', flags: '', positives: ['#a1b2c3'], negatives: ['#a1b2c'] },
];

function text(value) {
  return String(value ?? '');
}

function numbers(value) {
  return text(value).match(/[0-9]+/g) || [];
}

function countMatches(value, pattern) {
  return (text(value).match(new RegExp(pattern, 'g')) || []).length;
}

function swapPair(value) {
  const m = /^([a-z]+)-([0-9]+)$/.exec(text(value));
  return m ? `${m[2]}-${m[1]}` : text(value);
}

function substituteAll(value, pattern, replacement) {
  return text(value).replace(new RegExp(pattern, 'g'), replacement);
}

module.exports = { CASES, numbers, countMatches, swapPair, substituteAll };
