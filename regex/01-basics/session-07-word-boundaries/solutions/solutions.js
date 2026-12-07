'use strict';

/** پاسخ‌های جلسهٔ ۷. */

const ANSWERS = [
  { id: 1, pattern: '\\bcat\\b', positives: ['a cat.', 'cat'], negatives: ['concatenate', 'cats'] },
  { id: 2, pattern: '\\bcat', positives: ['cat', 'cats'], negatives: ['concat'] },
  { id: 3, pattern: '\\b\\d\\d\\b', positives: ['a 42 b'], negatives: ['421'] },
  { id: 4, pattern: '\\Bcat\\B', positives: ['concatenate'], negatives: ['cat'] },
  { id: 5, pattern: '\\bfoo\\b', positives: ['foo-bar'], negatives: ['foobar'] },
  { id: 6, pattern: '(^| )TODO\\b', positives: ['TODO: x', 'a TODO: y'], negatives: ['xTODO', 'a xTODO'] },
];

/** پاسخ ۸: یافتن کلمهٔ مستقل با هشدار برای کلمات غیرلاتین. */
function findWholeWord(text, term) {
  const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (term === '') return { supported: true, hits: [], reason: '' };
  const isAsciiWord = /^[A-Za-z0-9_]+$/.test(term);
  if (!isAsciiWord) {
    return {
      supported: false,
      hits: [],
      reason: `«${term}» کاراکتر واژهٔ JavaScript نیست؛ \\b برای آن مرز نمی‌بیند`,
    };
  }
  const re = new RegExp(`\\b${escape(term)}\\b`, 'g');
  const hits = [...text.matchAll(re)].map((m) => ({ index: m.index, value: m[0] }));
  return { supported: true, hits, reason: '' };
}

module.exports = { ANSWERS, findWholeWord };
