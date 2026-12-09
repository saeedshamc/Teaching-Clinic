'use strict';

/**
 * جایگزینی امن کلمات با alternation.
 * کلیدها باید از بلندترین به کوتاه‌ترین مرتب شوند، وگرنه «file» داخل «filename» می‌افتد.
 */

/** کاراکترهای متاکاراکتر regex را escape می‌کند. */
function escapeLiteral(text) {
  return String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildAlternation(keys, { longestFirst = true } = {}) {
  const list = [...keys];
  if (longestFirst) list.sort((a, b) => b.length - a.length);
  return list.map(escapeLiteral).join('|');
}

/**
 * @returns {{text: string, counts: Record<string, number>, pattern: string}}
 */
function replaceTokens(text, mapping, { longestFirst = true, wordBoundary = false } = {}) {
  const keys = Object.keys(mapping);
  if (keys.length === 0) return { text: String(text ?? ''), counts: {}, pattern: '' };

  const source = buildAlternation(keys, { longestFirst });
  const pattern = wordBoundary ? `\\b(?:${source})\\b` : `(?:${source})`;
  const regex = new RegExp(pattern, 'g');

  const counts = {};
  const output = String(text ?? '').replace(regex, (matched) => {
    counts[matched] = (counts[matched] ?? 0) + 1;
    return mapping[matched];
  });

  return { text: output, counts, pattern };
}

module.exports = { escapeLiteral, buildAlternation, replaceTokens };

if (require.main === module) {
  const map = { file: 'پرونده', filename: 'نام‌پرونده' };
  const text = 'filename and file';

  console.log('=== ترتیب ساده (اشتباه) ===');
  const naive = replaceTokens(text, map, { longestFirst: false });
  console.log(`${JSON.stringify(text)} با ${naive.pattern} → ${JSON.stringify(naive.text)}`);

  console.log('=== ترتیب بلندترین اول ===');
  const safe = replaceTokens(text, map);
  console.log(`${JSON.stringify(text)} با ${safe.pattern} → ${JSON.stringify(safe.text)}`);

  console.log('=== گزارش ===');
  console.log(JSON.stringify({ text: safe.text, counts: safe.counts }));
}
