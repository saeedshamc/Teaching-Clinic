'use strict';

/** پاسخ‌های جلسهٔ ۹. */

const ANSWERS = [
  { id: 1, pattern: 'a.b', positives: ['axb', 'a b'], negatives: ['ab'] },
  { id: 2, pattern: 'a\\.b', positives: ['a.b'], negatives: ['axb'] },
  { id: 3, pattern: '\\x41\\x42', positives: ['AB'], negatives: ['ab'] },
  { id: 5, pattern: 'example\\.com', positives: ['example.com'], negatives: ['exampleXcom'] },
  { id: 6, pattern: 'a[\\s\\S]b', positives: ['a\nb', 'axb'], negatives: ['ab'] },
];

function textToPattern(text) {
  const special = new Set(['.', '^', '$', '*', '+', '?', '{', '}', '[', ']', '|', '(', ')', '\\']);
  let out = '';
  for (const ch of String(text)) {
    if (ch === '\n') out += '\\n';
    else if (ch === '\r') out += '\\r';
    else if (ch === '\t') out += '\\t';
    else if (special.has(ch)) out += `\\${ch}`;
    else out += ch;
  }
  return out;
}

/** پاسخ ۸: پیدا کردن بلوک چندخطی و شمارهٔ خط شروع. */
function findBlocks(text, block) {
  if (block === '') return [];
  const re = new RegExp(textToPattern(block), 'g');
  return [...text.matchAll(re)].map((m) => ({
    index: m.index,
    line: text.slice(0, m.index).split('\n').length,
  }));
}

module.exports = { ANSWERS, textToPattern, findBlocks };
