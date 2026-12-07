'use strict';

/** پاسخ تمرین‌های جلسهٔ ۵. */

const ANSWERS = [
  { id: 1, pattern: '\\d', positives: ['a1'], negatives: ['abc'] },
  { id: 1, alternate: '\\D', alternatePositives: ['abc'], alternateNegatives: ['123'] },
  { id: 2, pattern: '\\w', positives: ['a', '_', '7'], negatives: ['-', ' '] },
  { id: 3, pattern: '\\s\\s', positives: ['a \tb'], negatives: ['a b'] },
  { id: 4, pattern: '[\\u0600-\\u06FF]', positives: ['پ', 'ب'], negatives: ['a', '7'] },
  { id: 5, pattern: '\\d\\d-\\d\\d', positives: ['12-07'], negatives: ['1-7'] },
  { id: 6, pattern: '[^\\d\\s]', positives: ['ab'], negatives: ['12'] },
];

/** پاسخ ۸: گزارش خطرهای سازگاری بین موتورها. */
function compatibilityHazards(text) {
  const hazards = [];
  for (const ch of new Set(text)) {
    if (/^\p{Nd}$/u.test(ch) && !/^[0-9]$/.test(ch)) {
      hazards.push(`${JSON.stringify(ch)}: رقم یونیکد است؛ در JavaScript \\d نمی‌گیرد، در Python \\d می‌گیرد`);
    }
    if (/^\p{L}$/u.test(ch) && !/^[A-Za-z]$/.test(ch)) {
      hazards.push(`${JSON.stringify(ch)}: حرف غیراسکی است؛ در JavaScript \\w نمی‌گیرد، در Python \\w می‌گیرد`);
    }
  }
  return hazards;
}

module.exports = { ANSWERS, compatibilityHazards };
