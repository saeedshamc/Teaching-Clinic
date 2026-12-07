'use strict';

/** پاسخ‌های جلسهٔ ۸. */

const ANSWERS = [
  { id: 1, pattern: '^colou?r$', positives: ['color', 'colour'], negatives: ['colouur', 'colr'] },
  { id: 2, pattern: '^\\d{4}$', positives: ['2026'], negatives: ['26', '20261'] },
  { id: 3, pattern: '[a-z]{3,5}', positives: ['abc', 'abcde'], negatives: ['AB', '12345'] },
  { id: 4, pattern: '^ab*c$', positives: ['ac', 'abc', 'abbbc'], negatives: ['adc'] },
  { id: 5, pattern: '^\\d{3,}$', positives: ['123', '123456'], negatives: ['12'] },
  { id: 6, pattern: '^a{2,3}$', positives: ['aa', 'aaa'], negatives: ['a', 'aaaa'] },
];

/** پاسخ ۸: استخراج دنباله‌های رقم و طول آن‌ها. */
function digitRuns(text) {
  return [...text.matchAll(/\d+/g)].map((m) => ({
    value: m[0],
    length: m[0].length,
    index: m.index,
  }));
}

module.exports = { ANSWERS, digitRuns };
