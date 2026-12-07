'use strict';

/** پاسخ‌های جلسهٔ ۶. */

const ANSWERS = [
  { id: 1, pattern: '^GET ', positives: ['GET /index.html'], negatives: ['POST /x', 'x GET /y'] },
  { id: 2, pattern: ';$', positives: ['int x;'], negatives: ['int x', ';x'] },
  { id: 3, pattern: '^2026$', positives: ['2026'], negatives: ['2026-12', 'x2026'] },
  { id: 4, pattern: '^ERROR', flags: 'm', positives: ['a\nERROR b'], negatives: ['a ERROR b'] },
  { id: 5, pattern: '^$', flags: 'm', positives: ['a\n\nb'], negatives: ['a\nb'] },
];

/** پاسخ ۸: فیلتر خطوط با پیشوند و پسوند متنی. */
function filterLines(text, { prefix = '', suffix = '' } = {}) {
  const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`^${escape(prefix)}.*${escape(suffix)}$`);
  const out = [];
  text.split('\n').forEach((line, i) => {
    if (re.test(line)) out.push({ line: i + 1, text: line });
  });
  return out;
}

module.exports = { ANSWERS, filterLines };
