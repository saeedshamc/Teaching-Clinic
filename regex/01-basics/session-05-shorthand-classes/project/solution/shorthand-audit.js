'use strict';

const ANCHORED = {
  digit: /^\d$/,
  word: /^\w$/,
  space: /^\s$/,
};

/** شمارش اعضای کلاس‌های کوتاه و بقیه. */
function classify(text) {
  const counts = { digit: 0, word: 0, space: 0, other: 0 };
  for (const ch of text) {
    if (ANCHORED.digit.test(ch)) counts.digit += 1;
    if (ANCHORED.word.test(ch)) counts.word += 1;
    if (ANCHORED.space.test(ch)) counts.space += 1;
    if (!ANCHORED.digit.test(ch) && !ANCHORED.word.test(ch) && !ANCHORED.space.test(ch)) {
      counts.other += 1;
    }
  }
  return counts;
}

/** کاراکترهایی که معنای \d یا \w در موتورها فرق می‌کند. */
function hazards(text) {
  const out = [];
  for (const ch of new Set(text)) {
    if (/^\p{Nd}$/u.test(ch) && !/^[0-9]$/.test(ch)) {
      out.push(`${ch}: رقم یونیکد است؛ در JS \\d نیست، در Python \\d است`);
    } else if (/^\p{L}$/u.test(ch) && !/^[A-Za-z]$/.test(ch)) {
      out.push(`${ch}: حرف غیراسکی است؛ در JS \\w نیست، در Python \\w است`);
    }
  }
  return out;
}

function formatReport(text) {
  const counts = classify(text);
  const rows = hazards(text);
  const lines = [
    '=== بازرسی کلاس‌های کوتاه ===',
    `متن: ${text}`,
    `ارقام (\\d): ${counts.digit} | واژه (\\w): ${counts.word} | فاصله (\\s): ${counts.space} | سایر: ${counts.other}`,
  ];
  if (rows.length === 0) {
    lines.push('خطرها: هیچ (متن کاملاً اسکی است)');
  } else {
    lines.push('خطرها:');
    for (const row of rows) lines.push(`  ${row}`);
  }
  return lines.join('\n');
}

module.exports = { classify, hazards, formatReport };

if (require.main === module) {
  console.log(formatReport('a1 ب ۱ 2'));
}
