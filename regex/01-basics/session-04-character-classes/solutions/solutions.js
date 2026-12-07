'use strict';

/** پاسخ‌های تمرین‌های جلسهٔ ۴. */

const ANSWERS = [
  { id: 1, pattern: '[aeiou]', positives: ['cat'], negatives: ['sky', 'yyy'] },
  { id: 2, pattern: '[^0-9]', positives: ['abc'], negatives: ['12345'] },
  { id: 3, pattern: '[0-9a-fA-F]', positives: ['9', 'c', 'B'], negatives: ['g', 'z', 'G'] },
  { id: 4, pattern: '[A-Z]', positives: ['A', 'Z'], negatives: ['a', 'z'] },
  { id: 5, pattern: '[-a-c]', positives: ['-', 'b'], negatives: ['d', 'e'] },
  { id: 6, pattern: '[^abc]', positives: ['\n'], negatives: ['a'] },
  { id: 7, pattern: '[پچژگ]', positives: ['پ', 'گ'], negatives: ['ب', 'k'] },
];

/** پاسخ ۸: ساخت کلاس امن. */
function escapeInClass(ch) {
  return ch.replace(/[\\\]^-]/g, '\\$&');
}

function buildClass({ ranges = [], literals = [], negate = false } = {}) {
  const parts = [];
  for (const range of ranges) {
    if (!/^[^-]-[^-]$/.test(range)) {
      throw new Error(`بازهٔ نامعتبر: ${JSON.stringify(range)}`);
    }
    parts.push(range);
  }
  for (const literal of literals) {
    if (literal.length !== 1) {
      throw new Error(`عضو کلاس باید یک کاراکتر باشد: ${JSON.stringify(literal)}`);
    }
    parts.push(escapeInClass(literal));
  }
  if (parts.length === 0) {
    throw new Error('کلاس خالی مجاز نیست');
  }
  return `[${negate ? '^' : ''}${parts.join('')}]`;
}

module.exports = { ANSWERS, buildClass, escapeInClass };
