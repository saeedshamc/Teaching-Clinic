'use strict';

/** پاسخ‌های کدمحور و الگوهای تمرین‌های جلسهٔ ۳. */

const ANSWERS = [
  { id: 1, pattern: 'file\\.txt', positives: ['file.txt'], negatives: ['filextxt', 'file_txt'] },
  { id: 2, pattern: '\\(a\\+b\\)', positives: ['(a+b)'], negatives: ['aaab', 'ab', '(ab)'] },
  { id: 3, pattern: '3\\.14', positives: ['3.14'], negatives: ['3X14', '314'] },
  { id: 4, pattern: '\\$9\\.99', positives: ['$9.99'], negatives: ['$9999', '$9X99'] },
  { id: 5, pattern: 'C:\\\\new\\\\test\\.txt', positives: ['C:\\new\\test.txt'], negatives: ['C:/new/test.txt'] },
  { id: 6, pattern: 'a\\*b', positives: ['a*b'], negatives: ['aab', 'ab', 'aaab'] },
];

/** پاسخ ۷: ساخت الگوی امن از ورودی خام. */
function literalPattern(text) {
  return String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** پاسخ ۸: شمارش و موقعیت رخدادهای یک عبارت متنی. */
function findLiteralOccurrences(text, needle) {
  if (needle === '') return [];
  const re = new RegExp(literalPattern(needle), 'g');
  return [...text.matchAll(re)].map((m) => ({ value: m[0], index: m.index }));
}

module.exports = { ANSWERS, literalPattern, findLiteralOccurrences };
